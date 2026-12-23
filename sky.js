// The sky behind the page: a small raymarched cloud deck seen from above.
// Draws only while something moves it (apply, navigation, scroll), so an idle page costs nothing.
// window.Sky.cover(0..1) sets cloud cover, window.Sky.fly(n) glides the camera forward.
(() => {
  const canvas = document.getElementById("sky");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  const night = matchMedia("(prefers-color-scheme: dark)");
  const noop = { cover() {}, fly() {} };
  window.Sky = noop;
  // No graphics hardware means no clouds: drawing them on the CPU froze the page for seconds.
  const gl = canvas.getContext("webgl", { antialias: false, powerPreference: "low-power", failIfMajorPerformanceCaveat: true });
  // Some browsers ignore the flag above, so check the renderer's name too.
  const info = gl?.getExtension("WEBGL_debug_renderer_info");
  const renderer = info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : "";
  if (!gl || /swiftshader|llvmpipe|softpipe|basic render/i.test(renderer)) return canvas.remove(); // the CSS gradient on <html> stays visible

  const VERT = "attribute vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }";
  const FRAG = `
    precision highp float;
    uniform vec2 res; uniform float fly, cover, lift; uniform vec3 top, low, lit, shade;
    float hash(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
    float noise(vec3 x){
      vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
      return mix(mix(mix(hash(i), hash(i + vec3(1,0,0)), f.x), mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
                 mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x), mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
    }
    float cloud(vec3 p){
      // Tops differ from place to place, so some clouds tower over the horizon. Less cover sinks them all.
      float tower = smoothstep(.42, .82, noise(vec3(p.xz * .27, 3.7)));
      float top = mix(.1, 3.1, tower) - (1. - cover) * 5.;
      if (p.y > top + .9) return 0.;
      vec3 q = p * 1.15; float f = .5 * noise(q); q *= 2.03; f += .25 * noise(q); q *= 2.01; f += .125 * noise(q); q *= 2.02; f += .0625 * noise(q);
      return clamp((f - .5) * 3.4 + min(top - p.y, .75), 0., 1.);
    }
    void main(){
      vec2 uv = gl_FragCoord.xy / res;
      vec3 sky = mix(low, top, smoothstep(.3, .82, uv.y));
      float wide = res.x / res.y, zoom = wide < 1. ? 1.5 : 1.1;
      vec3 ro = vec3(0., 2.3 + lift, fly);
      vec3 rd = normalize(vec3((uv.x - .5) * wide * zoom, (uv.y - .53) * zoom, 1.));
      vec4 sum = vec4(0.);
      // Each pixel starts at a slightly different depth, or the steps show as contour lines.
      float t = 2.5 * (1. + .03 * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453));
      if (rd.y < .22) for (int i = 0; i < 84; i++) {
        vec3 p = ro + rd * t;
        if (p.y < -1.4 || (rd.y > 0. && p.y > 4.1) || sum.a > .98 || t > 34.) break;
        float d = cloud(p) * smoothstep(2.5, 4.6, t);           // clouds near the lens fade instead of being sliced
        if (d > .01) {
          float sun = clamp((d - cloud(p + vec3(.4, .55, -.1))) * 1.1 + .12 + .2 * p.y, 0., 1.);
          vec3 c = mix(shade, lit, sun);
          c = mix(c, low, 1. - exp(-.0016 * t * t));           // haze toward the horizon
          float a = min(d * (.4 + .03 * t), 1.);
          sum += vec4(c * a, a) * (1. - sum.a);
        }
        t += max(.1, .038 * t);
      }
      gl_FragColor = vec4(sky * (1. - sum.a) + sum.rgb, 1.);
    }`;
  const shader = (type, src) => {
    const s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    return s;
  };
  const prog = gl.createProgram();
  gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
  gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return canvas.remove();
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(prog, 0, "p");
  gl.vertexAttribPointer(gl.getAttribLocation(prog, "p"), 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(["res", "fly", "cover", "lift", "top", "low", "lit", "shade"].map((n) => [n, gl.getUniformLocation(prog, n)]));

  const now = { fly: 0, cover: 0, lift: 0 };
  const goal = { fly: 0, cover: 0, lift: 0 };
  let frame = 0;
  let detail = 760; // pixels across; drops when the machine cannot keep up
  let last = 0;
  let slow = 0;
  let crisp = false;
  const wake = () => (frame ||= requestAnimationFrame(draw));
  function draw(time) {
    frame = 0;
    const gap = last ? time - last : 16; // last is 0 when the sky was at rest
    last = time;
    slow = gap > 45 ? slow + (gap > 150 ? 2 : 1) : 0;
    if (slow > 3 && detail > 200) return (slow = 0), (detail /= gap > 150 ? 2.5 : 1.6), size();
    let moving = false;
    for (const k in now) {
      const left = goal[k] - now[k];
      if (still.matches || Math.abs(left) < 0.002) now[k] = goal[k];
      else (now[k] += left * Math.min(0.3, gap / 370)), (moving = true);
      gl.uniform1f(u[k], now[k]);
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!moving || document.hidden) last = 0;
    if (moving && !document.hidden) wake();
    else if (!moving && detail === 760 && !crisp) (crisp = true), size(); // at rest: one sharp frame
    else if (moving && crisp) (crisp = false), size();
  }
  const paint = () => {
    const css = getComputedStyle(document.documentElement);
    for (const k of ["top", "low", "lit", "shade"]) {
      const hex = parseInt(css.getPropertyValue(`--sky-${k}`).trim().slice(1), 16);
      gl.uniform3f(u[k], (hex >> 16) / 255, ((hex >> 8) & 255) / 255, (hex & 255) / 255);
    }
    wake();
  };
  const size = () => {
    // In motion about half the pixels, scaled up by CSS, looks the same.
    const k = Math.min(1, (crisp ? 1500 : detail) / Math.max(innerWidth, innerHeight));
    canvas.width = Math.round(innerWidth * k);
    canvas.height = Math.round(innerHeight * k);
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.uniform2f(u.res, canvas.width, canvas.height);
    wake();
  };
  addEventListener("resize", size);
  addEventListener("scroll", () => ((goal.lift = Math.min(scrollY / 2400, 0.7)), wake()), { passive: true });
  document.addEventListener("visibilitychange", wake);
  night.addEventListener("change", paint);
  canvas.addEventListener("webglcontextlost", () => canvas.remove());
  size();
  paint();
  window.Sky = {
    cover: (n) => ((goal.cover = n), wake()),
    fly: (n) => ((goal.fly += n), wake()),
  };
})();
