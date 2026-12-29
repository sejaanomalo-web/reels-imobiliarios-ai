import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0224-18 — "A igreja pronta sem missa" (grade 24/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a fachada de curvas da Pampulha, os autores e 1943, a recusa do painel e a primeira missa em 1959, pronta × liberada.
 * Folha 2 (mergulho): a casa sem o habite-se, a matrícula que só tem o terreno, as três medidas e a prefeitura antes do comprador. Desenho simplificado; áreas de exemplo.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const VERDE_P = A.hex;
/** Fachada de curvas (base em y = 640): `p` 0–1 traço, `cor` do contorno. */
export const Igr: React.FC<{ p: number; cor?: string }> = ({ p, cor = C.text }) => <g {...LJ}><path d="M60 640 H1020" stroke={C.muted} strokeWidth={10} /><path d="M170 640 Q240 420 310 640 Q385 330 460 640 M400 520 Q560 -70 720 520 M660 640 Q735 330 810 640 Q860 460 910 640 M400 520 Q386 580 380 640 M720 520 Q734 580 740 640" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} stroke={cor} strokeWidth={14} /><g opacity={prog(p, 0.6, 0.4)}><path d="M80 640 L66 250 H134 L120 640" stroke={C.text} strokeWidth={11} fill={ESC} /><path d="M66 300 H134 M70 350 H130" stroke={C.text} strokeWidth={8} /><path d="M560 160 V104 M536 124 H584" stroke={cor} strokeWidth={11} /></g></g>;
/** Carimbo inclinado (~`w` × 130). */
const Cb2: React.FC<{ x: number; y: number; w: number; cor: string; p: number; r?: number; s?: number; children: string }> = ({ x, y, w, cor, p, r = -5, s = 78, children }) => p < 0.02 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${1.3 - 0.3 * p})`} opacity={p}><rect x={-w / 2} y={-68} width={w} height={136} rx={16} {...LJ} stroke={cor} strokeWidth={13} fill={ESC} /><Tt x={0} y={28} s={s} cor={cor}>{children}</Tt></g>;
/** Cachorro em traço simples (~220 × 170, base em 0). */
const Dog: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={C.text} strokeWidth={11}><path d="M-90 0 V-70 Q-90 -110 -50 -110 H34 L56 -156 L78 -130 L116 -118 L104 -88 H74 Q66 -64 60 -60 V0 M34 0 V-54 M-64 0 V-50 M-90 -86 Q-130 -100 -124 -142" /><circle cx={78} cy={-114} r={5} fill={C.text} /></g>;
/** Casa completa (~420 × 380, base em 0). */
const Cp: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={C.text} strokeWidth={13}><path d="M-170 0 V-200 H170 V0 Z" fill={ESC} /><path d="M-214 -190 L0 -350 L214 -190" /><path d="M-36 0 V-116 H36 V0 M-128 -146 H-68 V-80 H-128 Z M68 -146 H128 V-80 H68 Z" /></g>;
/** Prefeitura (~260 × 220, base em 0). */
const Pf: React.FC<{ x: number; y: number; cor: string }> = ({ x, y, cor }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={cor} strokeWidth={12}><path d="M-130 0 H130 M-116 -24 H116 M-120 -140 L0 -214 L120 -140 Z" fill={ESC} />{[-84, -28, 28, 84].map((k) => <path key={k} d={`M${k} -134 V-30`} />)}</g>;

/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · a igreja ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.a_telhado - 1.2;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const pam = c.t_pampulha - 0.8, rec = c.p_curvas - 1.4, mis = c.p_primeira - 0.6, sel = c.v_pronta - 0.9, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, pam), q2 = w(pam, rec), q3 = w(rec, mis), q4 = w(mis, sel), q5 = prog(t, sel, 0.25);
  const an = prog(t, mis + 0.2, c.p_cinquenta - mis - 0.3, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_pronta, s: 1.0, e: ease.inOut }, { t: c.h_missa, s: 1.02, e: ease.inOut }, { t: c.t_pampulha, s: 1.0, e: ease.inOut }, { t: c.t_niemeyer, s: 1.02, e: ease.inOut }, { t: c.t_portinari, s: 1.0, e: ease.inOut }, { t: c.t_quarenta, s: 1.02, e: ease.inOut }, { t: c.p_curvas, s: 1.0, e: ease.inOut }, { t: c.p_cachorro, s: 1.02, e: ease.inOut }, { t: c.p_primeira, s: 1.0, e: ease.inOut }, { t: c.p_cinquenta, s: 1.02, e: ease.inOut }, { t: c.v_pronta, s: 1.0, e: ease.inOut }, { t: c.v_liberada, s: 1.02, e: ease.inOut }, { t: c.a_casa, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Igr p={prog(t, -0.6, 1.6, ease.inOut)} cor={VERDE_P} /><Cb2 x={840} y={210} w={300} cor={C.text} p={li(c.h_pronta)} s={62}>pronta</Cb2><Tt x={540} y={740} s={52} cor={C.warn} o={li(c.h_missa - 0.6)}>mais de 15 anos sem missa</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Igr p={1} cor={VERDE_P} /><Tt x={800} y={130} s={50} cor={C.text} o={li(c.t_niemeyer)}>Niemeyer</Tt><path d="M790 156 L700 330" {...LJ} stroke={C.text} strokeWidth={8} strokeDasharray="16 14" opacity={li(c.t_niemeyer)} /><g opacity={li(c.t_portinari)}><Tt x={560} y={440} s={50} cor={C.text}>Portinari</Tt><path d="M470 470 H650 V600 H470 Z" {...LJ} stroke={C.text} strokeWidth={9} strokeDasharray="18 14" /></g><Cb2 x={300} y={150} w={270} cor={A.hex} p={li(c.t_quarenta + 0.4)} s={78}>1943</Cb2></g> : null}
            {q3 > 0.01 ? <g opacity={q3} {...LJ}><path d="M250 700 V360 Q540 -60 830 360 V700 Z" stroke={li(c.p_curvas) > 0.5 && li(c.p_cachorro) < 0.5 ? C.warn : C.text} strokeWidth={15} fill={ESC} /><path d="M400 700 V640 H680 V700" stroke={C.text} strokeWidth={11} /><g opacity={0.35 + 0.65 * li(c.p_cachorro)}><Dog x={540} y={520} s={1.25} /></g><path d="M370 290 L710 570 M710 290 L370 570" stroke={C.warn} strokeWidth={18} opacity={li(c.p_cachorro + 0.3) * 0.9} /></g> : null}
            {q4 > 0.01 ? <g opacity={q4} {...LJ}><path d="M130 480 H950" stroke={C.muted} strokeWidth={12} /><path d={`M130 480 H${130 + 820 * an}`} stroke={C.text} strokeWidth={16} /><circle cx={130} cy={480} r={24} fill={C.text} stroke={C.text} /><Tt x={180} y={570} s={58} cor={C.text}>1943</Tt><circle cx={950} cy={480} r={an > 0.95 ? 30 : 20} fill={an > 0.95 ? A.hex : ESC} stroke={VERDE_P} strokeWidth={10} /><Tt x={890} y={570} s={62} cor={A.hex} o={li(c.p_cinquenta)}>1959</Tt><g transform={`translate(540 270) rotate(${an > 0.95 ? 14 * Math.sin(t * 9) : 0})`} opacity={0.35 + 0.65 * li(c.p_cinquenta)}><path d="M-90 80 Q-60 40 -56 -20 Q-50 -90 0 -90 Q50 -90 56 -20 Q60 40 90 80 Z" stroke={an > 0.95 ? A.hex : C.text} strokeWidth={13} fill={ESC} /><circle cy={104} r={16} stroke={an > 0.95 ? A.hex : C.text} strokeWidth={10} /></g><Tt x={540} y={700} s={54} cor={C.text}>primeira missa</Tt></g> : null}
            {q5 > 0.01 ? <g opacity={q5}><Cb2 x={540} y={300} w={520} cor={C.text} p={li(c.v_pronta)} s={92}>pronta</Cb2><Tt x={540} y={462} s={70} cor={C.text}>≠</Tt><Cb2 x={540} y={600} w={560} cor={A.hex} p={li(c.v_liberada)} r={4} s={92}>liberada</Cb2></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={660} s={54} cor={C.text}>e na casa</Tt><Tt x={540} y={724} s={54} cor={C.text}>à venda?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, pam - 0.12, 0.2))} size={58}>PRONTA E <G>SEM MISSA</G></TituloFolha>
      <TituloFolha p={prog(t, pam + 0.13, 0.3) * (1 - prog(t, rec - 0.12, 0.2))} size={58}>PAMPULHA, <G>EM BH</G></TituloFolha>
      <TituloFolha p={prog(t, rec + 0.13, 0.3) * (1 - prog(t, mis - 0.12, 0.2))} size={56}>O ARCEBISPO <G>DISSE NÃO</G></TituloFolha>
      <TituloFolha p={prog(t, mis + 0.13, 0.3) * (1 - prog(t, sel - 0.12, 0.2))} size={58}>FALTAVA <G>O SIM</G></TituloFolha>
      <TituloFolha p={prog(t, sel + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>NÃO É <G>A MESMA COISA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o habite-se ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_telhado - 1.65, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const mt = c.a_construcao - 1.1, md = c.a_medidas - 1.6, pf = c.a_comprador - 2.3, ve = c.d_ve - 1.1, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, mt), q2 = w(mt, md), q3 = w(md, pf), q4 = w(pf, ve), q5 = prog(t, ve, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_telhado, s: 1.0, e: ease.inOut }, { t: c.a_prefeitura, s: 1.02, e: ease.inOut }, { t: c.a_construcao, s: 1.0, e: ease.inOut }, { t: c.a_banco, s: 1.02, e: ease.inOut }, { t: c.a_medidas, s: 1.0, e: ease.inOut }, { t: c.a_bater, s: 1.02, e: ease.inOut }, { t: c.a_comprador, s: 1.0, e: ease.inOut }, { t: c.d_ve, s: 1.02, e: ease.inOut }, { t: c.d_confere, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Cp x={330} y={600} /><path d="M90 604 H990" {...LJ} stroke={C.muted} strokeWidth={9} /><g opacity={li(c.a_prefeitura - 0.5)}><rect x={650} y={220} width={280} height={340} rx={18} {...LJ} stroke={C.warn} strokeWidth={12} strokeDasharray="26 20" fill={ESC} /><Tt x={790} y={380} s={47} cor={C.warn}>habite-se</Tt><Tt x={790} y={460} s={70} cor={C.warn}>?</Tt></g><Tt x={330} y={710} s={52} cor={C.text}>tem tudo</Tt><Tt x={790} y={710} s={52} cor={C.warn} o={li(c.a_prefeitura)}>da prefeitura</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2} {...LJ}><rect x={110} y={150} width={400} height={480} rx={20} stroke={C.text} strokeWidth={13} fill={ESC} /><Tt x={310} y={230} s={54} cor={C.text}>matrícula</Tt><path d="M160 480 H460 M190 480 L230 330 H420 L450 480" stroke={C.muted} strokeWidth={10} strokeDasharray="20 16" /><Tt x={310} y={580} s={52} cor={C.warn} o={li(c.a_construcao)}>só o terreno</Tt><g opacity={0.3 + 0.7 * li(c.a_banco)}><Pf x={780} y={460} cor={C.warn} /><path d="M620 540 H940" stroke={C.warn} strokeWidth={26} /><Tt x={780} y={640} s={52} cor={C.warn}>banco trava</Tt></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3} {...LJ}>{([["casa", 740, "180 m²"], ["matrícula", 740, "180 m²"], ["habite-se", 540, "130 m²"]] as [string, number, string][]).map(([x, larg, v], i) => { const k = li(c.a_medidas + i * 0.7), bad = i === 2 && li(c.a_bater) > 0.5, cor = bad ? C.warn : A.hex, y = 190 + i * 190; return <g key={x} opacity={0.3 + 0.7 * k}><Tt x={230} y={y} s={52} cor={C.text}>{x}</Tt><rect x={120} y={y + 26} width={Math.max(12, larg * k)} height={62} rx={12} stroke={cor} strokeWidth={11} fill={bad ? ESC : DS.cor.acento.deep} /><Tt x={700} y={y} s={52} cor={bad ? C.warn : C.text}>{v}</Tt></g>; })}<Tt x={540} y={770} s={52} cor={C.warn} o={li(c.a_bater)}>uma não bate</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4} {...LJ}><Pf x={280} y={500} cor={A.hex} /><Tt x={280} y={590} s={54} cor={A.hex}>1. prefeitura</Tt><path d="M460 420 H600 M566 386 L604 420 L566 454" stroke={A.hex} strokeWidth={14} opacity={li(c.a_comprador - 0.5)} /><g opacity={0.3 + 0.7 * li(c.a_comprador)}><Gt x={790} y={500} s={2.1} cor={C.text} /><Tt x={790} y={590} s={54} cor={C.text}>2. comprador</Tt></g></g> : null}
          {q5 > 0.01 ? <g opacity={q5} {...LJ}><g opacity={li(c.d_ve)}><path d="M130 330 Q300 170 470 330 Q300 490 130 330 Z" stroke={C.text} strokeWidth={14} fill={ESC} /><circle cx={300} cy={330} r={54} stroke={C.text} strokeWidth={14} /><Tt x={300} y={590} s={64} cor={C.text}>pronta</Tt></g><g opacity={0.25 + 0.75 * li(c.d_confere)}><rect x={650} y={170} width={260} height={320} rx={18} stroke={A.hex} strokeWidth={14} fill={ESC} /><path d="M700 330 l54 58 l104 -122" stroke={A.hex} strokeWidth={22} /><Tt x={780} y={590} s={64} cor={A.hex}>liberada</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, mt - 0.12, 0.2))} size={58}>FALTA <G>UM PAPEL</G></TituloFolha>
      <TituloFolha p={prog(t, mt + 0.13, 0.3) * (1 - prog(t, md - 0.12, 0.2))} size={58}>SEM ELE, <G>TRAVA</G></TituloFolha>
      <TituloFolha p={prog(t, md + 0.13, 0.3) * (1 - prog(t, pf - 0.12, 0.2))} size={58}>COMPARE <G>TRÊS MEDIDAS</G></TituloFolha>
      <TituloFolha p={prog(t, pf + 0.13, 0.3) * (1 - prog(t, ve - 0.12, 0.2))} size={58}>NESTA <G>ORDEM</G></TituloFolha>
      <TituloFolha p={prog(t, ve + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>VER E <G>CONFERIR</G></TituloFolha>
    </div>
  );
};
