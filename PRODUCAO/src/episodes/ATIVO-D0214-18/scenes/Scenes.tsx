import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0214-18 — "O moinho que dava recado" (grade 14/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: o moinho para, a vila entende, quatro posições e o recado combinado.
 * Folha 2 (mergulho): o código de três números no celular do cliente. Desenho simplificado; os ângulos mudavam por região.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Moinho em elevação (~200 × 480, base em 0): `g` ângulo das pás em graus. */
export const Moinho: React.FC<{ g: number; cor?: string; pa?: string }> = ({ g, cor = C.text, pa = C.text }) => <g><path d="M-92 0 L-58 -270 H58 L92 0 Z" {...LJ} stroke={cor} strokeWidth={11} fill={ESC} /><path d="M-66 -270 Q-62 -334 0 -338 Q62 -334 66 -270 Z" {...LJ} stroke={cor} strokeWidth={11} fill={ESC} /><path d="M-24 0 V-70 H24 V0 M-14 -140 H14 V-172 H-14 Z M-14 -204 H14 V-232 H-14 Z M-118 -96 H118" {...LJ} stroke={cor} strokeWidth={8} /><g transform={`translate(0 -296) rotate(${g})`}>{[0, 90, 180, 270].map((a) => <g key={a} transform={`rotate(${a})`} {...LJ} stroke={pa}><path d="M0 0 V-216" strokeWidth={12} /><path d="M6 -58 H52 V-216 H6 M6 -98 H52 M6 -138 H52 M6 -178 H52" strokeWidth={7} /></g>)}<circle r={15} {...LJ} stroke={pa} strokeWidth={9} fill={ESC} /></g></g>;
/** Casa da vila (~150, base em 0). */
const Vil: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={9 / s}><path d="M-66 0 V-76 L0 -140 L66 -76 V0 Z" fill={ESC} /><path d="M-16 0 V-48 H16 V0 M-14 -76 H14" /></g>;
/** Celular (300 × 520, centro em 0): `r` resposta do cliente. */
const Cel: React.FC<{ r: string; p: number }> = ({ r, p }) => <g><rect x={-150} y={-260} width={300} height={520} rx={36} {...LJ} stroke={C.text} strokeWidth={11} fill={ESC} /><rect x={-118} y={-210} width={200} height={190} rx={16} {...LJ} stroke={C.muted} strokeWidth={8} /><path d="M-72 -56 V-116 L-18 -164 L36 -116 V-56 Z" {...LJ} stroke={C.text} strokeWidth={8} /><g opacity={p}><rect x={-20} y={40} width={138} height={138} rx={26} {...LJ} stroke={A.hex} strokeWidth={9} fill={DS.cor.acento.deep} /><Tt x={49} y={144} s={104} cor={A.hex}>{r}</Tt></g></g>;

/* ------------------------------------------------ 1 · o moinho ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_codigo - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.a_codigo - 1.05, 0.2);
  const vl = c.t_pas - 1.0, po = c.p_alegria - 1.9, vi = c.v_ninguem - 0.6, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const s1 = w(-0.4, vl), s2 = w(vl, po), s3 = w(po, vi), s4 = prog(t, vi, 0.25);
  const para = (q: number, alvo: number) => { const u = Math.max(0, q - t); return alvo - 55 * u - 14 * u * u; };
  const pos: [string, string, number, number][] = [["alegria", "antes do topo", 15, c.p_alegria], ["luto", "depois do topo", -15, c.p_luto], ["volto logo", "em cruz", 0, c.p_cruz], ["parado", "em xis", 45, c.p_xis]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_moinho, s: 1.0, e: ease.inOut }, { t: c.h_fala, s: 1.02, e: ease.inOut }, { t: c.t_pas, s: 1.0, e: ease.inOut }, { t: c.t_vila, s: 1.02, e: ease.inOut }, { t: c.p_alegria, s: 1.0, e: ease.inOut }, { t: c.p_luto, s: 1.02, e: ease.inOut }, { t: c.p_cruz, s: 1.0, e: ease.inOut }, { t: c.p_xis, s: 1.02, e: ease.inOut }, { t: c.v_ninguem, s: 1.0, e: ease.inOut }, { t: c.v_combinado, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {s1 > 0.01 ? <g opacity={s1}><path d="M90 742 H990" {...LJ} stroke={C.muted} strokeWidth={8} /><g transform="translate(540 740) scale(1.24)"><Moinho g={para(c.h_moinho + 0.5, 15)} pa={t > c.h_fala - 0.3 ? A.hex : C.text} /></g>{[0, 1].map((i) => <path key={i} d={`M${800 + i * 50} ${300 - i * 26} Q${840 + i * 64} 370 ${800 + i * 50} ${440 + i * 26}`} {...LJ} stroke={A.hex} strokeWidth={11} opacity={prog(t, c.h_fala - 0.3 + i * 0.15, 0.2)} />)}</g> : null}
            {s2 > 0.01 || s4 > 0.01 ? <g opacity={Math.max(s2, s4)}><path d="M90 700 H560 Q640 700 690 640 Q740 600 990 600" {...LJ} stroke={C.muted} strokeWidth={9} /><g transform="translate(830 600) scale(0.88)"><Moinho g={s4 > 0.01 ? 15 : para(c.t_pas + 0.4, 15)} pa={t > c.t_pas + 0.3 ? A.hex : C.text} /></g>{[170, 330, 490].map((x, i) => <g key={x}><Vil x={x} y={698} s={0.95} />{(s4 > 0.01 ? t > c.v_combinado - 0.9 + i * 0.15 : t > c.t_vila - 0.3 + i * 0.15) ? <path d={`M${x + 20} 560 L770 370`} {...LJ} stroke={A.hex} strokeWidth={7} strokeDasharray="18 16" /> : null}</g>)}<Tt x={330} y={296} s={58} cor={A.hex} o={s4 * prog(t, c.v_combinado - 0.4, 0.2)}>combinado</Tt></g> : null}
            {s3 > 0.01 ? <g opacity={s3}>{pos.map(([a, b, g, q], i) => { const v = t > q - 0.3, x = 300 + 480 * (i % 2), y = 345 + 325 * Math.floor(i / 2); return <g key={a} opacity={0.3 + 0.7 * prog(t, q - 0.35, 0.25)}><path d={`M${x - 160} ${y} H${x + 160}`} {...LJ} stroke={C.muted} strokeWidth={6} /><g transform={`translate(${x} ${y}) scale(0.44)`}><Moinho g={v ? g : g - 60 * Math.max(0, q - 0.3 - t)} pa={v ? A.hex : C.text} /></g><Tt x={x} y={y + 48} s={48} cor={v ? A.hex : C.muted}>{a}</Tt><Tt x={x} y={y + 86} s={32} cor={C.muted}>{b}</Tt></g>; })}</g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={540} y={688} s={56} cor={C.text}>o código</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, vl - 0.12, 0.2))} size={58}>MOINHO <G>PARADO FALA</G></TituloFolha>
      <TituloFolha p={prog(t, vl + 0.13, 0.3) * (1 - prog(t, po - 0.1, 0.2))} size={58}>A VILA <G>ENTENDIA</G></TituloFolha>
      <TituloFolha p={prog(t, po + 0.15, 0.3) * (1 - prog(t, vi - 0.1, 0.2))} size={58}>QUATRO <G>RECADOS</G></TituloFolha>
      <TituloFolha p={prog(t, vi + 0.15, 0.3) * (1 - prog(t, c.a_codigo - 1.0, 0.2))} size={58}>JÁ ESTAVA <G>COMBINADO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o código do cliente ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_codigo - 0.45, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const k = (a: number) => prog(t, a - 0.25, 0.25, ease.out), des = c.d_curta - 0.7, p1 = 1 - prog(t, des, 0.25), p2 = prog(t, des + 0.05, 0.25), lig = k(c.a_liga - 0.2);
  const r = t < c.a_visitar - 0.7 ? "?" : t < c.a_duvida - 0.9 ? "1" : t < c.a_tres - 0.3 ? "2" : t < c.a_fila - 0.3 ? "3" : "2";
  const ln: [string, string, number][] = [["1", "quero visitar", c.a_visitar - 0.5], ["2", "tenho dúvida", c.a_duvida - 0.5], ["3", "não é para mim", c.a_tres]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_codigo, s: 1.0, e: ease.inOut }, { t: c.a_numero, s: 1.02, e: ease.inOut }, { t: c.a_visitar, s: 1.0, e: ease.inOut }, { t: c.a_duvida, s: 1.02, e: ease.inOut }, { t: c.a_tres, s: 1.0, e: ease.inOut }, { t: c.a_fila, s: 1.02, e: ease.inOut }, { t: c.a_liga, s: 1.0, e: ease.inOut }, { t: c.d_curta, s: 1.02, e: ease.inOut }, { t: c.d_codigo, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {p1 > 0.01 ? <g opacity={p1}><g transform="translate(250 460)"><Cel r={r} p={k(c.a_numero)} /></g>{ln.map(([n, x, q], i) => { const v = k(q), g = i === 1 && lig > 0.5; return <g key={n} transform={`translate(710 ${250 + i * 165})`} opacity={(0.3 + 0.7 * v) * (lig > 0.5 && i !== 1 ? 0.35 : 1)}><rect x={-270} y={-68} width={540} height={136} rx={20} {...LJ} stroke={g ? aa(1) : v > 0.5 ? C.text : C.muted} strokeWidth={g ? 13 : 9} fill={g ? DS.cor.acento.deep : ESC} /><Tt x={-206} y={28} s={82} cor={A.hex}>{n}</Tt><Tt x={48} y={18} s={52} cor={g ? A.hex : C.text}>{x}</Tt></g>; })}<g opacity={lig}><path d="M640 700 q-14 44 34 90 q48 44 88 26 l-8 -46 l-40 -6 q-26 -16 -34 -42 l16 -34 z" transform="translate(186 250) scale(0.62)" {...LJ} stroke={A.hex} strokeWidth={9} fill={DS.cor.acento.deep} /><Tt x={836} y={738} s={56} cor={A.hex}>ligue agora</Tt></g></g> : null}
          {p2 > 0.01 ? <g opacity={p2}><path d="M90 742 H990" {...LJ} stroke={C.muted} strokeWidth={8} /><g transform="translate(310 740) scale(1.02)"><Moinho g={15} pa={A.hex} /></g><g transform="translate(780 478)"><Cel r="1" p={1} /></g>{t > c.d_codigo - 0.7 ? <path d="M470 560 H596 M560 530 L598 560 L560 590 M506 530 L468 560 L506 590" {...LJ} stroke={A.hex} strokeWidth={12} opacity={k(c.d_codigo - 0.4)} /> : null}</g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_visitar - 1.0, 0.2))} size={58}>COMBINE <G>UM CÓDIGO</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_visitar - 0.75, 0.3) * (1 - prog(t, c.a_liga - 1.3, 0.2))} size={58}>SÓ <G>UM NÚMERO</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_liga - 1.05, 0.3) * (1 - prog(t, des - 0.05, 0.2))} size={58}>VEIO O 2? <G>LIGUE</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.2, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>OS DOIS <G>SABEM O CÓDIGO</G></TituloFolha>
    </div>
  );
};
