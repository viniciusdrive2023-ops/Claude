#!/usr/bin/env node

/**
 * batch-render.js
 *
 * Renderiza todas as variações de criativos definidas em src/variants/hooks.ts.
 * Gera um arquivo MP4 por variação em ./out/
 *
 * Uso:
 *   node scripts/batch-render.js
 *   node scripts/batch-render.js --composition Reels15s
 *   node scripts/batch-render.js --dry-run
 */

const { execSync } = require("child_process");
const path = require("path");
const fs = require("fs");

// Importar variações (require com transpile inline via ts-node se disponível)
let hooks;
try {
  // Tenta carregar via ts-node
  require("ts-node").register({ transpileOnly: true });
  hooks = require("../src/variants/hooks").hooks;
} catch {
  // Fallback: variações hardcoded
  hooks = [
    {
      id: "hook-01",
      hook: "Você sabia que 90% das pessoas erram isso?",
      subtext: "Descubra o método que está mudando resultados reais",
      cta: "Clique e saiba mais",
      cor: "#0A0A0A",
      corTexto: "#FFFFFF",
    },
    {
      id: "hook-02",
      hook: "O segredo que ninguém te conta sobre resultados",
      subtext: "Mais de 10.000 pessoas já transformaram sua rotina",
      cta: "Quero transformar também",
      cor: "#1A1A2E",
      corTexto: "#E94560",
    },
  ];
}

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const compositionArg = args.find((_, i) => args[i - 1] === "--composition");
const composition = compositionArg || "Reels15s";

const outDir = path.resolve(__dirname, "../out");
if (!fs.existsSync(outDir)) {
  fs.mkdirSync(outDir, { recursive: true });
}

console.log(`\n🎬 Batch Render — Composition: ${composition}`);
console.log(`📦 Variações encontradas: ${hooks.length}`);
console.log(`📁 Output: ${outDir}\n`);

if (dryRun) {
  console.log("🔍 DRY RUN — Comandos que seriam executados:\n");
}

let success = 0;
let failed = 0;

for (const variant of hooks) {
  const outputFile = path.join(outDir, `${composition}-${variant.id}.mp4`);
  const props = JSON.stringify({
    hook: variant.hook,
    subtext: variant.subtext,
    cta: variant.cta,
    cor: variant.cor,
    corTexto: variant.corTexto,
  });

  const cmd = `npx remotion render src/index.ts ${composition} --props='${props}' --output "${outputFile}"`;

  console.log(`▶ Renderizando: ${variant.id}`);
  console.log(`  Hook: "${variant.hook.slice(0, 50)}..."`);

  if (dryRun) {
    console.log(`  CMD: ${cmd}\n`);
    success++;
    continue;
  }

  try {
    execSync(cmd, { stdio: "inherit", cwd: path.resolve(__dirname, "..") });
    console.log(`  ✅ Salvo em: ${outputFile}\n`);
    success++;
  } catch (err) {
    console.error(`  ❌ Falhou: ${variant.id}\n`);
    failed++;
  }
}

console.log(`\n📊 Resultado:`);
console.log(`   ✅ Sucesso: ${success}`);
console.log(`   ❌ Falhas:  ${failed}`);
console.log(`   📁 Output:  ${outDir}\n`);
