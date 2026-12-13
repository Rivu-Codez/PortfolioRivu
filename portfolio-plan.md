# Rivu Ghosh – Portfolio Website: Plan & Codex Brief

This file is the agreed plan from the design interview. Give Codex the **Goal** (section 1) with `/goal`, then give it the **full brief** (sections 2–10) as context. Section 11 lists the facts that are still open.

---

## 1. Goal (paste this into `/goal`)

> Build and deploy a personal portfolio website for Rivu Ghosh, a first-year B.Tech CSE (AI-ML) student aiming for Machine Learning roles. It uses React + Vite (plain JavaScript) and Framer Motion, is hosted on GitHub Pages, and has a black-and-white editorial look with a lime accent. The full-screen portrait hero is followed by About, Education, Skills, Projects and Contact sections. All text lives in a single `src/content.js` file so a beginner can edit the site without touching component code. The goal is complete when every item in the Definition of Done (section 10) passes.

---

## 2. Audience and purpose

- **Primary:** recruiters and interviewers (internships and jobs).
- **Secondary:** peers/open-source community, and hackathon or college judges.
- A visitor should understand within about 10 seconds who Rivu is and what he can build, and be able to reach his GitHub, LinkedIn or email in one click.
- Tone of all copy: confident but modest and honest. He is a first-year student learning in public. No inflated claims, no fake skill percentages, no invented achievements.

---

## 3. Visual design

**Mood:** bold, cinematic and editorial, with restrained motion.

**Colour roles (use CSS variables so they are easy to change):**

| Role | Colour | Used for |
|---|---|---|
| Background | Near-black (`#050505`) | Page background and hero |
| Text | Near-white / soft grey | Body and headings |
| Accent | Lime (`#b8ff2c`) | Primary action and selected visual details |

The site intentionally uses no purple or cyan. Lime is used sparingly against the black-and-white foundation. Check text contrast meets WCAG AA.

**Typography:** one bold display font for the name and headings, one clean readable font for body text (load from Google Fonts or self-host; keep it to two families).

**Motion:**
- Hero: a restrained portrait fade-in.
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
- **Name "Rivu Ghosh"** in large display type over the hero image.
- **Tagline directly below it:** *"First-year CSE (AI-ML) student building toward machine learning."*
- **Portrait photo** fills the viewport as a monochrome background image, with a dark overlay for legibility.
- A lime primary action links to the Projects section.
- The lower-right status reads *"01 / 05 Machine learning in progress"*.

### 4.2 About
The About section uses three short paragraphs:

> I’m Rivu Ghosh, a first-year B.Tech Computer Science and Engineering student specialising in Artificial Intelligence and Machine Learning. My goal is a career in machine learning, and I build projects to develop the skills it requires.

> My work so far spans three areas. STEM-Coding-Website is a gamified e-learning platform that helps middle school students in Classes 5 to 8 visualise everyday STEM concepts. Snake-Game-In-C is a Snake game written in C. FIFA-Probability simulates the 2026 FIFA World Cup in Python using a custom mathematical model and compares predicted tournament progression with real-world performance. For that project I used Pandas to clean the data, and I use NumPy and Matplotlib for numerical work and visualisation.

> Outside of technology, I am a football fan and a supporter of FC Barcelona.

### 4.3 Education
Shows **B.TECH CSE (AI-ML), 1ST YEAR** at **SRM Institute of Science and Technology, Ramapuram, Chennai**, followed by:

> I am pursuing a B.Tech in Computer Science and Engineering with a specialisation in Artificial Intelligence and Machine Learning at SRM Institute of Science and Technology, Ramapuram campus, Chennai. Currently in my first year, I am building a strong foundation in programming, mathematics and the sciences, with coursework in Programming for Problem Solving using C, Python-based computational work and Physics. Alongside my classes, I turn what I learn into projects, from a Snake game in C to a World Cup simulation in Python. My focus is on building the skills needed for a career in machine learning.

Expected graduation: 2030.

### 4.4 Skills
Grouped honestly, **no percentage bars or star ratings:**
- **Working with:** Python (NumPy, Pandas, Matplotlib), C programming, Git version control and workflow management
- **Learning:** Scikit-learn and PyTorch, Mathematics for machine learning, GDScript (game development fundamentals)

### 4.5 Projects
Three text-led cards, each with a project name, short description, language/technology tags where relevant, and a **GitHub link**. The current site does not display screenshot sections or image placeholders. Cards lift slightly on hover.

| Project | Language | Description (from his GitHub) | Repo |
|---|---|---|---|
| STEM-Coding-Website | JavaScript | A gamified e-learning platform website for STEM-based education, designed for middle school students (Class 5–8) to help them visualize everyday concepts and understand them properly. | https://github.com/Rivu-Codez/STEM-Coding-Website |
| Snake-Game-In-C | C | A Snake game made in the C programming language. | https://github.com/Rivu-Codez/Snake-Game-In-C |
| FIFA-Probability | Python | Simulating the 2026 FIFA World Cup in Python using a custom mathematical model, evaluating predicted tournament progression against real-world performance. | https://github.com/Rivu-Codez/FIFA-Probability |

Description wording may be lightly tidied for grammar, but must not claim anything beyond what is stated above.

### 4.6 Contact
Intro text:

