import React from 'react';
import {
  Sequence,
  useCurrentFrame,
  staticFile,
  Img,
  interpolate,
  Audio,
} from 'remotion';
import { usePeopleData, Person } from './hooks/usePeopleData';
import { getBackground } from "./ai/backgroundManager";

const FRAMES_PER_FIELD = 60;
const FRAMES_PER_PERSON = 180;

const COLORS = [
  '#1f3b73',
  '#2a7d5c',
  '#8c2d38',
  '#5a3e78',
];

const TEXT_COLORS = [
  '#FFFFFF', // White
  '#000000', // black
  '#b73939ff', // rock broen
  '#994d58ff', // pink
  '#bbbbbeff', // Cyan 
  '#FFFFFF', // White
  '#000000', // black
  '#b73939ff', // rock broen
  '#994d58ff', // pink
  '#bbbbbeff'
];

const PersonSlide: React.FC<{
  person: Person;
  index: number;
}> = ({ person, index }) => {
  const frame = useCurrentFrame();

  const localFrame = frame % FRAMES_PER_PERSON;

  const cameraZoom = interpolate(
    localFrame,
    [0, FRAMES_PER_PERSON],
    [1, 1.08]
  );

  const glow = interpolate(
    localFrame,
    [0, 90, 180],
    [0.6, 1, 0.6]
  );

  const panelScale = interpolate(
    localFrame,
    [0, 20],
    [0.92, 1]
  );
  const field = Math.floor(localFrame / FRAMES_PER_FIELD);
  const textBounce = interpolate(
    localFrame,
    [0, 10, 20, 30],
    [80, -15, 5, 0]
  );

  const textOpacity = interpolate(
    localFrame,
    [0, 15],
    [0, 1]
  );
  const transitionOpacity = interpolate(
    localFrame,
    [0, 20, 160, 180],
    [0, 1, 1, 0]
  );

  const transitionScale = interpolate(
    localFrame,
    [0, 180],
    [0.96, 1]
  );

  let opacity = 1;
  let scale = 1;
  let translateX = 0;
  let translateY = 0;
  let rotate = 0;
  const animationType = index % 10;

  if (animationType === 0) {
    opacity = interpolate(
      localFrame,
      [0, 30, 150, 180],
      [0, 1, 1, 0]
    );

    scale = interpolate(
      localFrame,
      [0, 30, 150, 180],
      [0.8, 1, 1, 0.8]
    );
  }
  if (animationType === 1) {
    translateX = interpolate(
      localFrame,
      [0, 30, 150, 180],
      [-600, 0, 0, 600]
    );
  }
  if (animationType === 2) {
    translateY = interpolate(
      localFrame,
      [0, 30, 150, 180],
      [600, 0, 0, -600]
    );
  }
  if (animationType === 3) {
    opacity = interpolate(
      localFrame,
      [0, 30, 150, 180],
      [0, 1, 1, 0]
    );

    rotate = interpolate(
      localFrame,
      [0, 30, 150, 180],
      [-20, 0, 0, 20]
    );
  }
  if (animationType === 4) {
    scale = interpolate(
      localFrame,
      [0, 15, 30, 150, 180],
      [0.5, 1.2, 1, 1, 0.5]
    );

    opacity = interpolate(
      localFrame,
      [0, 30, 150, 180],
      [0, 1, 1, 0]
    );

  }
  if (animationType === 5) {
    translateX = interpolate(
      localFrame,
      [0, 30, 150, 180],
      [-600, 0, 0, 600]
    );
  }
  if (animationType === 6) {
    translateY = interpolate(
      localFrame,
      [0, 30, 150, 180],
      [600, 0, 0, -600]
    );
  }
  if (animationType === 7) {
    opacity = interpolate(
      localFrame,
      [0, 30, 150, 180],
      [0, 1, 1, 0]
    );

    rotate = interpolate(
      localFrame,
      [0, 30, 150, 180],
      [-20, 0, 0, 20]
    );
  }
  if (animationType === 8) {
    scale = interpolate(
      localFrame,
      [0, 15, 30, 150, 180],
      [0.5, 1.2, 1, 1, 0.5]
    );

    opacity = interpolate(
      localFrame,
      [0, 30, 150, 180],
      [0, 1, 1, 0]
    );
  }

  const bgImage = getBackground(person.hobby);
  const textColor =
    TEXT_COLORS[index % TEXT_COLORS.length];
  let text = '';

  if (field === 0) {
    text = `Name: ${person.name}`;
  } else if (field === 1) {
    text = `Gmail: ${person.gmail}`;
  } else {
    text = `Hobby: ${person.hobby}`;
  }

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        opacity: transitionOpacity,
        transform: `scale(${transitionScale})`,
      }}
    >
      <Img
        src={staticFile(bgImage)}
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          top: 0,
          left: 0,
          opacity,
          transform: `
           translateX(${translateX}px)
           translateY(${translateY}px)
           scale(${scale * cameraZoom})
           rotate(${rotate}deg)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(rgba(0,0,0,0.35), rgba(0,0,0,0.65))",
          zIndex: 1,
        }}
      />
      <div
        style={{
          padding: '35px 70px',
          borderRadius: 24,
          background: 'rgba(255,255,255,0.08)',
          backdropFilter: 'blur(12px)',
          border: '1px solid rgba(255,255,255,0.15)',
          boxShadow: '0 8px 40px rgba(0,0,0,0.35)',
          zIndex: 3,
          opacity: glow,
          transform: `scale(${panelScale})`,
        }}
      >
        <h1
          style={{
            color: textColor,
            fontSize: 90,
            fontWeight: 700,
            letterSpacing: '4px',
            fontFamily: 'Poppins, Arial, sans-serif',
            textAlign: 'center',
            opacity: textOpacity,
            transform: `translateY(${textBounce}px)`,
            textShadow: '0px 4px 20px rgba(0,0,0,0.8)',
            filter: `blur(${interpolate(localFrame, [0, 20], [8, 0])}px)`,
            margin: 0,
          }}
        >
          {text}
        </h1>
      </div>
    </div>
  );
};

export const PeopleIntroScene: React.FC = () => {
  const people = usePeopleData();

  return (
    <>
      {people.map((person: Person, i: number) => (
        <Sequence
          key={i}
          from={i * FRAMES_PER_PERSON}
          durationInFrames={FRAMES_PER_PERSON}
        >
          <Audio
            src={staticFile("sounds/sweep.mp3")}
            volume={0.8}
          />
          <PersonSlide person={person} index={i} />
        </Sequence>
      ))}
    </>
  );
};