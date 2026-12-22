import React from "react";
import {
    Img,
    staticFile,
    useCurrentFrame,
    interpolate,
} from "remotion";

import { CouncilMember } from "./hooks/useCouncilData";

type Props = {
    person: CouncilMember;
};

export const CouncilMemberCard: React.FC<Props> = ({ person }) => {
    const frame = useCurrentFrame();

    const zoom = interpolate(frame, [0, 90], [1, 1.03]);

    const photoScale = interpolate(
        frame,
        [0, 15],
        [0.96, 1]
    );
    const cardOpacity = interpolate(
        frame,
        [0, 12, 78, 90],
        [0, 1, 1, 0]
    );
    const nameOpacity = interpolate(frame, [15, 30], [0, 1]);

    const positionOpacity = interpolate(frame, [25, 40], [0, 1]);

    const detailsOpacity = interpolate(frame, [35, 50], [0, 1]);
    const headerOpacity = interpolate(frame, [0, 18], [0, 1]);


    return (
        <div
            style={{
                width: "100%",
                height: "100%",
                position: "relative",
                overflow: "hidden",
                opacity: cardOpacity,
            }}
        >
            {/* Background */}
            <Img
                src={staticFile(`backgrounds/${person.background}`)}
                style={{
                    position: "absolute",
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    transform: `scale(${zoom})`,
                }}
            />

            {/* Premium Dark Overlay */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: `
            radial-gradient(circle at center,
                rgba(0,0,0,0.10) 0%,
                rgba(0,0,0,0.45) 55%,
                rgba(5,15,35,0.88) 100%
            ),
            linear-gradient(
                180deg,
                rgba(8,20,45,0.30) 0%,
                rgba(5,15,35,0.65) 100%
            )
        `,
                }}
            />
            {/* Premium Border */}
            <div
                style={{
                    position: "absolute",
                    inset: 20,
                    border: "2px solid rgba(255,215,0,0.30)",
                    borderRadius: 25,
                    boxShadow: "0 0 35px rgba(255,215,0,0.12)",
                    pointerEvents: "none",
                    zIndex: 1,
                }}
            />
            {/* Header */}
            <div
                style={{
                    position: "absolute",
                    top: 45,
                    width: "100%",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    opacity: headerOpacity,
                    zIndex: 2,
                }}
            >
                <div
                    style={{
                        width: 220,
                        height: 2,
                        background: "#FFD700",
                        marginBottom: 16,
                    }}
                />

                <div
                    style={{
                        color: "#FFFFFF",
                        fontSize: 46,
                        fontWeight: 800,
                        letterSpacing: 6,
                        textTransform: "uppercase",
                    }}
                >
                    TEAM SPORTS COUNCIL
                </div>

                <div
                    style={{
                        color: "#FFD700",
                        fontSize: 24,
                        letterSpacing: 8,
                        marginTop: 12,
                    }}
                >
                    2026 – 2027
                </div>

                <div
                    style={{
                        width: 220,
                        height: 2,
                        background: "#FFD700",
                        marginTop: 16,
                    }}
                />
            </div>
            {/* Content */}
            <div
                style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    opacity: cardOpacity,
                }}
            >
                <div
                    style={{
                        width: 760,
                        padding: "55px 70px 60px",
                        borderRadius: 35,

                        background: "rgba(255,255,255,0.08)",
                        backdropFilter: "blur(24px)",

                        border: "1.5px solid rgba(255,255,255,0.20)",

                        boxShadow:
                            "0 35px 80px rgba(0,0,0,0.45)",

                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                    }}
                >
                    {/* Photo */}

                    <Img
                        src={staticFile(`photos/${person.photo}`)}
                        style={{
                            width: 340,
                            height: 340,
                            borderRadius: "50%",
                            objectFit: "cover",

                            transform: `scale(${photoScale}) translateY(${Math.sin(frame / 18) * 3}px)`,
                            border: "8px solid #FFD700",

                            boxShadow:
                                `
    0 0 20px rgba(255,215,0,0.45),
    0 15px 45px rgba(0,0,0,0.45)
    `,
                        }}
                    />

                    {/* Name */}

                    <h1
                        style={{
                            marginTop: 35,
                            marginBottom: 12,

                            color: "white",

                            fontSize: 74,

                            fontWeight: 800,

                            letterSpacing: 3,

                            textAlign: "center",

                            textShadow:
                                "0 4px 15px rgba(0,0,0,0.4)",
                            opacity: nameOpacity,
                        }}
                    >
                        {person.name}
                    </h1>

                    {/* Position */}

                    <div
                        style={{
                            color: "#FFD700",

                            fontSize: 32,

                            letterSpacing: 8,

                            fontWeight: 700,

                            textTransform: "uppercase",

                            marginBottom: 30,
                            opacity: positionOpacity,
                        }}
                    >
                        {person.position}
                    </div>

                    {/* Divider */}

                    <div
                        style={{
                            width: 180,

                            height: 2,

                            background: "#FFD700",

                            marginBottom: 35,
                        }}
                    />
                    <div
                        style={{
                            width: "100%",
                            opacity: detailsOpacity,
                        }}
                    ></div>
                    {/* Department */}

                    <div
                        style={{
                            width: "100%",
                            display: "flex",
                            justifyContent: "space-between",
                            fontSize: 28,
                            color: "white",
                            marginTop: 15,
                        }}
                    >
                        <span style={{ color: "#FFD700", fontWeight: 700 }}>
                            Department
                        </span>

                        <span>{person.department}</span>
                    </div>

                    {/* Year */}

                    <div
                        style={{
                            width: "100%",
                            display: "flex",
                            justifyContent: "space-between",
                            fontSize: 28,
                            color: "white",
                            marginTop: 15,
                        }}
                    >
                        <span style={{ color: "#FFD700", fontWeight: 700 }}>
                            Year
                        </span>

                        <span>{person.year}</span>
                    </div>

                    {/* Gmail */}

                    <div
                        style={{
                            width: "100%",
                            display: "flex",
                            justifyContent: "space-between",
                            fontSize: 26,
                            color: "#E5E5E5",
                            marginTop: 18,
                        }}
                    >
                        <span style={{ color: "#FFD700", fontWeight: 700 }}>
                            Email
                        </span>

                        <span>{person.gmail}</span>
                    </div>
                    <div
                        style={{
                            width: "100%",
                            height: 1,
                            background: "rgba(255,215,0,0.35)",
                            marginTop: 30,
                            marginBottom: 15,
                        }}
                    />
                    {/* Footer */}
                    <div
                        style={{
                            width: "100%",
                            marginTop: 35,
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            flexDirection: "column",
                        }}
                    >
                        <div
                            style={{
                                width: "70%",
                                height: 1,
                                background: "rgba(255,215,0,0.35)",
                                marginBottom: 18,
                            }}
                        />

                        <div
                            style={{
                                color: "#FFD700",
                                fontSize: 26,
                                fontWeight: 700,
                                letterSpacing: 4,
                                textTransform: "uppercase",
                            }}
                        >
                            SRM AP UNIVERSITY
                        </div>

                        <div
                            style={{
                                color: "rgba(255,255,255,0.75)",
                                fontSize: 18,
                                marginTop: 8,
                                letterSpacing: 2,
                            }}
                        >
                            Amaravati, Andhra Pradesh
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};