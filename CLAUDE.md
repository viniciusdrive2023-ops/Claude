# Gerador de Criativos com Remotion — Instruções para Claude Code

## Visão Geral do Projeto

Este repositório é um **gerador de criativos em vídeo** usando [Remotion](https://remotion.dev) — um framework que transforma componentes React em vídeo renderizável.

Você, Claude Code, é o agente responsável por gerar, modificar e renderizar criativos automaticamente a partir de prompts do usuário.

---

## Estrutura do Projeto

```
remotion-creative-generator/
├── CLAUDE.md              ← você está aqui (leia antes de qualquer ação)
├── AGENTS.md              ← instruções para outros agentes de IA
├── package.json           ← dependências Remotion
├── remotion.config.ts     ← configuração de renderização
├── tsconfig.json          ← configuração TypeScript
├── src/
│   ├── index.ts           ← entry point (registra todas as compositions)
│   ├── Root.tsx           ← componente raiz com todas as compositions
│   ├── compositions/      ← criativos individuais (um arquivo por criativo)
│   │   ├── Reels15s.tsx   ← criativo 9:16 de 15 segundos
│   │   ├── Story30s.tsx   ← criativo story de 30 segundos
│   │   └── Square.tsx     ← criativo quadrado 1:1
│   ├── components/        ← componentes reutilizáveis
│   │   ├── AnimatedText.tsx
│   │   ├── Hook.tsx
│   │   └── Subtitle.tsx
│   └── variants/          ← variações de conteúdo (texto, cores, produtos)
│       └── hooks.ts       ← lista de hooks/textos para batch
├── scripts/
│   └── batch-render.js    ← renderiza múltiplas variações automaticamente
└── out/                   ← vídeos renderizados (gerado automaticamente)
```

---

## Como Criar um Novo Criativo

### 1. Criar o componente em `src/compositions/`

```tsx
// src/compositions/MeuCriativo.tsx
import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';

export const MeuCriativo: React.FC<{ texto: string; cor: string }> = ({ texto, cor }) => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 30], [0, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: cor, justifyContent: 'center', alignItems: 'center' }}>
      <h1 style={{ color: 'white', opacity, fontSize: 60 }}>{texto}</h1>
    </AbsoluteFill>
  );
};
```

### 2. Registrar em `src/Root.tsx`

```tsx
<Composition
  id="MeuCriativo"
  component={MeuCriativo}
  durationInFrames={450}  // 15s @ 30fps
  fps={30}
  width={1080}
  height={1920}  // 9:16 para Reels/Stories
  defaultProps={{ texto: 'Hook aqui', cor: '#000000' }}
/>
```

### 3. Renderizar

```bash
# Uma variação específica:
npx remotion render src/index.ts MeuCriativo --props='{"texto":"Novo hook","cor":"#FF0000"}'

# Todas as variações em batch:
npm run render:all
```

---

## Formatos de Criativos

| Formato | Dimensões | FPS | Duração | Uso |
|---------|-----------|-----|---------|-----|
| Reels/TikTok | 1080x1920 | 30 | 15-30s | Feed vertical |
| Stories | 1080x1920 | 30 | 5-15s | Stories efêmeros |
| Quadrado | 1080x1080 | 30 | 15-30s | Feed quadrado |
| Landscape | 1920x1080 | 30 | 15-60s | YouTube/LinkedIn |

---

## Padrões de Animação

### Hook de Abertura (0–30 frames)
- Fade in do texto principal
- Scale de 0.8 → 1.0
- Fundo sólido ou gradiente

### Corpo (30–300 frames)
- Texto animado palavra por palavra
- Imagens ou elementos com spring animation
- Legenda sincronizada

### CTA (300–450 frames)
- Botão ou texto de chamada pulsando
- Fade out suave

---

## Gerando Variações em Batch

Edite `src/variants/hooks.ts` para adicionar hooks:

```ts
export const hooks = [
  "Você sabia que 90% das pessoas erram isso?",
  "O segredo que ninguém te conta sobre [produto]",
  "3 erros que estão sabotando seus resultados",
  // ... adicione quantos quiser
];
```

Depois execute:
```bash
npm run render:all
# Gera um vídeo por hook em out/
```

---

## Regras Importantes

1. **Nunca modifique** `remotion.config.ts` sem checar a versão do Remotion primeiro
2. **Sempre use** `useCurrentFrame()` e `interpolate()` para animações — evite CSS transitions
3. **Props tipadas** — todo componente deve ter interface TypeScript definida
4. **FPS padrão**: 30fps para todos os criativos
5. **Formato padrão**: 1080x1920 (9:16) para criativos de tráfego pago

---

## Comandos Úteis

```bash
# Abrir Remotion Studio (preview visual):
npm start

# Renderizar composição específica:
npx remotion render src/index.ts <CompositionId> --output out/video.mp4

# Renderizar com props customizadas:
npx remotion render src/index.ts Reels15s \
  --props='{"hook":"Seu texto aqui","produto":"Nome do produto","cor":"#FF0000"}'

# Ver lista de compositions disponíveis:
npx remotion compositions src/index.ts

# Upgrade do Remotion:
npm run upgrade
```

---

## Instalação Inicial

```bash
node --version  # requer v18+
npm install
npm start       # abre o Remotion Studio no browser
```
