import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, IconeTraco, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0111-12 — "E se a visita terminasse com uma nota?" (grade 11/01/2027 · 12h · E SE…? · Pictograma cinematográfico).
 * Cinco estrelas sobre a casa → a nota é do corretor (hora, escuta, resposta) → o cliente agradece e o carro vai embora → estrelas apagadas →
 * uma pergunta na saída, a anotação e a trena → a quinta estrela acende. Hipótese criativa, sem marca de aplicativo.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Ico: React.FC<{ nome: React.ComponentProps<typeof IconeTraco>["nome"]; x: number; y: number; s?: number; cor?: string; p?: number }> = ({ nome, x, y, s = 1, cor, p = 1 }) => <g transform={`translate(${x} ${y}) scale(${2.6 * s})`} opacity={p}><IconeTraco nome={nome} cor={cor} w={3.4} /></g>;
export const Estrela: React.FC<{ x: number; y: number; s?: number; on: number; cor?: string }> = ({ x, y, s = 1, on, cor = NOIR.branco }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -62 L18 -20 L62 -16 L28 14 L39 58 L0 34 L-39 58 L-28 14 L-62 -16 L-18 -20 Z" fill={on > 0.5 ? cor : FUNDO} stroke={on > 0.5 ? cor : NOIR.cinza} strokeWidth={8} strokeLinejoin="round" style={{ filter: on > 0.5 ? `drop-shadow(0 0 18px ${cor})` : undefined }} />;
/** Cinco estrelas centradas em x; `n` acesas. */
export const Cinco: React.FC<{ x: number; y: number; n: number; s?: number; cor?: string }> = ({ x, y, n, s = 1, cor }) => <g>{[0, 1, 2, 3, 4].map((i) => { const k = Math.max(0, Math.min(1, n - i)); return <Estrela key={i} x={x + (i - 2) * 158 * s} y={y} s={s * (0.9 + 0.1 * k + 0.16 * Math.sin(Math.PI * k))} on={k} cor={cor} />; })}</g>;
const CasaN: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} fill={FUNDO} stroke={NOIR.branco} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round"><path d="M-110 0 V-120 L0 -220 L110 -120 V0 Z" /><path d="M-30 0 V-76 H30 V0" fill="none" /></g>;
/** Carro de lado, com farol e lanterna. */
const Carro: React.FC<{ x: number; y: number; t: number; o: number }> = ({ x, y, t, o }) => o < 0.01 ? null : <g transform={`translate(${x} ${y + 2 * Math.sin(t * 18)})`} opacity={o} fill={FUNDO} stroke={NOIR.branco} strokeWidth={11} strokeLinejoin="round"><path d="M-190 -34 V-90 Q-186 -110 -160 -114 L-104 -122 L-60 -178 Q-50 -190 -30 -190 H66 Q84 -190 94 -176 L130 -118 L176 -106 Q192 -100 192 -82 V-34 Z" /><path d="M-56 -122 L-24 -164 H20 V-122 Z M44 -122 V-164 H68 L98 -122 Z" fill="none" strokeWidth={8} /><circle cx={-108} cy={-34} r={36} /><circle cx={112} cy={-34} r={36} /><circle cx={-186} cy={-78} r={8} fill={NOIR.vermelho} stroke={NOIR.vermelho} /></g>;
const TrenaN: React.FC<{ x: number; y: number; p: number; o: number }> = ({ x, y, p, o }) => o < 0.01 ? null : <g transform={`translate(${x} ${y})`} opacity={o} stroke={NOIR.branco} strokeWidth={10} strokeLinejoin="round"><rect x={46} y={16} width={270 * p} height={34} fill={A.hex} stroke={A.hex} />{Array.from({ length: Math.floor(8 * p) }).map((_, i) => <path key={i} d={`M${76 + i * 32} 18 v14`} stroke="#01290B" strokeWidth={5} />)}<path d="M-64 54 V-20 Q-64 -60 -24 -60 H20 Q56 -60 56 -24 V54 Z" fill={FUNDO} /><circle cx={-4} cy={-4} r={24} fill="none" /></g>;

