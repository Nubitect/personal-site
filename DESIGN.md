---
name: William Zahradnik Portfolio
description: A split-flap departures board above a cloud deck, with infrastructure as code as its working vocabulary.
colors:
  sky-top: "#1b4fc4"
  sky-top-night: "#0a1230"
  sky-mid: "#2c66dc"
  sky-mid-night: "#14224c"
  sky-low: "#8fc0f7"
  sky-low-night: "#2b4a86"
  sky-lit: "#ffffff"
  sky-lit-night: "#8ea9d8"
  sky-shade: "#7a9fd9"
  sky-shade-night: "#16244a"
  board: "#10182b"
  board-night: "#060a16"
  board-rule: "#26324e"
  board-rule-night: "#1b2644"
  on-board: "#f4f8ff"
  board-muted: "#a9b9d8"
  flap: "#263556"
  flap-night: "#1c2947"
  flap-top: "#2d3d62"
  flap-top-night: "#223154"
  flap-line: "#0a1020"
  flap-line-night: "#03060d"
  headline-flap: "#10182b"
  headline-flap-top: "#1a2540"
  headline-flap-line: "#000000"
  flap-hover: "#3a4d7c"
  go: "#ffd23f"
  go-hover: "#ffe07a"
  on-go: "#10182b"
  add: "#45d69a"
  good: "#0b6b43"
  good-night: "#45d69a"
  cut: "#ff9d8f"
  code-keyword: "#9fc4ff"
  sheet: "#f6f9ff"
  sheet-night: "#0f1830"
  ink: "#10182b"
  ink-night: "#eaf1ff"
  muted: "#465679"
  muted-night: "#a9b9d8"
  rule: "#ccd8ee"
  rule-night: "#26345a"
  wash: "#e4ecfa"
  wash-night: "#1a2646"
typography:
  display:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontWeight: 800
    fontVariation: "'wdth' 78"
  board-label:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "calc(clamp(19px, 2.15vw, 31px) * 1.02)"
    fontWeight: 700
    fontVariation: "'wdth' 88"
  headline:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(24px, 2.4vw, 34px)"
    fontWeight: 750
    lineHeight: 1.15
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 88"
  contact-link:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(20px, 3.4vw, 48px)"
    fontWeight: 750
    lineHeight: 1.1
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 84"
  title:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(21px, 1.9vw, 27px)"
    fontWeight: 600
    lineHeight: 1.2
  title-compact:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "19px"
    fontWeight: 600
    lineHeight: 1.2
  service-name:
    fontFamily: "'B612 Mono', ui-monospace, Menlo, Consolas, monospace"
    fontSize: "clamp(19px, 1.9vw, 25px)"
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  lead:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
  body:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  button:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 600
    lineHeight: 1.3
  label:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.55
  code:
    fontFamily: "'B612 Mono', ui-monospace, Menlo, Consolas, monospace"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.75
  address:
    fontFamily: "'B612 Mono', ui-monospace, Menlo, Consolas, monospace"
    fontSize: "14px"
    fontWeight: 400
  address-compact:
    fontFamily: "'B612 Mono', ui-monospace, Menlo, Consolas, monospace"
    fontSize: "13px"
    fontWeight: 400
  status-compact:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 400
rounded:
  tag: "4px"
  key: "5px"
  control: "6px"
  surface: "10px"
spacing:
  page-gutter: "clamp(16px, 2.8vw, 40px)"
  sheet: "clamp(20px, 3.4vw, 48px)"
  code: "clamp(18px, 3vw, 40px)"
  tag-gap: "6px"
  stack: "8px"
  controls: "10px"
  band: "18px"
  entry: "40px"
components:
  button:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "11px 20px"
  button-hover:
    backgroundColor: "{colors.flap-top}"
  button-primary:
    backgroundColor: "{colors.go}"
    textColor: "{colors.on-go}"
    typography: "{typography.button}"
    rounded: "{rounded.control}"
    padding: "11px 20px"
  button-primary-hover:
    backgroundColor: "{colors.go-hover}"
  command-key:
    backgroundColor: "{colors.flap}"
    textColor: "{colors.on-board}"
    rounded: "{rounded.key}"
    padding: "7px 14px"
  command-key-hover:
    backgroundColor: "{colors.flap-hover}"
  nav-link:
    textColor: "{colors.sky-lit}"
    typography: "{typography.body}"
    rounded: "{rounded.key}"
    padding: "8px 12px"
  nav-link-current:
    backgroundColor: "{colors.board}"
  board:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board}"
    rounded: "{rounded.surface}"
  board-row:
    rounded: "{rounded.control}"
    padding: "4px 10px"
  board-row-hover:
    backgroundColor: "{colors.board-rule}"
  board-tab:
    backgroundColor: "{colors.board}"
    typography: "{typography.title}"
    rounded: "10px 10px 0 0"
    padding: "14px 24px 8px 18px"
  sheet-tab:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    typography: "{typography.lead}"
    rounded: "10px 10px 0 0"
    padding: "9px 22px 7px 18px"
  sheet:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.surface}"
    padding: "{spacing.sheet}"
  tag:
    backgroundColor: "{colors.wash}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
    padding: "3px 10px"
  code-panel:
    backgroundColor: "{colors.board}"
    textColor: "{colors.on-board}"
    typography: "{typography.code}"
    rounded: "{rounded.surface}"
    padding: "{spacing.code}"
