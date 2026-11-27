---
name: Vellaro Interiors
description: Finish carpentry and interior remodeling, presented as one finished room at dusk.
colors:
  ink: "#0f0e0d"
  ink-2: "#161412"
  ink-3: "#1d1b18"
  ink-4: "#262320"
  footer-black: "#0a0908"
  bone: "#f5f1ea"
  bone-2: "#d8cfc0"
  bone-3: "#a9a094"
  paper: "#f2ede4"
  paper-2: "#e8e1d4"
  charcoal: "#1d1b18"
  charcoal-2: "#4a443d"
  gold: "#c1975c"
  gold-2: "#d9b77f"
  champ: "#fdedc9"
  bronze-ink: "#7a5629"
  line: "rgba(245,241,234,.14)"
  line-dark: "rgba(29,27,24,.16)"
  error: "#f0a08e"
  error-border: "#e0806b"
  success: "#c7e3b6"
typography:
  display:
    fontFamily: "Bodoni Moda, Georgia, Times New Roman, serif"
    fontSize: "clamp(3.2rem, 8.2vw, 7.4rem)"
    fontWeight: 400
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Bodoni Moda, Georgia, Times New Roman, serif"
    fontSize: "clamp(2.4rem, 4.6vw, 4.4rem)"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.015em"
  title:
    fontFamily: "Bodoni Moda, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.9rem, 3vw, 2.8rem)"
    fontWeight: 400
    lineHeight: 1.1
  title-sm:
    fontFamily: "Bodoni Moda, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.25rem, 1.6vw, 1.5rem)"
    fontWeight: 400
    lineHeight: 1.2
  quote:
    fontFamily: "Bodoni Moda, Georgia, Times New Roman, serif"
    fontSize: "clamp(1.5rem, 2.2vw, 2rem)"
    fontWeight: 400
    lineHeight: 1.25
  lead:
    fontFamily: "Jost, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(1.15rem, 0.6vw + 1rem, 1.35rem)"
    fontWeight: 300
    lineHeight: 1.55
  body:
    fontFamily: "Jost, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "clamp(17px, 1.05vw + 12px, 19px)"
    fontWeight: 400
    lineHeight: 1.6
  button:
    fontFamily: "Jost, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1.02rem"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "0.01em"
  label:
    fontFamily: "Jost, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "0.78rem"
    fontWeight: 500
    letterSpacing: "0.2em"
rounded:
  field: "4px"
  media: "6px"
  pill: "99px"
spacing:
  gutter: "clamp(20px, 4vw, 56px)"
  section: "clamp(88px, 11vw, 168px)"
  section-compact: "clamp(80px, 9vw, 140px)"
  head-gap: "clamp(48px, 6vw, 88px)"
  wrap: "1320px"
components:
  button-primary:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.pill}"
    padding: "0 30px"
    height: "58px"
  button-primary-hover:
    backgroundColor: "{colors.gold-2}"
  button-ghost:
    backgroundColor: "rgba(15,14,13,.18)"
    textColor: "{colors.bone}"
    rounded: "{rounded.pill}"
    padding: "0 30px"
    height: "58px"
  button-ghost-hover:
    textColor: "{colors.champ}"
  button-dark:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.bone}"
    rounded: "{rounded.pill}"
    padding: "0 30px"
    height: "58px"
  button-sm:
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "46px"
  input:
    backgroundColor: "{colors.ink-2}"
    textColor: "{colors.bone}"
    rounded: "{rounded.field}"
    padding: "14px 16px"
    height: "54px"
  chip-radio:
    textColor: "{colors.bone}"
    rounded: "{rounded.pill}"
    padding: "0 22px"
    height: "46px"
  chip-radio-checked:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
  form-card:
    backgroundColor: "{colors.ink-3}"
    rounded: "{rounded.media}"
    padding: "clamp(28px, 4vw, 52px)"
  review-card:
    textColor: "{colors.bone}"
    rounded: "{rounded.media}"
    padding: "44px 40px"
  step-marker:
    backgroundColor: "{colors.ink-3}"
    textColor: "{colors.champ}"
    rounded: "{rounded.pill}"
    size: "56px"
  step-marker-done:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
  mobile-bar-quote:
    backgroundColor: "{colors.gold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "50px"
---

# Design System: Vellaro Interiors

## Overview

**Creative North Star: "Cômodo ao Entardecer" (The Room at Dusk)**

The whole site behaves like one finished interior photographed at the last light of the day. Grounds are warm near-black, never blue-black, and every dark surface carries a fine film grain so it reads as a photograph rather than a screen. Light enters through the logo's own metals: bronze for structure and action, champagne for the one phrase in a headline that should glow. Paper sections (warm off-white) open the rhythm between the dark rooms, the way a lit doorway breaks a dim hallway.

