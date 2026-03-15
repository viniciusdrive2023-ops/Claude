import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Sequence,
  spring,
  useVideoConfig,
} from "remotion";
import { AnimatedText } from "../components/AnimatedText";

export interface SquareProps {
  hook: string;
  subtext: string;
  cta: string;
  cor: string;
  corTexto: string;
  corAcento?: string;
}

export const Square: React.FC<SquareProps> = ({
  hook,
  subtext,
  cta,
  cor,
  corTexto,
  corAcento = "#F5A623",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineWidth = interpolate(frame, [20, 60], [0, 120], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaOpacity = interpolate(frame, [270, 300], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ctaScale = spring({
    frame: Math.max(0, frame - 270),
    fps,
    config: { damping: 12, stiffness: 100 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: cor,
        fontFamily: "sans-serif",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        paddingLeft: 72,
        paddingRight: 72,
        gap: 32,
      }}
    >
      {/* Acento decorativo */}
      <div
        style={{
          height: 6,
          width: lineWidth,
          backgroundColor: corAcento,
          borderRadius: 3,
        }}
      />

      {/* Hook */}
      <AnimatedText
        text={hook}
        startFrame={10}
        animationType="slideUp"
        fps={fps}
        style={{
          color: corTexto,
          fontSize: 72,
          fontWeight: 900,
          lineHeight: 1.1,
          letterSpacing: "-2px",
        }}
      />

      {/* Subtext */}
      <Sequence from={80}>
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "flex-start",
            paddingLeft: 72,
            paddingRight: 72,
            paddingTop: 440,
          }}
        >
          <AnimatedText
            text={subtext}
            startFrame={0}
            animationType="fadeIn"
            style={{
              color: corTexto,
              fontSize: 36,
              fontWeight: 400,
              opacity: 0.75,
              lineHeight: 1.5,
            }}
          />
        </AbsoluteFill>
      </Sequence>

      {/* CTA */}
      <div
        style={{
          position: "absolute",
          bottom: 80,
          left: 72,
          right: 72,
          opacity: ctaOpacity,
          transform: `scale(${ctaScale})`,
        }}
      >
        <div
          style={{
            backgroundColor: corAcento,
            paddingTop: 28,
            paddingBottom: 28,
            paddingLeft: 48,
            paddingRight: 48,
            borderRadius: 12,
            display: "inline-block",
          }}
        >
          <p
            style={{
              color: cor,
              fontSize: 36,
              fontWeight: 900,
              margin: 0,
            }}
          >
            {cta}
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};
