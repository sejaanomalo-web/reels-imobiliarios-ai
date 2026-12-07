import React from "react";
import type { Timeline } from "../../types";
import {
  A, Bolha, CamNoir, Figura, Halo, Holofote, Icone, NOIR, Pilula, Relogio, TituloNoir, aa, clamp01, ease, luz, prog,
} from "../../../estilos/pictograma";

/**
 * ATIVO-D1220-21 — "Esse bairro é seguro?" (grade 20/12/2026 · 21h · CORRETOR NA VIDA REAL · Pictograma).
 * Sem corte seco: uma rua à noite em linha fina, postes acesos; o cliente pergunta, o corretor responde "É tranquilo." e o
 * balão racha em vermelho (a frase vira a palavra do corretor contra a experiência do cliente) → a câmera anda pela rua:
 * trechos com poste aceso e apagado, o relógio gira (muda de rua para rua e de hora em hora), PROMESSA riscada → virada:
 * a lupa — o jeito de conferir → a rua à noite, o porteiro, os vizinhos e os dados públicos acendem um a um → o cliente
 * decide pelo que viu; a rota verde no chão. Sem bairro real, sem estatística na fala. Situação ilustrativa.
 */
const CHAO = 1230;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const Chao: React.FC<{ x0?: number; x1?: number }> = ({ x0 = -600, x1 = 3400 }) => <line x1={x0} y1={CHAO} x2={x1} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;

/** Poste em linha fina; `aceso` 0..1 acende a lâmpada e o cone. */
const Poste: React.FC<{ x: number; aceso: number; alt?: number }> = ({ x, aceso, alt = 420 }) => {
  const topo = CHAO - alt;
  return (
    <g>
      {aceso > 0.02 ? <polygon points={`${x + 40},${topo + 18} ${x - 70},${CHAO} ${x + 150},${CHAO}`} fill={`rgba(255,255,255,${0.07 * aceso})`} /> : null}
      <line x1={x} y1={CHAO} x2={x} y2={topo} stroke="rgba(244,244,242,0.7)" strokeWidth={4} />
      <line x1={x} y1={topo} x2={x + 40} y2={topo} stroke="rgba(244,244,242,0.7)" strokeWidth={4} />
      <circle cx={x + 40} cy={topo + 12} r={11} fill={aceso > 0.5 ? "#FFFFFF" : "#1a1a1a"} stroke="rgba(244,244,242,0.8)" strokeWidth={2.5} style={aceso > 0.5 ? { filter: "drop-shadow(0 0 14px rgba(255,255,255,0.8))" } : undefined} />
    </g>
  );
};
/** Fachada de casa em linha fina (janela acende com `luz`). */
const Casa: React.FC<{ x: number; w?: number; h?: number; luz?: number }> = ({ x, w = 170, h = 190, luz: l = 0 }) => (
  <g>
    <path d={`M ${x} ${CHAO} V ${CHAO - h} L ${x + w / 2} ${CHAO - h - 70} L ${x + w} ${CHAO - h} V ${CHAO} Z`} fill="rgba(8,8,8,0.9)" stroke="rgba(244,244,242,0.45)" strokeWidth={3} />
    <rect x={x + w * 0.2} y={CHAO - h + 40} width={w * 0.24} height={44} fill={l > 0.5 ? "rgba(255,255,255,0.75)" : "none"} stroke="rgba(244,244,242,0.45)" strokeWidth={2.5} />
    <rect x={x + w * 0.58} y={CHAO - 90} width={w * 0.24} height={90} fill="none" stroke="rgba(244,244,242,0.45)" strokeWidth={2.5} />
  </g>
);
/** Prédio em linha fina com portaria (para o porteiro). */
const Predio: React.FC<{ x: number; w?: number; h?: number; luz?: number }> = ({ x, w = 230, h = 560, luz: l = 0 }) => (
  <g>
    <rect x={x} y={CHAO - h} width={w} height={h} fill="rgba(8,8,8,0.9)" stroke="rgba(244,244,242,0.45)" strokeWidth={3} />
    {Array.from({ length: 6 }).map((_, i) => [0, 1, 2].map((j) => <rect key={`${i}${j}`} x={x + 26 + j * 66} y={CHAO - h + 34 + i * 70} width={40} height={38} fill={(i + j) % 3 === 0 && l > 0.5 ? "rgba(255,255,255,0.6)" : "none"} stroke="rgba(244,244,242,0.35)" strokeWidth={2} />))}
    <rect x={x + w / 2 - 50} y={CHAO - 110} width={100} height={110} fill={l > 0.5 ? aa(0.12) : "none"} stroke={l > 0.5 ? A.hex : "rgba(244,244,242,0.45)"} strokeWidth={3} />
  </g>
);
/** Balão que racha: `racha` 0..1 desenha a fissura vermelha. */
const Racha: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => (
  <path d={`M ${x} ${y} l 22 26 l -16 18 l 26 30 l -12 22`} fill="none" stroke={NOIR.vermelho} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={130} strokeDashoffset={130 * (1 - clamp01(p))} />
);

