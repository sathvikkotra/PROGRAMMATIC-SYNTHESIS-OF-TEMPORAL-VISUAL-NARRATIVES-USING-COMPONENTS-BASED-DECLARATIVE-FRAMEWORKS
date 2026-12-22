import React from 'react';
import { Composition } from 'remotion';
import { HelloRemotionScene } from './HelloRemotionScene';
import { CountdownScene } from './CountdownScene';
import CombinedVideo from './combined-video';
import { PeopleIntroScene } from './PeopleIntroScene';
import { usePeopleData } from './hooks/usePeopleData';
import { TOTAL_DURATION } from "./data/videoConfig";
import { CouncilIntroScene } from "./CouncilIntroScene";
import { CouncilTeamVideo } from "./CouncilTeamVideo";
/**
 * RemotionRoot registers all the compositions (videos) in this project.
 * Add new <Composition> entries here as you build more scenes.
 */
export const RemotionRoot: React.FC = () => {
  const people = usePeopleData();
  return (
    <>
      {/* Scene 1 — Animated greeting */}
      <Composition
        id="HelloRemotionScene"
        component={HelloRemotionScene}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="HelloRemotionScenePortrait"
        component={HelloRemotionScene}
        durationInFrames={150}
        fps={30}
        width={1080}
        height={1920}
      />


      {/* Scene 2 — Countdown timer (explore interpolation) */}
      <Composition
        id="CountdownScene"
        component={CountdownScene}
        durationInFrames={300}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="CountdownScenePortrait"
        component={CountdownScene}
        durationInFrames={300}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CombinedVideo"
        component={CombinedVideo}
        durationInFrames={TOTAL_DURATION}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="CombinedVideoPortrait"
        component={CombinedVideo}
        durationInFrames={TOTAL_DURATION}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="PeopleIntro"
        component={PeopleIntroScene}
        durationInFrames={1260}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="PeopleIntroPortrait"
        component={PeopleIntroScene}
        durationInFrames={1080}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CouncilIntro"
        component={CouncilIntroScene}
        durationInFrames={people.length * 90}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="CouncilIntroPortrait"
        component={CouncilIntroScene}
        durationInFrames={people.length * 90}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="CouncilTeamVideo"
        component={CouncilTeamVideo}
        durationInFrames={
          90 + people.length * 90 + 90
        }
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="CouncilTeamVideoPortrait"
        component={CouncilTeamVideo}
        durationInFrames={
          90 + people.length * 90 + 150
        }
        fps={30}
        width={1080}
        height={1920}
      />
    </>
  );
};
