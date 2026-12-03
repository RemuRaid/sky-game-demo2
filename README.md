# The Museum of Worlds

A solo third-person exploration game built with TypeScript, Three.js, and Vite. Explore seven floating islands, restore artwork, and open the Celestial Temple. The island chain uses a larger landscape scale with deep cliffs and wide crossings, while the explorer stays the same size.

## Windows desktop shortcut

Double-click **The Museum of Worlds** on the desktop. The shortcut starts the local game server when needed and opens your default browser. Keep the game folder in its current location so the shortcut can find it.

## Run locally

Use Node.js 20.19+ or 22.12+ and a browser with WebGL 2.

```sh
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://127.0.0.1:5173/museum-of-worlds/). Use `npm run build` for the type-checked production bundle in `dist/` and `npm run preview` to serve it locally.

## Publish to GitHub Pages

1. Create a GitHub repository and upload the contents of this folder to its root, including the hidden `.github/workflows/deploy.yml` file and `package-lock.json`. Leave out `node_modules/` and `dist/`.
2. In the repository, open **Settings → Pages** and choose **GitHub Actions** as the source under **Build and deployment**.
3. In **Actions**, select **Publish Museum of Worlds → Run workflow** and run it from the default branch. Future pushes to that branch publish updates automatically.
4. Copy the live URL from **Settings → Pages** after the deployment succeeds. A project link usually looks like `https://USERNAME.github.io/museum-of-worlds/`.

The hosted game uses browser storage for progress. Your desktop launch and the published URL have separate saves.

## Controls

| Input | Action |
| --- | --- |
| WASD or arrow keys | Move relative to the camera |
| Drag on the scene | Orbit the camera |
| Space | Jump. Keep holding after the jump peaks to glide |
| E | Inspect or restore an exhibit, enter the painting, or ride the wind current |
| J | Open or close the Field Journal |
| Escape | Close a plaque or the journal |
| Return to platform | Return to the last safe location |

Touch controls appear on devices with a coarse pointer. Use **Sound** for synthesized wind, footsteps and exhibit music. **Quality low** reduces resolution, foliage, clouds and particles while keeping the route visible.

Follow the gallery signs in Grand Sanctuary and look for angled plaques beside display cases and easels throughout the islands. Press E at a plaque to read about the work. The forest and living painting each contribute one Temple key. You can return from the finale by either bridge. The journal, Archives shortcut, and quality preference are saved in this browser. Reloading starts the explorer at Arrival Island. Fall checkpoints are kept for the current session.

Daylight shifts from clear light to late-afternoon gold and back over about two and a half minutes. The forest has its own shaded lighting, the painting is moonlit, and the Temple balcony stays at sunset.

## Project structure

- `index.html` and `src/style.css` define the full-screen HUD, journal, and controls.
- `src/world.ts` defines island positions, crossing connections, and exhibit plaques.
- `src/scenery.ts` builds the terrain, architecture, art, foliage, cloud layers, and painting interior.
- `src/gallery-art.ts` paints the framed gallery works onto canvas textures.
- `src/atmosphere.ts` controls the moving cloud banks, sky, haze, and lighting transitions.
- `src/main.ts` handles input, camera, movement, checkpoints, puzzle state, audio, and local saves.

The art and sound are generated in code. There are no asset downloads at runtime.
