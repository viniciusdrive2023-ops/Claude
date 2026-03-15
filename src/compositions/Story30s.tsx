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

export interface Story30sProps {
  hook: string;
  subtext: string;
  cta: string;
  cor: string;
  corTexto: string;
  bullet1?: string;
  bullet2?: string;
  bullet3?: string;
}

export const Story30s: React.FC<Story30sProps> = ({
  hook,
  subtext,
  cta,
  cor,
  corTexto,
  bullet1 = "Resultado comprovado",
  bullet2 = "Sem complicação",
  bullet3 = "Acesso imediato",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const bullets = [bullet1, bullet2, bullet3];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: cor,
        fontFamily: "sans-serif",
        flexDirection: "column",
        justifyContent: "space-between",
        paddingTop: 80,
        paddingBottom: 80,
        paddingLeft: 48,
        paddingRight: 48,
      }}
    >
      {/* HOOK section — 0-5s */}
      <Sequence from={0} durationInFrames={150}>
        <AbsoluteFill
          style={{
            paddingTop: 80,
            paddingLeft: 48,
            paddingRight: 48,
            justifyContent: "flex-start",
            alignItems: "flex-start",
          }}
        >
          <AnimatedText
            text={hook}
            startFrame={0}
            animationType="slideUp"
            fps={fps}
            style={{
              color: corTexto,
              fontSize: 68,
              fontWeight: 900,
              lineHeight: 1.1,
            }}
          />
        </AbsoluteFill>
      </Sequence>

      {/* BULLETS — 5-20s */}
      <Sequence from={150} durationInFrames={450}>
        <AbsoluteFill
          style={{
            paddingTop: 100,
            paddingLeft: 48,
            paddingRight: 48,
            justifyContent: "flex-start",
            alignItems: "flex-start",
            flexDirection: "column",
            gap: 40,
          }}
        >
          <AnimatedText
            text={subtext}
            startFrame={0}
            animationType="fadeIn"
            style={{
              color: corTexto,
              fontSize: 40,
              fontWeight: 400,
              opacity: 0.8,
              marginBottom: 24,
            }}
          />

          {bullets.map((bullet, i) => {
            const bulletStart = i * 40;
            const bulletOpacity = interpolate(
              frame - 150 - bulletStart,
              [0, 20],
              [0, 1],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );
            const bulletX = interpolate(
              frame - 150 - bulletStart,
              [0, 20],
              [-40, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            );

            return (
              <div
                key={i}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                  opacity: bulletOpacity,
                  transform: `translateX(${bulletX}px)`,
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: "50%",
                    backgroundColor: corTexto,
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <span
                    style={{
                      color: cor,
                      fontSize: 18,
                      fontWeight: 900,
                    }}
                  >
                    {i + 1}
                  </span>
                </div>
                <span
                  style={{
                    color: corTexto,
                    fontSize: 44,
                    fontWeight: 700,
                  }}
                >
                  {bullet}
                </span>
              </div>
            );
          })}
        </AbsoluteFill>
      </Sequence>

      {/* CTA — últimos 5s (frames 750-900) */}
      <Sequence from={750} durationInFrames={150}>
        <AbsoluteFill
          style={{
            justifyContent: "flex-end",
            alignItems: "center",
            paddingBottom: 120,
          }}
        >
          <div
            style={{
              backgroundColor: corTexto,
              paddingTop: 32,
              paddingBottom: 32,
              paddingLeft: 80,
              paddingRight: 80,
              borderRadius: 100,
              transform: `scale(${spring({ frame: frame - 750, fps, config: { damping: 10 }, from: 0.8, to: 1 })})`,
            }}
          >
            <p
              style={{
                color: cor,
                fontSize: 44,
                fontWeight: 900,
                margin: 0,
              }}
            >
              {cta}
            </p>
          </div>
        </AbsoluteFill>
      </Sequence>
    </AbsoluteFill>
  );
};
