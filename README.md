# personal-site

Static portfolio built as a split-flap departures board above the clouds, with every section declared as a Terraform resource. No build step, no dependencies.

- Edit content: `content.js` (the only file you need to touch). Empty fields/lists hide their section, and the board counts and Terraform views follow.
- Sky: `sky.js` draws the clouds in WebGL, only while something moves. Without WebGL or graphics hardware a plain gradient shows.
- Fonts: `fonts/` holds Archivo and B612 Mono (both SIL Open Font License).
- Resume PDF: put it next to `index.html` as `resume.pdf` (or change `resumeUrl`).
- Preview: open `index.html` in a browser, or `python -m http.server` and visit http://localhost:8000.

## Deploy

Any static host works. Upload `index.html`, `style.css`, `main.js`, `sky.js`, `content.js`, `fonts/`, `papers/`, `logo.svg` and the resume PDF.

- GitHub Pages: push to a repo, enable Pages on the main branch.
- When you change `index.html`, `style.css`, `sky.js` or `main.js`, raise the `?v=` number on all four asset links in `index.html`. Browsers keep old files for 10 minutes, and an old script on a new page breaks the site.
- S3 + CloudFront (fits the theme): `aws s3 sync . s3://<bucket> --exclude ".git/*" --exclude "*.md" --exclude ".impeccable/*"`, then put a CloudFront distribution in front of the bucket.
