# Armin Moallemi — Cybersecurity-Inspired Portfolio

A responsive hybrid portfolio for Armin Moallemi, a Toronto Metropolitan University Computer Science co-op student. The interface uses a restrained cybersecurity visual language with subtle dashboard influences while keeping the content clear and appropriate for recruiters, co-op employers, academic contacts, and industry professionals.

## Features

- Complete education, skills, experience, project, volunteering, award, and certification content
- Every supplied volunteer activity
- Dark cybersecurity command-center interface with steel-gray borders, cyan/blue glow, HUD separators, scanning states, and system-status panels
- Lightweight hero animation with layered digital cloud formations, animated network paths, and drifting security/technology symbols
- Reduced particle count on mobile
- Full `prefers-reduced-motion` support
- Responsive Bootstrap navigation with active section and page indicators
- Accessible focus states, skip navigation, semantic landmarks, and descriptive image text
- Contact form, LinkedIn and GitHub links
- Secure project modules, system-event timelines, and credential record badges without invented project links
- Search, answer-engine, local-context, structured-data, and social-sharing metadata

## Technologies

- HTML5
- Bootstrap 5.3.8 through jsDelivr
- Custom CSS
- Vanilla JavaScript
- Inline SVG symbols

The site is static and has no build step. The contact form posts to the existing Google Apps Script endpoint for Google Sheets storage and Gmail notifications. Its backend is managed separately.

## Site structure

- `index.html` contains the hero, About, Skills, Experience, Featured Projects, Volunteer, Education, Awards and Contact. The three compact cards in `#featured-projects` link to full entries in the archive.
- `projects.html` contains all seven academic projects, including their artwork, demonstrations and image viewer. Give each entry a stable, unique article ID.
- `about.html`, `skills.html`, `experience.html`, `volunteer.html`, `education.html`, `awards.html` and `contact.html` redirect to the homepage. Edit the corresponding sections in `index.html`.

Both main documents share `css/style.css` and `js/script.js`. Images, icons and project media live in `assets/`. Keep header and footer markup consistent. Use local fragment links on Home and `index.html#...` links in the archive. Projects always opens `projects.html`. On Home, the active link follows the visible section and uses `aria-current="location"`. In the archive, Projects has `aria-current="page"`.

### Shared links

Keep the five files in `projects/` at their existing paths. Each redirects to its demo in `projects.html` and includes a plain link for visitors without JavaScript. The homepage and Projects page load `js/legacy-links.js` to handle previous `?project=` links. Homepage sections such as `#education` use native anchors. The legacy `#projects` link still opens the full archive. Demo fragments such as `#development-vision` open their original targets there. An explicit fragment takes precedence over a project query.

Keep demo IDs stable. When moving a destination, update the matching redirect, fallback link and legacy query mapping together. Use relative paths for local links, scripts and media so they work under the repository subdirectory.

## Run locally

The simplest option is to open `index.html` directly in a current browser.

For production-like behaviour, run a static server from the project directory:

```powershell
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

An internet connection is needed for the Bootstrap CDN. All project-specific files use relative paths and work from a GitHub Pages repository subpath.

Mock the form request and block external submissions during local tests. The live endpoint can save messages and send notifications even when the page runs on localhost.

## Update content

Edit the corresponding page. Keep dates inside `<time>` elements and maintain the existing heading order. When updating public profile details, check the title, description, social metadata, home page JSON-LD, footer and contact links.

Keep private documents and personal addresses out of the published repository. Use the contact form for inquiries.

### Replace the portrait

Replace:

```text
assets/images/armin-moallemi-portrait.jpg
```

If the new image has different dimensions, update its `width`, `height`, and alt text in `index.html`. The supplied portrait is displayed without cropping.

## Add project screenshots and links

### Add a screenshot

1. Save the optimized image under `assets/images/`.
2. Add an `<img>` inside the relevant `.project-visual` element.
3. Provide accurate alt text describing the real project screen.
4. Add `loading="lazy"` and explicit `width` and `height`.
5. Remove or hide the abstract placeholder artwork for that card.

### Add a verified project link

Add a descriptive link to the relevant project card only after its destination has been verified:

```html
<a href="VERIFIED_URL" target="_blank" rel="noopener noreferrer">
  View project repository
</a>
```

Do not use `href="#"` for missing destinations.

### Add a new project

1. Copy an existing `.project-card` article in `projects.html` and update the project count.
2. Update the title, course/context, dates, objective, contributions, and supported technologies.
3. Add only verified repository, demo, document, or screenshot destinations.
4. Keep the project inside `.project-grid` so the responsive layout is preserved.

## Customize colors

The primary design tokens are at the top of `css/style.css`:

```css
:root {
  --bg: #060d18;
  --surface: #091423;
  --surface-raised: #0d1a2c;
  --line: #22334a;
  --text: #edf5fc;
  --muted: #8fa0b3;
  --blue: #2684ff;
  --cyan: #2bd8f7;
  --status: #27d69b;
}
```

After changing colors, recheck body text, button, border, focus-ring, and muted-text contrast.

## Customize animation intensity

The hero particle field is created in `js/script.js`.

To change particle counts, adjust:

```js
const particleCount = isMobile ? 6 : isTablet ? 10 : 18;
```

CSS variables assigned in `createCyberParticles()` control:

- horizontal position
- icon size
- opacity
- duration
- delay
- horizontal drift
- start and end rotation

The `cyber-drift` keyframes are in `css/style.css`. Keep opacity low and movement slow so content remains readable. Do not remove the reduced-motion media query.

## GitHub Pages metadata

Canonical and social URLs use `https://am8318.github.io/Armin.M8314.github.io/`. Keep the absolute preview image URL and its version consistent across all main and project redirect pages. Update the version if the image changes.

## Accessibility considerations

- Semantic `header`, `nav`, `main`, `section`, `article`, and `footer` elements
- One logical H1 and structured H2/H3 headings
- Skip-to-content link
- Accessible Bootstrap navigation labels and expanded state
- `aria-current` applied to the active navigation destination
- Visible keyboard focus indicators
- Descriptive portrait alt text
- Decorative artwork and animation hidden from assistive technology
- No information communicated through color alone
- All content remains visible if JavaScript is unavailable
- Moving particles and scan effects disabled for reduced-motion users
- Unavailable project destinations are omitted instead of rendered as broken controls

Keyboard-test with Tab, Shift+Tab, Enter, Space, and Escape.

## Performance considerations

- Only Bootstrap is loaded externally
- Project videos use native controls and preload metadata on the Projects page
- Cybersecurity icons reuse inline SVG symbols
- Particle counts are limited and reduced on mobile
- Animation uses transforms and opacity
- Portrait dimensions are declared to prevent layout shift
- Relative asset paths support local and GitHub Pages use
- Below-the-fold project images should use `loading="lazy"` when added

## Final testing checklist

Check current Chrome, Edge, Firefox, and Safari at approximately:

- 360 px
- 768 px
- 1024 px
- 1440 px

Verify:

- No horizontal scrolling
- No overlapping navigation, headings, cards, or timelines
- Mobile menu opens, closes, and remains keyboard accessible
- Animated symbols stay behind content
- Mobile shows fewer animated elements
- Reduced-motion mode removes moving background effects
- All nine navigation destinations, five shared project URLs and legacy links work
- Contact, LinkedIn and GitHub links open correctly
- No private résumé file or résumé link is present in the published output
- No console errors or missing asset requests
- Social preview remains 1200 × 630 after visual changes