Density is low and the pace is slow. Large Bodoni Moda headlines set in roman with a champagne italic phrase carry the voice, Jost carries everything practical. Structure comes from bronze hairlines, not boxes; pill buttons are the only rounded-heavy form. The V monogram appears as a large, faint watermark in a few chosen sections and the footer, never as decoration on every block. Motion is a slow expo ease-out, one orchestrated moment per section, with the CSS 3D room cutaway as the signature.

**Key Characteristics:**
- Warm near-black grounds (ink family) under a 5.5% fractal-noise grain, alternating with paper sections.
- Bronze and champagne from the logo gradient as the only accents.
- Bodoni Moda roman plus champagne italic phrase in every major headline; Jost body at a generous 17 to 19px.
- Bronze 1px hairlines and dashed rules as the structural language.
- Pill buttons, 6px media corners, 4px fields.
- Slow expo ease-out (cubic-bezier(.16,1,.3,1)) for reveals and state changes.

## Colors

A dusk palette: warm blacks, bone and paper neutrals, and two metals lifted from the logo gradient.

### Primary
- **Logo Bronze** (gold): primary buttons, checked radios, completed process markers, hairline accents under captions, nav link underlines, focus-adjacent details, icon tint in contact lists and the mobile bar. On paper sections it appears only as a fill behind ink text, never as text.
- **Lit Bronze** (gold-2): hover state of bronze buttons and the dark-ground focus outline.

### Secondary
- **Champagne** (champ): the italic emphasis phrase in display and headline type on dark grounds, link CTAs, hover color for text links and ghost buttons, step numerals at rest. It is the light in the room; use it on short phrases only.
- **Bronze Ink** (bronze-ink): the paper-section counterpart of champagne and bronze. Italic headline phrases, the "Vellaro" column in the comparison table, check icons, FAQ toggles, the active service rule and focus outlines on paper.

### Neutral
- **Dusk Ink** (ink): page ground, hero, work and contact sections, text on bronze fills.
- **Ink 2 / Ink 3 / Ink 4** (ink-2, ink-3, ink-4): stepped warm surfaces. ink-2 for about and reviews sections and field backgrounds, ink-3 for the form card, process ground and step markers.
- **Footer Black** (footer-black): the deepest ground, used only for the footer.
- **Bone** (bone): primary text on dark. **Bone 2** (bone-2): body paragraphs on dark. **Bone 3** (bone-3): notes, captions, footer meta.
- **Paper** (paper) and **Paper 2** (paper-2): the two light section grounds (services and why on paper; FAQ on paper-2).
- **Charcoal** (charcoal) and **Charcoal 2** (charcoal-2): headline and body text on paper.
- **Hairline** (line) on dark and **Dark Hairline** (line-dark) on paper: every rule, divider and outline.

### Status
- **Error** (error) for messages and **Error Border** (error-border) for invalid fields; **Success** (success) for the sent confirmation. Form-only.

### Named Rules
**The Two Metals Rule.** Bronze and champagne are the only hues. Bronze acts (fills, rules, markers), champagne glows (one italic phrase, link CTAs). No third accent color enters the system.

