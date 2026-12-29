import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0225-18 — "A cidade dentro de um prédio" (grade 25/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a torre de Whittier entre montanhas, catorze andares, os serviços em corte e o túnel da escola, o prédio inteiro aceso.
 * Folha 2 (mergulho): a volta no prédio do cliente, as perguntas em cada porta, a ficha de quatro linhas, tem × funciona. Desenho simplificado.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const VERDE_P = A.hex;
/** Torre comprida entre montanhas (base em y = 640): `p` 0–1 traço, `on` 0–1 janelas acesas, `uma` 0–1 só um apartamento. */
export const Twr: React.FC<{ p: number; cor?: string; on?: number; uma?: number }> = ({ p, cor = C.text, on = 0, uma = 0 }) => <g {...LJ}><path d="M40 640 L190 330 L300 470 L470 160 L640 400 L790 230 L1040 640" stroke={C.muted} strokeWidth={9} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} /><path d="M180 640 V300 H400 V270 H680 V300 H900 V640 Z" fill={ESC} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} stroke={cor} strokeWidth={14} /><path d="M400 300 V640 M680 300 V640 M60 640 H1020" stroke={C.muted} strokeWidth={9} opacity={prog(p, 0.6, 0.4)} />{Array.from({ length: 7 }, (_, r) => Array.from({ length: 14 }, (_, k) => { const x = 206 + k * 48 + (k > 3 ? 18 : 0) + (k > 9 ? 14 : 0), y = 332 + r * 42, uni = r === 3 && k === 8; const a = Math.max(on, uni ? uma : 0); return <rect key={`${r}-${k}`} x={x} y={y} width={24} height={20} rx={3} stroke={a > 0.5 ? A.hex : C.muted} strokeWidth={5} fill={a > 0.5 ? A.hex : ESC} opacity={prog(p, 0.4 + 0.05 * r, 0.25)} />; }))}</g>;
/** Carimbo inclinado (~`w` × 130). */
const Cb2: React.FC<{ x: number; y: number; w: number; cor: string; p: number; r?: number; s?: number; children: string }> = ({ x, y, w, cor, p, r = -5, s = 78, children }) => p < 0.02 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${1.3 - 0.3 * p})`} opacity={p}><rect x={-w / 2} y={-68} width={w} height={136} rx={16} {...LJ} stroke={cor} strokeWidth={13} fill={ESC} /><Tt x={0} y={28} s={s} cor={cor}>{children}</Tt></g>;
/** Símbolo do serviço (~90 × 90): 0 correio, 1 polícia, 2 igreja, 3 saúde, 4 mercadinho. */
const Srv: React.FC<{ k: number; cor: string }> = ({ k, cor }) => <g {...LJ} stroke={cor} strokeWidth={10}>{k === 0 ? <path d="M-50 -34 H50 V34 H-50 Z M-50 -34 L0 8 L50 -34" /> : k === 1 ? <path d="M0 -48 L44 -30 V4 Q40 36 0 52 Q-40 36 -44 4 V-30 Z M0 -20 L8 -4 L24 -2 L12 10 L15 26 L0 18 L-15 26 L-12 10 L-24 -2 L-8 -4 Z" /> : k === 2 ? <path d="M-40 50 V0 L0 -30 L40 0 V50 Z M0 -30 V-62 M-14 -50 H14 M-10 50 V22 H10 V50" /> : k === 3 ? <path d="M-16 -48 H16 V-16 H48 V16 H16 V48 H-16 V16 H-48 V-16 H-16 Z" /> : <path d="M-56 -40 H-38 L-22 20 H36 L50 -22 H-32 M-12 44 h1 M28 44 h1" />}</g>;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · Whittier ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.a_volta - 1.3;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const tor = c.t_torre - 0.9, den = c.p_correio - 0.9, esc = c.p_escola - 1.3, int = c.v_apartamento - 1.7, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, den), q2 = w(den, esc), q3 = w(esc, int), q4 = prog(t, int, 0.25);
  const tun = prog(t, c.p_escola - 0.5, 1.3, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_cidade, s: 1.0, e: ease.inOut }, { t: c.h_predio, s: 1.02, e: ease.inOut }, { t: c.t_whittier, s: 1.0, e: ease.inOut }, { t: c.t_torre, s: 1.02, e: ease.inOut }, { t: c.t_militar, s: 1.0, e: ease.inOut }, { t: c.p_correio, s: 1.02, e: ease.inOut }, { t: c.p_policia, s: 1.0, e: ease.inOut }, { t: c.p_igreja, s: 1.02, e: ease.inOut }, { t: c.p_saude, s: 1.0, e: ease.inOut }, { t: c.p_mercadinho, s: 1.02, e: ease.inOut }, { t: c.p_escola, s: 1.0, e: ease.inOut }, { t: c.v_apartamento, s: 1.02, e: ease.inOut }, { t: c.v_inteiro, s: 1.0, e: ease.inOut }, { t: c.a_cliente, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Twr p={prog(t, -0.6, 1.5, ease.inOut)} cor={VERDE_P} on={0} /><Tt x={540} y={740} s={56} cor={C.text} o={li(c.t_whittier) * (1 - prog(t, tor, 0.25))}>Whittier, Alasca</Tt><g opacity={li(c.t_torre + 0.7)}><path d="M140 304 V636 M118 304 H162 M118 636 H162" {...LJ} stroke={A.hex} strokeWidth={9} /></g><Tt x={540} y={740} s={56} cor={A.hex} o={li(c.t_torre + 0.7) * (1 - li(c.t_militar - 0.1))}>14 andares</Tt><Tt x={540} y={740} s={56} cor={C.text} o={li(c.t_militar)}>nasceu militar</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2} {...LJ}><path d="M130 720 V130 H950 V720 Z" stroke={C.text} strokeWidth={14} fill={ESC} /><path d="M130 425 H950 M540 130 V425 M403 425 V720 M677 425 V720" stroke={C.muted} strokeWidth={9} />{([["correio", 335, 240, c.p_correio], ["polícia", 745, 240, c.p_policia], ["igreja", 266, 540, c.p_igreja], ["saúde", 540, 540, c.p_saude], ["mercado", 814, 540, c.p_mercadinho]] as [string, number, number, number][]).map(([x, px, py, k], i) => { const q = li(k); return <g key={x} transform={`translate(${px} ${py})`} opacity={0.35 + 0.65 * q}><Srv k={i} cor={q > 0.5 ? A.hex : C.text} /><Tt x={0} y={126} s={50} cor={q > 0.5 ? A.hex : C.text}>{x}</Tt></g>; })}</g> : null}
            {q3 > 0.01 ? <g opacity={q3} {...LJ}><path d="M110 520 V170 H420 V520 Z" stroke={C.text} strokeWidth={13} fill={ESC} />{[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((k) => <rect key={`${r}${k}`} x={146 + k * 64} y={206 + r * 72} width={34} height={32} rx={4} stroke={C.muted} strokeWidth={6} />))}<path d="M690 520 V340 L820 250 L950 340 V520 Z" stroke={C.text} strokeWidth={13} fill={ESC} /><path d="M790 520 V440 H850 V520 M820 250 V200 H872 V226 H820" stroke={C.text} strokeWidth={10} /><path d="M60 520 H1010" stroke={C.muted} strokeWidth={11} /><path d="M250 520 V640 H820 V520" stroke={A.hex} strokeWidth={34} opacity={0.3} /><path d="M250 520 V640 H820 V520" stroke={A.hex} strokeWidth={12} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tun} /><circle cx={tun < 0.15 ? 250 : tun > 0.85 ? 820 : 250 + 570 * ((tun - 0.15) / 0.7)} cy={tun < 0.15 ? 520 + 800 * tun : tun > 0.85 ? 640 - 800 * (tun - 0.85) : 640} r={20} fill={C.text} /><Tt x={265} y={130} s={50} cor={C.text}>casa</Tt><Tt x={800} y={160} s={50} cor={C.text}>escola</Tt><Tt x={540} y={734} s={52} cor={A.hex}>túnel, sem neve</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Twr p={1} cor={li(c.v_inteiro) > 0.5 ? VERDE_P : C.text} uma={li(c.v_apartamento)} on={li(c.v_inteiro)} /><Tt x={540} y={740} s={56} cor={li(c.v_inteiro) > 0.5 ? A.hex : C.text}>{li(c.v_inteiro) > 0.5 ? "o prédio inteiro" : "um apartamento"}</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={660} s={54} cor={C.text}>e no seu</Tt><Tt x={540} y={724} s={54} cor={C.text}>prédio?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, tor - 0.12, 0.2))} size={56}>UMA CIDADE <G>NUM PRÉDIO</G></TituloFolha>
      <TituloFolha p={prog(t, tor + 0.13, 0.3) * (1 - prog(t, den - 0.12, 0.2))} size={58}>QUASE TODOS <G>NUMA TORRE</G></TituloFolha>
      <TituloFolha p={prog(t, den + 0.13, 0.3) * (1 - prog(t, esc - 0.12, 0.2))} size={58}>TUDO <G>LÁ DENTRO</G></TituloFolha>
      <TituloFolha p={prog(t, esc + 0.13, 0.3) * (1 - prog(t, int - 0.12, 0.2))} size={58}>ATÉ <G>A ESCOLA</G></TituloFolha>
      <TituloFolha p={prog(t, int + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>ELE ESCOLHE <G>TUDO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a volta no prédio ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_volta - 1.75, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const pe = c.a_funcionando - 0.5, fi = c.a_linhas - 0.7, tf = c.d_tem - 0.8, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, pe), q2 = w(pe, fi), q3 = w(fi, tf), q4 = prog(t, tf, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const rot = prog(t, c.a_volta - 0.4, c.a_lavanderia - c.a_volta + 0.9, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_volta, s: 1.0, e: ease.inOut }, { t: c.a_academia, s: 1.02, e: ease.inOut }, { t: c.a_lavanderia, s: 1.0, e: ease.inOut }, { t: c.a_funcionando, s: 1.02, e: ease.inOut }, { t: c.a_horas, s: 1.0, e: ease.inOut }, { t: c.a_encomenda, s: 1.02, e: ease.inOut }, { t: c.a_linhas, s: 1.0, e: ease.inOut }, { t: c.a_funciona, s: 1.02, e: ease.inOut }, { t: c.a_cuida, s: 1.0, e: ease.inOut }, { t: c.d_tem, s: 1.02, e: ease.inOut }, { t: c.d_mostra, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1} {...LJ}><path d="M110 130 H970 V700 H110 Z" stroke={C.text} strokeWidth={14} fill={ESC} /><path d="M110 370 H380 M660 370 H970 M520 130 V370 M620 700 V652 M620 548 V500 H970" stroke={C.text} strokeWidth={11} />{([["academia", 325, 262, c.a_academia], ["lavanderia", 755, 262, c.a_lavanderia], ["salão", 800, 616, c.a_lavanderia + 0.7]] as [string, number, number, number][]).map(([x, px, py, k]) => <Tt key={x} x={px} y={py} s={54} cor={li(k) > 0.5 ? A.hex : C.text}>{x}</Tt>)}<path d="M220 580 V440 H450 V310 V440 H590 V310 V440 V600 H690" stroke={A.hex} strokeWidth={13} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - rot} /><Gt x={220} y={680} s={1.5} cor={C.text} /><Gt x={300} y={680} s={1.5} cor={A.hex} /></g> : null}
          {q2 > 0.01 ? <g opacity={q2} {...LJ}>{([["está funcionando?", c.a_funcionando], ["que horas abre?", c.a_horas], ["paga por uso?", c.a_horas + 1.0], ["e a encomenda?", c.a_encomenda]] as [string, number][]).map(([x, k], i) => { const q = li(k), y = 180 + i * 150; return <g key={x} opacity={0.4 + 0.6 * q}><rect x={150} y={y - 58} width={780} height={116} rx={22} stroke={q > 0.5 ? A.hex : C.text} strokeWidth={11} fill={ESC} /><circle cx={218} cy={y} r={22} stroke={q > 0.5 ? A.hex : C.text} strokeWidth={9} fill={q > 0.5 ? A.hex : ESC} /><Tt x={570} y={y + 20} s={58} cor={C.text}>{x}</Tt></g>; })}</g> : null}
          {q3 > 0.01 ? <g opacity={q3} {...LJ}><rect x={150} y={90} width={780} height={640} rx={24} stroke={C.text} strokeWidth={14} fill={ESC} /><path d="M420 90 V60 H660 V90" stroke={C.text} strokeWidth={14} />{([["o que tem", c.a_linhas + 1.1], ["o que funciona", c.a_funciona], ["quanto custa", c.a_funciona + 0.9], ["quem cuida", c.a_cuida]] as [string, number][]).map(([x, k], i) => { const q = li(k), y = 210 + i * 140; return <g key={x} opacity={0.4 + 0.6 * q}><path d={`M210 ${y - 18} l20 22 l40 -46`} stroke={A.hex} strokeWidth={14} opacity={q} /><Tt x={570} y={y} s={60} cor={q > 0.5 ? A.hex : C.text}>{x}</Tt><path d={`M320 ${y + 34} H860`} stroke={C.muted} strokeWidth={7} /></g>; })}</g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Tt x={540} y={170} s={52} cor={C.text}>no anúncio</Tt><Cb2 x={540} y={280} w={420} cor={C.text} p={li(c.d_tem)} s={92}>tem</Cb2><g opacity={li(c.d_mostra)}><Tt x={540} y={470} s={52} cor={C.text}>na visita</Tt></g><Cb2 x={540} y={590} w={600} cor={A.hex} p={li(c.d_mostra)} r={3} s={92}>funciona</Cb2></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, pe - 0.12, 0.2))} size={58}>DÊ <G>UMA VOLTA</G></TituloFolha>
      <TituloFolha p={prog(t, pe + 0.13, 0.3) * (1 - prog(t, fi - 0.12, 0.2))} size={58}>ABRA <G>E PERGUNTE</G></TituloFolha>
      <TituloFolha p={prog(t, fi + 0.13, 0.3) * (1 - prog(t, tf - 0.12, 0.2))} size={58}>QUATRO <G>LINHAS</G></TituloFolha>
      <TituloFolha p={prog(t, tf + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>TEM OU <G>FUNCIONA?</G></TituloFolha>
    </div>
  );
};
