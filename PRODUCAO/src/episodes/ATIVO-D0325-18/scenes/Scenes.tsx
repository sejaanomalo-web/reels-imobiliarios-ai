import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0325-18 — "A casa de chapéu e bota" (grade 25/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: casas de barro da São Paulo antiga, terra socada entre tábuas com a gota de água, casa em corte com telhado longo e base de pedra, casa moderna sem os dois.
 * Folha 2 (mergulho): volta por fora vista de cima, telhado curto com água na parede, calha com folhas e furo, cano despejando, calçada para fora × para dentro, jardim encostado, foto e orçamento, casa protegida.
 * Pessoas em pictograma, sem retrato; desenhos ilustrativos, fora de escala.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Pessoa (~44 × 100, base em 0): `b` braço erguido. */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string; b?: boolean }> = ({ x, y, s = 1, cor, b }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={ESC} />{b ? <path d="M20 -50 L40 -78" /> : null}</g>;
/** Casa em corte (base em 0): paredes de `w`, altura `h`; `bei` beiral; `k` telhado; `kp` parede; `bk` base de pedra (0–1); `bc` cor da base; `tr` textura de barro. */
export const Crt: React.FC<{ x: number; y: number; s?: number; w?: number; h?: number; bei?: number; k: string; kp?: string; bk?: number; bc?: string; tr?: boolean }> = ({ x, y, s = 1, w = 360, h = 240, bei = 40, k, kp = C.text, bk = 0, bc = A.hex, tr }) => { const a = w / 2, e = a + bei, q = 170 / a, ye = -h + bei * q * 0.9; return <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={kp} strokeWidth={14}><rect x={-a} y={-h} width={46} height={h} fill={ESC} /><rect x={a - 46} y={-h} width={46} height={h} fill={ESC} />{tr ? [-a + 23, a - 23].map((z) => [0.2, 0.42, 0.64, 0.86].map((f) => <path key={`${z}${f}`} d={`M${z - 13} ${-h * f} h26`} strokeWidth={6} stroke={C.muted} />)) : null}<path d={`M${-a + 46} -8 H${a - 46}`} strokeWidth={9} stroke={C.muted} /><path d={`M${-e} ${ye} L0 ${-h - 150} L${e} ${ye}`} stroke={k} strokeWidth={26} fill="none" />{bk > 0.02 ? [-a + 23, a - 23].map((z) => <g key={z} opacity={bk} stroke={bc} strokeWidth={11}>{[[-34, -22], [2, -20], [36, -24], [-18, -56], [20, -54]].map(([dx, dy], i) => <ellipse key={i} cx={z + dx} cy={dy} rx={24} ry={18} fill={ESC} />)}</g>) : null}</g>; };
/** Chuva: riscos entre x0 e x1, de y0 a y1. */
const Chv: React.FC<{ x0: number; x1: number; y0: number; y1: number; n: number; k: string; t: number; o?: number }> = ({ x0, x1, y0, y1, n, k, t, o = 1 }) => <g {...LJ} stroke={k} strokeWidth={9} opacity={o}>{Array.from({ length: n }, (_, i) => { const f = (t * 0.9 + ((i * 0.37) % 1)) % 1, x = x0 + ((x1 - x0) * i) / Math.max(1, n - 1), y = y0 + (y1 - y0 - 46) * f; return <path key={i} d={`M${x} ${y} l-8 44`} />; })}</g>;
/** Gota (ponta em cima, ~90 × 120). */
const Got: React.FC<{ x: number; y: number; s?: number; k: string; o?: number }> = ({ x, y, s = 1, k, o = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -60 Q-48 6 -44 24 Q-40 62 0 62 Q40 62 44 24 Q48 6 0 -60 Z" {...LJ} stroke={k} strokeWidth={13} fill={ESC} opacity={o} />;
/** Chapéu (base em 0, ~240 × 110). */
export const Cha: React.FC<{ x: number; y: number; s?: number; k: string; o?: number }> = ({ x, y, s = 1, k, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14} opacity={o}><path d="M-74 -8 Q-74 -104 -30 -104 Q0 -84 30 -104 Q74 -104 74 -8" fill={ESC} /><path d="M-128 -14 Q0 30 128 -14" /><path d="M-72 -36 Q0 -14 72 -36" strokeWidth={10} /></g>;
/** Par de botas (base em 0, ~230 × 150). */
export const Bot: React.FC<{ x: number; y: number; s?: number; k: string; o?: number }> = ({ x, y, s = 1, k, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14} opacity={o}>{[-62, 62].map((q) => <g key={q} transform={`translate(${q} 0)`}><path d="M-44 0 V-150 H18 V-62 Q62 -58 62 -20 V0 Z" fill={ESC} /><path d="M-44 -118 H18" strokeWidth={10} /></g>)}</g>;
/** Folha (canto em x,y; w × h) com título. */
const Dcm: React.FC<{ x: number; y: number; w: number; h: number; k: string; ti: string; sz: number; n?: number }> = ({ x, y, w, h, k, ti, sz, n = 3 }) => <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx={16} {...LJ} stroke={k} strokeWidth={14} fill={ESC} /><Tt x={w / 2} y={36 + sz} s={sz} cor={k}>{ti}</Tt>{Array.from({ length: n }, (_, i) => <path key={i} d={`M40 ${90 + sz + i * 48} H${i === n - 1 ? w * 0.6 : w - 40}`} {...LJ} stroke={C.muted} strokeWidth={11} />)}</g>;
/** Chão: linha em `y`. */
const Cho: React.FC<{ y: number; a?: number; b?: number }> = ({ y, a = 90, b = 970 }) => <path d={`M${a} ${y} H${b}`} {...LJ} stroke={C.muted} strokeWidth={14} />;
/** Seta reta de (a,b) a (c,d). */
const Set: React.FC<{ a: number; b: number; c: number; d: number; k: string; o?: number }> = ({ a, b, c, d, k, o = 1 }) => { const g = Math.atan2(d - b, c - a), p = (z: number) => `${c - 30 * Math.cos(g + z)} ${d - 30 * Math.sin(g + z)}`; return <path d={`M${a} ${b} L${c} ${d} M${p(0.6)} L${c} ${d} L${p(-0.6)}`} {...LJ} stroke={k} strokeWidth={13} opacity={o} />; };

/* ------------------------------------------------ 1 · a cidade de barro ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.7;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const ter = seg("terra") - 0.05, cha = seg("chapeu") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, ter), q2 = w(ter, cha), q3 = w(cha, vir), q4 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const soca = 46 * Math.abs(Math.sin(t * 3.4)), cam = prog(t, ter + 0.2, 2.4, ease.linear);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_barro, s: 1.0, e: ease.inOut }, { t: c.t_socada, s: 1.02, e: ease.inOut }, { t: c.t_agua, s: 1.0, e: ease.inOut }, { t: c.p_chapeu, s: 1.02, e: ease.inOut }, { t: c.p_telhado, s: 1.0, e: ease.inOut }, { t: c.p_pedra, s: 1.02, e: ease.inOut }, { t: c.v_tijolo, s: 1.0, e: ease.inOut }, { t: c.v_perdeu, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}>{[[200, 0.62], [480, 0.78], [800, 0.7]].map(([x, z], i) => <g key={x}><Crt x={x} y={600} s={z} bei={70} w={330} k={C.text} kp={prog(t, c.h_barro - 0.6 + i * 0.12, 0.2) > 0.5 ? A.hex : C.text} tr /></g>)}<Cho y={608} /><Gt x={345} y={600} s={1.35} cor={C.text} /><Gt x={650} y={600} s={1.35} cor={C.text} /><Tt x={530} y={730} s={78} cor={on(c.h_barro)}>São Paulo de barro</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><g {...LJ} stroke={C.text} strokeWidth={14}><rect x={330} y={250} width={40} height={450} fill={ESC} /><rect x={650} y={250} width={40} height={450} fill={ESC} /><path d="M330 380 H300 M330 560 H300 M690 380 H720 M690 560 H720" strokeWidth={20} stroke={C.muted} /></g>{[0, 1, 2, 3, 4].map((i) => { const z = Math.max(0, Math.min(1, cam * 5 - i)); return z > 0.05 ? <rect key={i} x={384} y={690 - (i + 1) * 74} width={252} height={62} rx={8} {...LJ} stroke={on(c.t_socada)} strokeWidth={12} fill={ESC} opacity={z} /> : null; })}<g transform={`translate(510 ${170 - soca + 74 * (1 - cam)})`} {...LJ} stroke={C.text} strokeWidth={15}><path d="M0 -60 V90" /><rect x={-46} y={90} width={92} height={62} rx={8} fill={ESC} /></g><Gt x={205} y={700} s={2.4} cor={C.text} b /><Cho y={708} /><Got x={835} y={410} s={1.55} k={C.warn} o={0.2 + 0.8 * li(c.t_agua)} /><Tt x={835} y={590} s={62} cor={li(c.t_agua) > 0.5 ? C.warn : C.muted}>o medo</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Crt x={530} y={700} s={1.15} w={330} h={250} bei={95} k={on(c.p_telhado)} tr bk={0.25 + 0.75 * li(c.p_pedra)} bc={on(c.p_pedra)} /><Cho y={708} /><Chv x0={110} x1={225} y0={330} y1={700} n={4} k={C.muted} t={t} o={li(c.p_telhado)} /><Chv x0={850} x1={960} y0={330} y1={700} n={4} k={C.muted} t={t + 0.4} o={li(c.p_telhado)} /><Cha x={220} y={230} s={0.95} k={on(c.p_chapeu)} o={0.25 + 0.75 * li(c.p_chapeu)} /><Bot x={850} y={262} s={0.92} k={on(c.p_chapeu + 0.7)} o={0.25 + 0.75 * li(c.p_chapeu + 0.7)} /></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><g {...LJ} stroke={on(c.v_tijolo)} strokeWidth={15}><rect x={340} y={330} width={380} height={370} fill={ESC} />{[0, 1, 2, 3, 4].map((j) => <g key={j} strokeWidth={8} stroke={li(c.v_tijolo) > 0.5 ? A.hex : C.muted}><path d={`M340 ${404 + j * 74} H720`} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M${388 + i * 95 + (j % 2) * 46} ${330 + j * 74} v74`} />)}</g>)}</g><path d="M320 318 H740" {...LJ} stroke={C.text} strokeWidth={24} /><Cho y={708} /><Chv x0={300} x1={330} y0={330} y1={700} n={2} k={C.warn} t={t} o={li(c.v_perdeu)} /><Chv x0={738} x1={768} y0={330} y1={700} n={2} k={C.warn} t={t + 0.3} o={li(c.v_perdeu)} />{[0, 1].map((i) => <g key={i} opacity={0.35 + 0.65 * li(c.v_perdeu)}>{i ? <Bot x={880} y={300} s={0.8} k={C.muted} /> : <Cha x={185} y={270} s={0.8} k={C.muted} />}<path d={i ? "M790 316 L970 150" : "M95 316 L275 150"} {...LJ} stroke={C.warn} strokeWidth={16} opacity={li(c.v_perdeu)} /></g>)}</g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>e na sua</Tt><Tt x={540} y={730} s={58} cor={C.text}>visita?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, ter - 0.12, 0.2))} size={58}>A CIDADE <G>DE BARRO</G></TituloFolha>
      <TituloFolha p={prog(t, ter + 0.13, 0.3) * (1 - prog(t, cha - 0.12, 0.2))} size={58}>TERRA <G>ENTRE TÁBUAS</G></TituloFolha>
      <TituloFolha p={prog(t, cha + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>CHAPÉU <G>E BOTAS</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.05, 0.2))} size={58}>PERDEU <G>OS DOIS</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a volta por fora ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.3, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const tel = c.a_escorre - 2.5, cal = c.a_calha - 0.55, can = c.a_cano - 0.75, pis = c.a_calcada - 1.35, jar = c.a_jardim - 0.95, fot = c.a_fotografe - 0.65, orc = c.a_barato - 2.2, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, tel), q2 = w(tel, cal), q3 = w(cal, can), q4 = w(can, pis), q5 = w(pis, jar), q6 = w(jar, fot), q7 = w(fot, orc), q8 = w(orc, des), q9 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const g = ((t - ini) * 0.28) % 1, per = 2 * (640 + 440), q = g * per, px = q < 640 ? 210 + q : q < 1080 ? 850 : q < 1720 ? 850 - (q - 1080) : 210, py = q < 640 ? 200 : q < 1080 ? 200 + (q - 640) : q < 1720 ? 640 : 640 - (q - 1720);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_volta, s: 1.0, e: ease.inOut }, { t: c.a_escorre, s: 1.02, e: ease.inOut }, { t: c.a_calha, s: 1.0, e: ease.inOut }, { t: c.a_cano, s: 1.02, e: ease.inOut }, { t: c.a_calcada, s: 1.0, e: ease.inOut }, { t: c.a_jardim, s: 1.02, e: ease.inOut }, { t: c.a_reboco, s: 1.0, e: ease.inOut }, { t: c.a_fotografe, s: 1.02, e: ease.inOut }, { t: c.a_barato, s: 1.0, e: ease.inOut }, { t: c.d_precisa, s: 1.02, e: ease.inOut }, { t: c.d_bota, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><g {...LJ} stroke={C.text} strokeWidth={15}><rect x={330} y={300} width={400} height={240} fill={ESC} /><path d="M330 300 L430 420 H630 L730 300 M330 540 L430 420 M730 540 L630 420" strokeWidth={10} stroke={C.muted} /></g><rect x={210} y={200} width={640} height={440} rx={40} {...LJ} stroke={on(c.a_volta)} strokeWidth={13} strokeDasharray="30 28" /><circle cx={px} cy={py} r={36} fill={A.hex} /><Tt x={530} y={750} s={60} cor={on(c.a_volta)}>uma volta inteira</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Crt x={530} y={690} s={1.2} w={400} h={250} bei={2} k={C.text} kp={al(c.a_escorre)} /><Cho y={698} /><Chv x0={250} x1={278} y0={400} y1={690} n={3} k={li(c.a_escorre) > 0.5 ? C.warn : C.muted} t={t} /><Chv x0={784} x1={812} y0={400} y1={690} n={3} k={li(c.a_escorre) > 0.5 ? C.warn : C.muted} t={t + 0.3} /><Set a={150} b={420} c={238} d={420} k={C.warn} o={li(c.a_escorre)} /><Set a={912} b={420} c={824} d={420} k={C.warn} o={li(c.a_escorre)} /></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><g {...LJ} stroke={on(c.a_calha)} strokeWidth={17}><path d="M110 360 V440 Q110 530 200 530 H860 Q950 530 950 440 V360" fill={ESC} /></g>{[[230, 0.3], [340, -0.5], [450, 0.1], [560, 0.6], [680, -0.3], [800, 0.4]].map(([x, r], i) => <path key={x} transform={`translate(${x} ${360 - 170 * (1 - prog(t, cal + 0.1 + i * 0.12, 0.35, ease.in))}) rotate(${r * 60})`} d="M-54 0 Q0 -48 54 0 Q0 48 -54 0 Z M-54 0 H54" {...LJ} stroke={C.warn} strokeWidth={10} fill={ESC} opacity={prog(t, cal + 0.1 + i * 0.12, 0.1)} />)}{[0, 1, 2].map((i) => { const f = (t * 0.8 + i * 0.33) % 1; return <path key={i} transform={`translate(640 ${560 + 150 * f})`} d="M0 -18 Q-14 6 0 16 Q14 6 0 -18 Z" {...LJ} stroke={C.warn} strokeWidth={9} opacity={1 - f} />; })}<Tt x={330} y={680} s={62} cor={on(c.a_calha)}>calha</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><g {...LJ} stroke={C.text} strokeWidth={15}><path d="M560 690 V230" strokeWidth={46} stroke={C.muted} /><path d="M400 230 H700 L760 300" /></g><Cho y={698} /><g {...LJ} stroke={on(c.a_cano)} strokeWidth={20}><path d="M700 290 V570 Q700 610 660 616" /></g><path d="M640 640 Q600 660 588 690 M656 650 Q640 672 636 692" {...LJ} stroke={C.warn} strokeWidth={12} strokeDasharray="20 16" strokeDashoffset={-t * 90} opacity={li(c.a_cano)} /><Tt x={270} y={480} s={150} cor={al(c.a_cano + 0.5)}>?</Tt><Tt x={270} y={610} s={56} cor={C.text}>cai onde?</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}>{[0, 1].map((i) => { const z = li(c.a_calcada + 0.7 + i * 1.2), k = z > 0.5 ? (i ? C.warn : A.hex) : C.text; return <g key={i} transform={`translate(${100 + i * 450} 0)`} opacity={0.42 + 0.58 * z}><rect x={20} y={200} width={70} height={420} {...LJ} stroke={C.text} strokeWidth={14} fill={ESC} /><path d={i ? "M96 640 L370 560 V660 H96 Z" : "M96 560 L370 640 V660 H96 Z"} {...LJ} stroke={k} strokeWidth={14} fill={ESC} /><Set a={i ? 320 : 150} b={i ? 480 : 500} c={i ? 150 : 330} d={i ? 540 : 556} k={k} /><Tt x={210} y={750} s={56} cor={k}>{i ? "para dentro" : "para fora"}</Tt></g>; })}</g> : null}
          {q6 > 0.01 ? <g opacity={q6}><g {...LJ} stroke={C.text} strokeWidth={15}><rect x={620} y={160} width={90} height={540} fill={ESC} /></g><path d="M100 700 Q180 460 330 440 Q500 420 612 380 V700 Z" {...LJ} stroke={li(c.a_reboco) > 0.5 ? C.warn : on(c.a_jardim)} strokeWidth={15} fill={ESC} />{[180, 300, 430, 540].map((x, i) => { const y = [520, 446, 430, 408][i]; return <path key={x} d={`M${x} ${y} v-70 M${x} ${y - 34} q -34 -6 -40 -36 M${x} ${y - 40} q 34 -6 40 -36`} {...LJ} stroke={C.text} strokeWidth={11} />; })}{[440, 530, 620].map((y, i) => <path key={y} d={`M612 ${y} q 40 -16 ${70 + 14 * Math.sin(t * 3 + i)} 0`} {...LJ} stroke={C.warn} strokeWidth={13} opacity={li(c.a_reboco + 0.2)} />)}<Tt x={845} y={420} s={60} cor={al(c.a_reboco + 0.6)} o={0.3 + 0.7 * li(c.a_reboco + 0.6)}>molha</Tt><Cho y={708} /></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><g {...LJ} stroke={on(c.a_fotografe)} strokeWidth={15}><rect x={110} y={230} width={400} height={330} rx={34} fill={ESC} /><path d="M220 230 L250 176 H370 L400 230" fill={ESC} /><circle cx={310} cy={400} r={98} /><circle cx={310} cy={400} r={46} strokeWidth={11} /></g><Tt x={310} y={670} s={62} cor={on(c.a_fotografe)}>foto</Tt><Dcm x={590} y={180} w={360} h={400} k={on(c.a_fotografe + 1.2)} ti="orçamento" sz={54} /></g> : null}
          {q8 > 0.01 ? <g opacity={q8}><rect x={190} y={650 - 110 * prog(t, orc + 0.2, 0.5, ease.out)} width={270} height={110 * prog(t, orc + 0.2, 0.5, ease.out)} rx={10} {...LJ} stroke={on(c.a_barato - 0.6)} strokeWidth={15} fill={ESC} /><rect x={610} y={650 - 500 * prog(t, c.a_barato + 0.1, 0.6, ease.out)} width={270} height={Math.max(8, 500 * prog(t, c.a_barato + 0.1, 0.6, ease.out))} rx={10} {...LJ} stroke={C.warn} strokeWidth={15} fill={ESC} opacity={0.3 + 0.7 * li(c.a_barato + 0.2)} /><Cho y={660} /><Tt x={325} y={745} s={62} cor={on(c.a_barato - 0.6)}>calha</Tt><Tt x={745} y={745} s={62} cor={al(c.a_barato + 0.3)}>parede</Tt></g> : null}
          {q9 > 0.01 ? <g opacity={q9}><Crt x={530} y={700} s={1.12} w={330} h={240} bei={90} k={on(c.d_precisa + 0.6)} bk={0.3 + 0.7 * li(c.d_bota)} bc={on(c.d_bota)} /><Cho y={708} /><Chv x0={110} x1={225} y0={340} y1={700} n={4} k={C.muted} t={t} /><Chv x0={850} x1={960} y0={340} y1={700} n={4} k={C.muted} t={t + 0.4} /><Cha x={220} y={235} s={0.95} k={on(c.d_precisa + 0.6)} /><Bot x={850} y={264} s={0.92} k={on(c.d_bota)} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, tel - 0.12, 0.2))} size={58}>ANTES DE ENTRAR, <G>A VOLTA</G></TituloFolha>
      <TituloFolha p={prog(t, tel + 0.13, 0.3) * (1 - prog(t, cal - 0.12, 0.2))} size={58}>O TELHADO <G>PASSA?</G></TituloFolha>
      <TituloFolha p={prog(t, cal + 0.13, 0.3) * (1 - prog(t, can - 0.12, 0.2))} size={58}>FOLHA <G>OU FURO?</G></TituloFolha>
      <TituloFolha p={prog(t, can + 0.13, 0.3) * (1 - prog(t, pis - 0.12, 0.2))} size={58}>SIGA <G>O CANO</G></TituloFolha>
      <TituloFolha p={prog(t, pis + 0.13, 0.3) * (1 - prog(t, jar - 0.12, 0.2))} size={58}>AGORA, <G>OS PÉS</G></TituloFolha>
      <TituloFolha p={prog(t, jar + 0.13, 0.3) * (1 - prog(t, fot - 0.12, 0.2))} size={58}>JARDIM <G>ENCOSTADO</G></TituloFolha>
      <TituloFolha p={prog(t, fot + 0.13, 0.3) * (1 - prog(t, orc - 0.12, 0.2))} size={58}>ACHOU? <G>REGISTRE</G></TituloFolha>
      <TituloFolha p={prog(t, orc + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>COMPARE <G>O PREÇO</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>CASA <G>PROTEGIDA</G></TituloFolha>
    </div>
  );
};