**The Ink Swap Rule.** On paper grounds, champagne and bronze text become bronze ink (#7a5629). Bronze (#c1975c) never appears as text on paper; it fails contrast there.

**The Grain Rule.** Every dark ground carries the fixed film grain overlay (fractal noise, opacity .055). Flat digital black is off-world.

## Typography

**Display Font:** Bodoni Moda (with Georgia, Times New Roman), self-hosted variable 400 to 600, roman and italic
**Body Font:** Jost (with system-ui, -apple-system, Segoe UI), self-hosted variable 300 to 600

**Character:** A high-contrast didone at regular weight, set large and tightly tracked, paired with a quiet geometric sans. The serif speaks, the sans informs.

### Hierarchy
- **Display** (400, clamp(3.2rem, 8.2vw, 7.4rem), 0.98, -0.02em): the hero headline only, max 12ch, italic champagne on the closing phrase.
- **Headline** (400, clamp(2.4rem, 4.6vw, 4.4rem), 1.04, -0.015em): every section H2, with an optional italic emphasis phrase.
- **Title** (400, clamp(1.9rem, 3vw, 2.8rem), 1.1): process step headings. Service names run a step down (clamp(1.6rem, 2.4vw, 2.2rem)); form title, how-it-works and areas titles sit at 1.45 to 2.2rem.
- **Title Small** (400, clamp(1.25rem, 1.6vw, 1.5rem)): FAQ questions and comparison row headers on paper.
- **Quote** (italic 400, clamp(1.5rem, 2.2vw, 2rem), 1.25): review card quotation.
- **Lead** (Jost 300, clamp(1.15rem, 0.6vw + 1rem, 1.35rem), 1.55): hero sub (max 38ch) and section leads.
- **Body** (Jost 400, clamp(17px, 1.05vw + 12px, 19px), 1.6): all running text, measures held at 42 to 60ch.
- **Button** (Jost 500, 1.02rem, 0.01em): buttons and the mobile bar.
- **Label** (Jost 500, 0.78rem, 0.2em, uppercase): footer column headings (bronze), the vertical scroll cue, comparison table header (0.8rem, 0.16em). Labels are headings or table headers in their own right, never a line above a heading.

### Named Rules
**The Roman and Italic Rule.** Headlines are Bodoni roman with at most one italic phrase, colored champagne on dark and bronze ink on paper. The italic carries the emotional word ("quiet care", "respects", "final walkthrough"); never italicize a whole headline.

**The Regular Weight Rule.** Bodoni Moda runs at 400. Weight is never used for hierarchy in the serif; size and italic do that work.

**The No Eyebrow Rule.** No small label, kicker or overline sits above a heading. The headline opens the section on its own.

## Layout

Content sits in a 1320px wrap with a fluid gutter (clamp(20px, 4vw, 56px)). Sections breathe with clamp(88px, 11vw, 168px) vertical padding (reviews and FAQ use the compact clamp(80px, 9vw, 140px)), and section heads keep a 760px max with clamp(48px, 6vw, 88px) below. Compositions are asymmetric two-column grids (1.05fr/1fr, 1.1fr/1fr, 1.2fr/1fr, 1.25fr/1fr, 1/1.4fr) rather than equal cards. The work gallery is a 12-column mosaic of mixed spans. Section grounds alternate dark and paper: hero (ink), about (ink-2), services (paper), work (ink), process (radial ink-3), reviews (ink-2), why (paper), FAQ (paper-2), contact (ink), footer (footer-black).

Breakpoints: at 1100px the nav collapses to logo plus menu toggle and the process stage stacks above the steps as a sticky band; at 860px every two-column grid becomes one column, the services preview photo moves inline into the active item, the gallery drops to two columns, and the fixed mobile quick bar appears; at 520px hero buttons go full width and the 3D scene scales to 0.6.

The mobile quick bar is a fixed bottom grid (1fr 1fr 1.4fr) of Call, Text and Get a quote pills over a 96% ink ground with a hairline top and safe-area padding; the body reserves 76px for it.

## Elevation & Depth

Depth comes from light and tone, not stacked cards. The surfaces are flat and separated by hairlines and ground steps (ink to ink-4). Shadows are soft, long and negative-spread, standing in for the low sun of the dusk scene: they sit under a primary button or a photo, never as outlines. Photography carries depth through dark veils (left and bottom gradients in the hero, a bottom gradient under gallery captions). The process section is the one true 3D space: a CSS perspective room with its own soft floor shadow.

### Shadow Vocabulary
- **Button lift** (`box-shadow: 0 14px 28px -14px rgba(0,0,0,.65)`): bronze primary buttons only.
- **Photo drop** (`box-shadow: 0 30px 60px -30px rgba(29,27,24,.45)`): the sticky services preview on paper.
- **Field focus halo** (`box-shadow: 0 0 0 3px rgba(193,151,92,.28)`): inputs on focus, with a bronze border.
- **Under-cabinet light** (`box-shadow: 0 22px 30px -10px rgba(253,226,170,.6)` on the upper cabinets, plus a 3px #fde9c0 strip with 2px radius, inset 6px each side at bottom -3px): the light inside the 3D room, final step only.

### Named Rules
**The Dusk Light Rule.** Shadows are diffuse and fall downward. No hard offset shadows, no glows around text, no glass cards; the nav's 14px backdrop blur on scroll is the only frosted surface.

## Shapes

Three radii only: 99px pills for every button, chip, radio, social circle, step marker and mobile bar action; 6px for photographs, the form card, review card and map; 4px for fields and small 3D labels. Everything else is square and defined by 1px rules: bronze hairlines under captions and figcaptions (22 to 28px long), full-width hairline dividers in lists, accordions and tables, dashed vertical rails in the process timeline, and dashed bronze circles for pending steps. Dots between facts are 5px bronze circles.

## Components

### Buttons
Quiet, wide, confident pills.
- **Shape:** fully rounded pill (99px), 58px tall, 30px side padding, 12px gap to a trailing 20px arrow icon that slides 4px right on hover.
- **Primary:** bronze fill with ink text and the button lift shadow; hover to lit bronze.
- **Ghost:** bone text over an 18% ink veil with a 42% bone hairline; hover turns border and text champagne and deepens the veil. Used beside primary on photography and in the nav ("Text Us").
- **Dark:** charcoal fill with bone text for paper grounds; hover to black.
- **Small:** 46px tall, 22px padding, 0.95rem.
- **Press:** scale(.98). All transitions .35s on the expo ease.
- **Link CTA:** champagne text with a 60% bronze underline rule 6px below; the gap to its arrow widens on hover.

### Chips
- **Radio pills:** 46px pills with a 28% bone hairline; checked fills bronze with ink text at 500.
- **Area tags:** 0.88rem bone-2 text in hairline pills, 6px by 14px.

### Cards / Containers
- **Form card:** ink-3 ground, hairline border, 6px radius, clamp(28px, 4vw, 52px) padding.
- **Review card:** 45% bronze hairline border, 6px radius, a faint bronze gradient wash from the top left, 44px by 40px padding.
- **Facts line:** a row of short facts between hairline rules above and below (18px block padding, 0.98rem bone-2), separated by 5px bronze dots. Below 520px it stacks into a column with 6px gaps and no dot separators.
- **Captions on photos:** an 80% ink plate with a bronze top rule (about), or a bronze 22px lead-in hairline over a bottom veil (gallery).

### Inputs / Fields
- **Style:** ink-2 ground, 24% bone hairline, 4px radius, 54px min height, 14px by 16px padding, bronze caret. Select arrows are drawn in bronze. Labels in Jost 500 bone; optional markers in Jost 300 bone-3.
- **Hover:** hairline lifts to 42% bone.
- **Focus:** bronze border plus the field focus halo.
- **Error:** error border on the field and an error-colored message below.

### Navigation
Fixed, three-column grid (links, centered logo, phone and Text Us pill) at 96px tall over the hero with a hairline bottom. On scroll it shrinks to 76px and takes a 90% ink ground with a 14px blur. Links are Jost 1rem bone with a bronze underline that draws from the left on hover and for the current section. Below 1100px a 48px hairline pill toggles a menu of Bodoni 1.8rem links separated by hairlines.

### Service Accordion
A hairline list of Bodoni service names on paper. The active item turns charcoal, slides 10px right, reveals its description and extends a bronze-ink rule from 22px to 44px; a sticky 4:5 photo beside it crossfades to match.

### Process Room (signature)
A CSS 3D cutaway room (back wall, left wall, plank floor, window, door) at rotateX(-16deg) that assembles as the visitor scrolls five steps: measure (dashed bronze dimension lines), protect (floor boards and plastic sheeting), build (cabinets and counter), trim and paint (walls turn warm cream, crown and base appear, cabinets go deep green with bronze pulls), walkthrough (an under-cabinet light strip switches on beneath the upper cabinets, the floor warms and a champagne glow fills the back wall). Steps sit on a dashed vertical rail; markers are 56px circles, dashed bronze with champagne numerals while pending, solid bronze with ink numerals when active or done. Inactive step text dims. A caption with a bronze lead-in hairline names the current step.

### Watermark
The V monogram SVG at large scale, bleeding off an edge, purely decorative (aria-hidden): white at 3.5% in about, bronze at 9% on paper in why, white at 4% in the footer.

### Mobile Quick Bar
Three pills (Call, Text, Get a quote) fixed to the bottom below 860px; Call and Text are hairline pills with bronze icons, Get a quote is a bronze fill.

## Do's and Don'ts

### Do:
- **Do** set every major headline in Bodoni Moda 400 roman with at most one italic phrase in champagne (#fdedc9) on dark or bronze ink (#7a5629) on paper.
- **Do** keep the film grain overlay on all dark grounds and alternate dark sections with paper (#f2ede4, #e8e1d4) to pace the page.
- **Do** build structure from 1px hairlines (rgba(245,241,234,.14) on dark, rgba(29,27,24,.16) on paper) and short bronze lead-in rules.
- **Do** use pill buttons (99px) for every action, bronze fill for the primary and a hairline ghost beside it.
- **Do** ease state changes and reveals with cubic-bezier(.16,1,.3,1) at .35s for controls and 1.1s for section reveals, and collapse them under reduced motion.
- **Do** use the V monogram as a large faint watermark in a few sections and the footer only.
- **Do** keep touch targets at 46px or more and body text at 17px or more for the older audience.

### Don't:
- **Don't** place eyebrow labels, kickers or overlines above headings.
- **Don't** set bronze #c1975c as text on paper grounds; switch to bronze ink.
- **Don't** introduce a third accent hue, cool grays or blue-black grounds.
- **Don't** use hard offset shadows, glassmorphism cards or glowing text.
- **Don't** bold the Bodoni or italicize a whole headline.
- **Don't** line services up as a row of equal cards; use the hairline accordion and asymmetric grids.
