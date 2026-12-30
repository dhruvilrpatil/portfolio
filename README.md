# Dhruvil Patil: portfolio

The personal site of Dhruvil Patil, a full-stack engineer based in Mumbai. It is a single page built with React and Vite, with scroll animation by GSAP and Lenis.

- A halftone portrait that sharpens around the cursor. Scrolling flies through the phone in it to reach the projects.
- Four projects, each with a small interactive demo that runs on sample data: AtherOps, SchnellX-AI, FocusLauncher and Victor Terminal.
- A globe that turns to Mumbai at the end of the page.
- Light and dark sections, and a calmer version for visitors who prefer reduced motion.

## Run it

You need Node.js 20.19 or later in the 20 series, or 22.12 or later.

```sh
npm install
npm run dev
```

`npm run build` writes the production site to `dist/`, and `npm run preview` serves that build.

## Where things are

| Path | What it holds |
| --- | --- |
| `src/App.jsx` | Page sections and their text |
| `src/projects.js` | Project names, descriptions and links |
| `src/ProjectDemo.jsx` | The interactive demos |
| `src/heroZoom.js` | The zoom through the phone |
| `src/pixelIcons.js` | The pixel icons in use |
| `src/styles.css` | Layout, colours and type |
| `src/reactbits/` | Components from React Bits |

## License

The original code in this repository is under the [MIT License](LICENSE).

**The portrait and project images in `public/images/` are not covered by the MIT License.** Copyright (c) 2026 Dhruvil Patil. All rights reserved. Please do not reuse them without permission.

**The MIT License also does not cover the third-party material below.** Each item keeps its own license.

| Material | Where | License |
| --- | --- | --- |
| [React Bits](https://reactbits.dev) components by David Haz, some adapted | `src/reactbits/` | [MIT + Commons Clause](public/react-bits-license.txt) |
| [Pixel icons](https://www.streamlinehq.com/icons/pixel) by Streamline | `src/pixelIcons.js` | [CC BY 4.0](public/streamline-pixel-license.txt) |
| Technology logos from Devicon and Simple Icons | `public/stack/` | [MIT and CC0 1.0](public/stack/LICENSE.txt) |

You may use the React Bits components as part of a site or app, but you may not sell or redistribute the components themselves, alone, in a bundle or as a port. If you reuse the Streamline icons, credit Streamline.

Technology names and logos are trademarks of their owners. The globe's land outline comes from [Natural Earth](https://www.naturalearthdata.com), which is in the public domain.
