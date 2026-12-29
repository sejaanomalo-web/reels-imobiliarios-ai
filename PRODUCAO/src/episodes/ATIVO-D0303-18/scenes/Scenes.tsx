import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0303-18 — "O hotel que perdeu o motivo" (grade 03/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: 440 apartamentos, a assinatura, palco, areia e cassino, 1944 → 1946, jogo proibido, quartos que viram moradia.
 * Folha 2 (mergulho): imóvel de um motivo só, se fechar quem mora aqui?, mais dois motivos, conte o risco, conta com três meses vazio, o segundo segura. Fachada em desenho simplificado.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Fachada comprida do hotel (~860 × 330; chão em 0): `luz` 0–1 janelas acesas. */
export const Htl: React.FC<{ x: number; y: number; s?: number; luz?: number; cor?: string }> = ({ x, y, s = 1, luz = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor}><path d="M-430 0 V-170 H-300 L-240 -240 L-180 -170 H-110 V-214 L0 -330 L110 -214 V-170 H180 L240 -240 L300 -170 H430 V0 Z" strokeWidth={14} fill={ESC} />{[0, 1, 2].map((l) => Array.from({ length: 13 }, (_, i) => { const k = l * 13 + i, meio = i > 4 && i < 8 && l === 0, q = ((k * 17) % 39) / 39 < luz; return meio ? null : <rect key={k} x={-404 + i * 62} y={-146 + (2 - l) * 48} width={34} height={28} rx={4} strokeWidth={6} stroke={q ? A.hex : C.muted} fill={q ? A.hex : "none"} />; }))}<path d="M-50 0 V-54 H50 V0 M0 -330 V-376" strokeWidth={12} /></g>;
/** Roleta em linha: `r` raio, `g` giro em graus. */
export const Rlt: React.FC<{ x: number; y: number; r: number; g?: number; cor?: string; tr?: boolean }> = ({ x, y, r, g = 0, cor = A.hex, tr = false }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={cor}><circle r={r} strokeWidth={13} fill={ESC} strokeDasharray={tr ? "22 20" : undefined} />{tr ? null : <g transform={`rotate(${g})`}><circle r={r * 0.68} strokeWidth={9} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 ${-r * 0.68} V${-r * 0.96}`} transform={`rotate(${i * 30})`} strokeWidth={9} />)}<path d={`M${-r * 0.3} 0 H${r * 0.3} M0 ${-r * 0.3} V${r * 0.3}`} strokeWidth={12} /><circle cx={r * 0.82 * Math.cos(1)} cy={r * 0.82 * Math.sin(1)} r={r * 0.07} strokeWidth={8} fill={cor} /></g>}</g>;
/** Prédio pequeno (~200 × 330; chão em 0): `on` 0–1 janelas acesas. */
const Prq: React.FC<{ x: number; y: number; s?: number; on?: number }> = ({ x, y, s = 1, on = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ}><rect x={-100} y={-330} width={200} height={330} rx={8} stroke={C.text} strokeWidth={13} fill={ESC} />{[0, 1, 2, 3].map((l) => [0, 1].map((k) => { const q = (l * 2 + k) / 8 < on; return <rect key={`${l}${k}`} x={-66 + k * 76} y={-294 + l * 66} width={56} height={40} rx={5} strokeWidth={8} stroke={q ? A.hex : C.muted} fill={q ? A.hex : "none"} />; }))}</g>;
/** Ícones do motivo (~150 × 130, centro em 0): 0 faculdade · 1 fábrica · 2 hospital · 3 metrô · 4 centro. */
const Mtv: React.FC<{ i: number; x: number; y: number; s?: number; cor?: string }> = ({ i, x, y, s = 1, cor = A.hex }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={11}>{i === 0 ? <><path d="M-80 -20 L0 -56 L80 -20 L0 16 Z" fill={ESC} /><path d="M-44 0 V40 Q0 66 44 40 V0 M80 -20 V34" /></> : i === 1 ? <path d="M-76 56 V-14 L-30 -40 V-14 L16 -40 V-14 L30 -14 V-66 H60 V-14 H76 V56 Z M-46 20 H-16 M14 20 H44" fill={ESC} /> : i === 2 ? <><rect x={-66} y={-58} width={132} height={114} rx={10} fill={ESC} /><path d="M0 -34 V30 M-32 -2 H32" strokeWidth={17} /></> : i === 3 ? <><rect x={-52} y={-60} width={104} height={98} rx={24} fill={ESC} /><path d="M-34 -30 H34 M-26 12 H-24 M24 12 H26 M-40 62 L-22 40 M40 62 L22 40" /></> : <path d="M-78 56 V-10 H-38 V56 M-22 56 V-60 H22 V56 M38 56 V-30 H78 V56 M-90 56 H90 M-4 -30 H4 M-4 0 H4" fill={ESC} />}</g>;
/** Carimbo inclinado (~`w` × 130). */
const Cb2: React.FC<{ x: number; y: number; w: number; cor: string; p: number; r?: number; s?: number; children: string }> = ({ x, y, w, cor, p, r = -5, s = 78, children }) => p < 0.02 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${1.3 - 0.3 * p})`} opacity={p}><rect x={-w / 2} y={-68} width={w} height={136} rx={16} {...LJ} stroke={cor} strokeWidth={13} fill={ESC} /><Tt x={0} y={28} s={s} cor={cor}>{children}</Tt></g>;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · o hotel ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.v_alugar - 0.35;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const qui = c.t_quitandinha - 0.6, abe = c.p_abertura - 1.9, int = c.p_inteiro - 1.1, mor = c.p_moradia - 1.5, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, qui), q2 = w(qui, abe), q3 = w(abe, int), q4 = w(int, mor), q5 = prog(t, mor, 0.25);
  const ass = prog(t, c.h_assinatura - 0.6, 0.7, ease.inOut), corta = prog(t, c.p_proibiu - 0.2, 0.5);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_hotel, s: 1.0, e: ease.inOut }, { t: c.h_motivo, s: 1.02, e: ease.inOut }, { t: c.h_assinatura, s: 1.0, e: ease.inOut }, { t: c.t_quitandinha, s: 1.02, e: ease.inOut }, { t: c.t_palco, s: 1.0, e: ease.inOut }, { t: c.t_areia, s: 1.02, e: ease.inOut }, { t: c.t_cassino, s: 1.0, e: ease.inOut }, { t: c.p_abertura, s: 1.02, e: ease.inOut }, { t: c.p_proibiu, s: 1.0, e: ease.inOut }, { t: c.p_inteiro, s: 1.02, e: ease.inOut }, { t: c.p_motivo, s: 1.0, e: ease.inOut }, { t: c.p_moradia, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><path d="M90 520 H990" {...LJ} stroke={C.text} strokeWidth={13} /><Htl x={540} y={514} s={0.98} luz={1 - 0.94 * ass} /><path d="M118 580 H962 M118 560 V600 M962 560 V600" {...LJ} stroke={A.hex} strokeWidth={9} opacity={1 - ass} /><Tt x={540} y={660} s={62} cor={A.hex} o={1 - ass}>440 apartamentos</Tt><g opacity={prog(t, c.h_assinatura - 0.75, 0.25)}><rect x={250} y={580} width={580} height={180} rx={20} {...LJ} stroke={C.warn} strokeWidth={13} fill={ESC} /><path d="M330 690 C370 600 400 730 440 670 C470 620 500 720 540 670 C580 630 610 710 650 660 C680 640 710 690 750 664" {...LJ} stroke={C.warn} strokeWidth={13} strokeDasharray={900} strokeDashoffset={900 * (1 - ass)} /><path d="M320 726 H760" {...LJ} stroke={C.muted} strokeWidth={8} /></g></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Tt x={540} y={130} s={58} cor={C.text} o={li(c.t_quitandinha)}>Petrópolis, 1944</Tt><rect x={90} y={190} width={900} height={560} rx={18} {...LJ} stroke={C.text} strokeWidth={13} /><path d="M390 190 V750 M690 190 V750" {...LJ} stroke={C.muted} strokeWidth={9} strokeDasharray="20 18" /><g opacity={0.35 + 0.65 * li(c.t_palco)}><ellipse cx={240} cy={440} rx={108} ry={48} {...LJ} stroke={li(c.t_palco) > 0.5 ? A.hex : C.text} strokeWidth={12} fill={ESC} /><path d="M132 440 V476 Q240 548 348 476 V440" {...LJ} stroke={li(c.t_palco) > 0.5 ? A.hex : C.text} strokeWidth={12} /><path d="M170 340 Q240 296 310 340 M290 306 L312 342 L270 346" {...LJ} stroke={A.hex} strokeWidth={11} /><Tt x={240} y={680} s={54} cor={C.text}>palco</Tt></g><g opacity={0.35 + 0.65 * li(c.t_areia)}><path d="M840 330 V520 M742 366 Q840 262 938 366 Z" {...LJ} stroke={li(c.t_areia) > 0.5 ? A.hex : C.text} strokeWidth={12} fill={ESC} /><path d="M724 540 Q780 510 840 540 T956 540" {...LJ} stroke={C.text} strokeWidth={11} /><path d="M750 580 H752 M800 588 H802 M860 578 H862 M910 588 H912" {...LJ} stroke={C.text} strokeWidth={13} /><Tt x={840} y={680} s={54} cor={C.text}>areia</Tt></g><g opacity={0.35 + 0.65 * li(c.t_cassino)}><Rlt x={540} y={430} r={122} g={t * 60} cor={li(c.t_cassino) > 0.5 ? A.hex : C.text} /><Tt x={540} y={680} s={58} cor={li(c.t_cassino) > 0.5 ? A.hex : C.text}>cassino</Tt></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><path d="M170 180 H910" {...LJ} stroke={C.muted} strokeWidth={10} /><path d={`M170 180 H${170 + 740 * prog(t, c.p_abertura - 1.4, 1.6, ease.inOut)}`} {...LJ} stroke={A.hex} strokeWidth={13} />{([["1944", 230, abe + 0.3], ["1946", 850, c.p_abertura + 0.6]] as [string, number, number][]).map(([x, px, k]) => <g key={x} opacity={0.35 + 0.65 * li(k)}><circle cx={px} cy={180} r={22} {...LJ} stroke={x === "1946" ? C.warn : A.hex} strokeWidth={12} fill={ESC} /><Tt x={px} y={120} s={68} cor={x === "1946" ? C.warn : C.text}>{x}</Tt></g>)}<Rlt x={540} y={480} r={190} g={t * 60 * (1 - corta)} cor={corta > 0.5 ? C.warn : A.hex} /><path d={`M390 330 L${390 + 300 * corta} ${330 + 300 * corta}`} {...LJ} stroke={C.warn} strokeWidth={26} opacity={corta > 0.02 ? 1 : 0} /><Tt x={540} y={756} s={62} cor={C.warn} o={li(c.p_proibiu + 0.3)}>jogo proibido</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><path d="M90 470 H990" {...LJ} stroke={C.text} strokeWidth={13} /><Htl x={540} y={464} s={0.94} luz={0.05} /><Rlt x={540} y={640} r={100} tr cor={C.warn} /><Tt x={540} y={666} s={74} cor={C.warn} o={li(c.p_motivo)}>?</Tt><Tt x={260} y={660} s={56} cor={C.text} o={li(c.p_inteiro)}>inteiro</Tt><Tt x={828} y={660} s={56} cor={C.warn} o={li(c.p_motivo)}>sem motivo</Tt></g> : null}
            {q5 > 0.01 ? <g opacity={q5}><path d="M90 520 H990" {...LJ} stroke={C.text} strokeWidth={13} /><Htl x={540} y={514} s={0.98} luz={prog(t, c.p_moradia - 1.1, 0.9, ease.linear)} />{[200, 370, 710, 880].map((px, i) => <g key={px} opacity={prog(t, c.p_moradia - 0.9 + i * 0.12, 0.2)}><Gt x={px} y={690} s={1.05} cor={A.hex} /></g>)}<Tt x={540} y={650} s={60} cor={A.hex} o={prog(t, c.p_moradia - 0.4, 0.25)}>moradia</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={56} cor={C.text}>e o imóvel</Tt><Tt x={540} y={724} s={56} cor={C.text}>de hoje?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, qui - 0.12, 0.2))} size={58}>BASTOU UMA <G>ASSINATURA</G></TituloFolha>
      <TituloFolha p={prog(t, qui + 0.13, 0.3) * (1 - prog(t, abe - 0.12, 0.2))} size={58}>O <G>QUITANDINHA</G></TituloFolha>
      <TituloFolha p={prog(t, abe + 0.13, 0.3) * (1 - prog(t, int - 0.12, 0.2))} size={58}>DOIS ANOS <G>DEPOIS</G></TituloFolha>
      <TituloFolha p={prog(t, int + 0.13, 0.3) * (1 - prog(t, mor - 0.12, 0.2))} size={58}>O PRÉDIO <G>FICOU</G></TituloFolha>
      <TituloFolha p={prog(t, mor + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>OUTRO <G>MOTIVO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o imóvel de um motivo só ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_alugar - 0.8, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const fac = c.a_faculdade - 0.6, fec = c.a_fechar - 1.6, doi = c.a_dois - 1.1, esc = c.a_esconda - 1.5, tre = c.a_tres - 1.9, enc = c.d_enche - 0.65, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, fac), q2 = w(fac, fec), q3 = w(fec, doi), q4 = w(doi, esc), q5 = w(esc, tre), q6 = w(tre, enc), q7 = prog(t, enc, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const fe = li(c.a_fechar);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_alugar, s: 1.0, e: ease.inOut }, { t: c.v_motivo, s: 1.02, e: ease.inOut }, { t: c.a_faculdade, s: 1.0, e: ease.inOut }, { t: c.a_fabrica, s: 1.02, e: ease.inOut }, { t: c.a_hospital, s: 1.0, e: ease.inOut }, { t: c.a_fechar, s: 1.02, e: ease.inOut }, { t: c.a_dois, s: 1.0, e: ease.inOut }, { t: c.a_metro, s: 1.02, e: ease.inOut }, { t: c.a_centro, s: 1.0, e: ease.inOut }, { t: c.a_esconda, s: 1.02, e: ease.inOut }, { t: c.a_tres, s: 1.0, e: ease.inOut }, { t: c.a_tranquilo, s: 1.02, e: ease.inOut }, { t: c.d_enche, s: 1.0, e: ease.inOut }, { t: c.d_segura, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M100 640 H980" {...LJ} stroke={C.text} strokeWidth={13} /><Prq x={290} y={634} s={1.25} /><Tt x={290} y={730} s={54} cor={C.text}>para alugar</Tt><g opacity={li(c.v_motivo)}><path d="M440 430 H670" {...LJ} stroke={A.hex} strokeWidth={13} strokeDasharray="24 18" strokeDashoffset={-t * 60} /><circle cx={800} cy={430} r={118} {...LJ} stroke={A.hex} strokeWidth={14} fill={ESC} /><Tt x={800} y={482} s={150} cor={A.hex}>1</Tt><Tt x={800} y={730} s={54} cor={A.hex}>um motivo</Tt></g></g> : null}
          {q2 > 0.01 ? <g opacity={q2}>{([["faculdade", 210, c.a_faculdade], ["fábrica", 540, c.a_fabrica], ["hospital", 870, c.a_hospital]] as [string, number, number][]).map(([x, px, k], i) => { const q = li(k); return <g key={x} opacity={0.35 + 0.65 * q}><rect x={px - 150} y={110} width={300} height={280} rx={22} {...LJ} stroke={q > 0.5 ? A.hex : C.text} strokeWidth={12} fill={ESC} /><Mtv i={i} x={px} y={214} s={1.15} cor={q > 0.5 ? A.hex : C.text} /><Tt x={px} y={352} s={52} cor={C.text}>{x}</Tt></g>; })}<g opacity={li(c.a_hospital + 1.0)}><path d="M190 760 H890" {...LJ} stroke={C.text} strokeWidth={12} /><Gt x={330} y={754} s={1.7} cor={A.hex} /><Gt x={750} y={754} s={1.7} cor={C.text} /><path d="M430 580 H650 M614 550 L652 580 L614 610" {...LJ} stroke={A.hex} strokeWidth={12} /><Tt x={540} y={530} s={54} cor={A.hex}>pergunte</Tt></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><path d="M100 640 H980" {...LJ} stroke={C.text} strokeWidth={13} /><Prq x={290} y={634} s={1.25} on={1 - fe} /><path d={`M440 430 H${670 - 150 * fe}`} {...LJ} stroke={fe > 0.5 ? C.warn : A.hex} strokeWidth={13} strokeDasharray="24 18" /><Mtv i={0} x={800} y={420} s={1.5} cor={fe > 0.5 ? C.muted : A.hex} /><Cb2 x={790} y={430} w={350} cor={C.warn} p={fe} s={70}>fechou</Cb2><Tt x={540} y={740} s={64} cor={C.text} o={li(c.a_fechar + 0.6)}>quem mora aqui?</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Prq x={540} y={560} s={1.2} /><path d="M390 560 H690" {...LJ} stroke={C.text} strokeWidth={13} />{([[0, "faculdade", 190, 250, doi], [3, "metrô", 890, 250, c.a_metro], [4, "centro", 890, 610, c.a_centro]] as [number, string, number, number, number][]).map(([i, x, px, py, k]) => { const q = li(k), l = px < 540 ? -1 : 1; return <g key={x} opacity={0.3 + 0.7 * q}><path d={`M${540 + l * 136} ${360 + (py - 250) * 0.35} L${px - l * 116} ${py}`} {...LJ} stroke={i ? A.hex : C.text} strokeWidth={12} strokeDasharray="22 16" /><Mtv i={i} x={px} y={py} s={1.15} cor={i ? A.hex : C.text} /><Tt x={px} y={py + 128} s={50} cor={i ? A.hex : C.text}>{x}</Tt></g>; })}<Tt x={330} y={730} s={60} cor={A.hex} o={li(c.a_dois)}>mais dois</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M190 760 H890" {...LJ} stroke={C.text} strokeWidth={12} /><Gt x={270} y={754} s={2.0} cor={A.hex} /><Gt x={810} y={754} s={2.0} cor={C.text} /><g opacity={0.4 + 0.6 * li(c.a_esconda)}><path d="M150 100 H930 Q960 100 960 130 V330 Q960 360 930 360 H370 L310 430 L300 360 H150 Q120 360 120 330 V130 Q120 100 150 100 Z" {...LJ} stroke={A.hex} strokeWidth={13} fill={ESC} /><Tt x={540} y={212} s={60} cor={C.text}>só a faculdade</Tt><Tt x={540} y={302} s={60} cor={C.warn}>enche este prédio</Tt></g></g> : null}
          {q6 > 0.01 ? <g opacity={q6}>{Array.from({ length: 12 }, (_, i) => { const vz = i >= 9 && li(c.a_tres) > 0.5; return <g key={i} transform={`translate(${195 + (i % 4) * 230} ${180 + Math.floor(i / 4) * 178})`}><rect x={-98} y={-74} width={196} height={148} rx={18} {...LJ} stroke={vz ? C.warn : A.hex} strokeWidth={11} fill={ESC} /><Tt x={0} y={22} s={vz ? 56 : 60} cor={vz ? C.warn : C.text}>{vz ? "vazio" : String(i + 1)}</Tt></g>; })}<g opacity={li(c.a_tranquilo)}><rect x={280} y={654} width={520} height={118} rx={24} {...LJ} stroke={A.hex} strokeWidth={13} fill={ESC} /><path d="M330 712 L356 738 L406 684" {...LJ} stroke={A.hex} strokeWidth={17} /><Tt x={600} y={734} s={58} cor={A.hex}>fechou, ok</Tt></g></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><path d="M100 680 H980" {...LJ} stroke={C.text} strokeWidth={13} /><Prq x={540} y={674} s={1.4} />{([["1", 200, c.d_enche], ["2", 880, c.d_segura]] as [string, number, number][]).map(([x, px, k]) => { const q = li(k), l = px < 540 ? 1 : -1; return <g key={x} opacity={0.3 + 0.7 * q}><path d={`M${px + l * 90} 330 L${540 - l * 152} 420`} {...LJ} stroke={x === "2" ? A.hex : C.text} strokeWidth={14} /><circle cx={px} cy={310} r={88} {...LJ} stroke={x === "2" ? A.hex : C.text} strokeWidth={14} fill={ESC} /><Tt x={px} y={350} s={112} cor={x === "2" ? A.hex : C.text}>{x}</Tt><Tt x={px} y={480} s={56} cor={x === "2" ? A.hex : C.text}>{x === "2" ? "segura" : "enche"}</Tt></g>; })}</g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fac - 0.12, 0.2))} size={58}>VIVE DE <G>UM MOTIVO SÓ</G></TituloFolha>
      <TituloFolha p={prog(t, fac + 0.13, 0.3) * (1 - prog(t, fec - 0.12, 0.2))} size={58}>QUAL É <G>O MOTIVO?</G></TituloFolha>
      <TituloFolha p={prog(t, fec + 0.13, 0.3) * (1 - prog(t, doi - 0.12, 0.2))} size={58}>E SE <G>FECHAR?</G></TituloFolha>
      <TituloFolha p={prog(t, doi + 0.13, 0.3) * (1 - prog(t, esc - 0.12, 0.2))} size={58}>PROCURE <G>MAIS DOIS</G></TituloFolha>
      <TituloFolha p={prog(t, esc + 0.13, 0.3) * (1 - prog(t, tre - 0.12, 0.2))} size={58}>CONTE <G>O RISCO</G></TituloFolha>
      <TituloFolha p={prog(t, tre + 0.13, 0.3) * (1 - prog(t, enc - 0.12, 0.2))} size={58}>A CONTA <G>DO ANO</G></TituloFolha>
      <TituloFolha p={prog(t, enc + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>O SEGUNDO <G>SEGURA</G></TituloFolha>
    </div>
  );
};
