import React from "react";
import { useCurrentFrame, interpolate } from "remotion";

interface SubtitleProps {
  text: string;
  startFrame: number;
  endFrame: number;
  style?: React.CSSProperties;
}

export const Subtitle: React.FC<SubtitleProps> = ({
  text,
  startFrame,
  endFrame,
  style,
}) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [startFrame, startFrame + 8, endFrame - 8, endFrame],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  if (frame < startFrame || frame > endFrame) return null;

  return (
    <div
      style={{
        backgroundColor: "rgba(0,0,0,0.85)",
        paddingTop: 12,
        paddingBottom: 12,
        paddingLeft: 24,
        paddingRight: 24,
        borderRadius: 8,
        opacity,
        ...style,
      }}
    >
      <p
        style={{
          color: "#FFFFFF",
          fontSize: 36,
          fontWeight: 700,
          margin: 0,
          textAlign: "center",
          lineHeight: 1.3,
        }}
      >
        {text}
      </p>
    </div>
  );
};