/* ---------------------------------------------------------------- 1 · a pergunta ---------------------------------------------------------------- */
export const Pergunta: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.r_muda - 0.5, 0.45);
  if (on <= 0.001) return null;
  const rua = luz(t, 0.05, 99, 0.6);
  const racha = prog(t, c.s_frase - 0.1, 0.5, ease.out);
  const vermelho = racha > 0.4;
  const embate = prog(t, c.s_corretor - 0.2, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.08, y: -10 }, { t: c.h_seguro, s: 1.0, e: ease.out }, { t: c.h_tranquilo, s: 1.08, x: -30, e: ease.inOut }, { t: c.s_frase, s: 1.12, x: -60, y: 30, e: ease.inOut }, { t: c.s_contra, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <g opacity={rua}>
            <Casa x={-40} luz={1} />
            <Poste x={190} aceso={1} />
            <Predio x={720} luz={0} />
            <Casa x={960} luz={0} />
          </g>
          <Holofote x={540} chao={CHAO} w={640} p={0.6 * rua} />
          {vermelho ? <Halo x={690} y={880} r={200} p={0.22 * racha} cor={NOIR.vermelho} /> : null}
          <Figura t={t} x={400} y={CHAO} s={0.5} pose="pe" tom={embate > 0.5 ? "cinza" : "luz"} p={prog(t, 0.2, 0.5)} />
          <Figura t={t} x={680} y={CHAO} s={0.5} pose={t > c.h_rapido - 0.2 && t < c.s_acontecer ? "apontando" : "pe"} flip tom="luz" p={prog(t, c.h_rapido - 0.5, 0.5)} />
          <Racha x={760} y={840} p={racha} />
        </Svg>
        <Bolha t={t} at={c.h_bairro - 0.3} ate={c.s_acontecer - 0.2} x={140} y={760} texto="Esse bairro é seguro?" tom="branco" size={34} />
        <Bolha t={t} at={c.h_tranquilo - 0.25} x={940} y={880} lado="dir" texto="É tranquilo." tom={vermelho ? "vermelho" : "branco"} size={40} />
        <Pilula t={t} at={c.s_semana - 0.1} ate={c.r_muda - 0.5} x={540} y={590} texto="1ª SEMANA" tom="vermelho" size={26} />
        <Pilula t={t} at={c.s_corretor - 0.15} ate={c.r_muda - 0.5} x={540} y={680} texto="A PALAVRA DO CORRETOR" tom="vermelho" size={24} />
        <Pilula t={t} at={c.s_experiencia - 0.1} ate={c.r_muda - 0.5} x={540} y={745} texto="× A EXPERIÊNCIA DO CLIENTE" tom="branco" size={24} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.s_acontecer - 0.4} linhas={[{ texto: "ESSE BAIRRO", size: 64 }, { texto: "É SEGURO?", cor: "verde", size: 110 }]} top={300} />
      <TituloNoir t={t} at={c.s_acontecer - 0.25} ate={c.r_muda - 0.5} linhas={[{ texto: "UMA FRASE QUE", size: 60 }, { texto: "VIRA PROMESSA", cor: "vermelho", size: 92 }]} top={300} />
    </div>
  );
};

