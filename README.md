# Northline

A responsive, two-page website for a fictional independent digital studio. This is a self-directed portfolio project, not a client commission or an operating agency.

![Northline desktop preview](assets/preview.png)

## Features

- Responsive studio landing page with original CSS illustrations and interactive project filters.
- Project brief builder with client-side validation and a downloadable UTF-8 text document.
- Keyboard navigation, visible focus states and reduced-motion support.
- Plain HTML, CSS and JavaScript modules, without external npm dependencies or a backend.

The brief builder does not submit data to a server. All example projects are fictional.

## Run locally

Requires Node.js 22 or newer.

```sh
npm start
```

Open http://127.0.0.1:4173.

```sh
npm test       # 9 unit tests
npm run build  # static HTML and local resource validation
```

The build command validates the static files; it does not bundle them.

## Verification

On December 1, 2026, the local Chromium browser QA passed 36 of 36 checks across 1920x1080, 1440x900, 768x1024 and 390x844 viewports. Checks included navigation, filtering, keyboard interaction, form validation, downloads, reduced motion and browser errors. The unit tests and static validation also passed. Firefox, Safari and assistive technology compatibility have not been independently verified.

## Deployment

The site uses relative asset paths and can be hosted as static files, including under a repository subpath on GitHub Pages. No API keys or backend configuration are required.
