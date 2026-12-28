# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: internship recruiters and hiring managers for cloud and security roles, skimming many candidates. Their job is to judge fit and reach the resume, experience and contact details within seconds. Technical peers (engineers, competition teammates) are a secondary audience.

## Product Purpose

William Zahradnik's personal portfolio. It presents experience, cyber competitions, projects, skills, education and contact details. Success is a recruiter opening the resume or getting in touch.

## Positioning

A cybersecurity operations student focused on cloud infrastructure and security, presented plainly enough to judge in seconds.

## Capabilities and Constraints

- Static site: plain HTML, CSS and JavaScript. No build step and no runtime dependencies.
- All site content lives in `content.js`; the owner edits only that file. Empty fields and lists hide their section.
- Sections are separate views, one on screen at a time, addressed by URL hash (`#experience`, `#competitions`, `#projects`, `#skills`, `#education`, `#contact`). Existing hash links keep working.
- Must work on any static host and when `index.html` is opened directly from disk.

## Brand Commitments

- A light cloud and weather theme that stays technical, calm and still. No Terraform or infrastructure-as-code styling, and no realistic clouds (owner's request, December 2026).
- The split-flap letter animation stays.
- The dome logo is the home page picture; the name and small logo appear in the sections only, never at the top of the home page (owner's request).
- The dome is the menu on every page. There is no tab bar (owner's request, December 2026).
- Geodesic dome logo in `logo.svg`.
- Reference sites named by the owner for how dynamic a portfolio can be: Umbra Studio (umbrastudio.world), Juicylads, Louver, Studio HRSE.
- All existing content is kept.

## Evidence on Hand

- Resume PDF: `William_Zahradnik_Resume.pdf`
- Two papers: `papers/aliquippa-risk-assessment.pdf`, `papers/hipaa-infra-proposal.pdf`
- Roles, competition results, certifications, honors and coursework in `content.js`
- No photographs, project screenshots or testimonials exist. Do not fabricate them.

## Product Principles

- Facts first: animation never stands between a recruiter and the resume, a role or an email address.
- Simple beats clever: no decoration that competes with the content, and no invented server details.
- Content stays editable in one file by someone who does not touch the rendering code.
