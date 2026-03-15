export interface HookVariant {
  id: string;
  hook: string;
  subtext: string;
  cta: string;
  cor: string;
  corTexto: string;
}

export const hooks: HookVariant[] = [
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
  {
    id: "hook-03",
    hook: "3 erros que estão sabotando seus resultados",
    subtext: "Erro #1: Fazer sem estratégia. Veja como corrigir agora",
    cta: "Ver os 3 erros",
    cor: "#16213E",
    corTexto: "#0F3460",
  },
  {
    id: "hook-04",
    hook: "Isso mudou tudo para mim em 30 dias",
    subtext: "Sem fórmula mágica — só método e consistência",
    cta: "Ver o método completo",
    cor: "#2D132C",
    corTexto: "#EE4540",
  },
  {
    id: "hook-05",
    hook: "Por que você não está tendo resultados ainda?",
    subtext: "A resposta vai te surpreender — e é simples de resolver",
    cta: "Descobrir agora",
    cor: "#1B1B2F",
    corTexto: "#F5A623",
  },
];

export const produtos = [
  "Curso Online",
  "Consultoria",
  "Produto Digital",
  "Infoproduto",
  "Mentoría",
];
