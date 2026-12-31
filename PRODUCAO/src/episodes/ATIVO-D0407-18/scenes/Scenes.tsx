import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0407-18 — "O dia em que a cidade inteira mudava" (grade 07/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: casas trocando de moradores; relógio às nove e contratos; carroça com sofá e preço subindo; setas na mesma data.
 * Folha 2 (mergulho): três casas alugadas e vazias, folha de doze meses, prazo de trinta e três meses, caminhão no último dia, linha do ano espalhada.
 * Desenhos ilustrativos, fora de escala.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Casa pequena (base em 0, ~180 × 170): `t` tracejada. */
export const Lar: React.FC<{ x: number; y: number; s?: number; k: string; t?: boolean }> = ({ x, y, s = 1, k, t }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14} strokeDasharray={t ? "26 22" : undefined}><path d="M-74 0 V-92 L0 -160 L74 -92 V0 Z" fill={ESC} /><path d="M-22 0 V-56 H22 V0" strokeWidth={11} /></g>;
/** Seta (centro em 0, ~120). */
const Sta: React.FC<{ x: number; y: number; r?: number; s?: number; k: string }> = ({ x, y, r = 0, s = 1, k }) => <path transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} d="M-56 0 H50 m-34 -32 l34 32 l-34 32" {...LJ} stroke={k} strokeWidth={17} />;
/** Contrato (centro em 0, ~150 × 200). */
const Ctr: React.FC<{ x: number; y: number; s?: number; r?: number; k: string }> = ({ x, y, s = 1, r = 0, k }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...LJ} stroke={k} strokeWidth={13}><rect x={-75} y={-100} width={150} height={200} rx={12} fill={ESC} /><path d="M-44 -56 H44 M-44 -20 H44 M-46 50 q14 -34 26 -4 t24 -4 t40 -12" strokeWidth={10} /></g>;
/** Carroça com sofá (base em 0, ~600 × 300). */
export const Crc: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><path d="M-250 -96 H190 M-250 -96 V-150 M190 -96 V-150 M190 -96 L330 -60" /><circle cx={-140} cy={-66} r={66} fill={ESC} /><circle cx={90} cy={-66} r={66} fill={ESC} /><path d="M-140 -132 V0 M-206 -66 H-74 M90 -132 V0 M24 -66 H156" strokeWidth={10} /><path d="M-190 -112 V-210 Q-190 -240 -160 -240 H90 Q120 -240 120 -210 V-112 Z M-190 -164 H120 M-35 -164 V-240" fill={ESC} strokeWidth={13} /></g>;
/** Caminhão (base em 0, ~440 × 260). */
const Cmh: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={16}><path d="M-220 -40 V-250 H70 V-40 Z M70 -190 H156 L210 -120 V-40 H70 Z" fill={ESC} /><circle cx={-130} cy={-36} r={38} fill={ESC} /><circle cx={130} cy={-36} r={38} fill={ESC} /></g>;
const MES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];

