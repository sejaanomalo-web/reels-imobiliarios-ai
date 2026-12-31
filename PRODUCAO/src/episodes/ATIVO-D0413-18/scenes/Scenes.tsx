import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0413-18 — "A rua que ganhou carpete" (grade 13/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: rua em perspectiva ganhando xadrez; vitrines de Natal; trecho visto de cima; convite; corte com carpete e asfalto.
 * Folha 2 (mergulho): sala com tapete, quadro e cortina; o que pode estar embaixo; licença; três lugares; desde quando; foto; antes do anúncio; tapete enrolado.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const pv = (u: number, v: number): [number, number] => { const q = 1 + 2.2 * v; return [540 + (u * 390) / q, 200 + 540 / q]; };
const qd = (u: number, v: number, du: number, dv: number) => [pv(u, v), pv(u + du, v), pv(u + du, v + dv), pv(u, v + dv)].map((p) => p.map((n) => n.toFixed(1)).join(",")).join(" ");
/** Rua em perspectiva com prédios (y 200–740): `p` 0–1 carpete estendido. */
export const Ruc: React.FC<{ p: number }> = ({ p }) => <g><g {...LJ} stroke={C.text} strokeWidth={13}><path d="M112 740 V214 L418 326 V369 L150 740 Z M968 740 V214 L662 326 V369 L930 740 Z" fill={ESC} /><path d="M112 400 L418 344 M968 400 L662 344 M212 250 V626 M310 288 V500 M868 250 V626 M770 288 V500" strokeWidth={8} stroke={C.muted} /></g><polygon points={qd(-1, 0, 2, 1)} fill={ESC} stroke={C.text} strokeWidth={12} strokeLinejoin="round" />{Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, k) => (p * 8 > r ? <polygon key={`${r}-${k}`} points={qd(-1 + k * 0.25, r / 8, 0.25, 1 / 8)} fill={(r + k) % 2 ? A.hex : C.text} stroke={ESC} strokeWidth={3} /> : null)))}</g>;
/** Pessoa (base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><circle cy={-226} r={42} fill={ESC} /><path d="M-70 0 V-96 Q-70 -156 0 -156 Q70 -156 70 -96 V0 Z" fill={ESC} /></g>;
/** Balão (centro em 0, `w` × 110). */
const Bla: React.FC<{ x: number; y: number; w: number; k: string; b: number }> = ({ x, y, w, k, b }) => <path transform={`translate(${x} ${y})`} d={`M${-w / 2} -55 H${w / 2} V55 H${b + 30} L${b} 104 L${b - 16} 55 H${-w / 2} Z`} {...LJ} stroke={k} strokeWidth={13} fill={ESC} />;
/** Quadro (centro em 0, 220 × 170). */
const Qua: React.FC<{ x: number; y: number; s?: number; r?: number; k: string }> = ({ x, y, s = 1, r = 0, k }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><rect x={-110} y={-85} width={220} height={170} fill={ESC} /><path d="M-80 54 L-26 -16 L14 30 L44 -4 L80 54" strokeWidth={11} /><circle cx={50} cy={-44} r={14} strokeWidth={9} /></g>;
/** Janela com cortina (centro em 0, 260 × 420): `o` 0–1 aberta. */
const Cor: React.FC<{ x: number; y: number; s?: number; o: number; k: string }> = ({ x, y, s = 1, o, k }) => { const l = 130 - 84 * o; return <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ}><rect x={-96} y={-150} width={192} height={230} stroke={C.muted} strokeWidth={12} fill={ESC} /><path d="M0 -150 V80 M-96 -36 H96" stroke={C.muted} strokeWidth={9} /><g stroke={k} strokeWidth={13}><path d="M-160 -200 H160" strokeWidth={17} />{[-1, 1].map((q) => <g key={q}><rect x={q < 0 ? -140 : 140 - l} y={-196} width={l} height={400} fill={ESC} />{[1, 2, 3].map((i) => <path key={i} d={`M${q < 0 ? -140 + (l * i) / 4 : 140 - l + (l * i) / 4} -190 V198`} strokeWidth={7} />)}</g>)}</g></g>; };