---

# Design System: William Zahradnik Portfolio

## Overview

**Creative North Star: "The Departures Board Above the Clouds"**

A mechanical split-flap board hangs in open sky. The sky is the page: a drenched blue that falls to a live, volumetric cloud deck. Everything a visitor reads is fixed to an opaque object in front of it, either an ink board or a cloud-white sheet. Letters are physical modules with two halves that turn, not type set on a background.

Terraform is the working vocabulary. Sections are resources with addresses, counts are "(known after apply)" until the board resolves them, and plan, apply and destroy drive the flaps, the status dot and the cloud cover together. Labels, addresses and state words frame the real content; they do not replace it.

The build is dense where it is a board and generous where it is a document. It has two palettes, day and night, chosen by the system color scheme. Night is the same world after dark: the sky, boards and sheets darken, while yellow, light text and the giant headline flaps stay as they are.

**Key Characteristics:**
- Drenched blue sky with a WebGL cloud deck, and a CSS gradient of the same colors when WebGL is unavailable.
- Ink split-flap modules that carry the name, section headings, row labels and results.
- Opaque, flat, shadowless surfaces.
- One yellow, one green family, one coral, each with a fixed meaning.
- Archivo at several widths for all reading and flaps; B612 Mono for anything a machine would print.
- Motion happens only in answer to apply, destroy, navigation or scroll.

## Colors

Saturated daylight blue holds the page, near-black ink and cloud white hold the content, and small signals carry state. In the frontmatter, a `-night` key is the value used under `prefers-color-scheme: dark`; a color with no `-night` key is the same in both palettes. In CSS both share one custom property name.

### Primary
- **High Sky** (sky-top): the top of the page, the bar at rest and the view-transition backdrop. It is also the browser theme color, so the two `theme-color` tags in the page head must match it.
- **Mid Sky** (sky-mid): the middle stop of the fallback gradient, at 55%.
- **Horizon** (sky-low): the bottom of the gradient, and the haze that distant cloud fades into.
- **Sunlit Cloud** and **Cloud Shadow** (sky-lit, sky-shade): the two ends of the cloud shading.

### Secondary
- **Board Ink** (board): the departures board, its title tab, default buttons, code panels, footer, and the bar after scrolling.
- **Row Flap** (flap for the lower half, flap-top for the upper half): small flaps on a board. They are lighter than the board so each cell reads as a module. The same pair colors command keys, button hover and dark-mode buttons on a sheet.
- **Key Hover** (flap-hover): the lighter fill of a command key under the pointer, the same in both palettes.
- **Headline Flap** (headline-flap, headline-flap-top, headline-flap-line): the giant name and section headings, which sit directly on the sky. Identical day and night.
- **Board Rule** (board-rule): hairlines inside a board and the row hover fill.

### Tertiary
- **Signal Yellow** (go): the primary action fill, plus the focus ring, input caret and text selection. Text on it is always ink (on-go).
- **Added Green** (add on ink, good on sheets): things that exist or were created. Resolved counts, the status dot, plan and apply output, "running" and "deployed" states, route verbs, and string values in code.
- **Destroyed Coral** (cut): destroy output and the hollow status ring when nothing is deployed.
- **Keyword Blue** (code-keyword): HCL block keywords only.

### Neutral
- **Cloud Sheet** (sheet): the opaque reading surface for documents and contact routes. At night it becomes deep navy.
- **Ink** (ink): text on a sheet.
- **Slate** (muted): organizations, dates, ids and other secondary text on a sheet.
- **Pale Rule** (rule) and **Wash** (wash): sheet dividers and tag fill.
- **Board White** (on-board) and **Board Slate** (board-muted): primary and secondary text on ink.

