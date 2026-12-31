import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0416-18 — "Trinta casas, uma fachada" (grade 16/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a curva vista de cima, frente lisa e fundos recortados; 1767 e as colunas; o pedaço comprado; rua × vida.
 * Folha 2 (mergulho): volta no prédio; pintura e mancha; lixo e motores; janela da área; corredor até o muro; foto com data; síndico; conte ao cliente; fachada e fundos.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const PT = (r: number, g: number): string => `${540 + r * Math.sin((g * Math.PI) / 180)} ${700 - r * Math.cos((g * Math.PI) / 180)}`;
const PRO = [452, 404, 470, 420, 392, 462, 410, 446, 398, 458];
/** Curva de casas vista de cima: `a` frente 0–1, `b` fundos 0–1, `u` casa acesa. */
export const Crs: React.FC<{ a: number; b: number; u?: number }> = ({ a, b, u = -1 }) => <g {...LJ} stroke={C.text} strokeWidth={13}>{PRO.map((r, i) => { const g0 = -66 + i * 13.2, g1 = g0 + 13.2; return <path key={i} d={`M${PT(300, g0)} L${PT(r, g0)} A${r} ${r} 0 0 1 ${PT(r, g1)} L${PT(300, g1)}`} stroke={b > 0.5 ? A.hex : C.text} fill={i === u ? aa(0.4) : aa(0.12 * b)} />; })}<path d={`M${PT(300, -66)} A300 300 0 0 1 ${PT(300, 66)}`} stroke={a > 0.5 ? A.hex : C.text} strokeWidth={24} strokeDasharray="720" strokeDashoffset={720 * (1 - Math.max(0.001, a))} /></g>;
/** Pessoa (base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><circle cy={-226} r={42} fill={ESC} /><path d="M-70 0 V-96 Q-70 -156 0 -156 Q70 -156 70 -96 V0 Z" fill={ESC} /></g>;
/** Balão (centro em 0, `w` × 110). */
const Bla: React.FC<{ x: number; y: number; w: number; k: string; b: number }> = ({ x, y, w, k, b }) => <path transform={`translate(${x} ${y})`} d={`M${-w / 2} -55 H${w / 2} V55 H${b + 30} L${b} 104 L${b - 16} 55 H${-w / 2} Z`} {...LJ} stroke={k} strokeWidth={13} fill={ESC} />;
/** Frente com colunas (base em 0, 5 vãos de 160): `p` colunas acesas 0–1, `u` vão aceso. */
const Fre: React.FC<{ x: number; y: number; s?: number; k: string; p?: number; u?: number }> = ({ x, y, s = 1, k, p = 0, u = -1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{u >= 0 ? <rect x={-400 + u * 160} y={-330} width={160} height={330} fill={aa(0.35)} /> : null}<g {...LJ} stroke={k} strokeWidth={13}><path d="M-410 0 H410 M-410 -330 H410 V-290 H-410 Z M-410 -110 H410" />{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M${-350 + i * 160} 0 V-76 H${-290 + i * 160} V0 M${-346 + i * 160} -250 H${-294 + i * 160} V-160 H${-346 + i * 160} Z`} strokeWidth={9} />)}{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${-400 + i * 80} -290 V-110`} stroke={p > i / 11 ? A.hex : k} strokeWidth={15} />)}</g></g>;

/* ------------------------------------------------ 1 · a frente única ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.75;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const bat = seg("bath") - 0.05, ped = seg("pedaco") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q0 = w(-0.5, bat), q1 = w(bat, ped), q2 = w(ped, vir), q3 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_casas, s: 1.0, e: ease.inOut }, { t: c.h_volta, s: 1.02, e: ease.inOut }, { t: c.t_bath, s: 1.0, e: ease.inOut }, { t: c.t_curva, s: 1.02, e: ease.inOut }, { t: c.t_colunas, s: 1.0, e: ease.inOut }, { t: c.p_pedaco, s: 1.02, e: ease.inOut }, { t: c.p_atras, s: 1.0, e: ease.inOut }, { t: c.v_rua, s: 1.02, e: ease.inOut }, { t: c.v_fundos, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q0 > 0.01 ? <g opacity={q0}><Crs a={prog(t, c.h_casas - 0.5, 0.9)} b={li(c.h_volta)} /><Tt x={540} y={690} s={84} cor={li(c.h_volta) > 0.5 ? C.text : A.hex}>30 casas</Tt></g> : null}
            {q1 > 0.01 ? <g opacity={q1}><Tt x={540} y={290} s={96} cor={on(c.t_bath + 1.5)}>1767</Tt><Fre x={540} y={700} k={C.text} p={prog(t, c.t_colunas - 0.5, 0.7, ease.linear)} /></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Fre x={540} y={740} s={0.96} k={C.text} u={li(c.p_pedaco) > 0.5 ? 2 : -1} /><g opacity={li(c.p_atras)} {...LJ} stroke={A.hex} strokeWidth={14}><path d="M464 420 V300 L540 220 L616 300 V420" fill={ESC} /><rect x={510} y={320} width={60} height={70} /></g><g opacity={0.8 * li(c.p_atras + 0.6)} {...LJ} stroke={C.muted} strokeWidth={12}><path d="M156 420 V340 H300 V420 M316 420 V270 H380 V330 H452 V420 M628 420 V350 H700 V250 H764 V420 M780 420 V330 L850 290 L920 330 V420" /></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><path d="M540 220 V750" {...LJ} stroke={C.muted} strokeWidth={9} strokeDasharray="24 22" /><g {...LJ} stroke={on(c.v_rua)} strokeWidth={15}><path d="M150 610 V290 H460 V610 Z M150 350 H460 M200 350 V610 M260 350 V610 M350 350 V610 M410 350 V610" /></g><Tt x={305} y={706} s={66} cor={on(c.v_rua)}>rua</Tt><g opacity={0.35 + 0.65 * li(c.v_fundos)}><g {...LJ} stroke={on(c.v_fundos)} strokeWidth={15}><path d="M620 610 V330 H740 V270 H840 V400 H930 V610 Z M740 330 V610" /><path d="M640 450 H720 M654 450 V510 H682 V450 M692 450 V494 H714 V450" strokeWidth={10} /><rect x={770} y={330} width={44} height={56} strokeWidth={10} /><path d="M860 400 V340" strokeWidth={18} /></g><Tt x={775} y={706} s={66} cor={on(c.v_fundos)}>fundos</Tt></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>agora,</Tt><Tt x={540} y={730} s={58} cor={C.text}>dê a volta</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, bat - 0.12, 0.2))} size={56}>TRINTA CASAS, <G>UMA FACHADA</G></TituloFolha>
      <TituloFolha p={prog(t, bat + 0.13, 0.3) * (1 - prog(t, ped - 0.12, 0.2))} size={56}>BATH, <G>INGLATERRA</G></TituloFolha>
      <TituloFolha p={prog(t, ped + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>CADA UM COMPRAVA <G>UM PEDAÇO</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>FRENTE <G>E FUNDOS</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a volta ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.35, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const pin = c.a_pintura - 0.6, lix = c.a_lixo - 1.2, jan = c.a_janela - 1.5, cor = c.a_corredor - 1.5, fot = c.a_fotografe - 0.4, sin = c.a_sindico - 1.4, con = c.a_conte - 0.5, end = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, pin), q2 = w(pin, lix), q3 = w(lix, jan), q4 = w(jan, cor), q5 = w(cor, fot), q6 = w(fot, sin), q7 = w(sin, con), q8 = w(con, end), q0 = prog(t, end, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_volta, s: 1.0, e: ease.inOut }, { t: c.a_fundos, s: 1.02, e: ease.inOut }, { t: c.a_pintura, s: 1.0, e: ease.inOut }, { t: c.a_mancha, s: 1.02, e: ease.inOut }, { t: c.a_lixo, s: 1.0, e: ease.inOut }, { t: c.a_motores, s: 1.02, e: ease.inOut }, { t: c.a_janela, s: 1.0, e: ease.inOut }, { t: c.a_corredor, s: 1.02, e: ease.inOut }, { t: c.a_fotografe, s: 1.0, e: ease.inOut }, { t: c.a_sindico, s: 1.02, e: ease.inOut }, { t: c.a_conte, s: 1.0, e: ease.inOut }, { t: c.d_fachada, s: 1.02, e: ease.inOut }, { t: c.d_morador, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><rect x={330} y={330} width={420} height={280} {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} /><path d="M330 330 H750" {...LJ} stroke={on(c.a_fundos)} strokeWidth={26} /><Tt x={540} y={496} s={62} cor={C.text}>prédio</Tt><path d="M540 700 H230 V240 H500 m-32 -32 l32 32 l-32 32" {...LJ} stroke={A.hex} strokeWidth={16} strokeDasharray="1300" strokeDashoffset={1300 * (1 - prog(t, c.a_volta - 0.6, 1.2))} /><circle cx={540} cy={700} r={22} fill={A.hex} /><Tt x={690} y={716} s={56} cor={C.muted}>frente</Tt><Tt x={670} y={262} s={60} cor={on(c.a_fundos)}>fundos</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}>{[0, 1].map((i) => <g key={i} transform={`translate(${130 + i * 430} 220)`}><rect width={390} height={430} {...LJ} stroke={i ? on(c.a_pintura) : C.text} strokeWidth={16} fill={i ? "none" : aa(0.16)} /><path d="M70 80 H150 V170 H70 Z M240 80 H320 V170 H240 Z M70 260 H150 V350 H70 Z M240 260 H320 V350 H240 Z" {...LJ} stroke={i ? on(c.a_pintura) : C.text} strokeWidth={11} /><Tt x={195} y={510} s={60} cor={i ? on(c.a_pintura) : C.muted}>{i ? "fundos" : "frente"}</Tt></g>)}<g opacity={li(c.a_mancha)}><path d="M800 440 q40 -30 70 6 q50 10 30 60 q10 60 -50 60 q-60 20 -70 -40 q-20 -60 20 -86 Z" fill={C.warn} fillOpacity={0.5} stroke={C.warn} strokeWidth={9} /></g><g opacity={li(c.a_mancha + 0.8)}><path d="M740 236 V640" {...LJ} stroke={C.warn} strokeWidth={16} /><path d="M716 400 H764 V446 H716 Z" {...LJ} stroke={C.warn} strokeWidth={12} fill={ESC} /></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><g {...LJ} stroke={on(c.a_lixo)} strokeWidth={15}>{[0, 1].map((i) => <path key={i} d={`M${150 + i * 180} 420 H${290 + i * 180} L${276 + i * 180} 660 H${164 + i * 180} Z M${136 + i * 180} 420 H${304 + i * 180} M${196 + i * 180} 420 V384 H${244 + i * 180} V420`} fill={ESC} />)}</g><Tt x={310} y={746} s={62} cor={on(c.a_lixo)}>lixo</Tt><g opacity={0.35 + 0.65 * li(c.a_motores)}><g {...LJ} stroke={on(c.a_motores)} strokeWidth={15}>{[0, 1].map((i) => <g key={i} transform={`translate(0 ${i * 210})`}><rect x={600} y={250} width={330} height={184} rx={12} fill={ESC} /><circle cx={704} cy={342} r={62} /><path d={`M704 342 L${704 + 50 * Math.cos(t * 7 + i)} ${342 + 50 * Math.sin(t * 7 + i)} M704 342 L${704 - 50 * Math.cos(t * 7 + i)} ${342 - 50 * Math.sin(t * 7 + i)} M810 300 H890 M810 342 H890 M810 384 H890`} strokeWidth={11} /></g>)}</g><Tt x={765} y={746} s={62} cor={on(c.a_motores)}>motores</Tt></g></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><g {...LJ} stroke={C.text} strokeWidth={17}><path d="M150 220 H420 V750 M150 220 V750" /><rect x={420} y={280} width={24} height={170} stroke={on(c.a_janela)} fill={li(c.a_janela) > 0.5 ? A.hex : ESC} /></g><Gt x={290} y={560} s={0.9} k={C.text} /><path d="M190 560 H420" {...LJ} stroke={C.text} strokeWidth={13} /><g opacity={li(c.a_janela + 1.3)}><path d="M460 366 L880 700 M460 366 L620 700" {...LJ} stroke={A.hex} strokeWidth={11} strokeDasharray="26 20" /><path d="M590 700 H910" {...LJ} stroke={A.hex} strokeWidth={26} /><Tt x={760} y={330} s={60} cor={A.hex}>o que tem</Tt><Tt x={760} y={400} s={60} cor={A.hex}>embaixo?</Tt></g></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M180 210 H900 V750 H180 Z" {...LJ} stroke={C.text} strokeWidth={15} /><path d="M400 330 H820 V670 H400 Z" {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} /><Tt x={610} y={522} s={66} cor={C.text}>casa</Tt><path d="M290 740 V260 m-36 36 l36 -36 l36 36" {...LJ} stroke={on(c.a_corredor)} strokeWidth={19} strokeDasharray="700" strokeDashoffset={700 * (1 - prog(t, c.a_corredor - 0.5, 1.1))} /><path d="M180 210 H900" {...LJ} stroke={on(c.a_corredor + 0.7)} strokeWidth={28} /><Tt x={640} y={284} s={54} cor={on(c.a_corredor + 0.7)}>muro</Tt></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><g {...LJ} stroke={on(c.a_fotografe)} strokeWidth={17}><rect x={220} y={210} width={640} height={530} rx={14} fill={ESC} /><rect x={266} y={256} width={548} height={340} /></g><g {...LJ} stroke={C.text} strokeWidth={13}><path d="M350 596 V400 H480 V340 H620 V460 H730 V596 M400 450 H440 V500 H400 Z M530 390 H570 V440 H530 Z" /></g><g opacity={0.2 + 0.8 * li(c.a_fotografe + 0.8)}><Tt x={540} y={692} s={66} cor={A.hex}>16/04</Tt></g></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><Gt x={300} y={744} s={1.16} k={C.text} /><Gt x={790} y={744} s={1.16} k={on(c.a_sindico)} /><Bla x={400} y={286} w={530} k={A.hex} b={-90} /><Tt x={400} y={306} s={56} cor={A.hex}>já tem data?</Tt><Tt x={790} y={392} s={56} cor={on(c.a_sindico)}>síndico</Tt></g> : null}
          {q8 > 0.01 ? <g opacity={q8}>{[0, 1].map((i) => <g key={i} transform={`translate(${130 + i * 310} ${240 + i * 40}) rotate(${i ? 6 : -4})`}><rect width={280} height={330} rx={12} {...LJ} stroke={i ? on(c.a_conte) : C.text} strokeWidth={14} fill={ESC} /><path d={i ? "M50 220 V120 H120 V80 H200 V150 H236 V220" : "M50 220 V80 H230 V220 M95 80 V220 M140 80 V220 M185 80 V220"} {...LJ} stroke={i ? on(c.a_conte) : C.text} strokeWidth={11} /><Tt x={140} y={296} s={50} cor={i ? on(c.a_conte) : C.text}>{i ? "fundos" : "frente"}</Tt></g>)}<Gt x={856} y={744} s={1.2} k={on(c.a_conte + 1.0)} /></g> : null}
          {q0 > 0.01 ? <g opacity={q0}><path d="M540 220 V750" {...LJ} stroke={C.muted} strokeWidth={9} strokeDasharray="24 22" /><g opacity={0.4 + 0.6 * li(c.d_fachada)}><g {...LJ} stroke={on(c.d_fachada)} strokeWidth={15}><path d="M150 610 V250 H460 V610 Z M150 310 H460 M210 310 V610 M400 310 V610 M262 610 V470 H348 V610" /></g><Tt x={305} y={716} s={66} cor={on(c.d_fachada)}>visita</Tt></g><g opacity={0.35 + 0.65 * li(c.d_morador)}><g {...LJ} stroke={on(c.d_morador)} strokeWidth={15}><path d="M620 610 V330 H740 V250 H930 V610 Z M740 330 V610" /></g><Gt x={836} y={610} s={0.86} k={on(c.d_morador)} /><Tt x={775} y={716} s={66} cor={on(c.d_morador)}>morador</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, pin - 0.12, 0.2))} size={56}>DÊ <G>A VOLTA</G></TituloFolha>
      <TituloFolha p={prog(t, pin + 0.13, 0.3) * (1 - prog(t, lix - 0.12, 0.2))} size={56}>A PINTURA É <G>A MESMA?</G></TituloFolha>
      <TituloFolha p={prog(t, lix + 0.13, 0.3) * (1 - prog(t, jan - 0.12, 0.2))} size={56}>ONDE FICA <G>O BARULHO</G></TituloFolha>
      <TituloFolha p={prog(t, jan + 0.13, 0.3) * (1 - prog(t, cor - 0.12, 0.2))} size={56}>OLHE <G>PARA BAIXO</G></TituloFolha>
      <TituloFolha p={prog(t, cor + 0.13, 0.3) * (1 - prog(t, fot - 0.12, 0.2))} size={56}>CASA? VÁ ATÉ <G>O MURO</G></TituloFolha>
      <TituloFolha p={prog(t, fot + 0.13, 0.3) * (1 - prog(t, sin - 0.12, 0.2))} size={56}>FOTO <G>COM DATA</G></TituloFolha>
      <TituloFolha p={prog(t, sin + 0.13, 0.3) * (1 - prog(t, con - 0.12, 0.2))} size={56}>PERGUNTE <G>AO SÍNDICO</G></TituloFolha>
      <TituloFolha p={prog(t, con + 0.13, 0.3) * (1 - prog(t, end - 0.12, 0.2))} size={56}>CONTE <G>ANTES</G></TituloFolha>
      <TituloFolha p={prog(t, end + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>QUEM RECEBE <G>QUEM</G></TituloFolha>
    </div>
  );
};