/* ------------------------------------------------ 1 · a cidade de mudança ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.75;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const mai = seg("maio") - 0.05, crc = seg("carroca") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q0 = w(-0.5, mai), q1 = w(mai, crc), q2 = w(crc, vir), q3 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_york, s: 1.0, e: ease.inOut }, { t: c.h_dia, s: 1.02, e: ease.inOut }, { t: c.t_maio, s: 1.0, e: ease.inOut }, { t: c.t_contratos, s: 1.02, e: ease.inOut }, { t: c.p_sofa, s: 1.0, e: ease.inOut }, { t: c.p_cobrava, s: 1.02, e: ease.inOut }, { t: c.v_normal, s: 1.0, e: ease.inOut }, { t: c.v_data, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q0 > 0.01 ? <g opacity={q0}>{[0, 1, 2, 3, 4, 5].map((i) => <Lar key={i} x={220 + (i % 3) * 320} y={310 + Math.floor(i / 3) * 400} s={1.16} k={on(c.h_york)} />)}{[[380, 220, 0], [700, 220, 0], [860, 410, 90], [700, 620, 180], [380, 620, 180], [220, 410, -90]].map(([x, y, r], i) => { const p = li(c.h_dia - 1.6 + i * 0.22); return p > 0.02 ? <Sta key={i} x={x} y={y} r={r} s={0.86 * p} k={li(c.h_dia) > 0.5 ? C.warn : C.text} /> : null; })}</g> : null}
            {q1 > 0.01 ? <g opacity={q1}><g {...LJ} stroke={on(c.t_maio)} strokeWidth={18}><circle cx={280} cy={390} r={184} fill={ESC} /><path d="M280 390 V256" /><path d="M280 390 H182" strokeWidth={24} />{[0, 90, 180, 270].map((r) => <path key={r} d="M280 226 V246" transform={`rotate(${r} 280 390)`} strokeWidth={12} />)}</g><Tt x={280} y={690} s={76} cor={on(c.t_maio)}>1º de maio</Tt>{[0, 1, 2, 3, 4].map((i) => <Ctr key={i} x={640 + i * 64} y={330 + i * 34} s={1.05} r={-8 + i * 4} k={li(c.t_contratos - 0.3 + i * 0.14) > 0.5 ? C.warn : C.text} />)}<Tt x={770} y={690} s={62} cor={al(c.t_contratos)}>todos juntos</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><path d="M80 700 H1000" {...LJ} stroke={C.text} strokeWidth={18} /><Crc x={340} y={690} s={1.04} k={on(c.p_sofa)} />{[0, 1, 2].map((i) => { const h = 130 + i * 140, p = prog(t, c.p_cobrava - 1.2 + i * 0.45, 0.35, ease.out); return <rect key={i} x={740 + i * 88} y={690 - h * p} width={62} height={Math.max(1, h * p)} rx={8} {...LJ} stroke={C.warn} strokeWidth={14} fill={ESC} />; })}<Tt x={400} y={230} s={66} cor={C.text}>frete</Tt><Tt x={830} y={200} s={92} cor={al(c.p_cobrava)}>R$</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><rect x={400} y={290} width={280} height={250} rx={22} {...LJ} stroke={al(c.v_data)} strokeWidth={18} fill={ESC} /><path d="M400 364 H680" {...LJ} stroke={al(c.v_data)} strokeWidth={12} /><Tt x={540} y={346} s={48} cor={al(c.v_data)}>maio</Tt><Tt x={540} y={494} s={124} cor={al(c.v_data)}>1º</Tt>{[[170, 220], [170, 440], [170, 660], [910, 220], [910, 440], [910, 660]].map(([x, y], i) => <g key={i}><Lar x={x} y={y + 50} s={0.8} k={on(c.v_normal)} /><Sta x={x < 540 ? 318 : 762} y={y < 300 ? 262 : y > 600 ? 570 : 410} r={x < 540 ? (y < 300 ? 28 : y > 600 ? -28 : 0) : (y < 300 ? 152 : y > 600 ? 208 : 180)} s={0.8 * li(c.v_data - 0.8 + (i % 3) * 0.15) + 0.001} k={al(c.v_data)} /></g>)}</g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>e os seus</Tt><Tt x={540} y={730} s={58} cor={C.text}>contratos?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, mai - 0.12, 0.2))} size={56}>NOVA YORK <G>SE MUDA</G></TituloFolha>
      <TituloFolha p={prog(t, mai + 0.13, 0.3) * (1 - prog(t, crc - 0.12, 0.2))} size={56}>NOVE DA MANHÃ, <G>TODOS JUNTOS</G></TituloFolha>
      <TituloFolha p={prog(t, crc + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>RUA PARADA, <G>FRETE CARO</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>O PROBLEMA <G>ERA A DATA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · espalhar as datas ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.35, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const fol = c.a_folha - 0.9, prz = c.a_prazo - 1.7, cam = c.a_caminhao - 3.0, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, fol), q2 = w(fol, prz), q3 = w(prz, cam), q4 = w(cam, des), q5 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const vaz = li(c.a_vazias) > 0.5;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_casas, s: 1.0, e: ease.inOut }, { t: c.a_vazias, s: 1.02, e: ease.inOut }, { t: c.a_folha, s: 1.0, e: ease.inOut }, { t: c.a_acaba, s: 1.02, e: ease.inOut }, { t: c.a_juntos, s: 1.0, e: ease.inOut }, { t: c.a_prazo, s: 1.02, e: ease.inOut }, { t: c.a_lugar, s: 1.0, e: ease.inOut }, { t: c.a_caminhao, s: 1.02, e: ease.inOut }, { t: c.d_espalhar, s: 1.0, e: ease.inOut }, { t: c.d_dono, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M80 500 H1000" {...LJ} stroke={C.text} strokeWidth={18} />{[220, 540, 860].map((x, i) => <g key={x}><Lar x={x} y={490} s={1.62} k={vaz ? C.warn : li(c.a_casas - 0.3 + i * 0.15) > 0.5 ? A.hex : C.text} t={vaz} /><g opacity={li(c.a_casas + 1.4 + i * 0.25)}><rect x={x - 112} y={570} width={224} height={130} rx={18} {...LJ} stroke={vaz ? C.warn : C.text} strokeWidth={14} fill={ESC} /><Tt x={x} y={vaz ? 654 : 658} s={vaz ? 58 : 70} cor={vaz ? C.warn : C.text}>{vaz ? "vazia" : "junho"}</Tt></g></g>)}</g> : null}
          {q2 > 0.01 ? <g opacity={q2}>{MES.map((a, i) => { const x = 210 + (i % 4) * 220, y = 200 + Math.floor(i / 3.999) * 215, j = i === 5, d = li(c.a_juntos - 0.2) > 0.5, um = i === 10; return <g key={a} opacity={li(fol + 0.1 + i * 0.05)}><rect x={x - 96} y={y - 92} width={192} height={184} rx={18} {...LJ} stroke={j && d ? C.warn : C.text} strokeWidth={j && d ? 17 : 11} fill={ESC} /><Tt x={x} y={y - 28} s={50} cor={j && d ? C.warn : C.text}>{a}</Tt>{j ? <><circle cx={x - 36} cy={y + 38} r={26 * li(c.a_acaba - 0.4)} fill={d ? C.warn : A.hex} /><circle cx={x + 36} cy={y + 38} r={26 * li(c.a_acaba)} fill={d ? C.warn : A.hex} /></> : null}{um ? <circle cx={x} cy={y + 38} r={26 * li(c.a_acaba - 0.8)} fill={A.hex} /> : null}</g>; })}</g> : null}
          {q3 > 0.01 ? <g opacity={q3}>{([[30, 250, "30 meses", c.a_lugar + 0.4], [33, 520, "33 meses", c.a_prazo + 1.0]] as [number, number, string, number][]).map(([n, y, a, k], i) => <g key={a}><Tt x={260} y={y - 34} s={66} cor={i ? on(k) : C.text}>{a}</Tt><rect x={100} y={y} width={880 * (i ? 1 : 0.8) * prog(t, prz + 0.2 + i * 0.3, 0.8, ease.inOut) + 1} height={104} rx={16} {...LJ} stroke={i ? on(k) : C.text} strokeWidth={16} fill={ESC} />{Array.from({ length: n / 3 - 1 }, (_, j) => <path key={j} d={`M${100 + ((j + 1) * 880 * (i ? 1 : 0.8)) / (n / 3)} ${y + 24} V${y + 80}`} {...LJ} stroke={i ? on(k) : C.muted} strokeWidth={9} opacity={li(prz + 0.9 + i * 0.3)} />)}</g>)}<Tt x={540} y={740} s={54} cor={C.muted}>se o inquilino topar</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><rect x={90} y={150} width={400} height={440} rx={24} {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} /><path d="M90 246 H490" {...LJ} stroke={C.text} strokeWidth={13} /><Tt x={290} y={222} s={60} cor={C.text}>junho</Tt>{Array.from({ length: 12 }, (_, i) => { const u = i === 11 && li(cam + 0.7) > 0.5; return <rect key={i} x={120 + (i % 4) * 90} y={274 + Math.floor(i / 4) * 102} width={70} height={76} rx={10} {...LJ} stroke={u ? C.warn : C.muted} strokeWidth={u ? 17 : 9} fill={ESC} />; })}<Tt x={425} y={530} s={46} cor={li(cam + 0.7) > 0.5 ? C.warn : C.muted}>30</Tt><path d="M540 700 H1010" {...LJ} stroke={C.text} strokeWidth={18} />{[0, 1, 2].map((i) => <Cmh key={i} x={790 - 26 + i * 26} y={690 - (2 - i) * 210} s={0.78} k={li(c.a_caminhao - 0.4 + i * 0.2) > 0.5 ? C.warn : C.text} />)}</g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M80 500 H1000" {...LJ} stroke={C.text} strokeWidth={18} />{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${84 + i * 76} 476 V524`} {...LJ} stroke={C.muted} strokeWidth={10} />)}{[[1.5, 5.5, "fev"], [5.5, 5.5, "jun"], [10.5, 5.5, "nov"]].map(([para, de, a], i) => { const x = 84 + 76 * (Number(de) + (Number(para) - Number(de)) * prog(t, c.d_espalhar - 0.6, 0.8, ease.inOut)); return <g key={i}><Lar x={x} y={440} s={1.36} k={on(c.d_espalhar)} /><circle cx={x} cy={500} r={25} fill={li(c.d_espalhar) > 0.5 ? A.hex : C.text} /><Tt x={x} y={620} s={66} cor={A.hex} o={li(c.d_espalhar + 0.3)}>{String(a)}</Tt></g>; })}</g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fol - 0.12, 0.2))} size={56}>TRÊS CASAS, <G>UM MÊS SÓ</G></TituloFolha>
      <TituloFolha p={prog(t, fol + 0.13, 0.3) * (1 - prog(t, prz - 0.12, 0.2))} size={56}>UMA FOLHA, <G>DOZE MESES</G></TituloFolha>
      <TituloFolha p={prog(t, prz + 0.13, 0.3) * (1 - prog(t, cam - 0.12, 0.2))} size={56}>MUDE <G>O PRAZO</G></TituloFolha>
      <TituloFolha p={prog(t, cam + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={56}>FUJA DO <G>ÚLTIMO DIA</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>ESPALHE <G>AS DATAS</G></TituloFolha>
    </div>
  );
};
