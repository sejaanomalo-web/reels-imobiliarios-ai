import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0119-12 — "E se o imóvel viesse com manual?" (grade 19/01/2027 · 12h · E SE…? · Planta técnica v2).
 * Folha 1: torradeira com manual × imóvel só com a chave. Folha 2: a planta com as perguntas sem resposta.
 * Folha 3 (mergulho): quem sabe está indo embora. Folha 4: as cinco linhas do manual. Folha 5: página + chave.
 * Hipótese autoral; planta ilustrativa.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 34, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.03em" opacity={fade(p)}>{texto}</text>
);
/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;
const Ok: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${p})`}><circle r={30} fill={A.hex} /><path d="M-13 1 l9 10 l18 -22" fill="none" stroke="#01290B" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
/** Apartamento (origem no centro, 800 × 560): quarto e banheiro em cima, sala e cozinha embaixo. */
export const Apto: React.FC<{ p?: number; nomes?: boolean; cor?: string }> = ({ p = 1, nomes = true, cor = C.text }) => <g><Tr d="M-400 -280 H400 V280 H-400 Z" p={p} w={13} cor={cor} /><Tr d="M-400 0 H-250 M-150 0 H60 M60 -280 V-120 M60 -30 V0 H400" p={p} w={10} cor={cor} /><Tr d="M60 0 V70 M60 170 V280" p={p} w={10} cor={cor} />{nomes ? <><Rot x={-170} y={-216} texto="QUARTO" p={p} cor={C.text} size={36} /><Rot x={230} y={-216} texto="BANHEIRO" p={p} cor={C.text} size={36} /><Rot x={-170} y={64} texto="SALA" p={p} cor={C.text} size={36} /><Rot x={230} y={64} texto="COZINHA" p={p} cor={C.text} size={36} /></> : null}</g>;
const CARD = { x: 620, y: 480, w: 300, h: 230 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

/** Torradeira em linha (origem no centro da base). */
export const Torradeira: React.FC<{ p?: number; t?: number }> = ({ p = 1, t = 0 }) => <g><Tr d="M-130 0 V-120 Q-130 -170 -80 -170 H80 Q130 -170 130 -120 V0 Z M-150 0 H150 M130 -110 H160 V-70" p={p} w={12} cor={C.text} /><Tr d={`M-70 -170 V${-230 - 8 * Math.sin(t * 3)} Q-70 -262 -36 -262 H36 Q70 -262 70 ${-230 - 8 * Math.sin(t * 3)} V-170`} p={p} w={10} cor={C.text} /></g>;
export const Livro: React.FC<{ p?: number }> = ({ p = 1 }) => p < 0.01 ? null : <g opacity={p}><rect x={-120} y={-190} width={240} height={190} rx={14} fill={ESC} stroke={A.hex} strokeWidth={11} /><path d="M-88 -190 V0" stroke={A.hex} strokeWidth={7} /><Tt x={18} y={-80} s={38} cor={A.hex}>MANUAL</Tt></g>;
export const CasaT: React.FC<{ p?: number }> = ({ p = 1 }) => <Tr d="M-150 0 V-140 L0 -260 L150 -140 V0 Z M-36 0 V-90 H36 V0" p={p} w={12} cor={C.text} />;
const ChaveT: React.FC<{ p?: number; cor?: string; s?: number }> = ({ p = 1, cor = C.text, s = 1 }) => p < 0.01 ? null : <g transform={`scale(${s})`} opacity={p} fill="none" stroke={cor} strokeWidth={12} strokeLinecap="round"><circle cx={-70} r={38} /><path d="M-32 0 H100 M64 0 V32 M98 0 V40" /></g>;

/* ------------------------------------------------ 1 · torradeira ------------------------------------------------ */
export const Compara: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.t_vazar - 1.9;
  if (t > fim + 0.4) return null;
  const im = prog(t, c.h_imovel - 0.7, 0.5), q = prog(t, c.h_imovel - 0.1, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.02 }, { t: c.h_imovel, s: 1.0, e: ease.inOut }, { t: c.h_imovel + 0.5, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform="translate(320 360)"><Torradeira t={t} /></g><g transform="translate(760 360)"><Livro p={prog(t, -0.2, 0.3)} /></g>
          <Tr d="M130 410 H950" p={prog(t, 0.2, 0.7)} w={7} cor={C.muted} />
          <g transform="translate(320 740)"><CasaT p={im} /></g>
          <g transform="translate(740 640)"><ChaveT p={im} s={1.3} /></g>
          <Tt x={750} y={760} s={58} cor={C.warn} o={q}>e só</Tt>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, fim, 0.2))} size={56}>E SE VIESSE COM <G>MANUAL</G>?</TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a primeira noite ------------------------------------------------ */
export const Noite: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.t_vazar - 1.65;
  const mg = prog(t, c.v_dono - 1.75, 0.7, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), P = (at: number) => prog(t, at - 0.2, 0.25), go = P(c.t_vazar);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.t_vazar, s: 1.05, e: ease.inOut }, { t: c.p_disjuntor, s: 1.0, e: ease.inOut }, { t: c.p_parede, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}><g transform="translate(540 410) scale(1.06)">
          <Apto />
          {go > 0.01 ? [0, 1, 2].map((i) => { const k = (t * 1.1 + i / 3) % 1; return <path key={i} d="M0 -16 C12 2 14 12 0 16 C-14 12 -12 2 0 -16 Z" transform={`translate(${190 + i * 40} ${100 + 60 * k})`} fill={C.warn} opacity={go * (1 - k)} />; }) : null}
          <Tt x={230} y={206} s={48} cor={C.warn} o={P(c.t_fecha)}>onde fecha?</Tt>
          <g opacity={m.outros}>
            <Tt x={230} y={-130} s={48} cor={C.warn} o={P(c.p_disjuntor)}>qual</Tt><Tt x={230} y={-76} s={48} cor={C.warn} o={P(c.p_disjuntor)}>disjuntor?</Tt>
            <Tr d="M-400 -240 V-20" p={P(c.p_parede)} w={26} cor={C.warn} /><Tt x={-170} y={-130} s={48} cor={C.warn} o={P(c.p_parede)}>o cano passa</Tt><Tt x={-170} y={-76} s={48} cor={C.warn} o={P(c.p_parede)}>aqui?</Tt>
          </g>
        </g></g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.v_dono - 1.75, 0.2))} size={58}>A <G>PRIMEIRA NOITE</G></TituloFolha>
      <SeloPlanta texto="PLANTA ILUSTRATIVA" p={prog(t, ini + 0.2, 0.4) * (1 - prog(t, c.v_dono - 1.75, 0.2))} />
    </div>
  );
};

/* ------------------------------------------------ 3 · quem sabe ------------------------------------------------ */
export const QuemSabe: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_dono - 1.2, fim = c.a_cinco - 1.25;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const d = prog(t, c.v_dono - 0.2, 0.25), v = prog(t, c.v_embora - 0.7, 1.0, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_dono, s: 1.05, e: ease.inOut }, { t: c.v_embora, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Tr d="M700 130 H150 V690 H700 M700 130 V310 M700 510 V690" p={prog(t, ini, 0.6)} w={13} cor={C.text} />
          <Tr d="M700 310 A200 200 0 0 1 900 510" p={prog(t, c.v_embora - 0.9, 0.4)} w={6} cor={C.muted} />
          <g transform={`translate(${390 + 450 * v} 410)`}><circle r={118} fill={d > 0.5 ? aa(0.2) : ESC} stroke={d > 0.5 ? A.hex : C.muted} strokeWidth={13} /><circle r={52} fill="none" stroke={d > 0.5 ? A.hex : C.muted} strokeWidth={11} /></g>
          <Tt x={410} y={240} s={60}>sabe tudo</Tt>
          <Tt x={410 } y={630} s={62} cor={A.hex} o={d * (1 - v)}>ANTIGO DONO</Tt>
          <Tt x={410} y={440} s={66} cor={C.warn} o={v}>saindo…</Tt>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>QUEM <G>SABE TUDO</G> ISSO?</TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 4 · o manual ------------------------------------------------ */
export const Manual: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_cinco - 1.0, fim = c.d_pagina - 0.85;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const L: [string, string, number][] = [["ÁGUA", "onde fecha", c.a_agua], ["LUZ", "onde desliga", c.a_luz], ["PAREDE", "qual não furar", c.a_furar], ["LIXO", "que dia passa", c.a_lixo], ["CONSERTO", "quem chamar", c.a_conserta]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_agua, s: 1.03, e: ease.inOut }, { t: c.a_furar, s: 1.0, e: ease.inOut }, { t: c.a_conserta, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>{L.map(([a, k, at], i) => { const q = prog(t, at - 0.15, 0.22); return <g key={a} transform={`translate(540 ${120 + i * 150})`}><rect x={-420} y={-64} width={840} height={128} rx={22} fill={q > 0.5 ? aa(0.18) : ESC} stroke={q > 0.5 ? A.hex : C.muted} strokeWidth={10} /><Rot x={-386} y={14} texto={a} p={1} cor={q > 0.5 ? C.text : C.muted} size={44} anchor="start" /><Tt x={100} y={20} s={56} cor={A.hex} o={q}>{k}</Tt><Ok x={366} y={0} p={1.3 * q} /></g>; })}</Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>PERGUNTE <G>AO ANTIGO DONO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 5 · junto com a chave ------------------------------------------------ */
export const Entrega: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.d_pagina - 0.6;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const pg = prog(t, c.d_pagina - 0.3, 0.3), k = prog(t, c.d_chave - 0.45, 0.45, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - prog(t, c.cta_quer - 0.2, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.d_chave, s: 1.05, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g opacity={pg}><rect x={220} y={80} width={480} height={680} rx={22} fill={ESC} stroke={C.text} strokeWidth={12} /><Tt x={460} y={180} s={64} cor={A.hex}>MANUAL</Tt>{[270, 360, 450, 540, 630].map((y, i) => <g key={y}><circle cx={285} cy={y} r={16} fill={A.hex} /><path d={`M330 ${y} H${i % 2 ? 600 : 640}`} stroke={C.text} strokeWidth={12} strokeLinecap="round" /></g>)}</g>
          <g transform={`translate(${1000 - 230 * k} 640) rotate(${-24 + 30 * (1 - k)})`}><circle r={150} fill="#07080A" stroke={A.hex} strokeWidth={9} opacity={k} /><ChaveT p={k} cor={A.hex} s={1.15} /></g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3)} size={58}>UMA <G>PÁGINA</G> E A <G>CHAVE</G></TituloFolha>
    </div>
  );
};
