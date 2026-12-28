# personal-site

Static portfolio: split-flap lettering over the pressure lines of a weather chart. No build step, no dependencies.

- Edit content: `content.js` (the only file you need to touch). Empty fields/lists hide their section. `about` is the front page Summary and `contents` holds one line per tab, so update them when your roles, results or GPA change.
- Background: `contours.svg`, a still image. Each section shows a different part of it (`--at` in `style.css`).
- The dome: drawn once, inline in `index.html`, as the front page picture. `main.js` copies it for the menu in every section, the corner dome and the logo beside the name. `logo.svg` is the same drawing as a separate file; the page does not load it. If the drawing changes, also change the joint positions (`JOINTS` in `main.js`) that carry the section links.
- Fonts: `fonts/` holds Archivo (SIL Open Font License).
- Resume PDF: put it next to `index.html` as `resume.pdf` (or change `resumeUrl`).
- Preview: open `index.html` in a browser, or `python -m http.server` and visit http://localhost:8000.

## Deploy

Any static host works. Upload `index.html`, `style.css`, `main.js`, `content.js`, `contours.svg`, `fonts/`, `papers/` and the resume PDF.

- GitHub Pages: push to a repo, enable Pages on the main branch.
- When you change `index.html`, `style.css` or `main.js`, raise the `?v=` number on all three asset links in `index.html`. Browsers keep old files for 10 minutes, and an old script on a new page breaks the site.
- S3 + CloudFront: `aws s3 sync . s3://<bucket> --exclude ".git/*" --exclude "*.md" --exclude ".impeccable/*"`, then put a CloudFront distribution in front of the bucket.
