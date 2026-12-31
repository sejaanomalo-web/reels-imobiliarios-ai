import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0402-18 — "A ilha comprada por sessenta florins" (grade 02/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: navio e ilha; sessenta florins e a carta; dois entendimentos da mesma terra; aperto de mão com dois balões.
 * Folha 2 (mergulho): palavra pequena na lupa, reformado (pincel × cano), logo (três meses × uma semana), abrir a palavra, perguntas, resposta para os dois, dois sins iguais.
 * Desenhos ilustrativos, fora de escala.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Ilha comprida (centro em 0, ~620 × 260): `k` contorno. */
export const Ilh: React.FC<{ x: number; y: number; s?: number; k: string; f?: string }> = ({ x, y, s = 1, k, f = ESC }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={16}><path d="M-300 60 Q-330 0 -250 -30 Q-190 -90 -100 -76 Q-20 -128 80 -104 Q190 -128 240 -70 Q322 -46 300 14 Q290 74 200 78 Q120 124 20 104 Q-90 134 -170 98 Q-270 108 -300 60 Z" fill={f} />{[[-170, 26], [-40, -8], [96, 20], [206, -10]].map(([a, b]) => <path key={a} d={`M${a} ${b + 34} V${b} M${a - 34} ${b} L${a} ${b - 62} L${a + 34} ${b} Z`} strokeWidth={11} stroke={C.muted} />)}</g>;
/** Navio à vela (linha d'água em 0, ~260 × 330). */
export const Nav: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><path d="M-130 -70 H130 L96 0 H-92 Z" fill={ESC} /><path d="M-40 -70 V-320 M60 -70 V-280" /><path d="M-104 -290 H24 Q44 -210 24 -140 H-104 Q-84 -210 -104 -290 Z" fill={ESC} /><path d="M34 -252 H118 Q134 -194 118 -140 H40" fill={ESC} /><path d="M-40 -320 L10 -304 L-40 -290" /></g>;
/** Pessoa (~44 × 100, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={ESC} /></g>;
/** Balão de fala (canto em 0): `e` ponta à direita. */
const Bla: React.FC<{ x: number; y: number; w: number; h: number; k: string; e?: boolean }> = ({ x, y, w, h, k, e }) => <path transform={`translate(${x} ${y})`} d={`M36 0 H${w - 36} Q${w} 0 ${w} 36 V${h - 36} Q${w} ${h} ${w - 36} ${h} ${e ? `H${w - 90} L${w - 120} ${h + 64} L${w - 180} ${h}` : `H180 L120 ${h + 64} L90 ${h}`} H36 Q0 ${h} 0 ${h - 36} V36 Q0 0 36 0 Z`} {...LJ} stroke={k} strokeWidth={15} fill={ESC} />;
/** Rolo de pintura (centro em 0, ~200 × 260). */
const Rol: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><rect x={-100} y={-120} width={170} height={74} rx={14} fill={ESC} /><path d="M70 -84 H104 V-10 H0 V40" /><rect x={-20} y={40} width={40} height={96} rx={12} fill={ESC} /></g>;
/** Cano com joelho (centro em 0, ~220 × 260). */
const Can: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><path d="M-90 -110 V30 Q-90 100 -20 100 H100 M-20 -110 V10 Q-20 30 0 30 H100" /><path d="M-114 -110 H4 M100 6 V124" strokeWidth={24} /></g>;
/** Calendário (canto em 0, 330 × 330): `a` e `b` linhas grandes. */
const Cld: React.FC<{ x: number; y: number; a: string; b: string; k: string }> = ({ x, y, a, b, k }) => <g transform={`translate(${x} ${y})`}><rect x={0} y={0} width={360} height={330} rx={24} {...LJ} stroke={k} strokeWidth={16} fill={ESC} /><path d="M0 90 H360 M90 -34 V40 M270 -34 V40" {...LJ} stroke={k} strokeWidth={16} /><Tt x={180} y={206} s={110} cor={k}>{a}</Tt><Tt x={180} y={290} s={64} cor={k}>{b}</Tt></g>;

/* ------------------------------------------------ 1 · a ilha ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.75;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const car = seg("carta") - 0.05, ter = seg("terra") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, car), q2 = w(car, ter), q3 = w(ter, vir), q4 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_holandeses, s: 1.0, e: ease.inOut }, { t: c.h_ilha, s: 1.02, e: ease.inOut }, { t: c.t_sessenta, s: 1.0, e: ease.inOut }, { t: c.t_carta, s: 1.02, e: ease.inOut }, { t: c.p_vivia, s: 1.0, e: ease.inOut }, { t: c.p_terra, s: 1.02, e: ease.inOut }, { t: c.v_aperto, s: 1.0, e: ease.inOut }, { t: c.v_dois, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Ilh x={600} y={570} s={1.12} k={on(c.h_ilha)} f={li(c.h_ilha) > 0.5 ? aa(0.14) : ESC} /><g transform={`translate(${190 + 150 * prog(t, 0.2, 3.6, ease.inOut)} ${360 + 7 * Math.sin(t * 2)}) rotate(${2 * Math.sin(t * 1.6)})`}><Nav x={0} y={0} k={on(c.h_holandeses)} /></g><path d="M100 380 q34 -26 68 0 t68 0 t68 0 t68 0 t68 0 M620 380 q34 -26 68 0 t68 0 t68 0 t68 0 M130 744 q34 -26 68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0" {...LJ} stroke={C.muted} strokeWidth={12} /></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><g opacity={0.4 + 0.6 * li(c.t_sessenta)}><rect x={110} y={170} width={390} height={500} rx={26} {...LJ} stroke={on(c.t_sessenta)} strokeWidth={17} fill={ESC} /><Tt x={305} y={460} s={230} cor={on(c.t_sessenta)}>60</Tt><Tt x={305} y={580} s={76} cor={C.text}>florins</Tt></g><g opacity={0.3 + 0.7 * li(c.t_carta)}><path d="M590 170 H950 V600 L880 670 H590 Z M950 600 H880 V670" {...LJ} stroke={on(c.t_carta)} strokeWidth={17} fill={ESC} /><path d="M650 280 H890 M650 350 H890 M650 420 H780" {...LJ} stroke={C.text} strokeWidth={17} /></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Ilh x={530} y={660} s={0.92} k={C.text} /><Gt x={210} y={520} s={1.9} cor={C.text} /><Gt x={840} y={520} s={1.9} cor={on(c.p_vivia)} /><Gt x={930} y={520} s={1.4} cor={on(c.p_vivia)} /><Bla x={100} y={90} w={380} h={170} k={C.text} /><Tt x={290} y={202} s={80} cor={C.text}>comprei</Tt><g opacity={0.3 + 0.7 * li(c.p_terra - 0.7)}><Bla x={550} y={70} w={410} h={210} k={on(c.p_terra - 0.7)} e /><Tt x={755} y={164} s={56} cor={C.text}>usar a terra</Tt><Tt x={755} y={242} s={49} cor={on(c.p_terra)}>por um tempo</Tt></g></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Gt x={330} y={740} s={3.2} cor={C.text} /><Gt x={730} y={740} s={3.2} cor={C.text} /><path d="M396 620 Q470 660 530 620 Q590 660 664 620" {...LJ} stroke={on(c.v_aperto)} strokeWidth={24} />{["venda", "uso"].map((a, i) => <g key={a} opacity={0.25 + 0.75 * li(c.v_dois - 0.1 + i * 0.2)}><Bla x={130 + i * 420} y={110} w={380} h={190} k={al(c.v_dois)} e={i > 0} /><Tt x={320 + i * 420} y={236} s={96} cor={al(c.v_dois)}>{a}</Tt></g>)}</g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>na sua</Tt><Tt x={540} y={730} s={58} cor={C.text}>venda</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, car - 0.12, 0.2))} size={56}>ELES CHEGARAM <G>E COMPRARAM</G></TituloFolha>
      <TituloFolha p={prog(t, car + 0.13, 0.3) * (1 - prog(t, ter - 0.12, 0.2))} size={56}>UM PREÇO, <G>UMA CARTA</G></TituloFolha>
      <TituloFolha p={prog(t, ter + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>QUEM VIVIA ALI <G>ENTENDEU OUTRA</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>UM APERTO, <G>DOIS NEGÓCIOS</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a palavra pequena ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.35, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const ref = c.a_reformado - 0.95, log = c.a_logo - 0.85, abr = c.a_dentro - 2.4, per = c.a_ano - 1.65, man = c.a_dia + 0.75, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, ref), q2 = w(ref, log), q3 = w(log, abr), q4 = w(abr, per), q5 = w(per, man), q6 = w(man, des), q7 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const tampa = prog(t, c.a_dentro - 0.5, 0.5, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_reformado, s: 1.0, e: ease.inOut }, { t: c.a_pintou, s: 1.02, e: ease.inOut }, { t: c.a_cano, s: 1.0, e: ease.inOut }, { t: c.a_logo, s: 1.02, e: ease.inOut }, { t: c.a_meses, s: 1.0, e: ease.inOut }, { t: c.a_semana, s: 1.02, e: ease.inOut }, { t: c.a_dentro, s: 1.0, e: ease.inOut }, { t: c.a_ano, s: 1.02, e: ease.inOut }, { t: c.a_dia, s: 1.0, e: ease.inOut }, { t: c.a_sim, s: 1.02, e: ease.inOut }, { t: c.d_sim, s: 1.0, e: ease.inOut }, { t: c.d_mesma, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M120 200 H940 M120 290 H940 M120 640 H940 M120 730 H700" {...LJ} stroke={C.muted} strokeWidth={15} /><circle cx={500} cy={450} r={210} {...LJ} stroke={A.hex} strokeWidth={22} fill={ESC} /><path d="M656 600 L790 720" {...LJ} stroke={A.hex} strokeWidth={38} /><Tt x={500} y={486} s={104} cor={C.text}>logo</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><rect x={250} y={70} width={560} height={140} rx={26} {...LJ} stroke={on(c.a_reformado)} strokeWidth={16} fill={ESC} /><Tt x={530} y={164} s={84} cor={on(c.a_reformado)}>reformado</Tt>{["dono", "comprador"].map((a, i) => { const k = i ? c.a_cano : c.a_pintou; return <g key={a} opacity={0.35 + 0.65 * li(k)}><rect x={110 + i * 440} y={270} width={400} height={470} rx={26} {...LJ} stroke={i ? al(k) : C.text} strokeWidth={16} fill={ESC} />{i ? <Can x={750} y={450} s={0.96} k={al(k)} /> : <Rol x={310} y={450} s={1} k={C.text} />}<Tt x={310 + i * 440} y={690} s={60} cor={i ? al(k) : C.text}>{a}</Tt></g>; })}</g> : null}
          {q3 > 0.01 ? <g opacity={q3}><rect x={320} y={70} width={420} height={140} rx={26} {...LJ} stroke={on(c.a_logo)} strokeWidth={16} fill={ESC} /><Tt x={530} y={166} s={92} cor={on(c.a_logo)}>logo</Tt><g opacity={0.35 + 0.65 * li(c.a_meses)}><Cld x={130} y={310} a="3" b="meses" k={C.text} /><Tt x={310} y={730} s={58} cor={C.muted}>dono</Tt></g><g opacity={0.35 + 0.65 * li(c.a_semana)}><Cld x={570} y={310} a="1" b="semana" k={al(c.a_semana)} /><Tt x={750} y={730} s={58} cor={C.muted}>comprador</Tt></g></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><path d="M220 420 H840 V730 H220 Z" {...LJ} stroke={C.text} strokeWidth={18} fill={ESC} /><Tt x={530} y={606} s={92} cor={C.text}>reformado</Tt><g transform={`translate(220 410) rotate(${-32 * tampa})`}><path d="M-20 0 H640 V-60 H-20 Z" {...LJ} stroke={on(c.a_dentro)} strokeWidth={18} fill={ESC} /></g><g opacity={li(c.a_dentro)}><Tt x={690} y={360} s={170} cor={A.hex}>?</Tt></g></g> : null}
          {q5 > 0.01 ? <g opacity={q5}>{[["reformado", "o quê? que ano?", c.a_ano], ["logo", "que dia?", c.a_dia]].map(([a, b, kk], i) => { const k = Number(kk); return <g key={String(a)} transform={`translate(0 ${110 + i * 330})`} opacity={0.35 + 0.65 * li(k)}><rect x={130} y={0} width={800} height={280} rx={26} {...LJ} stroke={on(k)} strokeWidth={16} fill={ESC} /><Tt x={530} y={104} s={66} cor={C.muted}>{a}</Tt><Tt x={530} y={212} s={90} cor={on(k)}>{b}</Tt></g>; })}</g> : null}
          {q6 > 0.01 ? <g opacity={q6}><rect x={350} y={90} width={360} height={250} rx={24} {...LJ} stroke={on(man + 0.6)} strokeWidth={17} fill={ESC} /><path d="M410 160 H650 M410 216 H650 M410 272 H560" {...LJ} stroke={C.text} strokeWidth={15} />{[0, 1].map((i) => <g key={i}><path d={i ? "M640 360 Q700 430 770 450 m-46 6 l46 -6 l-24 -40" : "M420 360 Q360 430 290 450 m46 6 l-46 -6 l24 -40"} {...LJ} stroke={A.hex} strokeWidth={16} opacity={li(man + 1.1)} /><Gt x={230 + i * 600} y={740} s={2.4} cor={C.text} /><g opacity={li(c.a_sim + i * 0.25)}><rect x={i ? 590 : 310} y={560} width={160} height={110} rx={24} {...LJ} stroke={A.hex} strokeWidth={14} fill={ESC} /><Tt x={i ? 670 : 390} y={636} s={64} cor={A.hex}>sim</Tt></g></g>)}</g> : null}
          {q7 > 0.01 ? <g opacity={q7}><Gt x={250} y={740} s={2.2} cor={C.text} /><Gt x={810} y={740} s={2.2} cor={C.text} />{[0, 1].map((i) => <g key={i}><Bla x={110 + i * 450} y={130} w={390} h={300} k={li(c.d_mesma) > 0.5 ? A.hex : C.text} e={i > 0} /><Tt x={305 + i * 450} y={240} s={88} cor={on(c.d_sim)}>sim</Tt><g opacity={li(c.d_mesma)}><Tt x={305 + i * 450} y={362} s={68} cor={A.hex}>dia 15</Tt></g></g>)}<path d="M480 600 H580 M480 650 H580" {...LJ} stroke={on(c.d_mesma)} strokeWidth={24} opacity={0.3 + 0.7 * li(c.d_mesma)} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, ref - 0.12, 0.2))} size={56}>MORA NA <G>PALAVRA PEQUENA</G></TituloFolha>
      <TituloFolha p={prog(t, ref + 0.13, 0.3) * (1 - prog(t, log - 0.12, 0.2))} size={56}>REFORMADO: <G>O QUÊ?</G></TituloFolha>
      <TituloFolha p={prog(t, log + 0.13, 0.3) * (1 - prog(t, abr - 0.12, 0.2))} size={56}>LOGO: <G>QUANDO?</G></TituloFolha>
      <TituloFolha p={prog(t, abr + 0.13, 0.3) * (1 - prog(t, per - 0.12, 0.2))} size={56}>ABRA <G>A PALAVRA</G></TituloFolha>
      <TituloFolha p={prog(t, per + 0.13, 0.3) * (1 - prog(t, man - 0.12, 0.2))} size={56}>PERGUNTE <G>ASSIM</G></TituloFolha>
      <TituloFolha p={prog(t, man + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={56}>MANDE <G>PARA OS DOIS</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>SIM PARA <G>A MESMA COISA</G></TituloFolha>
    </div>
  );
};
