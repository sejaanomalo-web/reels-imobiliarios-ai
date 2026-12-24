import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0111-15 — "O livro na estante errada" (grade 11/01/2027 · 15h · FORA DA BOLHA · Planta técnica v2).
 * Folha 1: a estante, um livro em cada cinco em vermelho. Folha 2: a ficha diz estante 4, o livro está na 9. Folha 3: cinco anos de conferência, de 11,6% para 3,1%.
 * Folha 4: o vão da estante (mergulho). Folha 5: três anotações viram uma ficha. Folha 6: a ficha no lugar.
 * Fonte: Purdue University, Judith M. Nixon. Nomes de cliente ilustrativos.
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

const Ficha: React.FC<{ x: number; y: number; w: number; k: string; p: number; ok: number }> = ({ x, y, w, k, p, ok }) => p < 0.01 ? null : <g transform={`translate(${x} ${y})`} opacity={fade(p)}><rect x={-w / 2} y={-40} width={w} height={80} rx={10} fill={ok > 0.5 ? aa(0.2) : "rgba(7,8,10,0.85)"} stroke={ok > 0.5 ? A.hex : C.muted} strokeWidth={6} /><text y={13} textAnchor="middle" fill={ok > 0.5 ? A.hex : C.text} fontFamily={M} fontWeight={700} fontSize={36}>{k}</text></g>;
const LARG = [44, 36, 52, 40, 34, 48, 42, 38, 50, 36, 46, 40, 34, 50, 42, 38, 46, 36];
/** Estante em elevação: `lin` prateleiras de 160 de altura e livros; `cor(i)` decide o destaque (null = traço comum, "vao" = sem livro). */
export const Estante: React.FC<{ x: number; y: number; w: number; lin: number; p: number; cor: (i: number) => string | null; por?: number }> = ({ x, y, w, lin, p, cor, por = 99 }) => { let n = 0; return <g><Tr d={`M${x} ${y} H${x + w} V${y + lin * 170} H${x} Z ${Array.from({ length: lin - 1 }).map((_, i) => `M${x} ${y + (i + 1) * 170} H${x + w}`).join(" ")}`} p={p} w={9} />
  {Array.from({ length: lin }).map((_, l) => { const out: React.ReactNode[] = []; let px = x + 16, k = 0; while (px + LARG[(k + l * 5) % 18] < x + w - 10 && k < por) { const lw = LARG[(k + l * 5) % 18], h = 104 + ((k * 7 + l * 11) % 5) * 9; const q = cor(n); if (q !== "vao") out.push(<rect key={k} x={px} y={y + (l + 1) * 170 - 6 - h} width={lw - 7} height={h} rx={4} fill={q ? (q === A.hex ? aa(0.45) : C.warn) : "rgba(7,8,10,0.6)"} stroke={q ?? C.muted} strokeWidth={5} opacity={clamp01(p * 3 - (n % 15) * 0.1)} />); px += lw; k++; n++; } return <g key={l}>{out}</g>; })}</g>; };
