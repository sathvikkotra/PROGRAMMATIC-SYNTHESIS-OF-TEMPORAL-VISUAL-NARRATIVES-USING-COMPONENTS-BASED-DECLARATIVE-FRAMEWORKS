import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';

/**
 * CountdownScene
 *
 * A simple countdown from 5 to 0.
 * Demonstrates:
 *  - Math.floor to derive a display value from frame number
 *  - interpolate() for color transitions
 *  - Conditional rendering based on frame
 *
 * Duration: 300 frames = 10 seconds at 30fps
 */
export const CountdownScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // How many seconds remain (counts down from 10 to 0)
  const totalSeconds = 10; // 10
  const elapsed = frame / fps;
  const remaining = Math.ceil(totalSeconds - elapsed);
  const displayNumber = remaining > 0 ? remaining : 0;

  // Scale pulses on every new second
  const frameWithinSecond = frame % fps;
  const pulse = interpolate(frameWithinSecond, [0, 10], [1.3, 1], {
    extrapolateRight: 'clamp',
  });

  // Colour shifts from white → red as time runs out
  const redValue = interpolate(frame, [0, durationInFrames], [200, 255], {
    extrapolateRight: 'clamp',
  });
  const greenBlueValue = interpolate(frame, [0, durationInFrames], [200, 50], {
    extrapolateRight: 'clamp',
  });
  const color = `rgb(${redValue}, ${greenBlueValue}, ${greenBlueValue})`;

  // Background darkens over time
  const bgLightness = interpolate(frame, [0, durationInFrames], [15, 5], {
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: `hsl(0, 0%, ${bgLightness}%)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'sans-serif',
      }}
    >
      <div
        style={{
          color,
          fontSize: 320,
          fontWeight: 800,
          transform: `scale(${pulse})`,
          lineHeight: 1,
        }}
      >
        {displayNumber}
      </div>

      <div
        style={{
          color: '#555',
          fontSize: 28,
          marginTop: 40,
          letterSpacing: '6px',
          textTransform: 'uppercase',
        }}
      >
        countdown
      </div>
    </AbsoluteFill>
  );
};
