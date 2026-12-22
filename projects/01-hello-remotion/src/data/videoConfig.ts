import people from "./people.json";

export const FPS = 30;

export const INTRO_FRAMES = 60; // 2 seconds

export const VIDEO_FRAMES = 60; // 2 seconds

export const TOTAL_DURATION =
    INTRO_FRAMES +
    people.length * VIDEO_FRAMES;