/* ---------------------------------------------------------------- 2 · a rua muda ---------------------------------------------------------------- */
const POSTES = [260, 820, 1380, 1940, 2500];
export const Rua: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.r_muda - 0.6;
  const on = luz(t, ini, c.a_sugira - 0.4, 0.5, 0.45);
  if (on <= 0.001) return null;
  const anda = prog(t, c.r_muda - 0.2, c.r_ninguem - c.r_muda + 0.4, ease.inOut);
  const dx = -1500 * anda;
  const relogio = luz(t, c.r_horario - 0.3, c.v_opiniao - 0.3, 0.4, 0.4);
  const virada = prog(t, c.v_opiniao - 0.2, 0.5);
  const lupa = prog(t, c.v_conferir - 0.25, 0.4);
  const giro = prog(t, c.r_horario - 0.2, 1.8, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.004} keys={[{ t: ini, s: 1.05 }, { t: c.r_muda, s: 1.0, e: ease.out }, { t: c.v_opiniao, s: 1.06, y: 20, e: ease.inOut }]}>
        <Svg>
          <g transform={`translate(${dx} 0)`} opacity={1 - 0.6 * virada}>
            <Chao />
            <Casa x={20} luz={1} />
            <Predio x={460} luz={0} />
            <Casa x={1050} luz={0} />
            <Casa x={1600} luz={1} />
            <Predio x={2100} luz={0} />
            {POSTES.map((x, i) => {
              const hora = Math.sin(giro * Math.PI * 4 + i * 1.7) > -0.1 ? 1 : 0;
              const base = i % 2 === 0 ? 1 : 0;
              return <Poste key={i} x={x} aceso={giro > 0.02 ? hora : base} />;
            })}
          </g>
          <Relogio t={t} x={540} y={620} r={110} vel={0.9 * (1 - virada)} p={relogio} />
          <Holofote x={540} chao={CHAO} w={640} p={0.5 + 0.3 * virada} cor={virada > 0.5 ? A.hex : "#FFFFFF"} />
          {lupa > 0.01 ? <Halo x={540} y={860} r={220} p={0.3 * lupa} cor={A.hex} /> : null}
          <Icone t={t} nome="lupa" x={540} y={860} r={90} tom="verde" brilho p={lupa} />
          <Figura t={t} x={540} y={CHAO} s={0.5} pose={anda > 0.02 && anda < 0.98 ? "andando" : "pe"} tom={virada > 0.5 ? "verde" : "luz"} />
        </Svg>
        <Pilula t={t} at={c.r_rua - 0.15} ate={c.r_horario - 0.2} x={540} y={760} texto="RUA A RUA" tom="branco" size={26} />
        <Pilula t={t} at={c.r_horario - 0.1} ate={c.r_ninguem - 0.2} x={540} y={800} texto="HORA A HORA" tom="branco" size={26} />
        <Pilula t={t} at={c.r_ninguem - 0.1} ate={c.v_opiniao - 0.3} x={540} y={800} texto="PROMESSA ✕" tom="vermelho" size={30} cheia />
        <Pilula t={t} at={c.v_jeito - 0.1} ate={c.a_sugira - 0.4} x={540} y={1040} texto="O JEITO DE CONFERIR" tom="verde" size={28} cheia />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.3} ate={c.v_opiniao - 0.4} linhas={[{ texto: "SEGURANÇA", size: 60 }, { texto: "MUDA", cor: "verde", size: 120 }]} top={300} />
      <TituloNoir t={t} at={c.v_opiniao - 0.25} ate={c.a_sugira - 0.4} linhas={[{ texto: "EM VEZ DE OPINIÃO,", size: 56 }, { texto: "MOSTRE COMO CONFERIR", cor: "verde", size: 66 }]} top={300} />
    </div>
  );
};