### Named Rules
**The Opaque Surface Rule.** Text that can meet cloud sits on an opaque board, sheet or tab. White on the horizon blue is only 1.9:1. Bare white text belongs to the high sky: the bar and the summary beside or under the name.

**The One Yellow Rule.** Yellow fills one thing per view at most: the primary action. Its other uses are the browser-level signals of focus, caret and selection.

**The Green Exists Rule.** Green marks something that is present, added or a declared value. On sheets use the darker green by day; the bright one is for ink surfaces.

## Typography

**Display Font:** Archivo variable, weight 100 to 900 and width 62% to 125% (with Helvetica Neue, Arial)
**Body Font:** Archivo
**Label/Mono Font:** B612 Mono 400 and 700 (with ui-monospace, Menlo, Consolas)

**Character:** One grotesque does everything from signage to paragraphs by changing width and weight. B612 Mono, drawn for cockpit displays, prints what the machine says. All three font files are self-hosted.

### Hierarchy
- **Display** (800, 78% width, uppercase): the name and section headings, one letter per flap. Size is derived from the cell, not from a type step: letter size is up to 1.12 times cell width for the name (capped at 0.96 of cell height) and 1.08 times for section headings. On phones the width narrows to 62% and the cells grow tall, with ratios of 1.3 for the name and 1.52 for section headings.
- **Board label** (700, 88% width, uppercase): section names on board rows.
- **Contact link** (750, 84% width): email and profile addresses at near-headline scale.
- **Headline** (750, 88% width): roles and competitions on a sheet. Group headings in Projects use the same cut at 21px.
- **Title** (600): the professional title on the tab of the home board. It drops to a fixed 19px on phones (title-compact).
- **Service name** (B612 Mono 700): project names, treated as resource names.
- **Lead** (400, 18px): the summary, at a 60ch maximum, and the section path tab. From 1200px the summary beside the name scales from 16px to 19px. Home actions use the same size at weight 600.
- **Body** (400): text on sheets, held to 70ch with pretty wrapping.
- **Label** (400 or 600): tags, status, route strip, footer.
- **Code** and **Address** (B612 Mono 400): Terraform source, command line, resource addresses and ids. The skills policy scales from 15px to 18px.
- **Compact sizes** (13px): the smallest type, used only when space is short. Resource addresses and the pending count use it below 1080px; the status text uses it below 720px.

### Named Rules
**The Width Before Size Rule.** When large type must fit, change Archivo's width with `font-stretch`; do not introduce a second display face.

**The Machine Voice Rule.** Mono is for commands, HCL, ids, resource addresses, routes and project names. Sentences about William are Archivo.

## Layout

The page is one centered column, 1440px at most, with a fluid gutter. Name, title line, board, sheets and next-section strip all share the same left and right edges.

Flap rows fill that width by arithmetic. Cell width is the container width divided by the number of cells, with a gap of 4% of a cell. The name uses its longest word as the cell count, so the shorter word leaves open cells; from 1200px the summary sits in that gap. Section headings and row labels all share one cell count, taken from the longest section label, and blank cells stay visible. The vertical scrollbar is always shown, so the width is the same on every view.

Home stacks the name, a line with the title tab left and actions right, then the board the tab belongs to. A 34svh stretch below the board leaves the cloud deck open. A section stacks the heading, a caption line (path tab left, view toggle right), the sheet or code panel the tab belongs to, and a one-row board linking to the next section. One view is on screen at a time.

Board rows are three columns: flap label, service and address, count. Sheet entries use a 230px side column for time, state and group name, then a content column. Entries are separated by 40px, a hairline, and another 40px. Nearby surfaces sit 8px apart; a caption sits 18px below its heading and touches its panel, while its button keeps a 14px to 16px gap.

Below 1080px the navigation drops to a second line and addresses stack under service names. Below 720px the bar stops sticking, navigation becomes a 3-column grid (hidden on home, where the board lists the same links), rows put the label on its own line, the route dashes disappear, actions move above the tab so it stays joined to its panel, and side columns collapse into one.

## Elevation & Depth

There are no drop shadows. Depth comes from real distance in the sky, opaque planes in front of it, and tonal steps inside each plane: board, then row flap lower half, then upper half. The bar matches the sky at rest and turns to board ink after 8px of scroll, which gives content an edge to pass under.

Clouds are drawn, not blurred panels. The deck moves forward when a section opens, back on return, rises with cover on apply, sinks on destroy, and lifts slightly with scroll. It draws only while something moves it, then settles on one sharper frame.

### Named Rules
**The Flat Plane Rule.** Separate surfaces by color and gap, never by a drop shadow or by making a reading surface translucent.

## Shapes

