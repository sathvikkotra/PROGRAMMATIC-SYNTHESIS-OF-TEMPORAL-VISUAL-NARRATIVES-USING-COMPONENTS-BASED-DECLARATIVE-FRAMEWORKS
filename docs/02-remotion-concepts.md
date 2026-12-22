# Remotion — Core Concepts

This document explains how Remotion works conceptually. Read this alongside exploring the `projects/01-hello-remotion` starter.

---

## What is Remotion?

Remotion is a framework for creating videos using React. You describe what each frame of a video should look like as a React component, and Remotion renders those frames into a video file (MP4, WebM, etc.) using headless Chromium and ffmpeg.

The key insight: **a video is just a function of time**. At frame 30 of a 30 fps video, you are 1 second in. Your component receives the current frame number and decides what to render.

---

## The Core Hook: `useCurrentFrame()`

```tsx
import { useCurrentFrame } from 'remotion';

export const MyScene = () => {
  const frame = useCurrentFrame(); // 0, 1, 2, 3 ...

  return (
    <div style={{ opacity: frame / 30 }}>
      I fade in over 1 second
    </div>
  );
};
```

This is the heart of Remotion. Everything animates by reading `frame` and computing a value from it.

---

## `useVideoConfig()`

Gives you metadata about the composition:

```tsx
import { useVideoConfig } from 'remotion';

const { width, height, fps, durationInFrames } = useVideoConfig();
```

---

## `interpolate()` — The Animation Engine

Instead of computing animations manually, use `interpolate()`:

```tsx
import { interpolate, useCurrentFrame } from 'remotion';

const frame = useCurrentFrame();

// Map frame 0–30 to opacity 0–1
const opacity = interpolate(frame, [0, 30], [0, 1]);

// With clamping (values won't go below 0 or above 1)
const opacity = interpolate(frame, [0, 30], [0, 1], {
  extrapolateLeft: 'clamp',
  extrapolateRight: 'clamp',
});
```

You can interpolate any numeric value: opacity, position, scale, rotation, color values, etc.

---

## `spring()` — Physics-Based Animation

```tsx
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

const frame = useCurrentFrame();
const { fps } = useVideoConfig();

const scale = spring({
  frame,
  fps,
  config: {
    damping: 10,
    stiffness: 100,
    mass: 0.5,
  },
});
```

Springs feel natural and bouncy — great for UI elements popping in.

---

## Compositions

A **Composition** is a definition of a video: its dimensions, frame rate, duration, and the root component to render.

```tsx
// src/Root.tsx
import { Composition } from 'remotion';
import { MyVideo } from './MyVideo';

export const RemotionRoot = () => {
  return (
    <Composition
      id="MyVideo"
      component={MyVideo}
      durationInFrames={150}   // 5 seconds at 30fps
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
```

You can have multiple `<Composition>` entries for different videos in the same project.

---

## `<Sequence>` — Timing Multiple Scenes

```tsx
import { Sequence } from 'remotion';

export const MyVideo = () => {
  return (
    <>
      <Sequence from={0} durationInFrames={60}>
        <Intro />
      </Sequence>
      <Sequence from={60} durationInFrames={90}>
        <MainContent />
      </Sequence>
      <Sequence from={150} durationInFrames={60}>
        <Outro />
      </Sequence>
    </>
  );
};
```

`from` is the frame at which the sequence starts. Inside a `<Sequence>`, `useCurrentFrame()` resets to `0` — so each scene component is self-contained.

---

## `<AbsoluteFill>` — Full-Screen Container

A shorthand for a `div` that fills the entire composition:

```tsx
import { AbsoluteFill } from 'remotion';

<AbsoluteFill style={{ backgroundColor: '#000' }}>
  <MyContent />
</AbsoluteFill>
```

---

## Rendering

From inside a project folder:

```bash
# Opens the visual editor in your browser
npm run dev

# Renders the video to a file (output goes to /out by default)
npx remotion render src/index.ts MyVideo out/my-video.mp4
```

The render process uses headless Chromium — it literally screenshots your React app at every frame. This is why what you see in the browser preview matches the final video exactly.

---

## Project File Structure (typical)

```
01-hello-remotion/
├── src/
│   ├── index.ts          # Entry point — registers compositions
│   ├── Root.tsx          # Defines all <Composition> entries
│   ├── HelloRemotionScene.tsx   # A single scene component
│   └── components/       # Reusable animation building blocks
├── public/               # Static assets (images, fonts, audio)
├── package.json
└── tsconfig.json
```

---

## Further Reading

- Official docs: https://www.remotion.dev/docs
- API reference: https://www.remotion.dev/docs/api
- Example gallery: https://www.remotion.dev/showcase