/* ---------------------------------------------------------------- 3 · conferir ---------------------------------------------------------------- */
export const Conferir: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_sugira - 0.5;
  const on = luz(t, ini, c.cta_quer - 0.2, 0.5, 0.45);
  if (on <= 0.001) return null;
  const itens = [
    { at: c.a_noite, nome: "relogio" as const, k: "À NOITE", x: 190 },
    { at: c.a_porteiro, nome: "predio" as const, k: "PORTEIRO", x: 420 },
    { at: c.a_vizinhos, nome: "familia" as const, k: "VIZINHOS", x: 640 },
    { at: c.a_dados, nome: "grafico" as const, k: "DADOS PÚBLICOS", x: 880 },
  ];
  const decide = prog(t, c.d_decide - 0.2, 0.4);
  const caminho = prog(t, c.d_caminho - 0.5, 0.8, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.05 }, { t: c.a_sugira, s: 1.0, e: ease.out }, { t: c.a_dados, s: 1.04, y: 20, e: ease.inOut }, { t: c.d_decide, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={760} p={0.7} cor={decide > 0.5 ? A.hex : "#FFFFFF"} />
          {itens.map((it, i) => {
            const k = prog(t, it.at - 0.25, 0.4);
            return (
              <g key={i}>
                {k > 0.01 ? <Halo x={it.x} y={760} r={110} p={0.25 * k} cor={A.hex} /> : null}
                <Icone t={t} nome={it.nome} x={it.x} y={760} r={64} tom={k > 0.5 ? "verde" : "cinza"} brilho={k > 0.5} p={0.3 + 0.7 * k} />
              </g>
            );
          })}
          <path d={`M 170 ${CHAO - 8} C 380 ${CHAO - 60}, 640 ${CHAO + 30}, 900 ${CHAO - 8}`} fill="none" stroke={A.hex} strokeWidth={6} strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - caminho)} style={{ filter: `drop-shadow(0 0 10px ${aa(0.6)})` }} />
          <Figura t={t} x={360} y={CHAO} s={0.48} pose={decide > 0.5 ? "comemorando" : "pe"} tom={decide > 0.5 ? "verde" : "luz"} />
          <Figura t={t} x={720} y={CHAO} s={0.48} pose={t > c.a_sugira && t < c.d_decide - 0.3 ? "apontando" : "pe"} flip tom={t > c.d_confia - 0.2 ? "verde" : "luz"} />
          <Icone t={t} nome="check" x={300} y={1020} r={34} tom="verde" brilho p={prog(t, c.d_viu - 0.2, 0.4)} />
        </Svg>
        {itens.map((it, i) => <Pilula key={i} t={t} at={it.at - 0.15} ate={c.d_decide - 0.3} x={i === 3 ? 820 : it.x} y={i % 2 ? 935 : 870} texto={it.k} tom="verde" size={24} />)}
        <Pilula t={t} at={c.d_viu - 0.1} x={540} y={880} texto="DECIDE PELO QUE VIU" tom="verde" size={26} cheia />
        <Pilula t={t} at={c.d_confia - 0.1} x={540} y={945} texto="CONFIA EM QUEM MOSTROU" tom="verde" size={24} />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.2} ate={c.d_decide - 0.4} linhas={[{ texto: "SUGIRA", size: 60 }, { texto: "CONFERIR", cor: "verde", size: 116 }]} top={300} />
      <TituloNoir t={t} at={c.d_decide - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "QUEM MOSTRA", size: 60 }, { texto: "O CAMINHO", cor: "verde", size: 110 }]} top={300} />
    </div>
  );
};