Corners are small and scale with the object: tags (4px), navigation links and command keys (5px), buttons and rows (6px), boards, sheets and code panels (10px). A tab rounds only its top corners (10px), and the panel under it squares its top-left corner so the two read as one piece. On Contact only the first route sheet does this. Flap corners are 7% of cell width and only on the outer edge of each half, so the pair reads as one split tile.

The cut is the signature line. Large flaps carry a dark 1px border on each side of the split. Small flaps on board rows drop it because the two-tone halves already show the split and a line would cut the glyph.

Lines elsewhere are 1px solid rules. The dashed 2px line is reserved for connections in the request path. List markers are short 9px by 2px dashes. The only circle is the 9px status dot. The geodesic dome logo is line work and appears once, in the bar.

## Components

### Buttons
- **Shape:** compact rectangle with small corners (6px).
- **Default:** ink fill with light text. Home actions use larger padding (14px 24px) and 18px text.
- **Primary:** yellow fill with ink text.
- **Hover / Focus:** the fill lightens over 0.2s; pressing moves it down 1px. Focus is a 3px ring offset 3px, yellow on sky and ink. On light sheets, contact routes included, the ring is High Sky blue; at night it is yellow.
- **On a night sheet:** the default fill changes to row-flap blue so it stays visible.
- **Command keys:** mono text on row-flap blue, slightly tighter corners (5px). Hover lightens the fill (flap-hover).

### Chips
- **Style:** pale wash, ink text, no border. Tags are static labels with no hover or selected state.

### Cards / Containers
- **Corner Style:** gently rounded (10px).
- **Background:** cloud sheet for documents; board ink for boards and code.
- **Shadow Strategy:** none; see Elevation & Depth.
- **Border:** none outside; hairlines divide entries inside.
- **Internal Padding:** fluid sheet padding; code panels are slightly tighter.
- One sheet holds a whole section and is divided by rules. Contact is the exception: each route is its own sheet.

### Panel Tab
- A label that grows out of the panel below it: the title on the home board, the resource path on a section. It takes the panel's own color, so it turns ink on Skills and whenever a section shows its Terraform source.
- It is a label, not a control: no hover state, and its joined shape keeps it from reading as a button.

### Inputs / Fields
- **Style:** the command line is a mono field with no box, set in the board after a `$ terraform` label. The placeholder names the command whose output is showing.
- **Focus:** yellow caret and the standard ring.
- **Output:** printed under the field as a live status region, green for added and coral for destroyed. Unknown commands get a plain sentence pointing to help.

### Navigation
- Lowercase section names in body type. Hover adds a 16% white wash. The current section is an ink key, which becomes flap blue once the bar itself turns ink.
- The status dot is filled green with "All systems operational", or a hollow coral ring with "Nothing deployed".

### Split Flap
- Two fixed halves and one falling leaf per letter. Each cell passes the letters just before its target, 32ms per half turn, then lands more slowly at 95ms per half. Cells start 38ms apart, left to right.
- Screen readers get the plain text once; the cells are hidden from them. A newer sweep cancels an older one, and slow machines skip ahead.
- Used for the name, section headings, row labels and competition results.

### Board Row
- A full-width link: flap label, service, resource address, count. While pending, the count reads "(known after apply)" and turns into the real count when its flaps land.
- Opening a row carries its flaps into the section heading (0.55s, strong ease-out) while the new page wipes up from the bottom.

### Terraform Source
- Every section except Skills can switch from its sheet to the HCL that declares the same content. Skills is always shown as a policy document. Keywords are blue and strings green on ink.

## Do's and Don'ts

### Do:
- **Do** set both palettes when adding a surface color, under one custom property name.
- **Do** keep sky colors as six-digit hex; the cloud renderer parses them.
- **Do** put anything that overlaps cloud on an opaque board, sheet or tab.
- **Do** size flap cells from their container and derive height and letter size from cell width.
- **Do** give flap text a plain-text equivalent for screen readers.
- **Do** tie motion to a cause: apply, destroy, navigation or scroll. With reduced motion, show the final letters and sky at once and skip view transitions.
- **Do** set the focus color for each surface: yellow on sky and ink, High Sky blue on a light sheet.

### Don't:
- **Don't** add drop shadows or translucent reading panels.
- **Don't** use yellow as decoration or for a second action in the same view.
- **Don't** use green or coral without a state, a count or a declared value behind it.
- **Don't** set paragraphs in flaps or mono; flaps are for names, section labels and short results.
- **Don't** loop motion while the page is idle.
- **Don't** let the Terraform framing add facts or claim that Terraform provisions the site.
