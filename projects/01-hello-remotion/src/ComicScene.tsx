import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Person } from "./hooks/usePeopleData";

type Props = {
  person: Person;
};

export const ComicScene: React.FC<Props> = ({ person }) => {
  const comicFile = person.video.replace(".mp4", ".png");

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#111",
      }}
    >
      <Img
        src={staticFile(`comics/${comicFile}`)}
        style={{
          width: "75%",
          height: "75%",
          objectFit: "contain",
          borderRadius: 20,
        }}
      />
    </AbsoluteFill>
  );
};