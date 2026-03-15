import React from "react";
import { Composition } from "remotion";
import { Reels15s, Reels15sProps } from "./compositions/Reels15s";
import { Story30s, Story30sProps } from "./compositions/Story30s";
import { Square, SquareProps } from "./compositions/Square";

const defaultReelsProps: Reels15sProps = {
  hook: "Você sabia que 90% das pessoas erram isso?",
  subtext: "Descubra o método que está mudando resultados reais",
  cta: "Clique e saiba mais",
  cor: "#0A0A0A",
  corTexto: "#FFFFFF",
  produto: "Curso Online",
};

const defaultStoryProps: Story30sProps = {
  hook: "O segredo que ninguém te conta",
  subtext: "Mais de 10.000 pessoas já transformaram sua rotina",
  cta: "Quero transformar também",
  cor: "#1A1A2E",
  corTexto: "#FFFFFF",
  bullet1: "Resultado comprovado",
  bullet2: "Sem complicação",
  bullet3: "Acesso imediato",
};

const defaultSquareProps: SquareProps = {
  hook: "3 erros que estão sabotando seus resultados",
  subtext: "Descubra como corrigir e escalar agora",
  cta: "Ver os 3 erros",
  cor: "#16213E",
  corTexto: "#FFFFFF",
  corAcento: "#E94560",
};

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Reels / TikTok — 15 segundos — 9:16 */}
      <Composition
        id="Reels15s"
        component={Reels15s}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={defaultReelsProps}
      />

      {/* Story — 30 segundos — 9:16 */}
      <Composition
        id="Story30s"
        component={Story30s}
        durationInFrames={900}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={defaultStoryProps}
      />

      {/* Quadrado — 15 segundos — 1:1 */}
      <Composition
        id="Square"
        component={Square}
        durationInFrames={450}
        fps={30}
        width={1080}
        height={1080}
        defaultProps={defaultSquareProps}
      />
    </>
  );
};
