import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0322-18 — "O muro que abriu antes da hora" (grade 22/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: muro e folha de papel, folha entregue na entrevista, cadeira vazia na reunião, pergunta e "agora", calendário do dia seguinte, multidão e cancela, celular que encaminha.
 * Folha 2 (mergulho): "entrada facilitada" para doze clientes, o resto da mensagem, quatro respostas, pergunta à construtora, texto com a data na primeira linha, muro × confusão.
 * Pessoas em pictograma, sem retrato; mensagens ilustrativas.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Pessoa (~44 × 100, base em 0): `b` braço erguido. */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string; b?: boolean }> = ({ x, y, s = 1, cor, b }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={ESC} />{b ? <path d="M20 -50 L36 -92" /> : null}</g>;
/** Muro de placas com topo redondo (canto em x,y): `n` placas; `ab` 0–1 abre a do meio. */
export const Mur: React.FC<{ x: number; y: number; n: number; w?: number; h?: number; ab?: number; k?: string }> = ({ x, y, n, w = 112, h = 330, ab = 0, k = C.text }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={k} strokeWidth={13}>{Array.from({ length: n }, (_, i) => { const m = (n - 1) / 2, d = i < m ? -1 : i > m ? 1 : 0; return <g key={i} transform={`translate(${i * w + d * 46 * ab} 0)`} opacity={d === 0 ? 1 - ab : 1}><rect x={5} y={0} width={w - 10} height={h} fill={ESC} /><path d={`M0 0 H${w}`} strokeWidth={30} /></g>; })}</g>;
/** Folha de papel com linhas (centro em 0, ~200 × 260). */
export const Fpp: React.FC<{ x: number; y: number; s?: number; k: string; r?: number }> = ({ x, y, s = 1, k, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...LJ} stroke={k} strokeWidth={13}><path d="M-100 -130 H50 L100 -80 V130 H-100 Z M50 -130 V-80 H100" fill={ESC} /><path d="M-60 -40 H60 M-60 6 H60 M-60 52 H20" strokeWidth={11} /></g>;
/** Microfone de mesa (base em 0). */
const Mic: React.FC<{ x: number; y: number; k: string; r?: number }> = ({ x, y, k, r = 0 }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={k} strokeWidth={11}><path d="M-34 0 H34 M0 0 V-60" /><g transform={`translate(0 -60) rotate(${r})`}><path d="M0 0 V-34" /><rect x={-17} y={-92} width={34} height={58} rx={17} fill={ESC} /></g></g>;
/** Balão (centro em 0): `l` lado do bico. */
const Fal: React.FC<{ x: number; y: number; w: number; h: number; k: string; l?: number; children?: React.ReactNode }> = ({ x, y, w, h, k, l = -1, children }) => <g transform={`translate(${x} ${y})`}><path d={`M${-w / 2 + 28} ${-h / 2} H${w / 2 - 28} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 28} V${h / 2 - 28} Q${w / 2} ${h / 2} ${w / 2 - 28} ${h / 2} H${l * w * 0.2 + 30} L${l * w * 0.2 + l * 14} ${h / 2 + 52} L${l * w * 0.2 - 30} ${h / 2} H${-w / 2 + 28} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 28} V${-h / 2 + 28} Q${-w / 2} ${-h / 2} ${-w / 2 + 28} ${-h / 2} Z`} {...LJ} stroke={k} strokeWidth={13} fill={ESC} />{children}</g>;
/** Folhinha de calendário (canto em x,y; 340 × 380). */
const Dia: React.FC<{ x: number; y: number; k: string; a: string; b: string; o?: number }> = ({ x, y, k, a, b, o = 1 }) => <g transform={`translate(${x} ${y})`} opacity={o}><rect width={340} height={380} rx={24} {...LJ} stroke={k} strokeWidth={15} fill={ESC} /><path d="M0 104 H340 M90 -26 V34 M250 -26 V34" {...LJ} stroke={k} strokeWidth={15} /><Tt x={170} y={82} s={50} cor={C.text}>{a}</Tt><Tt x={170} y={296} s={170} cor={k}>{b}</Tt></g>;
/** Cancela (poste em x,y): `ab` 0–1 sobe. */
const Can: React.FC<{ x: number; y: number; ab: number; k: string }> = ({ x, y, ab, k }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={k} strokeWidth={15}><rect x={-34} y={-210} width={68} height={210} rx={10} fill={ESC} /><g transform={`translate(0 -160) rotate(${-68 * ab})`}><path d="M0 0 H470" strokeWidth={30} /><path d="M80 0 H140 M220 0 H280 M360 0 H420" stroke={ESC} strokeWidth={16} strokeLinecap="butt" /></g></g>;
/** Celular (canto em x,y; w × h). */
const Cel: React.FC<{ x: number; y: number; w: number; h: number; k: string; children?: React.ReactNode }> = ({ x, y, w, h, k, children }) => <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx={40} {...LJ} stroke={k} strokeWidth={15} fill={ESC} /><path d={`M${w / 2 - 40} 32 H${w / 2 + 40}`} {...LJ} stroke={C.muted} strokeWidth={10} />{children}</g>;
/** Seta reta de (a,b) a (c,d). */
const Set: React.FC<{ a: number; b: number; c: number; d: number; k: string; o?: number }> = ({ a, b, c, d, k, o = 1 }) => { const g = Math.atan2(d - b, c - a), p = (z: number) => `${c - 30 * Math.cos(g + z)} ${d - 30 * Math.sin(g + z)}`; return <path d={`M${a} ${b} L${c} ${d} M${p(0.6)} L${c} ${d} L${p(-0.6)}`} {...LJ} stroke={k} strokeWidth={13} opacity={o} />; };

/* ------------------------------------------------ 1 · Berlim, 1989 ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.45;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const fol = seg("folha") - 0.05, reu = c.t_reuniao - 1.35, noi = seg("noite") + 0.2, seq = c.p_seguinte - 1.15, mul = c.p_multidao - 0.75, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, fol), q2 = w(fol, reu), q3 = w(reu, noi), q4 = w(noi, seq), q5 = w(seq, mul), q6 = w(mul, vir), q7 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_muro, s: 1.0, e: ease.inOut }, { t: c.h_papel, s: 1.02, e: ease.inOut }, { t: c.t_recebe, s: 1.0, e: ease.inOut }, { t: c.t_reuniao, s: 1.02, e: ease.inOut }, { t: c.p_quando, s: 1.0, e: ease.inOut }, { t: c.p_agora, s: 1.02, e: ease.inOut }, { t: c.p_seguinte, s: 1.0, e: ease.inOut }, { t: c.p_multidao, s: 1.02, e: ease.inOut }, { t: c.p_cancela, s: 1.0, e: ease.inOut }, { t: c.v_repassa, s: 1.02, e: ease.inOut }, { t: c.v_receber, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Mur x={138} y={330} n={7} h={380} ab={prog(t, c.h_muro + 1.0, 0.8, ease.inOut)} /><path d="M100 716 H960" {...LJ} stroke={C.muted} strokeWidth={13} /><g opacity={0.12 + 0.88 * li(c.h_papel)}><Fpp x={530} y={210} s={0.98 + 0.1 * li(c.h_papel)} k={on(c.h_papel)} r={-5} /></g></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Gt x={620} y={560} s={3.6} cor={C.text} /><path d="M400 560 H940 V740 H400 Z" {...LJ} stroke={C.text} strokeWidth={15} fill={ESC} /><Mic x={775} y={556} k={C.muted} r={-10} /><Mic x={860} y={556} k={C.muted} r={-16} /><Gt x={180} y={740} s={3.2} cor={C.muted} /><Fpp x={330 + 150 * prog(t, c.t_recebe - 0.6, 0.7, ease.inOut)} y={430} s={0.62} k={on(c.t_recebe)} r={6} /><Tt x={670} y={680} s={58} cor={C.text}>porta-voz</Tt><Tt x={300} y={170} s={92} cor={A.hex}>1989</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><ellipse cx={530} cy={430} rx={270} ry={130} {...LJ} stroke={C.text} strokeWidth={15} fill={ESC} />{[[260, 250], [530, 214], [800, 250], [240, 720], [820, 720]].map(([a, b]) => <Gt key={`${a}-${b}`} x={a} y={b} s={1.5} cor={C.text} />)}<g transform="translate(530 668)" {...LJ} stroke={li(c.t_reuniao) > 0.5 ? C.warn : C.muted} strokeWidth={14}><path d="M-62 60 V-74 H62 V60 M-62 -8 H62" strokeDasharray={li(c.t_reuniao) > 0.5 ? undefined : "22 16"} fill={ESC} /></g><Tt x={530} y={456} s={64} cor={C.text}>a reunião</Tt><Tt x={530} y={790} s={50} cor={C.warn} o={li(c.t_reuniao)}>ele não estava</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Gt x={220} y={770} s={2.7} cor={C.text} b /><Gt x={830} y={770} s={2.6} cor={on(c.p_agora)} /><Fal x={450} y={195} w={700} h={170} k={on(c.p_quando)}><Tt x={0} y={22} s={62} cor={on(c.p_quando)}>vale desde quando?</Tt></Fal><g opacity={0.12 + 0.88 * li(c.p_agora - 0.9)}><Fal x={700} y={385} w={480} h={146} k={li(c.p_agora - 0.2) > 0.5 ? C.warn : C.text} l={1}><Tt x={0} y={26} s={78} cor={li(c.p_agora - 0.2) > 0.5 ? C.warn : C.text}>{li(c.p_agora - 0.2) > 0.5 ? "agora" : "hum…"}</Tt></Fal></g><Fpp x={620} y={660} s={0.6} k={C.muted} r={-8} /></g> : null}
            {q5 > 0.01 ? <g opacity={q5}><Dia x={130} y={190} k={C.muted} a="ele disse" b="9" /><Dia x={590} y={190} k={on(c.p_seguinte)} a="era para" b="10" o={0.4 + 0.6 * li(c.p_seguinte)} /><Set a={490} b={380} c={575} d={380} k={A.hex} o={li(c.p_seguinte)} /><Tt x={530} y={690} s={58} cor={C.text}>novembro</Tt></g> : null}
            {q6 > 0.01 ? <g opacity={q6}>{Array.from({ length: 24 }, (_, i) => { const j = Math.floor(i / 8), q = i % 8; return <g key={i} opacity={prog(t, mul + 0.05 + i * 0.03, 0.2) * (0.5 + 0.25 * j)}><Gt x={140 + q * 62 + (j % 2) * 26 + 34 * li(c.p_cancela)} y={480 + j * 110 + 6 * Math.sin(t * 5 + i)} s={1.35} cor={i % 5 === 2 ? A.hex : C.text} b={i % 3 === 0 && li(c.p_cancela) > 0.5} /></g>; })}<g transform="translate(1000 0) scale(-1 1)"><Can x={90} y={740} ab={prog(t, c.p_cancela - 0.35, 0.6, ease.out)} k={on(c.p_cancela)} /></g><path d="M100 746 H960" {...LJ} stroke={C.muted} strokeWidth={12} /><Tt x={330} y={210} s={64} cor={C.text}>a fronteira</Tt></g> : null}
            {q7 > 0.01 ? <g opacity={q7}><Cel x={130} y={90} w={340} h={620} k={C.text}><g transform="translate(170 270)"><Fpp x={0} y={0} s={1.0} k={on(c.v_receber)} /></g><Tt x={170} y={520} s={42} cor={on(c.v_receber)}>chegou agora</Tt></Cel>{[0, 1, 2].map((i) => <g key={i} opacity={0.3 + 0.7 * li(c.v_repassa - 0.1 + i * 0.12)}><Set a={500} b={400} c={690} d={230 + i * 200} k={on(c.v_repassa)} /><Gt x={800} y={300 + i * 210} s={1.75} cor={C.text} /></g>)}</g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>nova</Tt><Tt x={540} y={730} s={58} cor={C.text}>mensagem</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, fol - 0.12, 0.2))} size={58}>O MURO <G>DE BERLIM</G></TituloFolha>
      <TituloFolha p={prog(t, fol + 0.13, 0.3) * (1 - prog(t, noi - 0.12, 0.2))} size={58}>ELE LEU <G>NA HORA</G></TituloFolha>
      <TituloFolha p={prog(t, noi + 0.13, 0.3) * (1 - prog(t, mul - 0.12, 0.2))} size={58}>A PERGUNTA <G>DO JORNALISTA</G></TituloFolha>
      <TituloFolha p={prog(t, mul + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>NAQUELA <G>NOITE</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.05, 0.2))} size={58}>E NO SEU <G>CELULAR?</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · antes de encaminhar ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.05, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const doz = c.a_doze - 1.1, res = c.a_segunda - 2.1, qua = c.a_quatro - 1.55, per = c.a_pergunte - 0.35, dat = c.a_data - 1.8, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, doz), q2 = w(doz, res), q3 = w(res, qua), q4 = w(qua, per), q5 = w(per, dat), q6 = w(dat, des), q7 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_facilitada, s: 1.0, e: ease.inOut }, { t: c.a_doze, s: 1.02, e: ease.inOut }, { t: c.a_segunda, s: 1.0, e: ease.inOut }, { t: c.a_quatro, s: 1.02, e: ease.inOut }, { t: c.a_confirma, s: 1.0, e: ease.inOut }, { t: c.a_pergunte, s: 1.02, e: ease.inOut }, { t: c.a_data, s: 1.0, e: ease.inOut }, { t: c.d_historia, s: 1.02, e: ease.inOut }, { t: c.d_confusao, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Cel x={140} y={80} w={780} h={690} k={C.text}><Tt x={390} y={140} s={56} cor={C.muted}>construtora</Tt><g transform="translate(390 370)"><rect x={-310} y={-140} width={620} height={290} rx={34} {...LJ} stroke={on(c.a_facilitada)} strokeWidth={15} fill={ESC} /><Tt x={0} y={-10} s={94} cor={on(c.a_facilitada)}>entrada</Tt><Tt x={0} y={96} s={94} cor={on(c.a_facilitada)}>facilitada!</Tt></g></Cel></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><g {...LJ} stroke={A.hex} strokeWidth={14}><rect x={410} y={90} width={240} height={150} rx={26} fill={ESC} /><path d="M450 140 H610 M450 184 H560" /></g>{Array.from({ length: 12 }, (_, i) => { const a = i % 6, j = Math.floor(i / 6), z = prog(t, doz + 0.25 + i * 0.07, 0.2); return <g key={i} opacity={0.2 + 0.8 * z}><Gt x={155 + a * 150} y={500 + j * 240} s={1.65} cor={z > 0.5 ? A.hex : C.text} /></g>; })}<Tt x={800} y={210} s={104} cor={on(c.a_doze)} o={0.3 + 0.7 * li(c.a_doze)}>12</Tt></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><rect x={110} y={90} width={850} height={190} rx={30} {...LJ} stroke={C.muted} strokeWidth={13} fill={ESC} /><Tt x={535} y={208} s={72} cor={C.muted}>entrada facilitada!</Tt>{([["a partir de segunda", c.a_segunda - 0.2], ["só em 2 unidades", c.a_segunda + 0.9]] as [string, number][]).map(([a, k], i) => <g key={a} opacity={0.15 + 0.85 * li(k)}><rect x={110} y={330 + i * 220} width={850} height={186} rx={30} {...LJ} stroke={li(k) > 0.5 ? C.warn : C.muted} strokeWidth={15} fill={ESC} /><Tt x={535} y={448 + i * 220} s={76} cor={li(k) > 0.5 ? C.warn : C.text}>{a}</Tt></g>)}</g> : null}
          {q4 > 0.01 ? <g opacity={q4}>{([["vale desde quando?", c.a_quatro + 0.75], ["até quando?", c.a_quatro + 1.75], ["para quem?", c.a_quatro + 2.6], ["quem confirma?", c.a_confirma]] as [string, number][]).map(([a, k], i) => { const z = on(k); return <g key={a} transform={`translate(110 ${84 + i * 176})`} opacity={0.42 + 0.58 * li(k)}><rect width={850} height={152} rx={24} {...LJ} stroke={z} strokeWidth={14} fill={ESC} /><circle cx={104} cy={76} r={46} {...LJ} stroke={z} strokeWidth={11} /><Tt x={104} y={96} s={56} cor={z}>{String(i + 1)}</Tt><Tt x={500} y={98} s={64} cor={z}>{a}</Tt></g>; })}</g> : null}
          {q5 > 0.01 ? <g opacity={q5}><Gt x={230} y={760} s={3.2} cor={A.hex} /><g {...LJ} stroke={C.text} strokeWidth={14}><path d="M680 760 V400 H920 V760 Z" fill={ESC} />{[0, 1, 2, 3].map((j) => <path key={j} d={`M730 ${460 + j * 74} H780 M820 ${460 + j * 74} H870`} strokeWidth={16} />)}</g><Fal x={430} y={210} w={640} h={200} k={on(c.a_pergunte)}><Tt x={0} y={24} s={72} cor={on(c.a_pergunte)}>quem confirma?</Tt></Fal><Tt x={800} y={350} s={46} cor={C.text}>construtora</Tt><Set a={390} b={560} c={620} d={560} k={A.hex} o={li(c.a_pergunte + 0.5)} /></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><Cel x={140} y={80} w={780} h={690} k={C.text}><Tt x={390} y={130} s={52} cor={C.muted}>seu texto</Tt><rect x={54} y={180} width={672} height={160} rx={26} {...LJ} stroke={on(c.a_data)} strokeWidth={15} fill={ESC} /><Tt x={390} y={284} s={72} cor={on(c.a_data)}>vale de 29/03</Tt><g opacity={0.4 + 0.6 * li(c.a_data + 0.6)}><Tt x={390} y={440} s={58} cor={C.text}>só para 2 unidades</Tt><Tt x={390} y={530} s={58} cor={C.text}>confirmado com o</Tt><Tt x={390} y={604} s={58} cor={C.text}>gerente da obra</Tt></g></Cel></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><g opacity={1 - 0.45 * li(c.d_confusao - 0.7)}><Mur x={100} y={330} n={5} w={76} h={230} ab={0.75} k={on(c.d_historia)} /><Gt x={290} y={570} s={1.9} cor={A.hex} b /><path d="M90 578 H490" {...LJ} stroke={C.muted} strokeWidth={12} /><Tt x={290} y={690} s={60} cor={on(c.d_historia)}>história</Tt></g><path d="M530 150 V740" {...LJ} stroke={C.muted} strokeWidth={8} /><g opacity={0.4 + 0.6 * li(c.d_confusao - 0.7)}>{([["é hoje?", 0], ["qual delas?", 1], ["mudou?", 2]] as [string, number][]).map(([a, i]) => <g key={a} transform={`translate(${745 + (i % 2 ? 24 : -14)} ${220 + i * 150})`}><rect x={-185} y={-56} width={370} height={112} rx={28} {...LJ} stroke={li(c.d_confusao - 0.4 + i * 0.15) > 0.5 ? C.warn : C.text} strokeWidth={13} fill={ESC} /><Tt x={0} y={20} s={58} cor={li(c.d_confusao - 0.4 + i * 0.15) > 0.5 ? C.warn : C.text}>{a}</Tt></g>)}<Tt x={745} y={690} s={60} cor={li(c.d_confusao) > 0.5 ? C.warn : C.text}>confusão</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, res - 0.12, 0.2))} size={58}>CHEGOU? <G>MANDOU</G></TituloFolha>
      <TituloFolha p={prog(t, res + 0.13, 0.3) * (1 - prog(t, qua - 0.12, 0.2))} size={58}>FALTOU <G>LER O RESTO</G></TituloFolha>
      <TituloFolha p={prog(t, qua + 0.13, 0.3) * (1 - prog(t, per - 0.12, 0.2))} size={58}>ACHE <G>4 RESPOSTAS</G></TituloFolha>
      <TituloFolha p={prog(t, per + 0.13, 0.3) * (1 - prog(t, dat - 0.12, 0.2))} size={58}>FALTOU UMA? <G>PERGUNTE</G></TituloFolha>
      <TituloFolha p={prog(t, dat + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>A DATA <G>VEM PRIMEIRO</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>A MESMA <G>PRESSA</G></TituloFolha>
    </div>
  );
};
