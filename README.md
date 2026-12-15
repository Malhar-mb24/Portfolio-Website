# Portfolio Website

A React and TypeScript portfolio built with Vite. The experience combines responsive portfolio pages with animated interactions and real-time 3D content.

## Project architecture

The application is organized by responsibility:

```text
src/
├── assets/       Imported application assets
├── components/   Reusable page sections and UI, including 3D character components
├── context/      Shared React context and providers
├── data/         Portfolio content and configuration
├── lib/          Library integrations and helpers
├── pages/        Route-level pages
├── styles/       Shared styles
├── utils/        Common utilities
├── App.tsx       Application and route composition
└── main.tsx      React entry point

public/
├── draco/        Draco decoder assets for compressed 3D models
├── images/       Public image assets
└── models/       Public 3D model assets
```

`main.tsx` mounts the React application. `App.tsx` composes the route-level pages, while reusable sections live in `components/`. Portfolio content is kept in `data/`, and public models and media are served from `public/`.

## Requirements

- Node.js 18 or newer
- npm (included with Node.js)

## Setup

Clone the repository and install its locked dependencies:

```bash
git clone https://github.com/Malhar-mb24/Portfolio-Website.git
cd Portfolio-Website
npm ci
```

## Run locally

Start the Vite development server:

```bash
npm run dev
```

Open the local URL printed by Vite (by default, <http://localhost:5173>). The development server supports hot reloading as files change.

To create and preview a production build:

```bash
npm run build
npm run preview
```

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server (`vite --host`). |
| `npm run build` | Type-check the project and create a production build. |
| `npm run preview` | Serve the production build locally. Run `npm run build` first. |
| `npm run lint` | Run ESLint across the project. |

## Dependencies

The application uses these direct dependencies, as declared in `package.json`:

- **React 18**, **React DOM**, and **TypeScript** for the component-based user interface and type-safe application code.
- **Vite** and the **React Vite plugin** for local development and production bundling.
- **Three.js** and **React Three Fiber** for WebGL-based 3D rendering; **Drei**, **Rapier**, **Cannon**, **postprocessing**, and **three-stdlib** provide supporting 3D tools and effects.
- **GSAP** and **@gsap/react** for timeline-based animation.
- **React Router** for page navigation, **React Icons** for iconography, and **React Fast Marquee** for scrolling content.
- **jQuery** for the project's existing integrations and **Vercel Analytics** for analytics support.
- **ESLint**, its React hooks and refresh plugins, and TypeScript ESLint packages for code quality and linting.

The full dependency list and pinned lockfile are maintained in `package.json` and `package-lock.json`.

## GSAP plugin note

This project includes modified GSAP Club plugin files based on trial versions. Trial plugins are not licensed for production use or hosting. Replace them with appropriately licensed official plugins before deploying any build that uses them. See the [GSAP installation documentation](https://gsap.com/docs/v3/Installation/) for official installation details.

## Asset and usage notice

Some 3D assets included in this repository are provided for learning purposes. The original custom 3D avatar from the live portfolio is not included and is not open source; it must not be extracted, reused, or redistributed from the live website.

This repository is shared for learning purposes under the license in `LICENSE`. Do not reproduce the complete website or design, republish it with only minor changes, use it for commercial or client work, or create tutorials using this exact project. If you reuse permitted portions of the code, credit the original repository. Please read `LICENSE` for the complete terms.

## License

Licensed under the Personal Portfolio License (PPL) v1.0. See [`LICENSE`](LICENSE) for details.
