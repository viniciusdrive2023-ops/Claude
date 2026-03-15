# AGENTS.md — Remotion Creative Generator

## Purpose

This repository generates video creatives using Remotion (React → Video).
AI agents should use this file to understand project conventions and how to generate, modify, and render video creatives programmatically.

## Project Structure

- `src/compositions/` — Each file is a standalone video creative (React component)
- `src/components/` — Reusable UI primitives (AnimatedText, Hook, Subtitle, etc.)
- `src/variants/` — Content variations (hooks, copy, colors) for batch rendering
- `src/Root.tsx` — Registers all compositions with their default props
- `src/index.ts` — Entry point imported by Remotion CLI
- `scripts/batch-render.js` — Node script to render all variant combinations
- `out/` — Output directory for rendered MP4 files

## Key Remotion APIs

```tsx
import {
  AbsoluteFill,      // full-screen container
  useCurrentFrame,   // returns current frame number (0-based)
  interpolate,       // map frame range to value range
  spring,            // physics-based spring animation
  Sequence,          // renders children starting at a specific frame
  Audio,             // embed audio
  Video,             // embed video
  Img,               // optimized image rendering
  staticFile,        // reference files in /public
  useVideoConfig,    // get fps, width, height, durationInFrames
} from 'remotion';
```

## Composition Registration

Every creative must be registered in `src/Root.tsx`:

```tsx
<Composition
  id="UniqueId"           // used in CLI: remotion render src/index.ts UniqueId
  component={MyComponent}
  durationInFrames={450}  // 15s * 30fps = 450
  fps={30}
  width={1080}
  height={1920}
  defaultProps={{ hook: 'Default text', color: '#000' }}
/>
```

## Rendering

```bash
# Single render:
npx remotion render src/index.ts <CompositionId> --output out/video.mp4

# With custom props:
npx remotion render src/index.ts Reels15s \
  --props='{"hook":"texto","produto":"produto","cor":"#FF0000"}' \
  --output out/variacao-1.mp4

# Batch (all variants):
node scripts/batch-render.js
```

## Animation Patterns

```tsx
const frame = useCurrentFrame();

// Fade in during first 30 frames:
const opacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });

// Spring scale:
const scale = spring({ frame, fps: 30, config: { damping: 12 } });

// Text appearing word by word at frame 60:
const words = text.split(' ');
const visibleWords = words.filter((_, i) => frame >= 60 + i * 8);
```

## Adding a New Creative

1. Create `src/compositions/NewCreative.tsx` with typed props interface
2. Register in `src/Root.tsx` with appropriate dimensions and duration
3. Add variant data to `src/variants/hooks.ts` if doing batch
4. Test with `npm start` (Remotion Studio)
5. Render with `npx remotion render src/index.ts NewCreative`

## Constraints

- Always use `extrapolateLeft: 'clamp'` and `extrapolateRight: 'clamp'` in `interpolate()` unless intentional overflow
- Do not use `useEffect`, `useState`, or browser APIs — Remotion renders headlessly
- All assets must be in `/public` and referenced via `staticFile('filename')`
- Default FPS: 30 | Default width: 1080 | Default height: 1920 (9:16)
