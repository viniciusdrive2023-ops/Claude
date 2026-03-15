import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  interpolate,
  Sequence,
  spring,
  useVideoConfig,
} from "remotion";
import { Hook } from "../components/Hook";
import { AnimatedText } from "../components/AnimatedText";
import { Subtitle } from "../components/Subtitle";

export interface Reels15sProps {
  hook: string;
  subtext: string;
  cta: string;
  cor: string;
  corTexto: string;
  produto?: string;
}

export const Reels15s: React.FC<Reels15sProps> = ({
  hook,
  subtext,
  cta,
  cor,
  corTexto,
  produto = "Produto",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Background pulse at CTA section
  const bgOpacity = interpolate(frame, [300, 330], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // CTA pulse animation
  const ctaScale = spring({
    frame: frame - 310,
    fps,
    config: { damping: 8, stiffness: 80 },
    from: 0.9,
    to: 1,
  });

  const ctaPulse = interpolate(
    Math.sin((frame * Math.PI) / 15),
    [-1, 1],
    [0.97, 1.03]
  );

  return (
    <AbsoluteFill style={{ backgroundColor: cor, fontFamily: "sans-serif" }}>
      {/* HOOK — frames 0-120 (0-4s) */}
      <Sequence from={0} durationInFrames={150}>
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            paddingLeft: 40,
            paddingRight: 40,
          }}
        >
          <Hook text={hook} cor={cor} corTexto={corTexto} fps={fps} />
        </AbsoluteFill>
      </Sequence>

      {/* SUBTEXT — frames 90-270 (3-9s) */}
      <Sequence from={90} durationInFrames={180}>
        <AbsoluteFill
          style={{
            justifyContent: "flex-end",
            alignItems: "center",
            paddingBottom: 280,
            paddingLeft: 40,
            paddingRight: 40,
          }}
        >
          <AnimatedText
            text={subtext}
            startFrame={0}
            animationType="wordByWord"
            style={{
              color: corTexto,
              fontSize: 42,
              fontWeight: 600,
              textAlign: "center",
              lineHeight: 1.4,
              opacity: 0.9,
            }}
          />
        </AbsoluteFill>
      </Sequence>

      {/* LEGENDA animada — frames 90-270 */}
      <Sequence from={90} durationInFrames={180}>
        <AbsoluteFill
          style={{
            justifyContent: "flex-end",
            alignItems: "center",
            paddingBottom: 120,
          }}
        >
          <Subtitle
            text={subtext}
            startFrame={0}
            endFrame={180}
            style={{ maxWidth: 900 }}
          />
        </AbsoluteFill>
      </Sequence>

      {/* CTA — frames 300-450 (10-15s) */}
      <Sequence from={300} durationInFrames={150}>
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            backgroundColor: `rgba(0,0,0,${bgOpacity * 0.4})`,
            flexDirection: "column",
            gap: 32,
          }}
        >
          <AnimatedText
            text={produto}
            startFrame={0}
            animationType="slideUp"
            fps={fps}
            style={{
              color: corTexto,
              fontSize: 36,
              fontWeight: 400,
              textAlign: "center",
              opacity: 0.7,
              letterSpacing: "4px",
              textTransform: "uppercase",
            }}
          />

          {/* CTA Button */}
          <div
            style={{
              backgroundColor: corTexto,
              color: cor,
              paddingTop: 28,
              paddingBottom: 28,
              paddingLeft: 60,
              paddingRight: 60,
              borderRadius: 100,
              transform: `scale(${frame >= 310 ? ctaScale : 0.9} )`,
              marginTop: 16,
            }}
          >
            <p
              style={{
                fontSize: 40,
                fontWeight: 900,
                margin: 0,
                textAlign: "center",
                transform: `scale(${frame >= 320 ? ctaPulse : 1})`,
              }}
            >
              {cta}
            </p>
          </div>
        </AbsoluteFill>
      </Sequence>

      {/* Barra de progresso */}
      <AbsoluteFill style={{ justifyContent: "flex-end", alignItems: "stretch" }}>
        <div
          style={{
            height: 4,
            backgroundColor: corTexto,
            width: `${(frame / 450) * 100}%`,
            opacity: 0.4,
          }}
        />
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
