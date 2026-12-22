import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

/**
 * HelloRemotionScene
 *
 * A simple introductory scene that demonstrates:
 *  - useCurrentFrame() — reading the current frame number
 *  - interpolate()     — mapping frame ranges to visual values
 *  - spring()          — physics-based animation
 *
 * Duration: 150 frames = 5 seconds at 30fps
 */
export const HelloRemotionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // --- Animations ---

  // Background fades from black to dark blue over the first 30 frames
  const bgOpacity = interpolate(frame, [0, 30], [0, 1], {
    extrapolateRight: 'clamp',
  });

  // Title springs in from below starting at frame 10
  const titleY = spring({
    frame: frame - 10, // delay by 10 frames
    fps,
    config: { damping: 12, stiffness: 80 },
    durationInFrames: 40,
  });
  // titleY goes 0 → 1; map that to translateY: 80px → 0px
  const titleTranslateY = interpolate(titleY, [0, 1], [80, 0]);

  // Subtitle fades in starting at frame 40
  const subtitleOpacity = interpolate(frame, [40, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Hint text at the bottom fades in late and then fades out near the end
  const hintOpacity = interpolate(frame, [80, 100, 130, 150], [0, 1, 1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: `rgba(10, 10, 30, ${bgOpacity})`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'sans-serif',
      }}
    >
      {/* Title */}
      <div
        style={{
          transform: `translateY(${titleTranslateY}px)`,
          color: '#ffffff',
          fontSize: 96,
          fontWeight: 700,
          letterSpacing: '-2px',
          textAlign: 'center',
        }}
      >
        Hello, sathvik 👋
      </div>

      {/* Subtitle */}
      <div
        style={{
          opacity: subtitleOpacity,
          color: '#a0a0c0',
          fontSize: 36,
          marginTop: 24,
          textAlign: 'center',
        }}
      >
        Videos, built with code.
      </div>

      {/* Current frame counter — useful for learning */}
      <div
        style={{
          position: 'absolute',
          bottom: 60,
          right: 80,
          color: '#404060',
          fontSize: 20,
          fontFamily: 'monospace',
        }}
      >
        frame: {frame}
      </div>

      {/* Hint text */}
      <div
        style={{
          opacity: hintOpacity,
          position: 'absolute',
          bottom: 60,
          left: 0,
          right: 0,
          textAlign: 'center',
          color: '#606080',
          fontSize: 22,
        }}
      >
        Open src/HelloRemotionScene.tsx and start experimenting ✨
      </div>
    </AbsoluteFill>
  );
};