export const Nota: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const e1 = 1 - prog(t, c.t_hora - 0.75, 0.3);
  const e2 = prog(t, c.t_hora - 0.55, 0.3) * (1 - prog(t, c.p_ruim - 1.1, 0.3));
  const e3 = prog(t, c.p_ruim - 0.9, 0.35) * (1 - prog(t, c.v_silencio - 0.75, 0.3));
  const e4 = prog(t, c.v_silencio - 0.55, 0.3) * (1 - prog(t, c.a_saida - 0.75, 0.3));
  const e5 = prog(t, c.a_saida - 0.55, 0.35) * (1 - prog(t, c.a_anote - 0.5, 0.3));
  const e6 = prog(t, c.a_anote - 0.3, 0.35) * (1 - prog(t, c.d_calcada - 0.9, 0.25));
  const e7 = prog(t, c.d_calcada - 0.7, 0.3);
  const voce = prog(t, c.t_voce - 0.35, 0.55, ease.inOut), vai = prog(t, c.p_carro - 0.1, 1.9, ease.inOut), perg = prog(t, c.a_faltou - 0.35, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.03, y: 0 },
        { t: c.h_aplicativo, s: 1.0, y: 0, e: ease.inOut },
        { t: c.t_voce + 0.2, s: 1.04, y: 0, e: ease.inOut },
        { t: c.t_hora, s: 1.0, e: ease.inOut },
        { t: c.t_soube, s: 1.03, e: ease.inOut },
        { t: c.p_ruim, s: 1.0, e: ease.inOut },
        { t: c.p_carro, s: 1.03, e: ease.inOut },
        { t: c.v_silencio, s: 1.0, e: ease.inOut },
        { t: c.v_cinco, s: 1.04, e: ease.inOut },
        { t: c.a_saida, s: 1.0, e: ease.inOut },
        { t: c.a_faltou, s: 1.03, e: ease.inOut },
        { t: c.a_anote, s: 1.0, e: ease.inOut },
        { t: c.a_trena, s: 1.03, e: ease.inOut },
        { t: c.d_calcada, s: 1.0, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · nota para a casa → nota para você */}
          {e1 > 0.01 ? <g opacity={e1}><Halo x={540 + 170 * voce} y={840} r={380} p={0.6} cor={voce > 0.5 ? A.hex : "#FFFFFF"} /><Cinco x={540} y={640} n={voce > 0.02 ? 5 : 5 * prog(t, 0.05, c.h_nota + 0.3, ease.linear)} s={0.95} cor={voce > 0.5 ? A.hex : NOIR.branco} />
            <CasaN x={540 - 170 * voce} y={CHAO} s={1.35 - 0.35 * voce} o={1 - 0.6 * voce} /><Figura t={t} x={540 + 170 * voce} y={CHAO} s={1.05} pose={voce > 0.5 ? "bracosAbertos" : "pe"} p={prog(t, c.t_casa + 0.3, 0.35)} tom={voce > 0.5 ? "verde" : "luz"} /></g> : null}
          {/* 2 · três perguntas */}
          {e2 > 0.01 ? <g opacity={e2}><Halo x={540} y={820} r={400} p={0.5} />{([["relogio", c.t_hora], ["chat", c.t_ouviu], ["lampada", c.t_soube]] as [React.ComponentProps<typeof IconeTraco>["nome"], number][]).map(([n, at], i) => { const p = prog(t, at - 0.3, 0.25); const x = 230 + i * 310; return <g key={n} opacity={0.18 + 0.82 * p}><circle cx={x} cy={680} r={124} fill={FUNDO} stroke={p > 0.5 ? A.hex : NOIR.cinza} strokeWidth={9} style={{ filter: p > 0.5 ? `drop-shadow(0 0 18px ${A.hex})` : undefined }} /><Ico nome={n} x={x} y={680} s={1.25} cor={p > 0.5 ? A.hex : NOIR.cinza} /></g>; })}<Figura t={t} x={540} y={CHAO} s={0.92} pose="pe" /></g> : null}
          {/* 3 · agradece e vai embora */}
          {e3 > 0.01 ? <g opacity={e3}><Halo x={400} y={860} r={380} p={0.4} /><path d={`M80 ${CHAO} H1000`} stroke={NOIR.cinza} strokeWidth={6} strokeLinecap="round" /><Figura t={t} x={250} y={CHAO} s={0.95} pose="pe" />
            {t < c.p_carro - 0.15 ? <Figura t={t} x={470} y={CHAO} s={0.95} pose={t > c.p_agradece - 0.3 ? "apontando" : "pe"} flip p={1 - prog(t, c.p_carro - 0.35, 0.2)} /> : null}<Carro x={760 + 560 * vai} y={CHAO} t={t} o={prog(t, c.p_ruim - 0.5, 0.3) * (1 - prog(t, c.p_carro + 1.3, 0.4))} />
            {t > c.p_ninguem - 0.2 && t < c.p_agradece - 0.35 ? <Ico nome="chat" x={480} y={690} s={1.3} cor={NOIR.cinza} p={prog(t, c.p_ninguem - 0.2, 0.25)} /> : null}{t > c.p_ninguem - 0.1 && t < c.p_agradece - 0.35 ? <path d="M400 610 L560 770" stroke={NOIR.vermelho} strokeWidth={14} strokeLinecap="round" /> : null}
            {t > c.p_outro - 0.65 ? <g opacity={prog(t, c.p_outro - 0.65, 0.25)}><path d="M560 560 h330 q34 0 34 34 v120 q0 34 -34 34 h-190 l-60 60 v-60 h-80 q-34 0 -34 -34 v-120 q0 -34 34 -34 Z" fill={FUNDO} stroke={NOIR.vermelho} strokeWidth={9} strokeLinejoin="round" /><Figura t={t} x={724} y={740} s={0.42} pose="pe" tom="cinza" /></g> : null}</g> : null}
          {/* 4 · silêncio */}
          {e4 > 0.01 ? <g opacity={e4}><Halo x={540} y={820} r={380} p={0.35} /><Cinco x={540} y={760} n={0} s={0.98} /><path d={`M${180} 760 H${180 + 720 * prog(t, c.v_cinco - 0.3, 0.45)}`} stroke={NOIR.vermelho} strokeWidth={14} strokeLinecap="round" opacity={prog(t, c.v_cinco - 0.35, 0.1)} /><Figura t={t} x={540} y={CHAO} s={0.95} pose="cabisbaixo" tom="cinza" /></g> : null}
          {/* 5 · a pergunta na saída */}
          {e5 > 0.01 ? <g opacity={e5}><Halo x={660} y={840} r={380} p={0.6} cor={perg > 0.5 ? A.hex : "#FFFFFF"} /><CasaN x={200} y={CHAO} s={0.95} o={0.55} /><Figura t={t} x={500} y={CHAO} s={0.98} pose={perg > 0.5 ? "apontando" : "pe"} tom="verde" /><Figura t={t} x={820} y={CHAO} s={0.98} pose="pe" />
            {perg > 0.01 ? <g opacity={perg} transform={`translate(0 ${20 * (1 - perg)})`}><path d="M264 540 H816 Q850 540 850 574 V716 Q850 750 816 750 H590 L530 816 V750 H264 Q230 750 230 716 V574 Q230 540 264 540 Z" fill={FUNDO} stroke={A.hex} strokeWidth={9} strokeLinejoin="round" /><text x={540} y={628} textAnchor="middle" fill={NOIR.branco} fontFamily="Manrope" fontWeight={800} fontSize={64}>O que faltou</text><text x={540} y={708} textAnchor="middle" fill={A.hex} fontFamily="Manrope" fontWeight={800} fontSize={64}>nesta visita?</text></g> : null}</g> : null}
          {/* 6 · anote e corrija */}
          {e6 > 0.01 ? <g opacity={e6}><Halo x={540} y={800} r={400} p={0.6} cor={A.hex} /><g fill={FUNDO} stroke={NOIR.branco} strokeWidth={10} strokeLinejoin="round"><rect x={330} y={540} width={420} height={360} rx={24} /></g>{[0, 1, 2].map((i) => { const p = prog(t, c.a_anote + 0.1 + i * 0.4, 0.4); return <g key={i}><path d={`M430 ${626 + i * 94} h${250 * p}`} stroke={NOIR.branco} strokeWidth={13} strokeLinecap="round" opacity={p > 0.01 ? 1 : 0} /><path d={`M366 ${626 + i * 94} l12 12 l22 -28`} fill="none" stroke={A.hex} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={p} /></g>; })}
            <Figura t={t} x={300} y={CHAO} s={0.72} pose="pe" tom="verde" /><TrenaN x={470} y={1070} p={prog(t, c.a_trena - 0.3, 0.45)} o={prog(t, c.a_trena - 1.7, 0.3)} /></g> : null}
          {/* 7 · a quinta estrela */}
          {e7 > 0.01 ? <g opacity={e7}><Halo x={540} y={820} r={420} p={0.8} cor={A.hex} /><Cinco x={540} y={660} n={4 + prog(t, c.d_calcada - 0.1, 0.35)} s={0.98} cor={A.hex} /><path d={`M120 ${CHAO} H960`} stroke={NOIR.cinza} strokeWidth={6} strokeLinecap="round" /><Figura t={t} x={400} y={CHAO} s={1.05} pose="pe" tom="verde" /><Figura t={t} x={680} y={CHAO} s={1.05} pose="apontando" flip /></g> : null}
        </svg>
        <Pilula t={t} at={c.t_hora - 0.2} ate={c.p_ruim - 1.2} x={230} y={850} texto="NA HORA?" tom="branco" size={36} />
        <Pilula t={t} at={c.t_ouviu} ate={c.p_ruim - 1.2} x={540} y={850} texto="OUVIU?" tom="branco" size={36} />
        <Pilula t={t} at={c.t_soube - 0.2} ate={c.p_ruim - 1.2} x={850} y={850} texto="SOUBE?" tom="branco" size={36} />
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_casa - 0.75} linhas={[{ texto: "E SE A VISITA", size: 80 }, { texto: "TIVESSE NOTA?", cor: "verde", size: 88 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_casa - 0.35} ate={c.p_ruim - 1.2} linhas={[{ texto: "NÃO É DA CASA", size: 80 }, { texto: "É SUA", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_ruim - 0.7} ate={c.v_silencio - 0.8} linhas={[{ texto: "QUASE NINGUÉM", size: 80 }, { texto: "AVISA", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_silencio - 0.4} ate={c.a_saida - 0.8} linhas={[{ texto: "SILÊNCIO", size: 80 }, { texto: "NÃO É NOTA CINCO", cor: "verde", size: 76 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_saida - 0.4} ate={c.a_defenda - 0.75} linhas={[{ texto: "NA SAÍDA", size: 80 }, { texto: "UMA PERGUNTA", cor: "verde", size: 88 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_defenda - 0.5} ate={c.d_calcada - 1.0} linhas={[{ texto: "NÃO SE DEFENDA", size: 80 }, { texto: "ANOTE", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_calcada - 0.6} ate={c.cta_quer - 0.2} linhas={[{ texto: "MELHOR OUVIR", size: 80 }, { texto: "NA CALÇADA", cor: "verde", size: 92 }]} top={270} respiro={20} />
    </div>
  );
};
