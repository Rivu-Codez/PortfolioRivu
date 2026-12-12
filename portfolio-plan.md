# Rivu Ghosh – Portfolio Website: Plan & Codex Brief

This file is the agreed plan from the design interview. Give Codex the **Goal** (section 1) with `/goal`, then give it the **full brief** (sections 2–10) as context. Section 11 lists the facts that are still open.

---

## 1. Goal (paste this into `/goal`)

> Build and deploy a personal portfolio website for Rivu Ghosh, a first-year B.Tech CSE (AI-ML) student aiming for Machine Learning roles. It uses React + Vite (plain JavaScript) and Framer Motion, is hosted on GitHub Pages, has a jet-black / deep-purple / electric-cyan theme, and has an interactive hero (centred portrait with five orbiting bubbles) followed by About, Education, Skills, Projects and Contact sections. All text lives in a single `src/content.js` file so a beginner can edit the site without touching component code. The goal is complete when every item in the Definition of Done (section 10) passes.

---

## 2. Audience and purpose

- **Primary:** recruiters and interviewers (internships and jobs).
- **Secondary:** peers/open-source community, and hackathon or college judges.
- A visitor should understand within about 10 seconds who Rivu is and what he can build, and be able to reach his GitHub, LinkedIn or email in one click.
- Tone of all copy: confident but modest and honest. He is a first-year student learning in public. No inflated claims, no fake skill percentages, no invented achievements.

---

## 3. Visual design

**Mood:** bold and creative, with animation.

**Colour roles (use CSS variables so they are easy to change):**

| Role | Colour | Used for |
|---|---|---|
| Background | Jet black (`#050505`-ish) | Page background |
| Surface / glow | Deep purple (`#2a0a4a`-ish range) | Card surfaces, gradients, the glow behind the portrait |
| Interactive accent | Electric cyan (`#00e5ff`-ish) | Links, buttons, orbit bubbles, hover states **only** |
| Text | Near-white / soft grey | Body and headings |

Cyan stays rare so it always signals "you can interact with this". Check text contrast meets WCAG AA.

**Typography:** one bold display font for the name and headings, one clean readable font for body text (load from Google Fonts or self-host; keep it to two families).

**Motion:**
- Hero: orbit animation and hover/tap interactions.
- Rest of the page: tasteful scroll-triggered fade/slide-in for sections, and a small lift on project cards when hovered.
- **Respect `prefers-reduced-motion`:** when set, turn off the orbit movement and scroll animations (show everything statically).
- No heavy effects (no custom cursor, no parallax, no page transitions).

---

## 3A. Design polish rules (from "17 Design Polish Tips")

Apply all 17 before publishing. Where a tip was ambiguous, the interpretation used is marked *(interpreted)*.

