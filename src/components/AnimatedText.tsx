import React from "react";
import { useCurrentFrame, interpolate, spring } from "remotion";

interface AnimatedTextProps {
  text: string;
  startFrame: number;
  style?: React.CSSProperties;
  animationType?: "fadeIn" | "slideUp" | "wordByWord";
  fps?: number;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({
  text,
  startFrame,
  style,
  animationType = "fadeIn",
  fps = 30,
}) => {
  const frame = useCurrentFrame();
  const relativeFrame = frame - startFrame;

  if (animationType === "fadeIn") {
    const opacity = interpolate(relativeFrame, [0, 20], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const translateY = interpolate(relativeFrame, [0, 20], [20, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return (
      <span
        style={{
          opacity,
          transform: `translateY(${translateY}px)`,
          display: "block",
          ...style,
        }}
      >
        {text}
      </span>
    );
  }

  if (animationType === "slideUp") {
    const scale = spring({
      frame: relativeFrame,
      fps,
      config: { damping: 12, stiffness: 100 },
    });
    const opacity = interpolate(relativeFrame, [0, 15], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });

    return (
      <span
        style={{
          opacity,
          transform: `scale(${scale})`,
          display: "block",
          ...style,
        }}
      >
        {text}
      </span>
    );
  }

  // wordByWord
  const words = text.split(" ");
  return (
    <span style={{ display: "block", ...style }}>
      {words.map((word, i) => {
        const wordFrame = relativeFrame - i * 5;
        const opacity = interpolate(wordFrame, [0, 10], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        return (
          <span key={i} style={{ opacity, display: "inline-block", marginRight: "0.25em" }}>
            {word}
          </span>
        );
      })}
    </span>
  );
};
