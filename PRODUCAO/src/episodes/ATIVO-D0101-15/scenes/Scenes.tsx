import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import { A, aa, CamNoir, Figura, Halo, Holofote, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0101-15 — "Cada farol pisca de um jeito" (grade 01/01/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Plano contínuo, sem corte: três faróis na costa e o navegante no barco; cada um pisca num ritmo, desenhado em traço e ponto →
 * piscam iguais e as torres somem: só luzes → as luzes viram anúncios iguais → um ganha ritmo próprio: bairro, dia, informação;
 * TODA QUINTA acende no calendário → o anúncio vira farol e o cliente reconhece a luz. Fonte: Wikipedia ("Light characteristic", "Lighthouse").
 * Ritmos de exemplo; nenhum farol real.
 */
const CHAO = 1190;
const COSTA = 960;
type P = { t: number; tl: Timeline };
const L = "rgba(244,244,242,0.75)";
const XS = [210, 540, 870];
/** ritmos: [início, duração] dentro de um ciclo de 3,2 s */
export const RITMOS: [number, number][][] = [[[0.1, 1.3]], [[0.1, 0.35], [0.75, 0.35]], [[0.1, 0.3], [0.65, 0.3], [1.2, 0.3]]];
const CICLO = 3.2;
export const pulso = (r: [number, number][], u: number) => {
  const x = ((u % CICLO) + CICLO) % CICLO;
  return Math.max(0, ...r.map(([a, d]) => Math.min(1, Math.max(0, (x - a) / 0.1)) * Math.min(1, Math.max(0, (a + d - x) / 0.14))));
};
/** Farol em linha fina, com o facho para os dois lados. */
export const Farol: React.FC<{ x: number; y: number; s?: number; k: number; torre?: number; cor?: string }> = ({ x, y, s = 1, k, torre = 1, cor = NOIR.branco }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <defs>
      <linearGradient id={`fd${Math.round(x)}`} x1="0" x2="1"><stop offset="0" stopColor={cor} stopOpacity={0.55} /><stop offset="1" stopColor={cor} stopOpacity={0} /></linearGradient>
      <linearGradient id={`fe${Math.round(x)}`} x1="1" x2="0"><stop offset="0" stopColor={cor} stopOpacity={0.55} /><stop offset="1" stopColor={cor} stopOpacity={0} /></linearGradient>
    </defs>
    <g opacity={k}><path d="M0 -262 L190 -318 V-206 Z" fill={`url(#fd${Math.round(x)})`} /><path d="M0 -262 L-190 -318 V-206 Z" fill={`url(#fe${Math.round(x)})`} /></g>
    <g opacity={torre} fill="rgba(8,8,8,0.95)" stroke={L} strokeWidth={4.5} strokeLinejoin="round">
      <path d="M-46 0 L-28 -226 H28 L46 0 Z" /><path d="M-42 -52 H42 M-37 -112 H37 M-32 -172 H32" strokeWidth={3} />
      <path d="M-40 -226 H40 M-24 -226 V-284 H24 V-226" /><path d="M-32 -284 L0 -318 L32 -284 Z" />
    </g>
    <Halo x={0} y={-256} r={110} p={0.75 * k} cor={cor} /><circle cx={0} cy={-256} r={15} fill={cor} opacity={0.2 + 0.8 * k} />
  </g>
);
/** Ritmo desenhado: traço longo ou curtos, com um cursor que acompanha o tempo. */
const Ritmo: React.FC<{ x: number; y: number; r: [number, number][]; p: number; u: number; cor: string }> = ({ x, y, r, p, u, cor }) => {
  if (p <= 0.001) return null;
  const W = 210, e = W / 1.7; const total = r[r.length - 1][0] + r[r.length - 1][1] - r[0][0]; const x0 = x - (total * e) / 2;
  const k = pulso(r, u);
  return <g opacity={p}>{r.map(([a, d], i) => <line key={i} x1={x0 + (a - r[0][0]) * e + 7} x2={x0 + (a - r[0][0] + d) * e - 7} y1={y} y2={y} stroke={cor} strokeWidth={14 + 4 * k} strokeLinecap="round" />)}</g>;
};
/** Anúncio: cartão com casinha; iguais, exceto o do corretor. */
const Cartao: React.FC<{ x: number; y: number; k: number; cor: string; p: number }> = ({ x, y, k, cor, p }) => (
  <g transform={`translate(${x} ${y})`} opacity={p * (0.35 + 0.65 * k)}>
    <rect x={-92} y={-78} width={184} height={156} rx={16} fill={cor === A.hex ? aa(0.1 + 0.18 * k) : `rgba(${22 + 30 * k},${22 + 30 * k},${22 + 28 * k},0.96)`} stroke={cor} strokeWidth={4.5} />
    <path d="M-38 26 V-16 L0 -48 L38 -16 V26 Z" fill="none" stroke={cor} strokeWidth={4.5} strokeLinejoin="round" /><line x1={-54} y1={52} x2={30} y2={52} stroke={cor} strokeWidth={8} strokeLinecap="round" />
  </g>
);

export const Costa: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const igual = prog(t, c.p_todos - 0.2, 0.4);
  const torre = 1 - prog(t, c.p_luzes - 0.5, 0.6);
  const mar = 1 - prog(t, c.v_anuncios - 1.2, 0.6);
  const ads = prog(t, c.v_anuncios - 0.5, 0.7);
  const meu = prog(t, c.a_ritmo - 0.2, 0.5);
  const cal = luz(t, c.a_dia - 0.7, c.a_informacao + 40, 0.5, 0.4) * (1 - prog(t, c.d_sinal - 0.5, 0.4));
  const quinta = prog(t, c.a_quinta - 0.2, 0.4);
  const fim = prog(t, c.d_sinal - 0.4, 0.6, ease.inOut);
  const rit = [prog(t, c.t_longo - 0.3, 0.4), prog(t, c.t_curtos - 0.3, 0.4), prog(t, c.t_ritmo - 0.2, 0.4)];
  const mapa = prog(t, c.t_mapa - 0.3, 0.4);
  /* fases alinhadas para o clarão cair na palavra */
  const u = [t - c.t_longo + 0.25, t - c.t_curtos + 0.25, t - c.t_ritmo + 0.2];
  const ky = pulso(RITMOS[1], (t - c.p_iguais) * 1.4 + 0.2);
  const kad = 0.25 + 0.75 * pulso([[0.1, 0.6]], (t - c.v_iguais) * 2.4 + 0.3);
  const kmeu = 0.35 + 0.65 * pulso(RITMOS[2], (t - c.a_ritmo) * 1.3 + 0.2);
  const CAL = { x: 300, y: 600 };
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.06, y: 20 },
        { t: c.h_diferente, s: 1.0, e: ease.inOut },
        { t: c.t_navegante, s: 1.05, y: -30, e: ease.inOut },
        { t: c.t_longo, s: 1.0, y: 0, e: ease.inOut },
        { t: c.p_luzes, s: 1.05, y: 10, e: ease.inOut },
        { t: c.v_anuncios, s: 1.0, y: 0, e: ease.inOut },
        { t: c.v_iguais, s: 1.04, e: ease.inOut },
        { t: c.a_bairro, s: 1.0, e: ease.inOut },
        { t: c.a_quinta, s: 1.03, y: -10, e: ease.inOut },
        { t: c.d_sinal, s: 1.0, y: 0, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* a costa e o mar */}
          <g opacity={mar}>
            <path d={`M-300 ${COSTA} H1380`} stroke={L} strokeWidth={2.5} opacity={0.7 * torre} />
            {[0, 1, 2, 3].map((i) => <path key={i} d={`M-300 ${1040 + i * 48} ${Array.from({ length: 18 }, () => "q 25 -14 50 0 t 50 0").join(" ")}`} transform={`translate(${-((t * (14 + i * 5)) % 100)} 0)`} fill="none" stroke="rgba(244,244,242,0.28)" strokeWidth={2.5} />)}
            {XS.map((x, i) => <Farol key={x} x={x} y={COSTA} s={0.98} torre={torre} k={igual > 0.5 ? ky : pulso(RITMOS[i], u[i])} />)}
            {XS.map((x, i) => <Ritmo key={x} x={x} y={COSTA + 34} r={RITMOS[i]} u={u[i]} p={rit[i] * (1 - igual)} cor={mapa > 0.5 ? A.hex : NOIR.branco} />)}
            {/* o barco do navegante */}
            <g transform={`translate(${540 + 14 * Math.sin(t * 0.7)} ${1192 + 6 * Math.sin(t * 1.5)}) rotate(${2.2 * Math.sin(t * 1.2)})`}>
              <Figura t={t} x={0} y={2} s={0.36} pose={t > c.t_navegante - 0.3 && t < c.p_todos ? "apontando" : igual > 0.5 ? "cabisbaixo" : "pe"} tom="luz" />
              <path d="M-120 -30 H120 L84 34 H-84 Z" fill="rgba(8,8,8,0.96)" stroke={NOIR.branco} strokeWidth={5} strokeLinejoin="round" />
            </g>
          </g>
          {/* os anúncios: todos iguais, um ganha ritmo */}
          {ads > 0.001 ? (
            <g opacity={ads}>
              <Holofote x={540} chao={CHAO} w={680} p={0.5 * ads} cor={fim > 0.5 ? A.hex : "#FFFFFF"} />
              <line x1={-600} y1={CHAO} x2={1680} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
              <g opacity={(1 - cal) * (1 - fim)}>
                {[0, 1, 2, 3, 4, 5].map((i) => {
                  const x = 300 + (i % 3) * 240, y = 610 + Math.floor(i / 3) * 190, eu = i === 1;
                  return <g key={i}>{eu ? <Halo x={x} y={y} r={190} p={0.55 * meu * kmeu} cor={A.hex} /> : null}<Cartao x={x} y={y} p={prog(t, c.v_anuncios - 0.45 + i * 0.07, 0.4) * (eu ? 1 : 1 - 0.55 * fim)} k={eu && meu > 0.5 ? kmeu : kad} cor={eu && meu > 0.5 ? A.hex : NOIR.branco} /></g>;
                })}
              </g>
              {/* o calendário: a quinta acende em todas as semanas */}
              {cal > 0.001 ? (
                <g opacity={cal}>
                  <rect x={CAL.x - 70} y={CAL.y - 92} width={620} height={340} rx={16} fill="rgba(8,8,8,0.96)" stroke={NOIR.branco} strokeWidth={4.5} />
                  {["S", "T", "Q", "Q", "S", "S", "D"].map((d, i) => <text key={i} x={CAL.x + i * 80} y={CAL.y - 40} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={34} fill={i === 3 && quinta > 0.5 ? A.hex : NOIR.branco}>{d}</text>)}
                  {[0, 1, 2, 3].map((l) => [0, 1, 2, 3, 4, 5, 6].map((i) => { const q = i === 3 ? prog(t, c.a_quinta - 0.2 + l * 0.16, 0.3) : 0; return <g key={`${l}${i}`}>{q > 0.01 ? <Halo x={CAL.x + i * 80} y={CAL.y + 14 + l * 60} r={60} p={0.5 * q} cor={A.hex} /> : null}<rect x={CAL.x + i * 80 - 24} y={CAL.y - 6 + l * 60} width={48} height={40} rx={8} fill={q > 0.5 ? A.hex : "none"} stroke={q > 0.5 ? A.hex : "rgba(244,244,242,0.45)"} strokeWidth={3.5} /></g>; }))}
                </g>
              ) : null}
              <Figura t={t} x={540} y={CHAO} s={0.48} pose="pe" tom="luz" p={1 - fim} />
              {fim > 0.01 ? <g opacity={fim}><Farol x={760} y={CHAO} s={1.65} k={kmeu} cor={A.hex} /></g> : null}
              <Figura t={t} x={260} y={CHAO} s={0.62} pose="apontando" tom="luz" p={fim} />
            </g>
          ) : null}
        </svg>
        <Pilula t={t} at={c.t_escuro - 0.1} ate={c.t_longo - 0.5} x={540} y={1020} texto="QUAL FAROL É ESSE?" tom="branco" size={30} />
        <Pilula t={t} at={c.t_longo - 0.1} ate={c.p_todos - 0.4} x={210} y={1050} texto="1 LONGO" tom="branco" size={28} />
        <Pilula t={t} at={c.t_curtos - 0.1} ate={c.p_todos - 0.4} x={540} y={1050} texto="2 CURTOS" tom="branco" size={28} />
        <Pilula t={t} at={c.t_ritmo - 0.05} ate={c.p_todos - 0.4} x={870} y={1050} texto="3 CURTOS" tom="branco" size={28} />
        <Pilula t={t} at={c.p_luzes - 0.1} ate={c.v_anuncios - 1.2} x={540} y={860} texto="QUAL É QUAL?" tom="vermelho" size={36} />
        <Pilula t={t} at={c.v_iguais - 0.3} ate={c.a_ritmo - 0.3} x={540} y={940} texto="TODOS IGUAIS" tom="vermelho" size={32} />
        <Pilula t={t} at={c.a_bairro - 0.1} ate={c.a_dia - 0.6} x={540} y={940} texto="MESMO BAIRRO" tom="verde" size={32} />
        <Pilula t={t} at={c.a_dia - 0.05} ate={c.a_informacao - 0.4} x={540} y={900} texto="MESMO DIA" tom="verde" size={32} />
        <Pilula t={t} at={c.a_informacao - 0.1} ate={c.a_quinta - 0.4} x={540} y={900} texto="MESMO TIPO DE INFORMAÇÃO" tom="verde" size={32} />
        <Pilula t={t} at={c.a_quinta - 0.05} ate={c.d_sinal - 0.5} x={540} y={900} texto="TODA QUINTA: QUANTO CUSTA MORAR AQUI" tom="verde" size={30} />
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_escuro - 0.6} linhas={[{ texto: "CADA FAROL PISCA", size: 62 }, { texto: "DE UM JEITO", cor: "verde", size: 84 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.t_escuro - 0.3} ate={c.t_longo - 0.6} linhas={[{ texto: "NO ESCURO,", size: 62 }, { texto: "SÓ SE VÊ A LUZ", cor: "verde", size: 76 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.t_longo - 0.35} ate={c.p_todos - 0.45} linhas={[{ texto: "O RITMO DIZ", size: 62 }, { texto: "QUAL É O FAROL", cor: "verde", size: 76 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.p_todos - 0.2} ate={c.v_anuncios - 1.1} linhas={[{ texto: "SE FOSSEM IGUAIS,", size: 60 }, { texto: "SERIAM SÓ LUZES", cor: "vermelho", size: 72 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.v_anuncios - 0.6} ate={c.a_ritmo - 0.5} linhas={[{ texto: "OS ANÚNCIOS", size: 62 }, { texto: "PISCAM IGUAIS", cor: "vermelho", size: 78 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.a_ritmo - 0.25} ate={c.d_sinal - 0.5} linhas={[{ texto: "ESCOLHA UM RITMO", size: 62 }, { texto: "E REPITA", cor: "verde", size: 88 }]} top={280} respiro={20} />
      <TituloNoir t={t} at={c.d_sinal - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "RECONHECIDO", size: 66 }, { texto: "DE LONGE", cor: "verde", size: 90 }]} top={280} respiro={20} />
    </div>
  );
};
