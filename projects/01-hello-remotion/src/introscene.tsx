import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const IntroScene: React.FC = () => {
    const frame = useCurrentFrame();

    const opacity = interpolate(
        frame,
        [0, 15, 45, 60],
        [0, 1, 1, 0]
    );

    const scale = interpolate(
        frame,
        [0, 60],
        [0.8, 1]
    );

    return (
        <AbsoluteFill
            style={{
                backgroundColor: "#000",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <h1
                style={{
                    color: "white",
                    fontSize: 90,
                    fontWeight: "bold",
                    letterSpacing: 6,
                    textAlign: "center",
                    opacity,
                    transform: `scale(${scale})`,
                    textShadow: "0px 0px 30px cyan",
                    fontFamily: "Poppins, sans-serif",
                }}
            >
                INTRODUCTION OF MY GANG
            </h1>
        </AbsoluteFill>
    );
};