| # | Tip | How to apply on this site |
|---|---|---|
| 1 | Fewer alignment lines | Use as few left/centre alignment edges as possible. Hero name, tagline and section headings share one left edge; the portrait and orbit share one centre line. Avoid elements that sit a few pixels off the main edges. |
| 2 | Meta tags + preview image | Add title, meta description, Open Graph and Twitter-card tags, and a **1200×630 preview image** (`public/images/og-preview.png`) so the link looks good when shared on LinkedIn, WhatsApp, etc. `og:image` must be an absolute URL on the live GitHub Pages address. |
| 3 | 24 fps or more | All animation must run smoothly (24 fps minimum, 60 ideal). Animate only `transform` and `opacity`; do not animate blur, large shadows or layout properties. Check performance with CPU throttling in browser dev tools and simplify the glow or orbit if it drops. |
| 4 | All shades the same hue | Every purple shade (surfaces, glows, borders) uses the **same hue** and differs only in lightness and saturation. "Black" and grey neutrals are tinted very slightly toward that purple hue instead of being pure grey. Cyan is the one deliberate accent hue; introduce no other hues. |
| 5 | Buttons on one line | Button labels never wrap (`white-space: nowrap`). On narrow screens the buttons stack vertically, but each label stays on one line. |
| 6 | Eased gradients | Glows and background gradients use several eased colour stops (not just two) so they fade smoothly with no visible banding or hard edge, especially the glow behind the portrait. |
| 7 | Slashed zeros in code | Any monospace text (tech tags, code-style details) uses a font that supports slashed zeros (for example JetBrains Mono) with `font-feature-settings: "zero"`. |
| 8 | Fade overlaps as a group | When overlapping elements fade in or out together (bubble preview cards, section content, project cards), apply the opacity to the **parent wrapper**, not to each child, so overlaps do not show through. |
| 9 | Highlights stick out *(interpreted)* | Highlight states must be clearly visible against the dark background: define a custom `::selection` colour (cyan or purple with light text) and make hover/active highlights obviously stronger than the resting state. |
| 10 | Use my design system *(interpreted)* | This tip refers to Claude's own design-system feature. For Codex, treat section 3 as the project's design system: define colours, fonts, spacing, radius and shadow values once as CSS variables (design tokens) and use only those throughout. No hard-coded one-off values. |
| 11 | Keep the focus ring | Never remove keyboard focus outlines. Style a clear cyan focus ring on all links, buttons and orbit bubbles. |
| 12 | Nothing scrolls sideways | No horizontal scrolling at any width. Do not hide the problem with `overflow-x: hidden`; fix the cause. The orbit, glow and cards must fit inside narrow phone screens. Wide content scrolls inside its own container. |
| 13 | No thin small text | Body text at least 16px; the smallest text (tags, captions) at least 14px. No light or thin font weights on the dark background (weight 400 minimum for body). |
| 14 | Urgency in words *(interpreted)* | Important calls to action and statuses are said in plain words, not conveyed by colour alone. Contact buttons use direct action wording ("Email me", "View on GitHub"), and a project that is unfinished says so in words. |
| 15 | Full screens in svh | The hero fills the screen with `100svh` (small viewport height), not `100vh`, so it is not cut off by mobile browser toolbars. |
| 16 | Tint shadows on color | Shadows and glows are tinted with the purple hue (or cyan for interactive elements), never plain black or grey. |
| 17 | Hang the quote marks *(interpreted)* | Use proper curly quotes (“ ”, ’) in all copy. Any quoted text (pull-quote, testimonial, tagline in quotes) uses hanging punctuation so the opening quote mark sits outside the text edge and the text lines up (`hanging-punctuation` where supported, otherwise a small negative text-indent). |

---

## 4. Page structure

Top navigation (sticky, minimal): links to About, Education, Skills, Projects, Contact. **No resume button for now** (resume is not ready; see section 11).

### 4.1 Hero (first screen)

Layout:
- **Name "Rivu Ghosh"** in large type at the **top left**.
- **Tagline directly below it:** *"First-year CSE (AI-ML) student building toward machine learning."*
- **Portrait photo in the centre of the screen**, cropped to a circle with a purple/cyan glow.
- **Five bubbles orbit the portrait:** Education, Skills, Projects, Contact, Interests.
- A small hint, *"Hover or tap the bubbles"*, which fades out after the visitor's first interaction.

Bubble behaviour:
- **Desktop:** hovering a bubble opens a short preview card near it. The card has a "See more" link that smooth-scrolls to the matching section (Interests has no section, so it has no link).
- **Mobile / touch:** tapping a bubble toggles its card; tapping elsewhere closes it. Use a smaller orbit radius so everything fits on a phone screen.
- **Keyboard and screen readers:** bubbles are focusable buttons with labels; Enter/Space opens the card; Esc closes it.
- Orbit pauses while a card is open.

Bubble card contents (all text comes from `content.js`):

| Bubble | Preview card shows |
|---|---|
| Education | B.Tech CSE (AI-ML), 1st year |
| Skills | Python (NumPy, Matplotlib), C, Git; GDScript (learning) |
| Projects | The three project names |
| Contact | GitHub, LinkedIn, Email me |
| Interests | Football fan |

### 4.2 About
Short bio (draft in section 6), optionally beside a smaller version of the photo.

### 4.3 Education
Shows **B.Tech CSE (AI-ML), 1st year.** Rivu has chosen to publish only this (no college name, graduation year or school details). Keep the layout so more entries (college, activities, certificates) can be added later just by adding items to the content file.

### 4.4 Skills
Grouped honestly, **no percentage bars or star ratings:**
- **Comfortable / working with:** Python (NumPy, Matplotlib), C, Git
- **Learning:** GDScript (preliminary)

