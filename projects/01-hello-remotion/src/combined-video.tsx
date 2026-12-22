import React from "react";
import { Sequence } from "remotion";

import { IntroScene } from "./introscene";
import { VideoScene } from "./VideoScene";
import { usePeopleData } from "./hooks/usePeopleData";

const CombinedVideo: React.FC = () => {
  const people = usePeopleData();

  return (
    <>
      {/* Intro */}
      <Sequence from={0} durationInFrames={60}>
        <IntroScene />
      </Sequence>

      {people.map((person, index) => (
        <Sequence
          key={index}
          from={60 + index * 60}
          durationInFrames={60}
        >
          <VideoScene person={person} />
        </Sequence>
      ))}
    </>
  );
};

export default CombinedVideo;