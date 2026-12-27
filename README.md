# Spring Fest — IIT Kharagpur (The Spring Festival Edition)

A responsive event website built for **Kharagpur Blockchain Society Web Team Selection 2027 (Task 2)**, showcasing **Spring Fest, IIT Kharagpur** themed around the **Chinese New Year — Spring Festival**.

## Features Implemented

### Core Requirements
- **Navigation Bar**: Official Spring Fest logo (`assets/sf-logo.png` / `assets/sf-logo-dark.png`), section links (`About`, `Schedule`, `Events`, `FAQ`, `Register`), and a responsive mobile navigation menu.
- **Hero Section**: Ornate Spring Fest logo centerpiece (`assets/sf-hero-light.png` / `assets/sf-hero-dark.png`), Chinese New Year (*Spring Festival*) theme, dates (`22–25 January 2027`), IIT Kharagpur venue, and `Register Now` CTA.
- **About Section**: Legacy of Spring Fest (established 1960), theme narrative, festival fact ledger, and links to official Spring Fest portals (`springfest.in`, `nwp.springfest.in`, `ca.springfest.in`).
- **Event Schedule**: Interactive 4-day tab switcher highlighting competitions, workshops, and Pro-Nites across campus venues (`TOAT`, `Netaji Auditorium`, `Kalidas Auditorium`, `Gymkhana Arena`).
- **Flagship Events & Activities**: Genre filter (`All`, `Music`, `Dance`, `Dramatics`, `Quiz & Lit`, `Fashion & Pro-Nites`) featuring *Wildfire*, *Centrifuge*, *Rangmanch*, *SF Idol*, *Nukkad*, *Mary Bucknell Trophy*, and *Navyata*.
- **Registration Form**: Client-side JavaScript validation for full name, email format, college name, 10-digit mobile number, and event selection, followed by a confirmation card with a generated reference ID (`SF27-XXXX`).
- **Footer**: Official Spring Fest logo, portal links, and back-to-top anchor.

### Interactive & Visual Features
- **Animated Chinese Dragon Canvas & Ribbon**: Custom HTML5 `<canvas>` animation rendering an articulated crimson-and-gold Chinese dragon swimming across the hero backdrop alongside a dragon-themed intro stroke in the preloader.
- **Preloader Intro**: ~2.4s theatrical intro with rising golden lantern embers, animated dragon & pagoda crest, logo sheen reveal, live `0%–100%` progress counter, split crimson temple doors that part open to reveal the Hero, and a `Skip Intro` button (respects `prefers-reduced-motion`).
- **Dark / Light Mode Toggle**: Switches between midnight lacquer/gold (Dark) and warm rice-paper/crimson (Light), persisted in `localStorage`.
- **Live Countdown Timer**: Real-time countdown to January 22, 2027.
- **Expandable FAQ Accordion**: Accessible toggleable questions and answers.

## Technologies Used
- **HTML5** (semantic landmarks and accessible ARIA attributes)
- **CSS3** (custom properties, Grid, Flexbox, responsive breakpoints, corner-bracket framing)
- **Vanilla JavaScript (ES6+)** (HTML5 Canvas dragon animation, DOM filtering, form validation, `localStorage` theme persistence)

## Running Locally

1. Clone or download the repository:
   ```bash
   git clone <your-public-repo-url>
   cd spring-fest-2027
   ```
2. Open `index.html` in a browser, or run a local static server:
   ```bash
   npx serve .
   ```

## Deployment
Push the folder to a public GitHub repository and deploy via **Vercel** or **GitHub Pages** to get your live website URL.
