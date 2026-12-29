import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0307-18 — "A estátua que não tinha onde ficar em pé" (grade 07/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: estátua sobre base tracejada, França e base americana, obra parada em 1885, jornal com moedas e nomes, casa sem a entrada.
 * Folha 2 (mergulho): família e o dinheiro sem nome, presente ou empréstimo, imposto por estado, quanto e até quando, transferência e contador, antes da proposta, casa em pé. Desenhos simplificados.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Estátua em linha (~190 × 440; pés em 0). */
export const Est: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={11}><path d="M26 -238 L70 -346" strokeWidth={34} /><path d="M26 -238 L70 -346" stroke={ESC} strokeWidth={14} /><path d="M-62 0 L-44 -204 Q-40 -258 0 -262 Q40 -258 44 -204 L62 0 Z" fill={ESC} /><path d="M-24 -8 L-14 -160 M10 -8 L4 -190 M38 -8 L26 -150" strokeWidth={8} /><path d="M-40 -196 L-88 -178 L-80 -104 L-34 -122 Z" fill={ESC} /><circle cy={-292} r={30} fill={ESC} /><path d="M-32 -306 L-60 -330 M-20 -318 L-36 -354 M0 -322 V-364 M20 -318 L32 -350" strokeWidth={9} /><path d="M54 -352 H92 L84 -382 H62 Z" fill={ESC} /><path d="M73 -386 Q50 -412 73 -444 Q96 -412 73 -386 Z" /></g>;
/** Pedestal em três degraus (300 × 210; chão em 0): `n` 0–3 prontos; o resto tracejado. */
export const Pds: React.FC<{ x: number; y: number; s?: number; n: number; cor?: string; falta?: string }> = ({ x, y, s = 1, n, cor = A.hex, falta = C.warn }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ}>{[300, 240, 180].map((l, i) => { const on = n > i; return <g key={l}><path d={`M${-l / 2} ${-i * 70} V${-(i + 1) * 70} H${l / 2} V${-i * 70} Z`} stroke={on ? cor : falta} strokeWidth={on ? 12 : 10} strokeDasharray={on ? "none" : "24 20"} fill={ESC} />{on ? <path d={`M${-l / 6} ${-i * 70} V${-(i + 1) * 70} M${l / 6} ${-i * 70} V${-(i + 1) * 70}`} stroke={cor} strokeWidth={6} /> : null}</g>; })}</g>;
/** Jornal (440 × 560, centro em 0): `n` 0–1 acende os nomes. */
const Jor: React.FC<{ x: number; y: number; s?: number; n: number }> = ({ x, y, s = 1, n }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-220} y={-280} width={440} height={560} rx={12} {...LJ} stroke={C.text} strokeWidth={13} fill={ESC} /><Tt x={0} y={-190} s={78} cor={C.text}>JORNAL</Tt><path d="M-180 -156 H180" {...LJ} stroke={C.text} strokeWidth={9} />{Array.from({ length: 18 }, (_, i) => { const on = n > (i + 0.5) / 18, px = i % 2 ? 24 : -176; return <path key={i} d={`M${px} ${-112 + Math.floor(i / 2) * 42} h${120 + (i % 3) * 14}`} {...LJ} stroke={on ? A.hex : C.muted} strokeWidth={11} />; })}</g>;
/** Casa de frente em linha (~300 × 300; chão em 0). */
const Cfr: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={13}><path d="M-130 0 V-170 H130 V0 Z" fill={ESC} /><path d="M-166 -160 L0 -296 L166 -160" /><path d="M-32 0 V-96 H32 V0 M-100 -130 H-56 V-86 H-100 Z M56 -130 H100 V-86 H56 Z" strokeWidth={10} /></g>;
/** Nota de dinheiro (240 × 130, centro em 0) com uma etiqueta de nome: `q` 0–1. */
const Din: React.FC<{ x: number; y: number; s?: number; q: number }> = ({ x, y, s = 1, q }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-150} y={-76} width={300} height={152} rx={16} {...LJ} stroke={q > 0.5 ? A.hex : C.text} strokeWidth={13} fill={ESC} /><circle r={42} {...LJ} stroke={q > 0.5 ? A.hex : C.text} strokeWidth={10} /><Tt x={0} y={20} s={56} cor={q > 0.5 ? A.hex : C.warn}>{q > 0.5 ? "$" : "?"}</Tt></g>;
/** Banco em linha (~230 × 200; chão em 0). */
const Bnc: React.FC<{ x: number; y: number; cor?: string }> = ({ x, y, cor = C.text }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={cor} strokeWidth={12}><path d="M-120 -130 L0 -204 L120 -130 Z M-110 0 H110 M-84 -14 V-122 M-28 -14 V-122 M28 -14 V-122 M84 -14 V-122" fill={ESC} /></g>;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · a estátua sem base ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.v_entrada + 1.6;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const fra = c.t_franca - 0.25, fal = c.t_faltou - 1.0, jor = c.p_jornal - 0.75, vir = c.v_parcela - 1.9, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, fra), q2 = w(fra, fal), q3 = w(fal, jor), q4 = w(jor, vir), q5 = prog(t, vir, 0.25);
  const flu = 10 * Math.sin(t * 2.2), pes = prog(t, c.p_pessoas - 1.4, 1.6, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_pronta, s: 1.0, e: ease.inOut }, { t: c.h_pe, s: 1.02, e: ease.inOut }, { t: c.t_franca, s: 1.0, e: ease.inOut }, { t: c.t_base, s: 1.02, e: ease.inOut }, { t: c.t_faltou, s: 1.0, e: ease.inOut }, { t: c.p_jornal, s: 1.02, e: ease.inOut }, { t: c.p_pessoas, s: 1.0, e: ease.inOut }, { t: c.p_dolar, s: 1.02, e: ease.inOut }, { t: c.p_nomes, s: 1.0, e: ease.inOut }, { t: c.v_parcela, s: 1.02, e: ease.inOut }, { t: c.v_entrada, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><path d="M150 740 H930" {...LJ} stroke={C.text} strokeWidth={13} /><Est x={540} y={506 + flu} s={0.93} cor={li(c.h_pronta) > 0.5 ? A.hex : C.text} /><Pds x={540} y={734} n={0} falta={li(c.h_pe) > 0.5 ? C.warn : C.muted} /><Tt x={250} y={400} s={62} cor={A.hex} o={li(c.h_pronta)}>pronta</Tt><Tt x={830} y={660} s={62} cor={C.warn} o={li(c.h_pe)}>e a base?</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><path d="M90 640 H480 M600 640 H990" {...LJ} stroke={C.text} strokeWidth={13} /><g opacity={0.35 + 0.65 * li(c.t_franca)}><Est x={285} y={634} s={1.08} cor={li(c.t_franca) > 0.5 ? A.hex : C.text} /><Tt x={285} y={740} s={62} cor={C.text}>França</Tt></g><g opacity={0.35 + 0.65 * li(c.t_base)}><Pds x={795} y={634} s={1.15} n={0} falta={C.text} /><Tt x={795} y={330} s={62} cor={A.hex}>a base</Tt><Tt x={795} y={740} s={58} cor={C.text}>Estados Unidos</Tt></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><path d="M120 690 H960" {...LJ} stroke={C.text} strokeWidth={13} /><Pds x={540} y={684} s={1.55} n={1} cor={C.text} /><path d="M850 684 V210 H560 M850 290 L770 210 M620 210 V296" {...LJ} stroke={C.muted} strokeWidth={12} /><Tt x={250} y={225} s={92} cor={C.text}>1885</Tt><Tt x={262} y={310} s={54} cor={C.warn} o={li(c.t_faltou)}>faltou dinheiro</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Jor x={315} y={420} s={1.08} n={prog(t, c.p_nomes - 0.9, 1.2, ease.linear)} />{Array.from({ length: 9 }, (_, i) => { const q = Math.max(0, Math.min(1, pes * 1.6 - i * 0.07)); return q < 0.03 ? null : <g key={i} opacity={q} transform={`translate(${660 + (i % 3) * 120} ${640 - Math.floor(i / 3) * 104 + 90 * (1 - q)})`}><circle r={40} {...LJ} stroke={A.hex} strokeWidth={11} fill={ESC} /><Tt x={0} y={18} s={50} cor={A.hex}>¢</Tt></g>; })}<Tt x={780} y={230} s={80} cor={A.hex} o={li(c.p_pessoas - 1.0)}>120 mil</Tt><Tt x={780} y={312} s={54} cor={C.text} o={li(c.p_pessoas)}>pessoas</Tt><Tt x={780} y={752} s={48} cor={C.text} o={li(c.p_dolar)}>menos de 1 dólar</Tt></g> : null}
            {q5 > 0.01 ? <g opacity={q5}><path d="M150 740 H930" {...LJ} stroke={C.text} strokeWidth={13} /><Cfr x={540} y={520 + 0.6 * flu} s={1.25} cor={li(c.v_parcela) > 0.5 ? A.hex : C.text} /><rect x={330} y={560} width={420} height={174} rx={12} {...LJ} stroke={C.warn} strokeWidth={11} strokeDasharray="26 22" fill={ESC} /><Tt x={540} y={672} s={76} cor={C.warn} o={li(c.v_entrada)}>entrada?</Tt><Tt x={196} y={300} s={54} cor={A.hex} o={li(c.v_parcela)}>parcela</Tt><path d="M160 356 L186 382 L234 328" {...LJ} stroke={A.hex} strokeWidth={16} opacity={li(c.v_parcela)} /></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={60} cor={C.text}>a família</Tt><Tt x={540} y={730} s={60} cor={C.text}>ajuda</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, fra - 0.12, 0.2))} size={58}>PRONTA, <G>E SEM CHÃO</G></TituloFolha>
      <TituloFolha p={prog(t, fra + 0.13, 0.3) * (1 - prog(t, fal - 0.12, 0.2))} size={58}>CADA UM <G>COM A SUA PARTE</G></TituloFolha>
      <TituloFolha p={prog(t, fal + 0.13, 0.3) * (1 - prog(t, jor - 0.12, 0.2))} size={58}>A OBRA <G>PAROU</G></TituloFolha>
      <TituloFolha p={prog(t, jor + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>CADA AJUDA, <G>UM NOME</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>FALTA <G>A BASE</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a ajuda da família ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_entrada + 1.15, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const tip = c.a_presente - 0.7, imp = c.a_imposto - 1.4, emp = c.a_quando - 1.9, tra = c.a_transferenci - 0.75, pro = c.a_proposta - 1.4, des = c.d_papel - 0.95, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, tip), q2 = w(tip, imp), q3 = w(imp, emp), q4 = w(emp, tra), q5 = w(tra, pro), q6 = w(pro, des), q7 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const vai = prog(t, c.a_transferenci - 0.5, 0.9, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_pai, s: 1.0, e: ease.inOut }, { t: c.a_nome, s: 1.02, e: ease.inOut }, { t: c.a_presente, s: 1.0, e: ease.inOut }, { t: c.a_emprestimo, s: 1.02, e: ease.inOut }, { t: c.a_doacao, s: 1.0, e: ease.inOut }, { t: c.a_imposto, s: 1.02, e: ease.inOut }, { t: c.a_quando, s: 1.0, e: ease.inOut }, { t: c.a_transferenci, s: 1.02, e: ease.inOut }, { t: c.a_contador, s: 1.0, e: ease.inOut }, { t: c.a_proposta, s: 1.02, e: ease.inOut }, { t: c.d_papel, s: 1.0, e: ease.inOut }, { t: c.d_pe, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}>{([["pai", 240, 0], ["mãe", 540, 0.55], ["avó", 840, 1.1]] as [string, number, number][]).map(([x, px, d]) => { const q = li(c.a_pai + d); return <g key={x} opacity={0.4 + 0.6 * q}><Gt x={px} y={350} s={2.2} cor={q > 0.5 ? A.hex : C.text} /><Tt x={px} y={430} s={60} cor={C.text}>{x}</Tt></g>; })}<Din x={540} y={600} s={1.15} q={0} /><Tt x={540} y={760} s={60} cor={C.warn} o={li(c.a_nome - 0.2)}>de quem é? qual o nome?</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}>{([["presente", 300, c.a_presente], ["empréstimo", 780, c.a_emprestimo]] as [string, number, number][]).map(([x, px, k], i) => { const q = li(k), cr = q > 0.5 ? (i ? C.text : A.hex) : C.muted; return <g key={x} opacity={0.4 + 0.6 * q}><rect x={px - 200} y={130} width={400} height={360} rx={24} {...LJ} stroke={cr} strokeWidth={13} fill={ESC} />{i ? <path d="M700 290 H850 M820 260 L850 290 L820 320 M860 370 H710 M740 340 L710 370 L740 400" {...LJ} stroke={cr} strokeWidth={14} transform="translate(0 -70)" /> : <path d="M210 230 H390 V350 H210 Z M196 190 H404 V230 H196 Z M300 190 V350 M300 190 Q250 130 236 172 Q236 190 300 190 Q350 130 364 172 Q364 190 300 190" {...LJ} stroke={cr} strokeWidth={12} />}<Tt x={px} y={444} s={58} cor={C.text}>{x}</Tt></g>; })}<g opacity={li(c.a_doacao)}><path d="M300 510 V570 M272 544 L300 572 L328 544" {...LJ} stroke={A.hex} strokeWidth={13} /><Tt x={300} y={656} s={76} cor={A.hex}>doação</Tt></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}>{Array.from({ length: 27 }, (_, i) => { const on = prog(t, c.a_imposto - 1.1 + i * 0.04, 0.2) > 0.5, v = (i * 7) % 4; return <rect key={i} x={132 + (i % 9) * 92} y={190 + Math.floor(i / 9) * 116} width={74} height={92} rx={12} {...LJ} stroke={on ? (v ? A.hex : C.text) : C.muted} strokeWidth={10} fill={on && v > 1 ? aa(0.12 * v) : ESC} />; })}<Tt x={540} y={640} s={62} cor={C.text}>cada estado, uma regra</Tt><Tt x={540} y={740} s={62} cor={A.hex} o={li(c.a_imposto)}>imposto de doação</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><rect x={240} y={110} width={600} height={580} rx={22} {...LJ} stroke={C.text} strokeWidth={13} fill={ESC} /><Tt x={540} y={220} s={66} cor={C.text}>empréstimo</Tt>{([["quanto", c.a_quando - 0.8], ["até quando", c.a_quando]] as [string, number][]).map(([x, k], i) => <g key={x}><rect x={290} y={280 + i * 180} width={500} height={136} rx={18} {...LJ} stroke={li(k) > 0.5 ? A.hex : C.muted} strokeWidth={12} fill={ESC} /><Tt x={540} y={370 + i * 180} s={68} cor={li(k) > 0.5 ? A.hex : C.muted}>{x}</Tt></g>)}</g> : null}
          {q5 > 0.01 ? <g opacity={q5}><Bnc x={250} y={360} /><Bnc x={830} y={360} cor={vai > 0.9 ? A.hex : C.text} /><path d="M400 270 H680" {...LJ} stroke={C.muted} strokeWidth={11} strokeDasharray="22 20" /><Din x={420 + 240 * vai} y={270} s={0.48} q={1} /><Tt x={540} y={150} s={56} cor={C.text}>transferência</Tt><g opacity={0.35 + 0.65 * li(c.a_contador)}>{["quem deu", "quem recebeu"].map((x, i) => <g key={x}><rect x={110 + i * 440} y={460} width={420} height={210} rx={20} {...LJ} stroke={li(c.a_contador) > 0.5 ? A.hex : C.muted} strokeWidth={12} fill={ESC} /><Tt x={320 + i * 440} y={552} s={54} cor={C.text}>{x}</Tt><Tt x={320 + i * 440} y={626} s={54} cor={A.hex}>declara</Tt></g>)}</g></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><rect x={110} y={170} width={360} height={440} rx={20} {...LJ} stroke={A.hex} strokeWidth={13} fill={ESC} /><Tt x={290} y={290} s={62} cor={C.text}>ajuda</Tt><Tt x={290} y={364} s={54} cor={C.text}>no papel</Tt><path d="M220 470 L268 518 L364 412" {...LJ} stroke={A.hex} strokeWidth={24} /><path d="M500 390 H590 M560 360 L590 390 L560 420" {...LJ} stroke={C.text} strokeWidth={15} opacity={li(c.a_proposta)} /><g opacity={0.35 + 0.65 * li(c.a_proposta)}><rect x={620} y={170} width={360} height={440} rx={20} {...LJ} stroke={C.text} strokeWidth={13} fill={ESC} /><Tt x={800} y={290} s={62} cor={C.text}>proposta</Tt><path d="M680 370 H920 M680 430 H920 M680 490 H840" {...LJ} stroke={C.muted} strokeWidth={11} /></g><Tt x={290} y={720} s={64} cor={A.hex}>antes</Tt><Tt x={800} y={720} s={64} cor={C.text} o={li(c.a_proposta)}>depois</Tt></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><path d="M150 740 H930" {...LJ} stroke={C.text} strokeWidth={13} /><rect x={330} y={560} width={420} height={174} rx={12} {...LJ} stroke={A.hex} strokeWidth={13} fill={ESC} /><Tt x={540} y={672} s={54} cor={A.hex}>nome e papel</Tt><Cfr x={540} y={554 - 34 * (1 - li(c.d_pe))} s={1.3} cor={li(c.d_pe) > 0.5 ? A.hex : C.text} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, tip - 0.12, 0.2))} size={58}>ESSE DINHEIRO <G>TEM NOME?</G></TituloFolha>
      <TituloFolha p={prog(t, tip + 0.13, 0.3) * (1 - prog(t, imp - 0.12, 0.2))} size={58}>PERGUNTE <G>CEDO</G></TituloFolha>
      <TituloFolha p={prog(t, imp + 0.13, 0.3) * (1 - prog(t, emp - 0.12, 0.2))} size={58}>PRESENTE <G>É DOAÇÃO</G></TituloFolha>
      <TituloFolha p={prog(t, emp + 0.13, 0.3) * (1 - prog(t, tra - 0.12, 0.2))} size={58}>EMPRÉSTIMO <G>NO PAPEL</G></TituloFolha>
      <TituloFolha p={prog(t, tra + 0.13, 0.3) * (1 - prog(t, pro - 0.12, 0.2))} size={58}>PELO BANCO, <G>DECLARADO</G></TituloFolha>
      <TituloFolha p={prog(t, pro + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>ANTES DA <G>PROPOSTA</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>A COMPRA <G>FICA EM PÉ</G></TituloFolha>
    </div>
  );
};
