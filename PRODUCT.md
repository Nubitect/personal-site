# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: internship recruiters and hiring managers for cloud and security roles, skimming many candidates. Their job is to judge fit and reach the resume, experience and contact details within seconds. Technical peers (engineers, competition teammates) are a secondary audience.

## Product Purpose

William Zahradnik's personal portfolio. It presents experience, cyber competitions, projects, skills, education and contact details. Success is a recruiter downloading the resume or getting in touch.

## Positioning

A cybersecurity operations student whose site is itself organised like the thing he works on: cloud infrastructure, declared as code.

## Capabilities and Constraints

- Static site: plain HTML, CSS and JavaScript. No build step and no runtime dependencies.
- All site content lives in `content.js`; the owner edits only that file. Empty fields and lists hide their section.
- Sections are separate views, one on screen at a time, addressed by URL hash (`#experience`, `#competitions`, `#projects`, `#skills`, `#education`, `#contact`). Existing hash links keep working.
- Must work on any static host and when `index.html` is opened directly from disk.
- The site is not actually provisioned by Terraform; Terraform ideas are presentation, and must not be stated as a claim about hosting.

## Brand Commitments

- Cloud infrastructure is the governing theme, extended with infrastructure-as-code ideas such as Terraform (owner's request).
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
- The infrastructure metaphor organises real content; it never adds invented facts.
- Content stays editable in one file by someone who does not touch the rendering code.
