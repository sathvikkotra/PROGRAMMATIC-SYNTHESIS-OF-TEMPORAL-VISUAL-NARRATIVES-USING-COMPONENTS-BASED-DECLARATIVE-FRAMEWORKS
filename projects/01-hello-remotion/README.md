# 01 — Hello Remotion

The first hands-on project. Get Remotion running, poke around two starter scenes, and start making changes.

---

## What is in here

| File | What it teaches |
|---|---|
| `src/HelloRemotionScene.tsx` | `interpolate()`, `spring()`, layering elements |
| `src/CountdownScene.tsx` | Deriving display values from frame number, color interpolation |
| `src/Root.tsx` | How `<Composition>` works — registering videos |
| `src/index.ts` | Entry point — don't need to touch this |

---

## Running it

```bash
# Make sure you are using Node 20 (see root SETUP.md)
nvm use        # or: fnm use

npm install    # only needed the first time, or after pulling new changes
npm run dev    # opens Remotion Studio at http://localhost:3000
```

> `node_modules/` is never committed to Git (it is in `.gitignore`). The `package-lock.json`
> file that npm generates **is** committed — it locks exact dependency versions so everyone
> on the team gets identical installs. If you pull changes and something breaks, run
> `npm install` again to sync your local `node_modules/` with the updated lockfile.

---

## Rendering to a file

```bash
# Render HelloRemotionScene to an MP4
npm run render

# Render CountdownScene
npx remotion render src/index.ts CountdownScene out/countdown.mp4

# Render as GIF (smaller, useful for sharing)
npm run render:gif
```

Output goes to the `out/` folder (git-ignored).

---

## Suggested experiments

Try these one at a time. Each one teaches you something:

1. **Change the background colour** of `HelloRemotionScene` to something you like.
2. **Change the duration** — open `Root.tsx` and change `durationInFrames` to `300` (10 seconds). What happens?
3. **Add a third text line** that fades in even later.
4. **Adjust the spring config** — try `damping: 200` (stiff) vs `damping: 5` (bouncy).
5. **Add a new `<Composition>`** in `Root.tsx` for a blank new scene you create yourself.

---

## Notes and findings

*(Team members: write your observations here as you experiment)*

- ...
