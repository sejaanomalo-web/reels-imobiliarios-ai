import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0206-18 — "A rede debaixo da ponte" (grade 06/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a ponte Golden Gate em obra e a rede que segurou dezenove operários.
 * Folha 2 (mergulho): o cliente na beirada, os três "e se" do contrato viram rede e ele atravessa. Desenhos ilustrativos; fontes na Parte A.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Operário/cliente em linha (pés em 0,0; ~96 de altura). */
const Gente: React.FC<{ x: number; y: number; cor?: string; r?: number; s?: number; b?: boolean }> = ({ x, y, cor = C.text, r = 0, s = 1, b = false }) => <g transform={`translate(${x} ${y}) rotate(${r} 0 -48) scale(${s})`} {...LJ} stroke={cor} strokeWidth={11}><circle cx={0} cy={-84} r={15} fill={cor} /><path d={b ? "M0 -66 V-32 M0 -58 L-30 -84 M0 -58 L30 -84 M0 -32 L-18 0 M0 -32 L18 0" : "M0 -66 V-32 M0 -58 L-22 -36 M0 -58 L22 -36 M0 -32 L-14 0 M0 -32 L14 0"} /></g>;
/** Malha da rede entre `x0` e `x1`, na altura `y`; `p` desenha, `f` = barriga na posição `fx`. */
export const Malha2: React.FC<{ x0: number; x1: number; y: number; p: number; f?: number; fx?: number; h?: number }> = ({ x0, x1, y, p, f = 0, fx = 540, h = 62 }) => { if (p < 0.01) return null; const n = Math.round((x1 - x0) / 46), at = (k: number) => { const x = x0 + ((x1 - x0) * k) / n; return [x, y + f * Math.exp(-(((x - fx) / 90) ** 2))]; }, k = Math.floor(n * p); const pts = Array.from({ length: k + 1 }, (_, i) => at(i)); return <g {...LJ} stroke={A.hex} strokeWidth={8}><path d={`M${pts.map(([x, b]) => `${x} ${b}`).join(" L")}`} strokeWidth={11} /><path d={`M${pts.map(([x, b]) => `${x} ${b + h}`).join(" L")}`} />{pts.slice(0, -1).map(([x, b], i) => { const [x2, b2] = pts[i + 1]; return <path key={i} d={`M${x} ${b} L${x2} ${b2 + h} M${x} ${b + h} L${x2} ${b2}`} strokeWidth={6} />; })}</g>; };
/** Ponte pênsil em elevação (900 × 640, canto em 90,80). */
export const Ponte: React.FC<{ p: number; t: number }> = ({ p, t }) => <g {...LJ} stroke={C.text} strokeWidth={10} opacity={p}><path d={`M90 716${" q28 -18 56 0 t56 0".repeat(8)}`} stroke={C.muted} strokeWidth={8} transform={`translate(${6 * Math.sin(t)} 0)`} />{[290, 790].map((x) => <g key={x}><path d={`M${x - 26} 700 V130 M${x + 26} 700 V130 M${x - 26} 130 H${x + 26} M${x - 26} 230 H${x + 26} M${x - 26} 330 H${x + 26}`} strokeWidth={13} /></g>)}<path d="M90 330 Q200 250 290 138 Q540 520 790 138 Q880 250 990 330" strokeWidth={9} />{[350, 410, 470, 540, 610, 670, 730].map((x) => { const u = (x - 290) / 500, y = (1 - u) * (1 - u) * 138 + 2 * u * (1 - u) * 520 + u * u * 138; return <path key={x} d={`M${x} ${y} V430`} stroke={C.muted} strokeWidth={6} />; })}<path d="M90 432 H990 M90 462 H990" strokeWidth={11} /></g>;
/** Casa do outro lado. */
const Casinha: React.FC<{ x: number; y: number; cor: string }> = ({ x, y, cor }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={cor} strokeWidth={11}><path d="M-74 0 V-92 L0 -156 L74 -92 V0 Z M-20 0 V-56 H20 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · a ponte ------------------------------------------------ */
export const Obra: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.v_cliente - 0.9, 0.55, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.v_cliente - 1.25, 0.22);
  const q1 = prog(t, c.h_cairam - 0.25, 0.4, ease.in), q2 = prog(t, c.p_caia - 0.2, 0.4, ease.in), rede = Math.max(prog(t, c.h_cairam - 0.6, 0.3) * (1 - prog(t, c.t_francisco - 0.8, 0.25)), prog(t, c.t_rede - 0.5, 0.8, ease.inOut));
  const pula = (a: number) => t < a ? 0 : 34 * Math.exp(-(t - a) * 3.2) * Math.cos((t - a) * 9), f = t < c.t_francisco ? 26 * q1 + pula(c.h_cairam + 0.15) : 26 * q2 + pula(c.p_caia + 0.2), dz = 19 * prog(t, c.p_dezenove - 0.45, 0.7, ease.linear), seg = t < c.t_francisco - 0.5 ? q1 : q2;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_cairam, s: 1.0, e: ease.inOut }, { t: c.h_ponte, s: 1.02, e: ease.inOut }, { t: c.t_francisco, s: 1.0, e: ease.inOut }, { t: c.t_engenheiro, s: 1.02, e: ease.inOut }, { t: c.t_rede, s: 1.0, e: ease.inOut }, { t: c.p_caia, s: 1.02, e: ease.inOut }, { t: c.p_dezenove, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            <Ponte p={prog(t, -0.4, 0.4)} t={t} />
            <Malha2 x0={318} x1={762} y={520} p={rede} f={f} h={54} />
            {[400, 680].map((x) => <Gente key={x} x={x} y={424} cor={C.text} s={0.86} />)}
            <Gente x={540} y={424 + (118 + f) * seg} r={seg > 0.02 ? 82 * seg : 0} b={seg > 0.02} cor={seg > 0.9 ? A.hex : seg > 0.02 ? C.warn : C.text} s={0.86} />
            <Tt x={176} y={600} s={64} cor={A.hex} o={prog(t, c.t_francisco + 0.3, 0.25) * (1 - prog(t, c.p_dezenove - 0.6, 0.2))}>1936</Tt>
            {dz > 0.1 ? <g><g>{Array.from({ length: 19 }, (_, i) => i < dz ? <Gente key={i} x={128 + i * 46} y={694} s={0.62} cor={A.hex} /> : null)}</g><Tt x={540} y={250} s={150} cor={A.hex}>{String(Math.min(19, Math.ceil(dz)))}</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={540} y={688} s={58} cor={C.text}>o contrato</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_francisco - 0.6, 0.2))} size={58}>CAÍRAM. <G>E VOLTARAM</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_francisco - 0.35, 0.3) * (1 - prog(t, c.t_rede - 0.8, 0.2))} size={58}>GOLDEN GATE, <G>EM OBRA</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_rede - 0.55, 0.3) * (1 - prog(t, c.p_dezenove - 0.6, 0.2))} size={58}>UMA <G>REDE EMBAIXO</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_dezenove - 0.35, 0.3) * (1 - prog(t, c.v_cliente - 1.15, 0.2))} size={58}>DEZENOVE <G>VEZES</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a travessia ------------------------------------------------ */
