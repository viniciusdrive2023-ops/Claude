import React from "react";
import { useCurrentFrame, interpolate, spring } from "remotion";

interface HookProps {
  text: string;
  cor?: string;
  corTexto?: string;
  fps?: number;
}

export const Hook: React.FC<HookProps> = ({
  text,
  cor = "#000000",
  corTexto = "#FFFFFF",
  fps = 30,
}) => {
  const frame = useCurrentFrame();

  const scale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.8 },
    from: 0.85,
    to: 1,
  });

  const opacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const words = text.split(" ");

  return (
    <div
      style={{
        backgroundColor: cor,
        width: "100%",
        padding: "40px 48px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      <p
        style={{
          color: corTexto,
          fontSize: 64,
          fontWeight: 900,
          margin: 0,
          textAlign: "center",
          lineHeight: 1.15,
          letterSpacing: "-1px",
        }}
      >
        {words.map((word, i) => {
          const wordOpacity = interpolate(frame, [i * 4, i * 4 + 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <span key={i} style={{ opacity: wordOpacity, display: "inline-block", marginRight: "0.2em" }}>
              {word}
            </span>
          );
        })}
      </p>
    </div>
  );
};