const Livro: React.FC<{ x: number; y: number; p: number; cor?: string; s?: number }> = ({ x, y, p, cor = C.warn, s = 1 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${s})`} opacity={fade(p)}><rect x={-30} y={-130} width={60} height={130} rx={5} fill={cor === A.hex ? aa(0.5) : C.warn} stroke={cor} strokeWidth={7} /><path d="M-30 -104 H30 M-30 -26 H30" stroke="#07080A" strokeWidth={6} /></g>;
const T0 = 60;
const CARD = { x: 520, y: 372, w: 64, h: 48 }, TELA = { x: 190, y: 150, w: 700, h: 525 };

/* ------------------------------------------------ 1 · um em cinco ------------------------------------------------ */
export const UmEmCinco: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.t_errada - 1.0;
  if (t > fim + 0.4) return null;
  const r = prog(t, c.h_cinco - 0.35, 0.3), pr = prog(t, c.h_predio - 1.2, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_cinco, s: 1.0, e: ease.inOut }, { t: c.h_predio, s: 1.04, y: -6, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Estante x={110} y={T0} w={860} lin={4} p={prog(t, -0.7, 1.0, ease.inOut)} cor={(i) => i % 5 === 3 && t > c.h_cinco - 0.35 + (i % 20) * 0.03 ? C.warn : null} />
          <Rot x={540} y={810} texto="1 EM CADA 5 NÃO ERA ACHADO" p={r * (1 - pr)} cor={C.warn} size={44} /><Rot x={540} y={810} texto="MUITOS NUNCA SAÍRAM DAQUI" p={pr} cor={C.text} size={44} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, fim, 0.2))} size={58}>ONDE ESTÃO <G>OS LIVROS?</G></TituloFolha>
      <SeloPlanta texto="FONTE: PURDUE UNIVERSITY" p={prog(t, 0.6, 0.4)} />
    </div>
  );
};

/* ------------------------------------------------ 2 · estante errada ------------------------------------------------ */
export const Errada: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.t_errada - 0.8, fim = c.p_conferir - 1.1;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const fi = prog(t, c.t_ficha - 0.2, 0.3), out = prog(t, c.t_outro - 0.4, 0.4, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.t_ficha, s: 1.04, x: 16, y: 6, e: ease.inOut }, { t: c.t_outro, s: 1.04, x: -16, y: -4, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Ficha x={540} y={90} w={600} k="FICHA: ESTANTE 4" p={prog(t, ini + 0.2, 0.3)} ok={fi} />
          <Estante x={110} y={290} w={380} lin={2} p={prog(t, ini, 0.6, ease.inOut)} cor={(i) => i === 3 ? "vao" : null} /><Estante x={590} y={290} w={380} lin={2} p={prog(t, ini + 0.1, 0.6, ease.inOut)} cor={(i) => i === 12 ? (out > 0.3 ? C.warn : null) : null} />
          <Rot x={300} y={690} texto="ESTANTE 4" p={1} cor={C.text} size={44} /><Rot x={780} y={690} texto="ESTANTE 9" p={1} cor={out > 0.5 ? C.warn : C.text} size={44} />
          <Tr d="M400 140 C330 170 286 210 276 270 M250 240 L274 276 L306 250" p={fi} cor={A.hex} w={10} /><Rot x={290} y={420} texto="?" p={fi} cor={A.hex} size={70} />
          <Rot x={540} y={768} texto="O LIVRO ESTAVA EM OUTRA" p={out} cor={C.warn} size={42} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>NA ESTANTE <G>ERRADA</G></TituloFolha>
      <SeloPlanta texto="NÚMEROS DE ESTANTE ILUSTRATIVOS" p={prog(t, ini + 0.4, 0.4)} />
    </div>
  );
};

/* ------------------------------------------------ 3 · conferir todo ano ------------------------------------------------ */
export const Conferir: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.p_conferir - 0.85, fim = c.v_errado - 2.3;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const V = [11.6, 9.4, 7.2, 5.1, 3.1], lz = (t * 0.55) % 1;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.p_ano, s: 1.03, e: ease.inOut }, { t: c.p_codigo + 0.6, s: 1.0, e: ease.inOut }, { t: c.p_tres, s: 1.04, x: -14, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {t < c.p_cairam - 1.3 ? <g opacity={1 - prog(t, c.p_cairam - 1.65, 0.3)}><Estante x={110} y={150} w={860} lin={3} p={prog(t, ini, 0.6, ease.inOut)} cor={(i) => i % 9 === 4 ? (i / 48 < prog(t, c.p_ano - 0.4, 2.2) ? A.hex : C.warn) : null} /><path d={`M${130 + 820 * lz} 140 V670`} stroke={A.hex} strokeWidth={9} opacity={prog(t, c.p_codigo - 0.9, 0.3)} /><Rot x={540} y={770} texto="UMA VEZ POR ANO" p={prog(t, c.p_ano - 0.5, 0.3)} cor={C.text} size={44} /></g>
            : <g opacity={prog(t, c.p_cairam - 1.3, 0.3)}><Tr d="M110 660 H980" p={1} w={9} />{V.map((v, i) => { const q = prog(t, c.p_cairam - 1.1 + i * 0.32, 0.4), h = v * 42, x = 190 + i * 175, f = i === 4; return <g key={i}><rect x={x - 56} y={660 - h * q} width={112} height={h * q} rx={6} fill={f ? aa(0.35) : "rgba(7,8,10,0.7)"} stroke={f ? A.hex : i === 0 ? C.warn : C.muted} strokeWidth={8} />{i === 0 || f ? <text x={x} y={660 - h - 24} textAnchor="middle" fill={f ? A.hex : C.warn} fontFamily={F.sans} fontWeight={800} fontSize={64} opacity={prog(t, f ? c.p_tres - 0.3 : c.p_cairam + 0.4, 0.3)}>{f ? "3,1%" : "11,6%"}</text> : null}<Rot x={x} y={716} texto={i === 0 ? "INÍCIO" : f ? "ANO 5" : ""} p={q} size={34} /></g>; })}<Rot x={540} y={800} texto="LIVROS FORA DO LUGAR" p={1} cor={C.text} size={42} /></g>}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.p_cairam - 1.65, 0.2))} size={58}>CONFERIR <G>TUDO</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_cairam - 1.2, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>EM CINCO <G>ANOS</G></TituloFolha>
      <SeloPlanta texto={t < c.p_cairam - 1.3 ? "FONTE: PURDUE UNIVERSITY" : "ANOS INTERMEDIÁRIOS ILUSTRATIVOS"} p={prog(t, ini + 0.4, 0.4)} />
    </div>
  );
};

/* ------------------------------------------------ 4 · o vão ------------------------------------------------ */
export const Vao: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_errado - 2.05;
  const mg = prog(t, c.a_cliente - 1.0, 0.75, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA); const pd = prog(t, c.v_perdido - 0.25, 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_perdido, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}><g opacity={m.outros}><Tr d="M110 180 H970 V640 H110 Z M110 440 H970" p={prog(t, ini, 0.5)} w={9} />
          {Array.from({ length: 13 }).map((_, i) => i === 6 ? null : <rect key={i} x={132 + i * 64} y={440 - 6 - (150 + (i * 7) % 5 * 12)} width={54} height={150 + (i * 7) % 5 * 12} rx={5} fill="rgba(7,8,10,0.6)" stroke={C.muted} strokeWidth={6} opacity={prog(t, ini + 0.1 + i * 0.03, 0.2)} />)}{Array.from({ length: 13 }).map((_, i) => <g key={i}>{i === 10 ? <Livro x={132 + i * 64 + 27} y={634} p={prog(t, ini + 0.4, 0.3)} s={1.1} /> : <rect x={132 + i * 64} y={634 - (120 + (i * 5) % 4 * 14)} width={54} height={120 + (i * 5) % 4 * 14} rx={5} fill="rgba(7,8,10,0.6)" stroke={C.muted} strokeWidth={6} opacity={prog(t, ini + 0.2 + i * 0.03, 0.2)} />}</g>)}
          <Rot x={540} y={770} texto="GUARDADO NO LUGAR ERRADO" p={prog(t, ini + 0.3, 0.3) * (1 - pd)} cor={C.text} size={42} /><Rot x={540} y={770} texto="É COMO PERDIDO" p={pd} cor={C.warn} size={46} /></g>
          <rect x={CARD.x} y={CARD.y - 150 * (1 - mg)} width={CARD.w - 8} height={CARD.h + 150 * (1 - mg) + 12} fill={aa(0.1)} stroke={A.hex} strokeWidth={8 * (1 - 0.7 * mg)} strokeDasharray="16 12" /></g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_cliente - 1.0, 0.2))} size={58}>O LUGAR <G>IMPORTA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 5 · três viram uma ------------------------------------------------ */
export const Juntar: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_cliente - 0.5, fim = c.d_guardado - 1.05;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const j = prog(t, c.a_junte - 0.25, 0.6, ease.inOut), ok = prog(t, c.a_junte + 0.35, 0.3), dez = prog(t, c.a_dez - 0.3, 0.3);
  const K: [string, string, number][] = [["CELULAR", "ANA", c.a_celular - 0.6], ["PLANILHA", "ANA PAULA", c.a_planilha - 0.7], ["CADERNO", "MOÇA DA VARANDA", c.a_varanda - 0.6]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_varanda, s: 1.03, y: -6, e: ease.inOut }, { t: c.a_junte + 0.4, s: 1.0, y: 0, e: ease.inOut }, { t: c.a_dez, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {K.map(([k, , at], i) => { const e = prog(t, ini + 0.15 + i * 0.22, 0.3) * (1 - prog(t, at, 0.3)); const y = 90 + i * 230; return e < 0.01 ? null : <g key={`v${k}`} opacity={e}><rect x={150} y={y} width={780} height={180} rx={12} fill="none" stroke={C.muted} strokeWidth={6} strokeDasharray="22 16" /><text x={540} y={y + 118} textAnchor="middle" fill={C.muted} fontFamily={F.sans} fontWeight={800} fontSize={80}>?</text></g>; })}
          {K.map(([k, v, at], i) => { const p = prog(t, at, 0.3); const y = 90 + i * 230; return p < 0.01 ? null : <g key={k} opacity={fade(p) * (1 - ok)} transform={`translate(0 ${(300 - y) * j})`}><rect x={150} y={y} width={780} height={180} rx={12} fill="rgba(7,8,10,0.9)" stroke={C.muted} strokeWidth={8} /><Rot x={190} y={y + 56} texto={k} p={1} size={36} anchor="start" /><text x={190} y={y + 136} fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={66}>{v}</text></g>; })}
          {ok > 0.01 ? <g opacity={ok}><rect x={150} y={210} width={780} height={340} rx={14} fill={aa(0.16)} stroke={A.hex} strokeWidth={10} /><Rot x={200} y={280} texto="UMA FICHA SÓ" p={1} cor={A.hex} size={42} anchor="start" /><text x={200} y={382} fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={84}>Ana Paula</text><Rot x={200} y={470} texto="gostou da varanda" p={1} cor={C.text} size={44} anchor="start" /><Ok x={860} y={280} p={ok} /></g> : null}
          <Rot x={540} y={690} texto="CONFIRA: 10 MIN POR SEMANA" p={dez} cor={A.hex} size={46} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_junte - 0.45, 0.2))} size={58}>TRÊS LUGARES, <G>UM CLIENTE</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_junte - 0.2, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>JUNTE <G>TUDO</G></TituloFolha>
      <SeloPlanta texto="NOMES ILUSTRATIVOS" p={prog(t, ini + 0.4, 0.4)} />
    </div>
  );
};

/* ------------------------------------------------ 6 · no lugar ------------------------------------------------ */
export const NoLugar: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.d_guardado - 0.85;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const g = prog(t, c.d_guardado - 0.45, 0.5, ease.inOut), e = prog(t, c.d_encontra - 0.35, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - prog(t, c.cta_quer - 0.2, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.d_encontra, s: 1.05, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><Tr d="M110 200 H970 V480 H110 Z" p={prog(t, ini, 0.4)} w={9} />
          {Array.from({ length: 13 }).map((_, i) => i === 6 ? null : <rect key={i} x={132 + i * 64} y={474 - (170 + (i * 7) % 5 * 14)} width={54} height={170 + (i * 7) % 5 * 14} rx={5} fill="rgba(7,8,10,0.6)" stroke={C.muted} strokeWidth={6} />)}<Livro x={543} y={474 - 260 * (1 - g)} p={g} cor={A.hex} s={1.45} />
          <g opacity={e}><circle cx={543} cy={380} r={150} fill="none" stroke={A.hex} strokeWidth={14} /><path d="M650 486 L770 606" stroke={A.hex} strokeWidth={30} strokeLinecap="round" /></g><Rot x={540} y={730} texto="ENCONTRADO" p={e} cor={A.hex} size={52} /></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3)} size={58}>BEM <G>GUARDADO</G></TituloFolha>
    </div>
  );
};
