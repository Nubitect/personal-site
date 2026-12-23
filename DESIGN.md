---
name: William Zahradnik Portfolio
description: Split-flap lettering, the dome logo and ink panels over the faint pressure lines of a weather chart, on one deep blue.
colors:
  ground: "#18439f"
  line: "#4670c9"
  ink: "#ffffff"
  soft: "#d0dcf6"
  bar: "#070c18"
  mark: "#4670c9"
  rule: "#2b3857"
  quiet: "#a9b9d8"
  result-flap: "#263556"
  result-flap-top: "#2d3d62"
  dark: "#10182b"
  flap: "#10182b"
  flap-top: "#1a2540"
  flap-line: "#000000"
  on-flap: "#f4f8ff"
  button-hover: "#d9e4f8"
typography:
  display:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontWeight: 800
    fontVariation: "'wdth' 78"
  block:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(34px, 4vw, 50px)"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  contents:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "26px"
    fontWeight: 750
    lineHeight: 1.25
  lead:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(21px, 2vw, 26px)"
    fontWeight: 400
    lineHeight: 1.4
  title:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "26px"
    fontWeight: 650
    lineHeight: 1.25
  item:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "23px"
    fontWeight: 700
    lineHeight: 1.25
  role:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "21px"
    fontWeight: 600
  rail:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1.5
  contact-link:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(19px, 2.4vw, 30px)"
    fontWeight: 700
    lineHeight: 1.25
  tab-compact:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
  joint:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 650
    lineHeight: 1.2
  body:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "18px"
    fontWeight: 400
    lineHeight: 1.6
  footer:
    fontFamily: "Archivo, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
rounded:
  control: "3px"
spacing:
  page-gutter: "clamp(20px, 5vw, 72px)"
  entry: "36px"
  row: "40px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.dark}"
    rounded: "{rounded.control}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.button-hover}"
---

# Design

## Overview

One deep blue page, white text, and dark split-flap letters that turn into place. Still pressure lines, like a weather chart, run behind every view. The dome from the logo is the one picture, on home. The page is quiet on purpose: an earlier version with moving clouds, a Terraform board and boxed panels was too much.

## Colors

- One palette for every visitor. There is no separate day or night version.
- `ground` covers every page. White carries text, and `soft` carries the footer. On the ground, `quiet` carries dates, places and tags.
- Tab bar `bar`, ground `dark`: the bar is darker so the two stay apart when the ground scrolls under it.
- The white Download resume button is the only filled control.

## Typography

- Archivo only, self-hosted. The flaps use weight 800 at 78% width, narrower on phones.
- Flaps are for the name, section headings and competition placements only. The Summary, Roles and Contents headings on home are plain heavy type, so the page does not flicker with turning letters.

## Layout

- Home: the name on one full-width line, the intro, contact links and resume button on the left, and the dome on the right, standing on a full-width dark ground. The ground holds Summary, Roles and Contents, split by thick white rules. The Summary heading shows above the fold. The dome is also the menu: a white dot and an underlined label on each of its five upper joints open the sections, and the panels around a joint light up on hover. Home has no top bar.
- Roles: up to four columns, each under a blue rule. Contents: one ruled row per tab, name left and one line right; the whole row is the link. Contact is not in Contents because its links are at the top.
- Sections: the heading floats in a blue strip, slightly below its center, and never touches the ground. Below it the same dark ground as home runs edge to edge, split by thin rules into rows. Each row has a label or date on the left and content on the right. No side margins of blue, no cards, no tag chips.
- Tab bar: sections on the left, Contact alone at the far right. The open tab has a 3px white line and white text; the others are `quiet`. No filled tab.
- Each section shows a different part of the same pressure chart.

## Motion

- Letters turn once, left to right, when a view opens. On home the dome draws itself once at the same time. The placements in Competitions turn when they scroll into view.
- On scroll, rules draw from the left and text settles upward once. The pressure lines drift slower than the page.
- Back returns to the same spot on the front page.
- The tab bar drops in when a section opens from home and lifts away on return. Between sections it stays put and the line glides to the new tab.
- A new view wipes up over the old one. All of this switches off for visitors who ask for reduced motion.

## Do and don't

- Do keep long text on the ground, off the pressure lines.
- Don't add fake server details such as addresses, regions or status labels.
- Don't add a second accent color, gradients, shadows or rounded cards.
