import React from "react";
import { Sequence } from "remotion";
import { useCouncilData } from "./hooks/useCouncilData";
import { CouncilMemberCard } from "./CouncilMemberCard";

const FRAMES_PER_PERSON = 90;

export const CouncilIntroScene: React.FC = () => {
  const people = useCouncilData();

  return (
    <>
      {people.map((person, index) => (
        <Sequence
          key={index}
          from={index * FRAMES_PER_PERSON}
          durationInFrames={FRAMES_PER_PERSON}
        >
          <CouncilMemberCard person={person} />
        </Sequence>
      ))}
    </>
  );
};