> I am looking for internship opportunities and hackathon teams to join. If you have a role, a project or a team that could use a motivated machine learning student, I would be glad to hear from you.

Three buttons:
- **GitHub:** https://github.com/Rivu-Codez
- **LinkedIn:** https://www.linkedin.com/in/rivu-ghosh-abc2026/
- **Email me:** a button that opens the visitor's mail app (`mailto:`). **Do not print the address as plain text in the HTML.** Assemble it in JavaScript at click/render time (for example from two or three string pieces) so basic scrapers cannot read it. The address is `rivughosh2021@gmail.com`; keep its parts in `content.js`.

Footer: a one-line copyright with his name and the year.

---

## 5. Skills list (for the content file)

- **Working with**
  - Python (NumPy, Pandas, Matplotlib)
  - C programming
  - Git version control and workflow management
- **Learning**
  - Scikit-learn and PyTorch
  - Mathematics for machine learning
  - GDScript (game development fundamentals)

---

## 6. Draft bio (goes in `content.js`)

> I’m Rivu Ghosh, a first-year B.Tech Computer Science and Engineering student specialising in Artificial Intelligence and Machine Learning. My goal is a career in machine learning, and I build projects to develop the skills it requires.
>
> My work so far spans three areas. STEM-Coding-Website is a gamified e-learning platform that helps middle school students in Classes 5 to 8 visualise everyday STEM concepts. Snake-Game-In-C is a Snake game written in C. FIFA-Probability simulates the 2026 FIFA World Cup in Python using a custom mathematical model and compares predicted tournament progression with real-world performance. For that project I used Pandas to clean the data, and I use NumPy and Matplotlib for numerical work and visualisation.
>
> Outside of technology, I am a football fan and a supporter of FC Barcelona.

---

## 7. Technical requirements

- **Stack:** React with **Vite**, **plain JavaScript** (not TypeScript), **Framer Motion** for animation. No Next.js. No other heavy dependencies unless clearly needed.
- **Hosting:** GitHub Pages at the free address (no custom domain yet).
  - Configure Vite's `base` correctly. If the repo is named `Rivu-Codez.github.io`, use `base: '/'`; otherwise use `base: '/<repo-name>/'`.
  - Set up deployment with a GitHub Actions workflow that builds and publishes on every push to `main`, and explain the one-time GitHub setting needed (Settings → Pages → Source: GitHub Actions).
  - Make sure refreshing or deep-linking does not 404 (use anchor/hash navigation within a single page, no client-side router needed).
- **Responsive:** works from about 360 px phone width to large desktop. Test the hero orbit on small screens.
- **Performance:** keep the portrait asset in `public/` at a sensible size. Lazy-load below-the-fold images. No tracking scripts or ads.
- **Accessibility:** semantic HTML, alt text on images, visible focus states, keyboard-operable bubbles, `prefers-reduced-motion` respected, sufficient colour contrast.
- **SEO basics:** page title ("Rivu Ghosh – Portfolio" or similar), meta description, Open Graph and Twitter-card tags, favicon, and a social preview image (see section 3A, rule 2).

---

## 8. Maintainability (very important)

Rivu is a first-year student and must be able to edit this site later on his own. So:

1. **One content file.** All text and links (name, tagline, bio, education, skills, project list, contact info, bubble card text) live in `src/content.js` as simple, clearly commented data. Adding a fourth project should mean adding one block to a list.
2. **Colours and fonts in one place** (CSS variables at the top of a single stylesheet), with comments.
3. **Small, single-purpose components** with plain names (`Hero`, `OrbitBubbles`, `About`, `Education`, `Skills`, `Projects`, `Contact`, `Footer`) and short plain-language comments explaining what each part does and which values are safe to change.
4. **No clever abstractions.** Prefer readable, slightly repetitive code over compact tricks.
5. **Photo in `public/`**, referenced by the base-aware path in `content.js`. Replacing the photo should mean replacing one file. Project screenshots are not currently displayed.
6. **A `README.md` titled "How to edit this site"** covering, step by step with examples: running the site locally, changing the bio, adding a project, swapping the photo, changing colours, adding a screenshot to a project card, and how to publish changes (commit and push, then the site updates).

---

## 9. Suggested file layout

```
portfolio/
  public/                   # portrait and other public assets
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

1. **Resume:** not ready. Leave out the nav button. When a PDF exists, put it in `public/` and add the button back.
2. **Project screenshots / charts:** not currently displayed; they can be added later if Rivu decides they improve the project cards.
3. **Education details beyond the current first-year entry**, plus any activities, certificates or hackathons: to be added later if he chooses.
4. **Custom domain:** not planned yet; can be added later without rebuilding.
5. **Social preview image (1200×630):** the current preview is text-only with a dark background, name and tagline. Rivu can replace it later with a photo-based version.

---

## 12. Instructions to Codex on how to work

- Work in small steps: scaffold → content file → hero and orbit → sections → styling and motion → accessibility and responsiveness → deployment → README.
- After each step, run the build and fix errors before moving on.
- If any requirement is unclear or a needed fact is missing, use a clearly marked placeholder and list it at the end. Never invent facts, achievements, or links.
- At the end, report which Definition of Done items pass, which could not be verified, and exactly what Rivu must do himself (add photo, enable Pages, etc.).
