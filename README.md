# Nexus 3D

Nexus 3D is an interactive modelling portfolio with two original procedural scenes. **Aegis-07** is an articulated autonomous research robot. **Vesper-IX** is a fictional exoplanet with three inclined debris belts and two independently orbiting moons.

## Run locally

Use Node.js 22.12 or newer and npm.

```sh
npm ci
npm run dev
```

Open the local address Vite prints. For the production build and preview, run:

```sh
npm run build
npm run preview
```

The production bundle is written to `dist/`. Run `npm run check` for a TypeScript-only check.

## Explore the models

| Action | Input |
| --- | --- |
| Switch models | Workspace selector or Robot and Planet links |
| Orbit | Drag with a mouse or one finger, or focus the viewport and press the arrow keys |
| Pan | Right-drag, two-finger drag, or Shift + arrow keys with the viewport focused |
| Zoom | Scroll, pinch, use the viewport buttons, or press + and − |
| Reset or use a preset | Reset button, R with the viewport focused, or the camera-angle menu |
| Inspect the robot | Click an assembly in the viewport or select its matching component button |
| Pause and resume | Animation button in the viewport |
| Enlarge the viewport | Expand button, then Escape or the same button to exit |
| Change rendering cost | Quality button or the Controls dialog |

The app starts with reduced quality on narrow or coarse-pointer devices and starts animation paused when the operating system requests reduced motion. WebGL 2 enables the interactive viewer. A text fallback and the specifications remain available if rendering fails. If the browser restores an interrupted WebGL context, the viewer resumes at reduced quality.

## Modelling and rendering

- **Aegis-07** uses custom bevelled Shape extrusions for the helmet, faceplate, chest, shoulder, forearm, thigh, shin and foot silhouettes. Cylinders and lathed profiles form rotating bearings and stacked joints. Swept Catmull–Rom tubes form visible cables. Each hand has three-segment fingers and an articulated thumb. Separate pivot groups animate the head, torso, shoulders and elbows.
- **Robot materials** use physically based titanium, gunmetal, gold and ceramic, with glossy smoked glass, emissive optics and a layered reactor. Generated canvas textures add serial and hazard markings. Selecting an assembly temporarily assigns tinted materials to the selected meshes.
- **Vesper-IX** combines warped fractal noise, ridge masks, cellular craters, derivative-based shading, drifting cloud fields and night-side luminous deposits in a GPU shader. Two transparent Fresnel-style shells provide the blue atmospheric limb. Each of the two moons uses its own shader palette, crater density, size and orbit.
- **Orbital details** use vertex-coloured annular bands, custom radial gaps, torus accents, metallic arc segments and batched GPU point particles. A seeded star field and procedural nebula sit behind the system.
- **Presentation** uses a procedural Lightformer environment, key and rim lighting, and a drawing-buffer resolution cap that also applies when expanded. The robot uses bloom and vignette in high quality. The planet renders its atmosphere, stars and orbital belts directly. Reduced quality lowers sphere and ring subdivisions, reduces particle counts, and disables robot shadows and post-processing. Both scene modules load on demand and share one WebGL context.

## Project layout

```text
src/
  components/
    layout/             Navigation
    ui/                 Camera controls, model information and fallback
    three/
      robot/            Geometry, materials and articulated assemblies
      planet/           Surface, atmosphere, rings, moons and stars
  shaders/              GLSL programs
  styles/               Dashboard and responsive layout
  models.ts             Specifications and shared types
docs/                   Screenshots and walkthrough
```

## Deployment

Push the project(demo) to a GitHub repository and  import it into Netlify for static hosting. The included `netlify.toml` builds with Node 22 and publishes `dist/`. You can also run `npm ci && npm run build` and upload the contents of `dist/` to any static host. [Netlify’s Vite guide](https://docs.netlify.com/build/frameworks/framework-setup-guides/vite/) · [Vite’s static deployment guide](https://vite.dev/guide/static-deploy.html)

## Gallery

- [Aegis-07 overview](docs/robot.png) and [sensor array close-up](docs/robot-detail.png)
- [Vesper-IX overview](docs/planet.png) and [inclined view of the rings](docs/planet-detail.png)
- [Interaction walkthrough](docs/walkthrough.webm)