/* ------------------------------------------------ 1 · a rua ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.75;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const nat = seg("natal") - 0.05, tre = c.t_asfalto - 1.4, con = seg("convite") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q0 = w(-0.5, nat), q1 = w(nat, tre), q2 = w(tre, con), q3 = w(con, vir), q4 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const col = Math.floor(prog(t, c.t_xadrez - 0.5, 1.1, ease.linear) * 10);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_rua, s: 1.0, e: ease.inOut }, { t: c.h_carpete, s: 1.02, e: ease.inOut }, { t: c.t_natal, s: 1.0, e: ease.inOut }, { t: c.t_asfalto, s: 1.02, e: ease.inOut }, { t: c.t_xadrez, s: 1.0, e: ease.inOut }, { t: c.p_ilustre, s: 1.02, e: ease.inOut }, { t: c.v_carpete, s: 1.0, e: ease.inOut }, { t: c.v_asfalto, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q0 > 0.01 ? <g opacity={q0}><Ruc p={prog(t, c.h_carpete - 1.0, 1.2, ease.linear)} /></g> : null}
            {q1 > 0.01 ? <g opacity={q1}><g {...LJ} stroke={C.text} strokeWidth={15}><path d="M110 740 H970" stroke={C.muted} />{[0, 1].map((i) => <g key={i} transform={`translate(${290 + i * 500} 0)`}><rect x={-190} y={330} width={380} height={410} fill={ESC} /><path d="M-210 330 L-180 250 H180 L210 330 Z" fill={ESC} /><rect x={-150} y={400} width={180} height={220} strokeWidth={11} /><rect x={66} y={420} width={90} height={320} strokeWidth={11} /></g>)}</g><g opacity={li(c.t_natal)}><polyline points={Array.from({ length: 41 }, (_, i) => `${140 + i * 20},${196 + 30 * Math.abs(Math.sin((i / 40) * Math.PI * 2.5))}`).join(" ")} {...LJ} stroke={C.muted} strokeWidth={8} />{Array.from({ length: 11 }, (_, i) => <circle key={i} cx={140 + i * 80} cy={200 + 30 * Math.abs(Math.sin((i / 10) * Math.PI * 2.5))} r={13} fill={(i + Math.floor(t * 3)) % 2 ? A.hex : C.text} />)}</g><g opacity={li(c.t_natal + 1.0)}><Gt x={420} y={740} s={0.74} k={A.hex} /><Gt x={560} y={740} s={0.62} k={A.hex} /><Gt x={680} y={740} s={0.74} k={A.hex} /></g></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><g {...LJ} stroke={C.text} strokeWidth={15}><path d="M110 330 H970 M110 610 H970" /></g><g {...LJ} stroke={C.muted} strokeWidth={10}><path d="M130 470 H950" strokeDasharray="44 34" /></g>{Array.from({ length: 10 }, (_, k) => Array.from({ length: 4 }, (_, r) => (col > k ? <rect key={`${k}-${r}`} x={240 + k * 60} y={350 + r * 60} width={60} height={60} fill={(r + k) % 2 ? A.hex : C.text} stroke={ESC} strokeWidth={4} /> : null)))}<Tt x={540} y={270} s={62} cor={on(c.t_asfalto)}>vista de cima</Tt><g opacity={li(c.t_xadrez + 0.4)}><path d="M240 668 H840 M240 646 V690 M840 646 V690" {...LJ} stroke={A.hex} strokeWidth={12} /><Tt x={540} y={748} s={60} cor={A.hex}>só um trecho</Tt></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><g {...LJ} stroke={C.text} strokeWidth={16}><path d="M300 620 V744 M780 620 V744" /><rect x={130} y={220} width={820} height={400} rx={18} fill={ESC} stroke={on(c.p_ilustre)} /></g><Tt x={540} y={330} s={56} cor={C.text}>nosso visitante</Tt><Tt x={540} y={410} s={56} cor={on(c.p_ilustre)}>é tão ilustre, que</Tt><g opacity={li(c.p_ilustre + 0.7)}><Tt x={540} y={490} s={56} cor={A.hex}>acarpetamos</Tt><Tt x={540} y={570} s={56} cor={A.hex}>a rua</Tt></g></g> : null}
            {q4 > 0.01 ? <g opacity={q4}>{Array.from({ length: 12 }, (_, k) => <rect key={k} x={150 + k * 65} y={450} width={65} height={54} fill={k % 2 ? A.hex : C.text} stroke={ESC} strokeWidth={4} />)}<g {...LJ} stroke={al(c.v_asfalto)} strokeWidth={15}><rect x={150} y={516} width={780} height={150} fill={ESC} /><path d="M420 516 l-26 50 l34 44 l-20 56 M700 516 l22 60 l-30 90" strokeWidth={11} opacity={li(c.v_asfalto)} /></g><g {...LJ} stroke={on(c.v_carpete)} strokeWidth={15}><path d="M390 300 Q540 186 690 300 Q540 414 390 300 Z" fill={ESC} /><circle cx={540} cy={300} r={44} /></g><Tt x={540} y={746} s={60} cor={al(c.v_asfalto)}>asfalto</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>e na sua</Tt><Tt x={540} y={730} s={58} cor={C.text}>visita?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, nat - 0.12, 0.2))} size={56}>UMA RUA <G>COM CARPETE</G></TituloFolha>
      <TituloFolha p={prog(t, nat + 0.13, 0.3) * (1 - prog(t, tre - 0.12, 0.2))} size={56}>NATAL <G>NA AUGUSTA</G></TituloFolha>
      <TituloFolha p={prog(t, tre + 0.13, 0.3) * (1 - prog(t, con - 0.12, 0.2))} size={56}>UM TRECHO <G>EM XADREZ</G></TituloFolha>
      <TituloFolha p={prog(t, con + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>O CONVITE <G>DIZIA ASSIM</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>NINGUÉM VIU <G>O ASFALTO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · embaixo do tapete ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.35, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const sol = c.a_solto - 2.6, lic = c.a_licenca - 1.0, lev = c.a_levante - 1.0, atr = c.a_atras - 0.5, abr = c.a_abra - 0.4, per = c.a_pergunte - 1.7, fot = c.a_fotografe - 0.6, anu = c.a_anunciar - 0.75, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, sol), q2 = w(sol, lic), q3 = w(lic, lev), q4 = w(lev, atr), q5 = w(atr, abr), q6 = w(abr, per), q7 = w(per, fot), q8 = w(fot, anu), q9 = w(anu, des), q0 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const lv = prog(t, c.a_levante - 0.3, 0.6, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_quadro, s: 1.0, e: ease.inOut }, { t: c.a_cortina, s: 1.02, e: ease.inOut }, { t: c.a_solto, s: 1.0, e: ease.inOut }, { t: c.a_licenca, s: 1.02, e: ease.inOut }, { t: c.a_levante, s: 1.0, e: ease.inOut }, { t: c.a_atras, s: 1.02, e: ease.inOut }, { t: c.a_abra, s: 1.0, e: ease.inOut }, { t: c.a_pergunte, s: 1.02, e: ease.inOut }, { t: c.a_fotografe, s: 1.0, e: ease.inOut }, { t: c.a_anunciar, s: 1.02, e: ease.inOut }, { t: c.d_mudanca, s: 1.0, e: ease.inOut }, { t: c.d_tapete, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M130 220 V600 L110 740 M950 220 V600 L970 740 M130 600 H950" {...LJ} stroke={C.muted} strokeWidth={12} /><Qua x={330} y={370} s={1.1} k={on(c.a_quadro)} /><Cor x={740} y={410} s={0.9} o={0} k={on(c.a_cortina)} /><path d="M250 740 L330 640 H660 L740 740 Z M300 720 L352 656 M690 720 L640 656" {...LJ} stroke={on(c.a_igual + 0.5)} strokeWidth={14} fill={ESC} /></g> : null}
          {q2 > 0.01 ? <g opacity={q2}>{([["piso solto", c.a_solto], ["trinca", c.a_solto + 0.7], ["mancha", c.a_solto + 1.3]] as [string, number][]).map(([a, k], i) => <g key={a} transform={`translate(${240 + i * 300} 0)`} opacity={0.3 + 0.7 * li(k)}><rect x={-128} y={230} width={256} height={360} rx={14} {...LJ} stroke={al(k)} strokeWidth={14} fill={ESC} />{i === 0 ? <g {...LJ} stroke={al(k)} strokeWidth={12}><path d="M-90 300 H90 M-90 380 H90 M-90 540 H90" /><rect x={-70} y={418} width={140} height={62} transform="rotate(-12 0 450)" /></g> : i === 1 ? <path d="M-20 262 l34 70 l-52 60 l44 62 l-30 100" {...LJ} stroke={al(k)} strokeWidth={14} /> : <path d="M-70 400 Q-90 320 -20 320 Q30 280 66 340 Q104 400 60 450 Q40 520 -20 490 Q-76 480 -70 400 Z" {...LJ} stroke={al(k)} strokeWidth={13} fill={C.warn} fillOpacity={0.3} />}<Tt x={0} y={668} s={50} cor={al(k)}>{a}</Tt></g>)}</g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Gt x={300} y={740} s={1.16} k={on(c.a_licenca)} /><Gt x={780} y={740} s={1.16} k={C.text} /><Bla x={420} y={300} w={560} k={on(c.a_licenca)} b={-90} /><Tt x={420} y={320} s={60} cor={on(c.a_licenca)}>posso olhar?</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><g {...LJ} stroke={C.muted} strokeWidth={10}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M130 ${260 + i * 110} H950`} />)}{[0, 1, 2, 3].map((i) => <path key={`v${i}`} d={`M${i % 2 ? 420 : 300} ${260 + i * 110} v110 M${i % 2 ? 780 : 660} ${260 + i * 110} v110`} />)}</g><path d={`M250 310 H830 V${640 - 210 * lv} L${830 - 260 * lv} 640 H250 Z`} {...LJ} stroke={on(c.a_levante)} strokeWidth={16} fill={ESC} />{lv > 0.1 ? <path d={`M830 ${640 - 210 * lv} L${830 - 260 * lv} 640 L${830 - 250 * lv} ${640 - 220 * lv} Z`} {...LJ} stroke={A.hex} strokeWidth={14} fill={aa(0.35)} /> : null}<g opacity={li(c.a_levante + 0.5)}><path d="M700 600 l40 30 l-14 44 l46 30" {...LJ} stroke={C.warn} strokeWidth={14} /></g><path d="M290 350 H790 M290 600 H540" {...LJ} stroke={C.muted} strokeWidth={8} /></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M560 250 l-40 90 l62 80 l-50 90 l40 90 l-24 70" {...LJ} stroke={C.warn} strokeWidth={15} opacity={li(c.a_atras + 0.2)} /><circle cx={540} cy={226} r={13} fill={C.text} /><Qua x={540 - 190 * prog(t, c.a_atras - 0.3, 0.5)} y={450} s={1.7} r={-16 * prog(t, c.a_atras - 0.3, 0.5)} k={on(c.a_atras)} /></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><Cor x={540} y={470} s={1.24} o={prog(t, c.a_abra - 0.2, 0.7, ease.inOut)} k={on(c.a_abra)} /></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><Gt x={300} y={740} s={1.16} k={on(c.a_pergunte)} /><Gt x={780} y={740} s={1.16} k={C.text} /><Bla x={430} y={300} w={600} k={on(c.a_pergunte)} b={-100} /><Tt x={430} y={320} s={60} cor={on(c.a_pergunte)}>desde quando?</Tt></g> : null}
          {q8 > 0.01 ? <g opacity={q8}><g {...LJ} stroke={on(c.a_fotografe)} strokeWidth={17}><rect x={270} y={320} width={540} height={350} rx={34} fill={ESC} /><path d="M420 320 L462 250 H618 L660 320" fill={ESC} /><circle cx={540} cy={494} r={112} /><circle cx={540} cy={494} r={46} /><path d="M330 380 H382" /></g></g> : null}
          {q9 > 0.01 ? <g opacity={q9}><g {...LJ} stroke={on(c.a_anunciar)} strokeWidth={16}><rect x={140} y={250} width={300} height={360} rx={16} fill={ESC} /><path d="M206 430 l58 62 l114 -130" strokeWidth={24} /><path d="M486 430 H590 m-36 -36 l36 36 l-36 36" /></g><g {...LJ} stroke={C.text} strokeWidth={16}><rect x={640} y={250} width={300} height={360} rx={16} fill={ESC} /><path d="M690 500 L760 400 L810 460 L846 420 L892 500 Z" strokeWidth={12} /><circle cx={860} cy={336} r={24} strokeWidth={12} /></g><Tt x={290} y={704} s={62} cor={on(c.a_anunciar)}>confira</Tt><Tt x={790} y={704} s={62} cor={C.text}>fotografe</Tt></g> : null}
          {q0 > 0.01 ? <g opacity={q0}><path d="M110 740 H970" {...LJ} stroke={C.muted} strokeWidth={13} /><g {...LJ} stroke={on(c.d_mudanca)} strokeWidth={16}><rect x={480} y={350} width={300} height={320} fill={ESC} /><path d="M780 460 H880 L944 560 V670 H780 Z" fill={ESC} /><path d="M806 490 H866 L900 556 H806 Z" strokeWidth={11} /><circle cx={580} cy={684} r={46} fill={ESC} /><circle cx={850} cy={684} r={46} fill={ESC} /></g><g opacity={0.3 + 0.7 * li(c.d_tapete)} transform="translate(280 560) rotate(-20)" {...LJ} stroke={on(c.d_tapete)} strokeWidth={16}><rect x={-150} y={-52} width={300} height={104} rx={52} fill={ESC} /><path d="M118 0 a26 26 0 1 1 -26 -26 a40 40 0 0 1 36 44 M-90 -48 V48 M-20 -50 V50" strokeWidth={11} /></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, sol - 0.12, 0.2))} size={56}>NA SALA, <G>É IGUAL</G></TituloFolha>
      <TituloFolha p={prog(t, sol + 0.13, 0.3) * (1 - prog(t, lic - 0.12, 0.2))} size={56}>O QUE PODE <G>ESTAR EMBAIXO</G></TituloFolha>
      <TituloFolha p={prog(t, lic + 0.13, 0.3) * (1 - prog(t, lev - 0.12, 0.2))} size={56}>PRIMEIRO, <G>PEÇA LICENÇA</G></TituloFolha>
      <TituloFolha p={prog(t, lev + 0.13, 0.3) * (1 - prog(t, atr - 0.12, 0.2))} size={56}>1 · A PONTA <G>DO TAPETE</G></TituloFolha>
      <TituloFolha p={prog(t, atr + 0.13, 0.3) * (1 - prog(t, abr - 0.12, 0.2))} size={56}>2 · ATRÁS <G>DO QUADRO</G></TituloFolha>
      <TituloFolha p={prog(t, abr + 0.13, 0.3) * (1 - prog(t, per - 0.12, 0.2))} size={56}>3 · A CORTINA <G>INTEIRA</G></TituloFolha>
      <TituloFolha p={prog(t, per + 0.13, 0.3) * (1 - prog(t, fot - 0.12, 0.2))} size={56}>ACHOU? <G>PERGUNTE</G></TituloFolha>
      <TituloFolha p={prog(t, fot + 0.13, 0.3) * (1 - prog(t, anu - 0.12, 0.2))} size={56}>FOTOGRAFE <G>E CONTE</G></TituloFolha>
      <TituloFolha p={prog(t, anu + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={56}>CONFIRA ANTES <G>DAS FOTOS</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>UM DIA, <G>O TAPETE SAI</G></TituloFolha>
    </div>
  );
};