### 4.5 Projects
Three cards, each with: project name, short description, language/tech tags, and a **GitHub link**. Each card also has an **optional screenshot slot**: if an image is provided it is shown, otherwise a clean styled placeholder is shown. Cards lift slightly on hover.

| Project | Language | Description (from his GitHub) | Repo |
|---|---|---|---|
| STEM-Coding-Website | JavaScript | A gamified e-learning platform website for STEM-based education, designed for middle school students (Class 5–8) to help them visualize everyday concepts and understand them properly. | https://github.com/Rivu-Codez/STEM-Coding-Website |
| Snake-Game-In-C | C | A Snake game made in the C programming language. | https://github.com/Rivu-Codez/Snake-Game-In-C |
| FIFA-Probability | Python | Simulating the 2026 FIFA World Cup in Python using a custom mathematical model, evaluating predicted tournament progression against real-world performance. | https://github.com/Rivu-Codez/FIFA-Probability |

Description wording may be lightly tidied for grammar, but must not claim anything beyond what is stated above.

### 4.6 Contact
Three buttons:
- **GitHub:** https://github.com/Rivu-Codez
- **LinkedIn:** https://www.linkedin.com/in/rivu-ghosh-abc2026/
- **Email me:** a button that opens the visitor's mail app (`mailto:`). **Do not print the address as plain text in the HTML.** Assemble it in JavaScript at click/render time (for example from two or three string pieces) so basic scrapers cannot read it. The address is `rivughosh2021@gmail.com`; keep its parts in `content.js`.

Footer: a one-line copyright with his name and the year.

---

## 5. Skills list (for the content file)

- Python (with NumPy and Matplotlib)
- C
- Git
- GDScript (preliminary, learning)

---

## 6. Draft bio (goes in `content.js`)

> Hi, I'm Rivu Ghosh, a first-year B.Tech CSE (AI-ML) student working toward a career in machine learning. I learn by building, and my projects so far are STEM-Coding-Website, Snake-Game-In-C and FIFA-Probability. I work in Python with NumPy and Matplotlib for numerical work and visualisation, in C, and with Git, and I'm exploring game development with GDScript. I'm also a football fan.

Note: the NumPy/Matplotlib sentence is deliberately generic. Replace it with specifics (what each tool was used for in his projects) once Rivu supplies them. Do not invent details.

---

## 7. Technical requirements

- **Stack:** React with **Vite**, **plain JavaScript** (not TypeScript), **Framer Motion** for animation. No Next.js. No other heavy dependencies unless clearly needed.
- **Hosting:** GitHub Pages at the free address (no custom domain yet).
  - Configure Vite's `base` correctly. If the repo is named `Rivu-Codez.github.io`, use `base: '/'`; otherwise use `base: '/<repo-name>/'`.
  - Set up deployment with a GitHub Actions workflow that builds and publishes on every push to `main`, and explain the one-time GitHub setting needed (Settings → Pages → Source: GitHub Actions).
  - Make sure refreshing or deep-linking does not 404 (use anchor/hash navigation within a single page, no client-side router needed).
- **Responsive:** works from about 360 px phone width to large desktop. Test the hero orbit on small screens.
- **Performance:** optimise the portrait (WebP, roughly 200 KB or less, sensible dimensions). Lazy-load below-the-fold images. No tracking scripts or ads.
- **Accessibility:** semantic HTML, alt text on images, visible focus states, keyboard-operable bubbles, `prefers-reduced-motion` respected, sufficient colour contrast.
- **SEO basics:** page title ("Rivu Ghosh – Portfolio" or similar), meta description, Open Graph and Twitter-card tags, favicon, and a social preview image (see section 3A, rule 2).

---

## 8. Maintainability (very important)

Rivu is a first-year student and must be able to edit this site later on his own. So:

