import React from "react";
import { AbsoluteFill, OffthreadVideo, staticFile } from "remotion";
import { Person } from "./hooks/usePeopleData";

type Props = {
  person: Person;
};

export const VideoScene: React.FC<Props> = ({ person }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: "black",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <OffthreadVideo
        src={staticFile(`videos/${person.video}`)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
        }}
      />
    </AbsoluteFill>
  );
};