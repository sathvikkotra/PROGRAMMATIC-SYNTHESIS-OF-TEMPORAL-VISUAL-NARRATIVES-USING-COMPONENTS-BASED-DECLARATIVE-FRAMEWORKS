import React from "react";
import {
    Sequence,
    OffthreadVideo,
    staticFile,
    Audio,
} from "remotion";
import { CouncilIntroScene } from "./CouncilIntroScene";
import { useCouncilData } from "./hooks/useCouncilData";

const FPS = 30;
const INTRO_FRAMES = 90; // 3 sec
const MEMBER_FRAMES = 90; // 3 sec
const OUTRO_FRAMES = 150; // 5 sec

export const CouncilTeamVideo: React.FC = () => {
    const people = useCouncilData();

    return (
        <>
            <Audio
                src={staticFile("audio/run.mp3")}
                volume={0.25}
            />
            {/* Intro */}
            <Sequence from={0} durationInFrames={INTRO_FRAMES}>
                <OffthreadVideo
                    src={staticFile("intro/intro.mp4")}
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                    }}
                />
            </Sequence>

            {/* Members */}
            <Sequence
                from={INTRO_FRAMES}
                durationInFrames={people.length * MEMBER_FRAMES}
            >
                <CouncilIntroScene />
            </Sequence>

            {/* Outro */}
            <Sequence
                from={INTRO_FRAMES + people.length * MEMBER_FRAMES}
                durationInFrames={OUTRO_FRAMES}
            >
                <OffthreadVideo
                    src={staticFile("outro/outro.mp4")}
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                    }}
                />
            </Sequence>
        </>
    );
};