1. **One content file.** All text and links (name, tagline, bio, education, skills, project list, contact info, bubble card text) live in `src/content.js` as simple, clearly commented data. Adding a fourth project should mean adding one block to a list.
2. **Colours and fonts in one place** (CSS variables at the top of a single stylesheet), with comments.
3. **Small, single-purpose components** with plain names (`Hero`, `OrbitBubbles`, `About`, `Education`, `Skills`, `Projects`, `Contact`, `Footer`) and short plain-language comments explaining what each part does and which values are safe to change.
4. **No clever abstractions.** Prefer readable, slightly repetitive code over compact tricks.
5. **Photo and project screenshots in `public/images/`**, referenced by file name from `content.js`. Replacing the photo should mean replacing one file.
6. **A `README.md` titled "How to edit this site"** covering, step by step with examples: running the site locally, changing the bio, adding a project, swapping the photo, changing colours, adding a screenshot to a project card, and how to publish changes (commit and push, then the site updates).

---

## 9. Suggested file layout

```
portfolio/
  public/images/            # portrait + project screenshots
  src/
    content.js              # ALL text and links live here
    styles.css              # colour variables, fonts, global styles
    App.jsx
    components/
      Hero.jsx
      OrbitBubbles.jsx
      About.jsx
      Education.jsx
      Skills.jsx
      Projects.jsx
      Contact.jsx
      Footer.jsx
  index.html
  vite.config.js
  .github/workflows/deploy.yml
  README.md                 # "How to edit this site"
```

---

## 10. Definition of Done (checklist)

- [ ] Site builds with no errors or warnings and runs locally with `npm run dev`.
- [ ] Hero matches section 4.1: name top left, tagline below, portrait centred with glow, five orbiting bubbles, fading hint.
- [ ] Hover (desktop) and tap (mobile) both open bubble cards; "See more" scrolls to the right section; keyboard and Esc work.
- [ ] Sections appear in order: About, Education, Skills, Projects, Contact, with the exact content in section 4 (nothing invented).
- [ ] Three project cards with correct names, descriptions, tags and working GitHub links; screenshot slots fall back to a placeholder.
- [ ] GitHub and LinkedIn links work; "Email me" opens a mail draft to the right address; the address does not appear as plain text in the page source.
- [ ] Colour roles followed (cyan only for interactive elements); contrast is readable.
- [ ] `prefers-reduced-motion` disables orbit movement and scroll animations.
- [ ] Looks and works correctly at about 360 px, tablet, and desktop widths.
- [ ] Every piece of text is editable from `src/content.js`; the README "How to edit this site" exists and covers the tasks listed in section 8.
- [ ] Deployed to GitHub Pages via GitHub Actions, and the live URL loads correctly (no blank page or broken asset paths).
- [ ] All 17 polish rules in section 3A are applied (checked one by one in the final report).
- [ ] No horizontal scrolling at any width; hero uses `100svh`; focus rings visible on every interactive element.
- [ ] Animations stay smooth under CPU throttling; only `transform` and `opacity` are animated.
- [ ] Sharing the live link shows the correct title, description and preview image.
- [ ] All purple shades share one hue; shadows and glows are tinted; body text is at least 16px and never thin.

---

## 11. Open items (to fill in later – do not guess)

1. **Photo:** Rivu has a photo; place it at `public/images/portrait.webp` (or give Codex the file). Until then, use a neutral placeholder circle.
2. **Resume:** not ready. Leave out the nav button. When a PDF exists, put it in `public/` and add the button back.
3. **NumPy/Matplotlib specifics for the bio:** to be supplied by Rivu (what he used each tool for).
4. **Project screenshots / charts:** optional; add later by dropping image files into `public/images/` and naming them in `content.js`.
5. **Education details beyond "1st year"**, plus any activities, certificates or hackathons: to be added later if he chooses.
6. **Custom domain:** not planned yet; can be added later without rebuilding.
7. **Interests bubble:** currently just "Football fan". A favourite club or team can be added later.
8. **Social preview image (1200×630):** Codex can generate a simple one in the site's style (dark background, name, tagline). Rivu can replace it later with a screenshot of the hero.

---

## 12. Instructions to Codex on how to work

- Work in small steps: scaffold → content file → hero and orbit → sections → styling and motion → accessibility and responsiveness → deployment → README.
- After each step, run the build and fix errors before moving on.
- If any requirement is unclear or a needed fact is missing, use a clearly marked placeholder and list it at the end. Never invent facts, achievements, or links.
- At the end, report which Definition of Done items pass, which could not be verified, and exactly what Rivu must do himself (add photo, enable Pages, etc.).