export const Travessia: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_cliente - 0.5, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const medo = prog(t, c.v_cair - 0.4, 0.25) * (1 - prog(t, c.a_mostre - 0.4, 0.3)), anda = prog(t, c.d_atravessa - 0.7, 1.0, ease.inOut), le = prog(t, c.a_leia - 0.4, 0.25) * (1 - prog(t, c.d_rede - 0.9, 0.25)), tudo = prog(t, c.d_rede - 0.6, 0.3);
  const tr: [string, string, number, number, number][] = [["e se o banco", "não aprovar?", c.a_banco, 292, 460], ["e se o papel", "tiver problema?", c.a_documento, 456, 624], ["e se o dono", "desistir?", c.a_dono, 620, 788]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_cliente, s: 1.0, e: ease.inOut }, { t: c.v_preco, s: 1.02, e: ease.inOut }, { t: c.v_assina, s: 1.0, e: ease.inOut }, { t: c.v_cair, s: 1.02, e: ease.inOut }, { t: c.a_mostre, s: 1.0, e: ease.inOut }, { t: c.a_banco, s: 1.02, e: ease.inOut }, { t: c.a_documento, s: 1.0, e: ease.inOut }, { t: c.a_dono, s: 1.02, e: ease.inOut }, { t: c.a_leia, s: 1.0, e: ease.inOut }, { t: c.a_antes, s: 1.02, e: ease.inOut }, { t: c.d_rede, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g {...LJ} stroke={C.text} strokeWidth={11}><path d="M90 470 H290 V740 M990 470 H790 V740" /><path d="M290 470 H790" strokeWidth={9} strokeDasharray="26 20" stroke={tudo > 0.5 ? A.hex : C.muted} /></g>
          <Casinha x={908} y={464} cor={A.hex} />
          <Gente x={(medo > 0.1 ? 250 + 5 * Math.sin(t * 22) : 235) + 520 * anda} y={464} s={1.35} cor={tudo > 0.5 ? A.hex : medo > 0.3 ? C.warn : C.text} b={anda > 0.95} />
          {[["casa", c.v_cliente + 0.7, 310], ["preço", c.v_preco - 0.25, 600]].map(([x, a, px]) => <g key={String(x)} opacity={prog(t, Number(a), 0.15) * (1 - prog(t, c.v_cair - 0.5, 0.2))} transform={`translate(${Number(px)} 210)`}><circle cx={0} cy={0} r={34} fill={A.hex} /><path d="M-15 0 L-3 13 L17 -12" {...LJ} stroke={DS.cor.acento.ink} strokeWidth={11} /><Tt x={134} y={18} s={56}>{String(x)}</Tt></g>)}
          <g opacity={prog(t, c.v_assina - 0.25, 0.15) * (1 - prog(t, c.v_cair - 0.5, 0.2))}><path d="M400 356 H700" {...LJ} stroke={C.muted} strokeWidth={8} /><Tt x={550} y={336} s={54} cor={C.warn}>não assina</Tt></g>
          {medo > 0.01 ? <g opacity={medo}><path d="M540 520 V690 M500 650 L540 694 L580 650" {...LJ} stroke={C.warn} strokeWidth={15} /><Tt x={540} y={360} s={74} cor={C.warn}>e se eu cair?</Tt></g> : null}
          {tr.map(([a, b, q, x0, x1], i) => <g key={a}><Malha2 x0={x0} x1={x1} y={560} p={prog(t, q - 0.3, 0.5, ease.inOut)} f={12} fx={540} h={62} /><g opacity={prog(t, q - 0.4, 0.2) * (1 - prog(t, (i < 2 ? tr[i + 1][2] : c.a_leia) - 0.5, 0.18))}><Tt x={540} y={210} s={64} cor={C.text}>{a}</Tt><Tt x={540} y={290} s={64} cor={A.hex}>{b}</Tt></g></g>)}
          {le > 0.01 ? <g opacity={le}><rect x={330} y={110} width={420} height={270} rx={18} {...LJ} stroke={A.hex} strokeWidth={10} fill={ESC} />{["banco", "documento", "dono"].map((x, i) => <g key={x}><Tt x={500} y={182 + i * 76} s={50}>{x}</Tt><circle cx={690} cy={166 + i * 76} r={26} fill={t > c.a_antes - 0.3 + i * 0.12 ? A.hex : ESC} stroke={A.hex} strokeWidth={8} />{t > c.a_antes - 0.3 + i * 0.12 ? <path d={`M678 ${166 + i * 76} l9 10 l15 -19`} {...LJ} stroke={DS.cor.acento.ink} strokeWidth={9} /> : null}</g>)}</g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.v_cair - 0.6, 0.2))} size={58}>ELE GOSTOU <G>DE TUDO</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_cair - 0.35, 0.3) * (1 - prog(t, c.a_mostre - 0.5, 0.2))} size={58}>MEDO <G>DE CAIR</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_mostre - 0.25, 0.3) * (1 - prog(t, c.a_leia - 0.6, 0.2))} size={58}>MOSTRE <G>A REDE</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_leia - 0.35, 0.3) * (1 - prog(t, c.d_rede - 0.95, 0.2))} size={58}>ESTÁ <G>ESCRITO?</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_rede - 0.7, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>ELE <G>ATRAVESSA</G></TituloFolha>
    </div>
  );
};
