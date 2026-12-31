import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0414-18 — "Os prédios sem dinheiro para o conserto" (grade 14/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: torres e a primeira que cai; conjunto visto de cima; onze andares; obra paga; aluguel que encolhe; elevador parado; construir × cuidar.
 * Folha 2 (mergulho): balancete; três números; passeio pelo prédio; há quanto tempo; novo × um ano; folha para o cliente; prédio velho e conserto.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Torre de onze andares (base em 0, 130 × 440): `k` cor, `r` tombo em graus, `a` andares com luz. */
const Tor: React.FC<{ x: number; y: number; s?: number; k: string; r?: number; a?: number }> = ({ x, y, s = 1, k, r = 0, a = 0 }) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${r} 65 0)`} {...LJ} stroke={k}><rect x={-65} y={-440} width={130} height={440} strokeWidth={13} fill={ESC} />{Array.from({ length: 11 }, (_, i) => <g key={i}>{[-34, 0, 34].map((q) => <rect key={q} x={q - 9} y={-36 - i * 39} width={18} height={20} strokeWidth={5} fill={a > i ? k : "none"} />)}</g>)}</g>;
/** Fileira de torres (y 220–740): `p` 0–1 queda da primeira. */
export const Trs: React.FC<{ p: number }> = ({ p }) => <g><path d="M90 740 H990" {...LJ} stroke={C.muted} strokeWidth={13} />{[1, 2, 3, 4].map((i) => <Tor key={i} x={215 + i * 164} y={740} s={1.14} k={C.text} />)}<Tor x={215} y={740} s={1.14} k={p > 0.02 ? C.warn : C.text} r={-12 * p} /></g>;
/** Pessoa (base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><circle cy={-226} r={42} fill={ESC} /><path d="M-70 0 V-96 Q-70 -156 0 -156 Q70 -156 70 -96 V0 Z" fill={ESC} /></g>;
/** Balão (centro em 0, `w` × 110). */
const Bla: React.FC<{ x: number; y: number; w: number; k: string; b: number }> = ({ x, y, w, k, b }) => <path transform={`translate(${x} ${y})`} d={`M${-w / 2} -55 H${w / 2} V55 H${b + 30} L${b} 104 L${b - 16} 55 H${-w / 2} Z`} {...LJ} stroke={k} strokeWidth={13} fill={ESC} />;
/** Elevador (centro em 0, 260 × 400): `k` cor, `x` parado. */
const Ele: React.FC<{ x: number; y: number; s?: number; k: string; q: number }> = ({ x, y, s = 1, k, q }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><rect x={-130} y={-200} width={260} height={400} fill={ESC} /><path d="M-22 -200 V200 M22 -200 V200" strokeWidth={10} /><g opacity={q}><path d="M-84 -70 L84 98 M84 -70 L-84 98" stroke={C.warn} strokeWidth={26} /></g></g>;
/** Moedas (base em 0): `n` moedas. */
const Moe: React.FC<{ x: number; y: number; n: number; k: string }> = ({ x, y, n, k }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={k} strokeWidth={13}>{Array.from({ length: Math.max(0, Math.round(n)) }, (_, i) => <rect key={i} x={-90} y={-46 - i * 52} width={180} height={44} rx={21} fill={ESC} />)}</g>;

/* ------------------------------------------------ 1 · as torres ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.75;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const cjt = seg("conjunto") - 0.05, onz = c.t_onze - 1.2, con = seg("conta") - 0.05, alu = c.p_aluguel - 1.0, ele = c.p_elevador - 0.75, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q0 = w(-0.5, cjt), q1 = w(cjt, onz), q2 = w(onz, con), q3 = w(con, alu), q4 = w(alu, ele), q5 = w(ele, vir), q6 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const emb = prog(t, c.p_embora - 0.4, 1.3, ease.linear);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_predios, s: 1.0, e: ease.inOut }, { t: c.h_cair, s: 1.02, e: ease.inOut }, { t: c.t_louis, s: 1.0, e: ease.inOut }, { t: c.t_onze, s: 1.02, e: ease.inOut }, { t: c.p_obra, s: 1.0, e: ease.inOut }, { t: c.p_aluguel, s: 1.02, e: ease.inOut }, { t: c.p_embora, s: 1.0, e: ease.inOut }, { t: c.p_elevador, s: 1.02, e: ease.inOut }, { t: c.v_construir, s: 1.0, e: ease.inOut }, { t: c.v_cuidar, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q0 > 0.01 ? <g opacity={q0}><Trs p={prog(t, c.h_cair - 0.3, 0.9, ease.in)} /></g> : null}
            {q1 > 0.01 ? <g opacity={q1}><rect x={120} y={220} width={840} height={420} rx={16} {...LJ} stroke={C.muted} strokeWidth={11} />{Array.from({ length: 33 }, (_, i) => <rect key={i} x={158 + (i % 11) * 71} y={262 + Math.floor(i / 11) * 124} width={42} height={88} rx={5} {...LJ} stroke={t > cjt + 0.2 + i * 0.035 ? on(c.t_louis) : C.muted} strokeWidth={10} fill={ESC} />)}<Tt x={540} y={738} s={64} cor={on(c.t_louis)}>33 prédios, de cima</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Tor x={420} y={744} s={1.2} k={C.text} a={Math.floor(11.99 * prog(t, onz + 0.3, 1.2, ease.linear))} /><path d="M560 216 V744 M536 216 H584 M536 744 H584" {...LJ} stroke={A.hex} strokeWidth={12} /><Tt x={748} y={470} s={120} cor={A.hex}>11</Tt><Tt x={748} y={552} s={60} cor={A.hex}>andares</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Moe x={280} y={744} n={1 + 8 * prog(t, con + 0.2, 1.0, ease.linear)} k={on(c.p_obra)} /><path d="M430 500 H590 m-40 -40 l40 40 l-40 40" {...LJ} stroke={on(c.p_obra)} strokeWidth={18} /><Tor x={760} y={744} s={1.16} k={on(c.p_obra)} /></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Moe x={280} y={664} n={8 - 6 * emb} k={emb > 0.4 ? C.warn : on(c.p_aluguel)} /><Tt x={280} y={744} s={60} cor={emb > 0.4 ? C.warn : on(c.p_aluguel)}>aluguel</Tt><Tor x={560} y={744} s={1.16} k={C.text} a={11 - 8 * emb} />{[0, 1, 2].map((i) => <g key={i} opacity={prog(t, c.p_embora - 0.4 + i * 0.25, 0.25)}><Gt x={720 + i * 96 + 14 * emb} y={744} s={0.62} k={C.warn} /></g>)}</g> : null}
            {q5 > 0.01 ? <g opacity={q5}><Ele x={540} y={480} s={1.24} k={al(c.p_elevador)} q={li(c.p_elevador)} /></g> : null}
            {q6 > 0.01 ? <g opacity={q6}><path d="M540 230 V740" {...LJ} stroke={C.muted} strokeWidth={9} strokeDasharray="24 22" /><Moe x={310} y={640} n={1 + 7 * prog(t, vir + 0.1, 0.8, ease.linear)} k={on(c.v_construir)} /><Tt x={310} y={730} s={62} cor={on(c.v_construir)}>construir</Tt><g opacity={0.35 + 0.65 * li(c.v_cuidar)}><rect x={680} y={420} width={180} height={200} rx={18} {...LJ} stroke={al(c.v_cuidar)} strokeWidth={13} strokeDasharray="24 22" /><Tt x={770} y={556} s={110} cor={al(c.v_cuidar)}>0</Tt><Tt x={770} y={730} s={62} cor={al(c.v_cuidar)}>cuidar</Tt></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>e no seu</Tt><Tt x={540} y={730} s={58} cor={C.text}>prédio?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, cjt - 0.12, 0.2))} size={56}>COMEÇARAM <G>A CAIR</G></TituloFolha>
      <TituloFolha p={prog(t, cjt + 0.13, 0.3) * (1 - prog(t, onz - 0.12, 0.2))} size={56}>UM CONJUNTO <G>ENORME</G></TituloFolha>
      <TituloFolha p={prog(t, onz + 0.13, 0.3) * (1 - prog(t, con - 0.12, 0.2))} size={56}>CADA PRÉDIO <G>ERA ALTO</G></TituloFolha>
      <TituloFolha p={prog(t, con + 0.13, 0.3) * (1 - prog(t, alu - 0.12, 0.2))} size={56}>A OBRA <G>FOI PAGA</G></TituloFolha>
      <TituloFolha p={prog(t, alu + 0.13, 0.3) * (1 - prog(t, ele - 0.12, 0.2))} size={56}>O CUIDADO SAÍA <G>DO ALUGUEL</G></TituloFolha>
      <TituloFolha p={prog(t, ele + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>QUEBRAVA E <G>FICAVA ASSIM</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>FALTOU <G>PARA CUIDAR</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a conta do prédio ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.35, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const num = c.a_guardado - 1.4, and = c.a_ande - 0.7, per = c.a_tempo - 1.1, nov = c.a_normal - 0.85, fol = c.a_folha - 0.8, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, num), q2 = w(num, and), q3 = w(and, per), q4 = w(per, nov), q5 = w(nov, fol), q6 = w(fol, des), q0 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const elv = c.a_ande + 0.9;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_balancete, s: 1.0, e: ease.inOut }, { t: c.a_guardado, s: 1.02, e: ease.inOut }, { t: c.a_devendo, s: 1.0, e: ease.inOut }, { t: c.a_gasto, s: 1.02, e: ease.inOut }, { t: c.a_ande, s: 1.0, e: ease.inOut }, { t: c.a_lampada, s: 1.02, e: ease.inOut }, { t: c.a_goteira, s: 1.0, e: ease.inOut }, { t: c.a_tempo, s: 1.02, e: ease.inOut }, { t: c.a_normal, s: 1.0, e: ease.inOut }, { t: c.a_mesmo, s: 1.02, e: ease.inOut }, { t: c.a_folha, s: 1.0, e: ease.inOut }, { t: c.d_idade, s: 1.02, e: ease.inOut }, { t: c.d_conserto, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><rect x={250} y={206} width={580} height={540} rx={18} {...LJ} stroke={on(c.a_balancete)} strokeWidth={16} fill={ESC} /><Tt x={540} y={300} s={68} cor={on(c.a_balancete)}>balancete</Tt><path d="M300 336 H780" {...LJ} stroke={C.muted} strokeWidth={9} />{[0, 1, 2].map((i) => <g key={i} opacity={prog(t, c.a_balancete + 1.4 + i * 0.3, 0.3)}><path d={`M310 ${430 + i * 116} H560`} {...LJ} stroke={C.muted} strokeWidth={16} /><rect x={630} y={392 + i * 116} width={150} height={74} rx={12} {...LJ} stroke={A.hex} strokeWidth={12} /></g>)}</g> : null}
          {q2 > 0.01 ? <g opacity={q2}>{([["na reserva", c.a_guardado], ["devendo", c.a_devendo], ["em conserto", c.a_gasto]] as [string, number][]).map(([a, k], i) => <g key={a} transform={`translate(0 ${206 + i * 184})`} opacity={0.3 + 0.7 * li(k)}><rect x={130} y={0} width={820} height={158} rx={18} {...LJ} stroke={on(k)} strokeWidth={14} fill={ESC} /><g transform="translate(236 79)" {...LJ} stroke={on(k)} strokeWidth={12}>{i === 0 ? <path d="M-52 26 Q-60 -36 0 -38 Q58 -36 54 14 Q48 44 10 44 H-30 Z M-14 -38 V-54 H22 V-36 M54 -4 H70" /> : i === 1 ? <path d="M-44 50 V-46 H44 V50 Z M-20 -22 H20 M-20 6 H20 M-10 50 V30 H10 V50" /> : <path d="M-46 46 L18 -18 M10 -52 A34 34 0 1 0 52 -10 L26 -4 L6 -24 Z" />}</g><Tt x={590} y={100} s={68} cor={on(k)}>{a}</Tt></g>)}</g> : null}
          {q3 > 0.01 ? <g opacity={q3}>{([["elevador", elv], ["lâmpada", c.a_lampada], ["goteira", c.a_goteira]] as [string, number][]).map(([a, k], i) => <g key={a} transform={`translate(${240 + i * 300} 0)`} opacity={0.3 + 0.7 * li(k)}><rect x={-128} y={220} width={256} height={400} rx={14} {...LJ} stroke={al(k)} strokeWidth={14} fill={ESC} />{i === 0 ? <g {...LJ} stroke={al(k)} strokeWidth={12}><rect x={-70} y={290} width={140} height={260} /><path d="M0 290 V550 M-40 380 L40 460 M40 380 L-40 460" /></g> : i === 1 ? <g {...LJ} stroke={al(k)} strokeWidth={12}><path d="M0 220 V320 M-26 320 H26 V356 H-26 Z M-26 356 Q-76 396 -62 448 Q-48 496 0 496 Q48 496 62 448 Q76 396 26 356" /><path d="M-22 430 L0 404 L6 440 L26 418" strokeWidth={9} /></g> : <g {...LJ} stroke={al(k)} strokeWidth={12}><path d="M-100 300 H100" /><path d={`M0 ${330 + 150 * ((t * 1.1) % 1)} c-24 32 -20 50 0 50 c20 0 24 -18 0 -50 Z`} fill={C.warn} fillOpacity={0.4} /><path d="M-76 580 Q0 552 76 580" /></g>}<Tt x={0} y={700} s={56} cor={al(k)}>{a}</Tt></g>)}</g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Gt x={300} y={744} s={1.16} k={on(c.a_tempo)} /><Gt x={780} y={744} s={1.16} k={C.text} /><Bla x={470} y={300} w={680} k={on(c.a_tempo)} b={-140} /><Tt x={470} y={320} s={60} cor={on(c.a_tempo)}>há quanto tempo?</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}>{[0, 1].map((i) => { const k = i ? c.a_mesmo : c.a_normal, o = li(k), f = i ? C.warn : A.hex; const n = i ? Math.floor(12 * prog(t, c.a_mesmo - 0.1, 1.2, ease.linear)) : 1; return <g key={i} transform={`translate(${300 + i * 480} 0)`} opacity={0.3 + 0.7 * o}><rect x={-190} y={210} width={380} height={420} rx={18} {...LJ} stroke={o > 0.5 ? f : C.text} strokeWidth={15} fill={ESC} /><path d="M-190 290 H190" {...LJ} stroke={o > 0.5 ? f : C.text} strokeWidth={12} />{Array.from({ length: 12 }, (_, j) => <rect key={j} x={-158 + (j % 4) * 84} y={326 + Math.floor(j / 4) * 96} width={62} height={70} rx={8} {...LJ} stroke={n > j ? f : C.muted} strokeWidth={9} fill={n > j ? f : "none"} fillOpacity={0.4} />)}<Tt x={0} y={722} s={60} cor={o > 0.5 ? f : C.text}>{i ? "há um ano" : "é novo"}</Tt></g>; })}</g> : null}
          {q6 > 0.01 ? <g opacity={q6}><g {...LJ} stroke={on(c.a_folha)} strokeWidth={16}><rect x={180} y={220} width={380} height={500} rx={16} fill={ESC} />{[0, 1, 2, 3].map((i) => <g key={i}><path d={`M230 ${316 + i * 104} l22 24 l40 -48`} strokeWidth={14} opacity={prog(t, fol + 0.3 + i * 0.25, 0.25)} /><path d={`M330 ${316 + i * 104} H510`} stroke={C.muted} strokeWidth={14} /></g>)}</g><path d="M604 480 H700 m-34 -34 l34 34 l-34 34" {...LJ} stroke={on(c.a_folha + 0.5)} strokeWidth={17} /><Gt x={850} y={720} s={1.24} k={on(c.a_folha + 0.5)} /></g> : null}
          {q0 > 0.01 ? <g opacity={q0}><path d="M110 744 H970" {...LJ} stroke={C.muted} strokeWidth={13} /><Tor x={330} y={744} s={1.14} k={li(c.d_conserto) > 0.5 ? C.warn : on(c.d_idade)} />{li(c.d_conserto) > 0.3 ? <path d="M300 300 l34 60 l-44 56 l40 70 l-26 60" {...LJ} stroke={C.warn} strokeWidth={14} /> : null}<g opacity={0.3 + 0.7 * li(c.d_conserto)}><rect x={560} y={270} width={370} height={400} rx={18} {...LJ} stroke={al(c.d_conserto)} strokeWidth={15} fill={ESC} />{[0, 1, 2].map((i) => <g key={i}><rect x={604} y={320 + i * 110} width={62} height={62} rx={10} {...LJ} stroke={al(c.d_conserto)} strokeWidth={12} /><path d={`M706 ${351 + i * 110} H884`} {...LJ} stroke={C.muted} strokeWidth={15} /></g>)}</g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, num - 0.12, 0.2))} size={56}>PEÇA A CONTA <G>DO PRÉDIO</G></TituloFolha>
      <TituloFolha p={prog(t, num + 0.13, 0.3) * (1 - prog(t, and - 0.12, 0.2))} size={56}>PROCURE <G>TRÊS NÚMEROS</G></TituloFolha>
      <TituloFolha p={prog(t, and + 0.13, 0.3) * (1 - prog(t, per - 0.12, 0.2))} size={56}>ANDE <G>PELO PRÉDIO</G></TituloFolha>
      <TituloFolha p={prog(t, per + 0.13, 0.3) * (1 - prog(t, nov - 0.12, 0.2))} size={56}>PERGUNTE <G>O TEMPO</G></TituloFolha>
      <TituloFolha p={prog(t, nov + 0.13, 0.3) * (1 - prog(t, fol - 0.12, 0.2))} size={56}>NOVO OU <G>ANTIGO?</G></TituloFolha>
      <TituloFolha p={prog(t, fol + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={56}>ANOTE E <G>MOSTRE</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>O QUE ENVELHECE <G>É ADIAR</G></TituloFolha>
    </div>
  );
};
