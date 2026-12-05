# Perigee

A single-page, scroll-driven website for a fictional private space-flight company. Built with plain HTML, CSS and JavaScript to explore smooth transitions, real-time 3D and scroll-based animation.

**Live demo:** `https://<your-username>.github.io/<repo-name>/`

<!-- Add a screenshot or GIF named preview.png to the repo, then uncomment: -->
<!-- ![Perigee preview](preview.png) -->

## Features

- **Intro sequence:** a loading counter, a curtain lift and a headline that rises word by word.
- **Live 3D planet:** a wireframe icosahedron deformed by a custom GLSL shader, with a starfield behind it. It follows the mouse and moves with the scroll position.
- **Scroll-driven text:** the statement section lights up one word at a time as you scroll.
- **Pinned horizontal scroll:** the destinations section locks in place while the spacecraft-window cards slide past.
- **3D tilt cards:** each card tilts toward the cursor using CSS perspective.
- **Custom cursor:** a ring that follows the pointer and expands over links and cards (hidden on touch devices).
- **Accessible and responsive:** works from phone to desktop, shows keyboard focus, and respects `prefers-reduced-motion`.

## Tech stack

| Purpose | Tool |
| --- | --- |
| Structure, styling, logic | HTML5, CSS3, vanilla JavaScript |
| 3D graphics | [Three.js](https://threejs.org/) r128 |
| Animation and scroll effects | [GSAP](https://gsap.com/) 3.12 + ScrollTrigger |
| Fonts | [Syne](https://fonts.google.com/specimen/Syne) and [DM Sans](https://fonts.google.com/specimen/DM+Sans) via Google Fonts |

Three.js and GSAP load from the cdnjs CDN, so there is no build step and nothing to install.

## Project structure

```
perigee/
├── index.html   # page structure and content
├── style.css    # layout, palette, typography, cards, cursor
├── script.js    # intro, scroll animations, cursor, Three.js scene
└── README.md
```

## Run locally

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/<repo-name>.git
   cd <repo-name>
   ```
2. Open `index.html` in your browser, or serve the folder for a more realistic setup:
   ```bash
   python3 -m http.server 8000
   ```
   Then visit `http://localhost:8000`.

An internet connection is needed the first time to load the CDN libraries and fonts.

## Deploy to GitHub Pages

1. Push the files to a GitHub repository.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. After a minute or two, the site is live at `https://<your-username>.github.io/<repo-name>/`.

## Customize

| What to change | Where |
| --- | --- |
| Colors | CSS variables in `:root` at the top of `style.css` |
| Planet colors | The `fragmentShader` string in `script.js` |
| Planet size, detail and motion | The `IcosahedronGeometry` arguments and the render loop in `script.js` |
| Destinations | The `<article class="card">` blocks in `index.html` (set `--p1` and `--p2` to change each planet's gradient) |
| Text and copy | `index.html` |
| Animation timing | The GSAP timeline at the top of `script.js` |

## Browser support

Works in current versions of Chrome, Edge, Firefox and Safari. It needs WebGL for the 3D planet.

## Credits

Perigee is a demo project and the company is fictional. Three.js and GSAP are the property of their respective authors and are used under their own licenses.