import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0406-18 — "A mangueira que não encaixou" (grade 06/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: trem, mangueira e hidrante que não casam; fogo e duas roscas medidas; relógio e quarteirões; pergunta entre as duas peças.
 * Folha 2 (mergulho): caminhão de mudança, fogão com botijão e gás da rua, máquina com torneira e ralo, ar na parede, lista de duas colunas, dono, preço, peça encaixada.
 * Desenhos ilustrativos, fora de escala.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Hidrante (base em 0, ~250 × 400, bocal à esquerda em x -150, y -230). */
export const Hid: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><path d="M-92 0 H92 V-40 H-92 Z" fill={ESC} /><path d="M-66 -40 V-310 H66 V-40 Z" fill={ESC} /><path d="M-84 -310 H84 V-342 H-84 Z M-60 -342 Q-54 -404 0 -404 Q54 -404 60 -342 M0 -404 V-430" fill={ESC} /><rect x={-150} y={-272} width={84} height={84} rx={8} fill={ESC} /><path d="M-126 -272 V-188 M-102 -272 V-188" strokeWidth={10} /><circle cx={12} cy={-180} r={30} /></g>;
/** Ponta da mangueira (encaixe à direita em 0, mangueira para a esquerda): `e` metade da altura do encaixe. */
export const Mgr: React.FC<{ x: number; y: number; s?: number; k: string; e?: number }> = ({ x, y, s = 1, k, e = 66 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><path d="M-110 0 H-190 Q-270 0 -270 80 T-350 160" strokeWidth={58} /><path d="M-110 0 H-190 Q-270 0 -270 80 T-350 160" stroke={ESC} strokeWidth={30} /><rect x={-112} y={-e} width={112} height={e * 2} rx={10} fill={ESC} /><path d={`M-84 ${-e} V${e} M-56 ${-e} V${e} M-28 ${-e} V${e}`} strokeWidth={9} /></g>;
/** Vagão com locomotiva (base em 0, ~620 × 250). */
const Tre: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><path d="M-300 -44 V-190 H-60 V-44 Z M-24 -44 V-140 H150 V-230 H290 V-44 Z M20 -140 V-200 H62 V-140" fill={ESC} /><rect x={178} y={-204} width={84} height={64} rx={8} strokeWidth={11} /><path d="M-60 -76 H-24 M-270 -120 H-90 M-270 -150 H-130" strokeWidth={12} />{[-240, -120, 30, 116, 230].map((q) => <circle key={q} cx={q} cy={-34} r={34} fill={ESC} />)}</g>;
/** Prédio pequeno (base em 0, ~110 × h). */
const Prd: React.FC<{ x: number; y: number; h: number; k: string; f?: number; t?: number }> = ({ x, y, h, k, f = 0, t = 0 }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={k} strokeWidth={13}><rect x={-54} y={-h} width={108} height={h} fill={ESC} /><path d={`M-20 ${-h + 44} v22 M20 ${-h + 44} v22 M-20 ${-h + 100} v22 M20 ${-h + 100} v22`} strokeWidth={11} />{f > 0.02 ? <path transform={`translate(0 ${-h - 6}) scale(${f * (1 + 0.07 * Math.sin(t * 11 + x))})`} d="M0 -104 Q-58 -46 -40 -6 Q-22 14 0 6 Q26 14 42 -8 Q56 -44 24 -66 Q26 -40 8 -34 Q14 -72 0 -104 Z" stroke={C.warn} strokeWidth={14} fill={ESC} /> : null}</g>;
/** Fogão de frente (base em 0, ~260 × 330). */
const Fog: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><path d="M-130 0 V-290 H130 V0 Z M-130 -224 H130" fill={ESC} /><rect x={-92} y={-180} width={184} height={120} rx={10} strokeWidth={12} />{[-78, -26, 26, 78].map((q) => <circle key={q} cx={q} cy={-256} r={11} strokeWidth={10} />)}<path d="M-96 -290 V-318 H-22 V-290 M22 -290 V-318 H96 V-290" strokeWidth={12} /></g>;
/** Botijão (base em 0, ~150 × 230). */
const Btj: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><path d="M-74 -36 V-140 Q-74 -186 0 -186 Q74 -186 74 -140 V-36 Q74 -10 0 -10 Q-74 -10 -74 -36 Z" fill={ESC} /><path d="M-40 -184 V-222 H40 V-184 M-74 -98 H74" strokeWidth={12} /></g>;
/** Máquina de lavar (base em 0, ~260 × 320). */
const Mlv: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><rect x={-130} y={-320} width={260} height={320} rx={16} fill={ESC} /><path d="M-130 -250 H130" /><circle cy={-120} r={82} /><circle cy={-120} r={48} strokeWidth={11} /><path d="M-90 -286 H-30 M60 -286 h26" strokeWidth={12} /></g>;
/** Pessoa (~44 × 100, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · a rosca diferente ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.75;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const man = c.h_mangueira - 1.5, ros = seg("rosca") - 0.05, fog = seg("fogo") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q0 = w(-0.5, man), q1 = w(man, ros), q2a = w(ros, c.t_rosca - 0.8), q2b = w(c.t_rosca - 0.8, fog), q3 = w(fog, vir), q4 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const gir = prog(t, c.p_trinta - 0.5, 2.4, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_trem, s: 1.0, e: ease.inOut }, { t: c.h_mangueira, s: 1.02, e: ease.inOut }, { t: c.t_fogo, s: 1.0, e: ease.inOut }, { t: c.t_rosca, s: 1.02, e: ease.inOut }, { t: c.p_trinta, s: 1.0, e: ease.inOut }, { t: c.p_predios, s: 1.02, e: ease.inOut }, { t: c.v_boa, s: 1.0, e: ease.inOut }, { t: c.v_servia, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q0 > 0.01 ? <g opacity={q0}><path d="M60 640 H1020" {...LJ} stroke={C.text} strokeWidth={18} /><path d="M100 668 H980" {...LJ} stroke={C.muted} strokeWidth={11} strokeDasharray="34 40" /><Tre x={540 - 260 * (1 - prog(t, -0.4, 1.5, ease.out))} y={630} s={1.25} k={on(c.h_trem)} /><Tt x={404} y={300} s={56} cor={C.text}>bombeiros</Tt></g> : null}
            {q1 > 0.01 ? <g opacity={q1}><path d="M80 740 H1000" {...LJ} stroke={C.text} strokeWidth={18} /><Hid x={760} y={730} s={1.3} k={C.text} /><Mgr x={470} y={430} s={1.1} k={al(c.h_mangueira)} e={92} /><g opacity={li(c.h_mangueira + 0.4)} {...LJ} stroke={C.warn} strokeWidth={24}><path d="M476 210 L576 310 M576 210 L476 310" /></g></g> : null}
            {q2a > 0.01 ? <g opacity={q2a}><path d="M80 740 H1000" {...LJ} stroke={C.text} strokeWidth={18} />{[280, 370, 250, 400, 310, 240].map((h, i) => <Prd key={i} x={170 + i * 148} y={730} h={h} k={C.text} f={li(c.t_fogo + (i % 3) * 0.12)} t={t} />)}<Tt x={540} y={150} s={64} cor={C.text}>Baltimore, 1904</Tt></g> : null}
            {q2b > 0.01 ? <g opacity={q2b}>{([[300, 150, "cidade A"], [780, 104, "cidade B"]] as [number, number, string][]).map(([x, r, a], i) => <g key={a}><g {...LJ} stroke={i ? al(c.t_rosca) : on(c.t_rosca)} strokeWidth={17}><circle cx={x} cy={390} r={r} fill={ESC} /><circle cx={x} cy={390} r={r - 34} strokeWidth={12} strokeDasharray="22 16" /></g><path d={`M${x - r} 600 H${x + r} M${x - r} 574 V626 M${x + r} 574 V626`} {...LJ} stroke={C.muted} strokeWidth={13} /><Tt x={x} y={710} s={62} cor={C.text}>{a}</Tt></g>)}<Tt x={546} y={420} s={110} cor={al(c.t_rosca)}>≠</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><g {...LJ} stroke={on(c.p_trinta)} strokeWidth={18}><circle cx={270} cy={400} r={180} fill={ESC} /><path d="M270 400 V262" transform={`rotate(${gir * 900} 270 400)`} /><path d="M270 400 V310" transform={`rotate(${gir * 150} 270 400)`} strokeWidth={22} /></g><Tt x={270} y={690} s={84} cor={on(c.p_trinta)}>30 horas</Tt><g>{Array.from({ length: 16 }, (_, i) => { const v = li(c.p_predios - 0.4 + i * 0.05) > 0.5; return <g key={i} {...LJ} stroke={v ? C.warn : C.text} strokeWidth={12}><rect x={560 + (i % 4) * 106} y={196 + Math.floor(i / 4) * 106} width={78} height={78} rx={6} fill={ESC} />{v ? <path d={`M${574 + (i % 4) * 106} ${210 + Math.floor(i / 4) * 106} l50 50 m0 -50 l-50 50`} /> : null}</g>; })}</g><Tt x={755} y={690} s={54} cor={al(c.p_predios)}>+ 1.500 prédios</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><path d="M80 740 H1000" {...LJ} stroke={C.text} strokeWidth={18} /><Hid x={830} y={730} s={1.1} k={on(c.v_boa + 0.9)} /><Mgr x={410} y={420} s={0.98} k={on(c.v_boa)} e={92} /><g opacity={li(c.v_servia)}><Tt x={536} y={500} s={230} cor={C.warn}>?</Tt></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>e na</Tt><Tt x={540} y={730} s={58} cor={C.text}>mudança?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, ros - 0.12, 0.2))} size={56}>VEIO AJUDA <G>DE TREM</G></TituloFolha>
      <TituloFolha p={prog(t, ros + 0.13, 0.3) * (1 - prog(t, fog - 0.12, 0.2))} size={56}>CADA CIDADE, <G>UMA ROSCA</G></TituloFolha>
      <TituloFolha p={prog(t, fog + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>TRINTA HORAS <G>DE FOGO</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>NINGUÉM <G>PERGUNTOU</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · onde aquilo liga ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.35, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const gas = c.a_fogao - 0.9, maq = c.a_torneira - 1.6, ar = c.a_parede - 1.0, lis = c.a_lista - 0.9, don = c.a_dono - 0.7, pre = c.a_preco - 2.2, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, gas), q2 = w(gas, maq), q3 = w(maq, ar), q4 = w(ar, lis), q5 = w(lis, don), q6 = w(don, pre), q7 = w(pre, des), q8 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const enc = prog(t, c.d_encaixe - 0.5, 0.5, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_mudanca, s: 1.0, e: ease.inOut }, { t: c.a_fogao, s: 1.02, e: ease.inOut }, { t: c.a_gas, s: 1.0, e: ease.inOut }, { t: c.a_tecnico, s: 1.02, e: ease.inOut }, { t: c.a_torneira, s: 1.0, e: ease.inOut }, { t: c.a_parede, s: 1.02, e: ease.inOut }, { t: c.a_lista, s: 1.0, e: ease.inOut }, { t: c.a_liga, s: 1.02, e: ease.inOut }, { t: c.a_dono, s: 1.0, e: ease.inOut }, { t: c.a_preco, s: 1.02, e: ease.inOut }, { t: c.d_ajuda, s: 1.0, e: ease.inOut }, { t: c.d_encaixe, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M60 700 H1020" {...LJ} stroke={C.text} strokeWidth={18} /><g transform={`translate(${-120 * (1 - prog(t, ini, 1.2, ease.out))} 0)`} {...LJ} stroke={on(c.a_mudanca)} strokeWidth={18}><rect x={120} y={210} width={560} height={420} rx={14} fill={ESC} /><path d="M680 340 H850 L940 470 V630 H680 Z" fill={ESC} /><path d="M740 390 H830 L880 470 H740 Z" strokeWidth={13} />{[250, 560, 830].map((q) => <circle key={q} cx={q} cy={640} r={54} fill={ESC} />)}</g>{[[180, 460, 150], [350, 400, 210], [500, 480, 130]].map(([x, y, h], i) => <g key={i} {...LJ} stroke={C.muted} strokeWidth={13} opacity={li(ini + 0.5 + i * 0.25)}><rect x={x} y={y - 10} width={130} height={h - 40} /><path d={`M${x + 65} ${y - 10} V${y + h - 50}`} strokeWidth={9} /></g>)}</g> : null}
          {q2 > 0.01 ? <g opacity={q2}><path d="M80 740 H1000" {...LJ} stroke={C.text} strokeWidth={18} /><Fog x={540} y={730} s={1.32} k={on(c.a_fogao)} /><g opacity={li(c.a_gas) > 0.5 ? 0.35 : 1}><Btj x={210} y={730} s={1.15} k={C.text} /><path d="M210 470 Q210 380 368 420" {...LJ} stroke={C.text} strokeWidth={15} /></g><g opacity={0.25 + 0.75 * li(c.a_gas)}><path d="M940 100 V560 H716" {...LJ} stroke={on(c.a_gas)} strokeWidth={26} /><Tt x={800} y={180} s={60} cor={on(c.a_gas)}>rua</Tt></g><g opacity={li(c.a_tecnico)}><rect x={330} y={96} width={400} height={120} rx={20} {...LJ} stroke={C.warn} strokeWidth={15} fill={ESC} /><Tt x={530} y={178} s={62} cor={C.warn}>só técnico</Tt></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><path d="M80 740 H1000" {...LJ} stroke={C.text} strokeWidth={18} /><Mlv x={540} y={730} s={1.45} k={C.text} /><g opacity={0.3 + 0.7 * li(c.a_torneira)} {...LJ} stroke={on(c.a_torneira)} strokeWidth={18}><path d="M120 230 H216 Q262 230 262 276 V310 M176 230 V184 M140 184 H212" /><path d="M262 330 Q262 420 344 430" strokeWidth={13} strokeDasharray="28 20" /></g><g opacity={0.3 + 0.7 * li(c.a_torneira + 0.6)} {...LJ} stroke={on(c.a_torneira + 0.6)} strokeWidth={16}><circle cx={860} cy={660} r={56} fill={ESC} /><path d="M826 640 H894 M826 680 H894" strokeWidth={12} /><path d="M734 560 Q860 520 860 596" strokeWidth={13} strokeDasharray="28 20" /></g><Tt x={215} y={130} s={52} cor={on(c.a_torneira)}>torneira</Tt><Tt x={870} y={490} s={54} cor={on(c.a_torneira + 0.6)}>ralo</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><path d="M560 90 V740" {...LJ} stroke={C.text} strokeWidth={30} /><g {...LJ} stroke={on(c.a_parede)} strokeWidth={17}><rect x={120} y={200} width={390} height={150} rx={22} fill={ESC} /><path d="M160 306 H470" strokeWidth={12} /><path d="M200 400 q26 30 0 60 M310 400 q26 30 0 60 M420 400 q26 30 0 60" strokeWidth={13} /></g><g {...LJ} stroke={C.text} strokeWidth={16}><rect x={650} y={400} width={300} height={250} rx={18} fill={ESC} /><circle cx={762} cy={525} r={76} /><path d="M762 525 V460 M762 525 L816 560 M762 525 L706 558 M890 450 V600" strokeWidth={12} /></g><path d="M510 270 H610 V470 H650" {...LJ} stroke={on(c.a_parede)} strokeWidth={15} strokeDasharray="28 20" /><g opacity={li(c.a_parede + 1.1)}><circle cx={560} cy={270} r={52} {...LJ} stroke={C.warn} strokeWidth={17} fill={ESC} /><Tt x={560} y={298} s={78} cor={C.warn}>?</Tt></g><Tt x={310} y={720} s={56} cor={C.text}>dentro</Tt><Tt x={800} y={720} s={56} cor={C.text}>fora</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><rect x={80} y={110} width={920} height={630} rx={26} {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} /><path d="M540 110 V740 M80 246 H1000" {...LJ} stroke={C.muted} strokeWidth={13} /><Tt x={310} y={204} s={72} cor={on(c.a_lista + 1.2)}>leva</Tt><Tt x={770} y={204} s={72} cor={on(c.a_liga)}>liga onde</Tt>{([["fogão", "gás"], ["máquina", "torneira"], ["ar", "parede"]] as [string, string][]).map(([a, b], i) => <g key={a}><Tt x={310} y={352 + i * 154} s={66} cor={C.text} o={li(c.a_lista + 0.5 + i * 0.3)}>{a}</Tt><Tt x={770} y={352 + i * 154} s={66} cor={A.hex} o={li(c.a_liga - 0.5 + i * 0.2)}>{b}</Tt></g>)}</g> : null}
          {q6 > 0.01 ? <g opacity={q6}><Gt x={250} y={740} s={4.4} cor={C.text} /><Gt x={830} y={740} s={4.4} cor={on(c.a_dono)} /><g {...LJ} stroke={A.hex} strokeWidth={16}><rect x={430} y={330} width={220} height={270} rx={18} fill={ESC} /><path d="M540 330 V600 M430 400 H650" strokeWidth={11} /></g><Tt x={250} y={230} s={62} cor={C.text}>você</Tt><Tt x={830} y={230} s={62} cor={on(c.a_dono)}>dono</Tt></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><rect x={100} y={170} width={880} height={210} rx={24} {...LJ} stroke={C.warn} strokeWidth={17} fill={ESC} /><Tt x={540} y={306} s={84} cor={C.warn}>falta torneira</Tt><path d="M540 410 V490 m-36 -36 l36 38 l36 -38" {...LJ} stroke={C.text} strokeWidth={18} /><g opacity={0.3 + 0.7 * li(c.a_preco)}><rect x={100} y={520} width={880} height={210} rx={24} {...LJ} stroke={on(c.a_preco)} strokeWidth={17} fill={ESC} /><Tt x={540} y={656} s={84} cor={on(c.a_preco)}>conversa do preço</Tt></g></g> : null}
          {q8 > 0.01 ? <g opacity={q8}><path d="M80 740 H1000" {...LJ} stroke={C.text} strokeWidth={18} /><Hid x={760} y={730} s={1.3} k={enc > 0.9 ? A.hex : C.text} /><Mgr x={400 + 162 * enc} y={431} s={1.1} k={enc > 0.9 ? A.hex : on(c.d_ajuda)} e={92 - 36 * enc} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, gas - 0.12, 0.2))} size={56}>ELE CHEGA <G>COM TUDO</G></TituloFolha>
      <TituloFolha p={prog(t, gas + 0.13, 0.3) * (1 - prog(t, maq - 0.12, 0.2))} size={56}>QUE GÁS <G>É O DELE?</G></TituloFolha>
      <TituloFolha p={prog(t, maq + 0.13, 0.3) * (1 - prog(t, ar - 0.12, 0.2))} size={56}>TEM TORNEIRA <G>E RALO?</G></TituloFolha>
      <TituloFolha p={prog(t, ar + 0.13, 0.3) * (1 - prog(t, lis - 0.12, 0.2))} size={56}>ONDE VAI <G>O AR?</G></TituloFolha>
      <TituloFolha p={prog(t, lis + 0.13, 0.3) * (1 - prog(t, don - 0.12, 0.2))} size={56}>UMA LISTA, <G>DUAS COLUNAS</G></TituloFolha>
      <TituloFolha p={prog(t, don + 0.13, 0.3) * (1 - prog(t, pre - 0.12, 0.2))} size={56}>CONFIRA <G>COM O DONO</G></TituloFolha>
      <TituloFolha p={prog(t, pre + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={56}>FALTOU? <G>CONVERSE ANTES</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>COMBINE <G>O ENCAIXE</G></TituloFolha>
    </div>
  );
};
