import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0326-15 — "O degrau que derrubava todo mundo" (grade 26/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Pessoa sobe e tropeça → câmera parada e três pessoas no mesmo degrau → diferença de pouco mais de um centímetro → pé que decora a altura e erra → fita métrica em cada degrau → primeiro e último → aviso ao cliente → corrimão → luz com dois interruptores → pé inteiro no degrau → criança e idoso → preço do ajuste → escada lisa.
 * Cena desenhada, sem imagem do vídeo original; medidas ilustrativas. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Escada: canto de baixo em (x, y), `n` degraus de dx × dy; o degrau `b` sobe `e` a mais. */
type Q = { x: number; y: number; n: number; dx: number; dy: number; b: number; e: number };
const topo = (q: Q, i: number) => q.y - (Math.max(-1, Math.min(q.n - 1, i)) + 1) * q.dy - (i >= q.b ? q.e : 0);
/** Desenho da escada: `k` linha; `kb` cor do degrau diferente (0–1 em `pb`). */
export const Esc: React.FC<{ q: Q; k: string; kb?: string; pb?: number; w?: number }> = ({ q, k, kb = VIVA, pb = 0, w = 15 }) => { let d = `M${q.x - 50} ${q.y} H${q.x}`; for (let i = 0; i < q.n; i++) d += ` V${topo(q, i)} H${q.x + (i + 1) * q.dx}`; d += ` V${q.y}`; return <g {...L} strokeWidth={w}><path d={d} stroke={k} />{pb > 0.02 && q.b < q.n ? <path d={`M${q.x + q.b * q.dx} ${topo(q, q.b - 1)} V${topo(q, q.b)} H${q.x + (q.b + 1) * q.dx}`} stroke={kb} strokeWidth={w + 9} opacity={pb} /> : null}</g>; };
/** Pessoa subindo a escada: `u` degrau atual (contínuo); tropeça no degrau `b` se `cai`. */
const Sob: React.FC<{ q: Q; u: number; t: number; s: number; tom?: "luz" | "cinza" | "verde"; cai?: boolean }> = ({ q, u, t, s, tom = "luz", cai = true }) => { const i = Math.floor(u), f = u - i, z = f > 0.55 ? (f - 0.55) / 0.45 : 0, y = topo(q, i) + (topo(q, i + 1) - topo(q, i)) * z, x = q.x + (u + 0.5) * q.dx, g = cai ? Math.max(0, 1 - Math.abs(u - q.b - 0.05) / 0.6) : 0; return <g transform={`rotate(${30 * g} ${x} ${y})`}><Figura t={t} x={x} y={y - 6} s={s} pose={g > 0.25 ? "bracosAbertos" : u > 0.02 && u < q.n - 1.05 ? "subindo" : "pe"} fase={u * 0.5} tom={tom} /></g>; };
/** Sapato (sola em 0, ~124 × 66). */
const Sap: React.FC<{ x: number; y: number; s?: number; r?: number; k: string }> = ({ x, y, s = 1, r = 0, k }) => <path transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} d="M-62 -6 V-70 H-18 Q-10 -44 22 -38 Q62 -32 62 -6 Z" {...L} stroke={k} strokeWidth={13} fill={FUNDO} />;
/** Câmera no tripé (pés em 0, ~190 de altura): `g` luz de gravação. */
const Cmr: React.FC<{ x: number; y: number; k: string; g: number }> = ({ x, y, k, g }) => <g transform={`translate(${x} ${y})`} {...L} stroke={k} strokeWidth={13}><path d="M0 -190 L-52 0 M0 -190 L52 0 M0 -190 V-20" /><rect x={-62} y={-290} width={124} height={92} rx={16} fill={FUNDO} /><path d="M-62 -262 L-104 -280 V-208 L-62 -226" fill={FUNDO} /><circle cx={34} cy={-266} r={9} stroke={VIVA} fill={VIVA} opacity={g} /></g>;
/** Interruptor (centro em 0): `o` 0–1 ligado. */
const Int: React.FC<{ x: number; y: number; o: number }> = ({ x, y, o }) => <g transform={`translate(${x} ${y})`} {...L} stroke={o > 0.5 ? A.hex : NOIR.branco} strokeWidth={11}><rect x={-40} y={-56} width={80} height={112} rx={14} fill={FUNDO} /><path d={o > 0.5 ? "M0 -28 V0" : "M0 0 V28"} strokeWidth={20} /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const cam = seg("camera") - 0.05, med = seg("medida") - 0.05, dec = seg("virada") - 0.05, fit = seg("acao") - 0.05, pri = c.a_primeiro - 0.85, avi = c.a_avise - 0.75, cor = c.a_corrimao - 1.1, lz = c.a_luz - 0.65, pe = c.a_inteiro - 0.8, cri = c.a_crianca - 1.1, ped = c.a_pedreiro - 2.6, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, cam - 0.2), s2 = w(cam, med - 0.2), s3 = w(med, dec - 0.2), s4 = w(dec, fit - 0.2), s5 = w(fit, pri - 0.2), s6 = w(pri, avi - 0.2), s7 = w(avi, cor - 0.2), s8 = w(cor, lz - 0.2), s9 = w(lz, pe - 0.2), s10 = w(pe, cri - 0.2), s11 = w(cri, ped - 0.2), s12 = w(ped, fim - 0.2), s13 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const lim = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
  const q1: Q = { x: 150, y: 1190, n: 6, dx: 130, dy: 58, b: 3, e: 24 }, q2: Q = { x: 110, y: 1190, n: 6, dx: 104, dy: 56, b: 3, e: 24 }, q4: Q = { x: 130, y: 1170, n: 4, dx: 205, dy: 92, b: 3, e: 42 }, q5: Q = { x: 150, y: 1180, n: 5, dx: 156, dy: 100, b: 9, e: 0 }, q6: Q = { x: 150, y: 1180, n: 5, dx: 156, dy: 92, b: 4, e: 34 }, q7: Q = { x: 520, y: 1180, n: 4, dx: 110, dy: 70, b: 2, e: 28 }, q8: Q = { x: 150, y: 1190, n: 6, dx: 130, dy: 62, b: 9, e: 0 }, q9: Q = { x: 210, y: 1190, n: 5, dx: 130, dy: 62, b: 9, e: 0 }, q11: Q = { x: 610, y: 1180, n: 3, dx: 118, dy: 74, b: 9, e: 0 }, q13: Q = { x: 150, y: 1190, n: 6, dx: 130, dy: 58, b: 9, e: 0 };
  const u4 = prog(t, c.v_decora - 0.4, 0.6, ease.inOut) + prog(t, c.v_decora + 1.1, 0.6, ease.inOut) + 0.62 * prog(t, c.v_erra - 0.5, 0.45, ease.in);
  const i4 = Math.floor(u4 + 0.0001), f4 = u4 - i4, y4 = topo(q4, i4) - (i4 === 2 ? f4 * q4.dy * 1.25 : 0) + (i4 < 2 ? (topo(q4, i4 + 1) - topo(q4, i4)) * f4 : 0) - 70 * Math.sin(Math.PI * Math.min(1, f4)) * (i4 === 2 ? 0.25 : 1);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_degrau, s: 1.0, e: ease.inOut }, { t: c.h_tropecar, s: 1.02, e: ease.inOut }, { t: c.t_camera, s: 1.0, e: ease.inOut }, { t: c.t_outro, s: 1.02, e: ease.inOut }, { t: c.t_lugar, s: 1.0, e: ease.inOut }, { t: c.p_centimetro, s: 1.02, e: ease.inOut }, { t: c.v_decora, s: 1.0, e: ease.inOut }, { t: c.v_erra, s: 1.02, e: ease.inOut }, { t: c.a_fita, s: 1.0, e: ease.inOut }, { t: c.a_primeiro, s: 1.02, e: ease.inOut }, { t: c.a_avise, s: 1.0, e: ease.inOut }, { t: c.a_corrimao, s: 1.02, e: ease.inOut }, { t: c.a_luz, s: 1.0, e: ease.inOut }, { t: c.a_inteiro, s: 1.02, e: ease.inOut }, { t: c.a_crianca, s: 1.0, e: ease.inOut }, { t: c.a_pedreiro, s: 1.02, e: ease.inOut }, { t: c.d_escada, s: 1.0, e: ease.inOut }, { t: c.d_nota, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · tropeça */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><Esc q={q1} k={NOIR.branco} pb={li(c.h_degrau)} /><Sob q={q1} u={lim(3 + (t - c.h_tropecar) * 1.05, 0, 3.35)} t={t} s={0.98} /></g> : null}
          {/* 2 · câmera e três pessoas */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={480} p={0.5} cor={VIVA} /><Esc q={q2} k={NOIR.branco} pb={0.4 + 0.6 * li(c.t_lugar)} /><Cmr x={880} y={1186} k={ac(c.t_camera)} g={0.3 + 0.7 * Math.abs(Math.sin(t * 3))} />{[c.t_outro - 1.0, c.t_outro + 0.35, c.t_lugar - 0.45].map((e, i) => { const u = 3 + (t - e) * 1.55; return u > -0.4 && u < 5.3 ? <g key={i} opacity={Math.min(1, (u + 0.4) * 3, (5.3 - u) * 3)}><Sob q={q2} u={Math.max(0, u)} t={t} s={0.9} tom={i === 1 ? "cinza" : "luz"} /></g> : null; })}</g> : null}
          {/* 3 · pouco mais de um centímetro */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><path d="M90 1100 H330 V900 H630 V660 H980" {...L} strokeWidth={17} /><path d="M640 700 H980" {...L} stroke={NOIR.cinza} strokeWidth={11} strokeDasharray="26 24" /><rect x={644} y={668} width={336} height={28} fill={VIVA} opacity={li(c.p_centimetro)} /><path d="M560 616 V654 m-16 -18 l16 18 l16 -18 M560 744 V706 m-16 18 l16 -18 l16 18" {...L} stroke={vv(c.p_centimetro)} strokeWidth={12} /><Tx x={690} y={1010} s={60} cor={vv(c.p_centimetro)}>1 cm e pouco</Tx></g> : null}
          {/* 4 · o pé decora */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.55} cor={li(c.v_erra) > 0.5 ? VIVA : A.hex} /><Esc q={q4} k={NOIR.branco} pb={li(c.v_erra)} />{[0, 1, 2].map((i) => { const x = q4.x + (i + 0.5) * q4.dx, z = i < 2 ? (u4 > i + 0.3 ? 1 : 0.25) : li(c.v_erra); return <path key={i} d={`M${x} ${topo(q4, i) - 100} q ${q4.dx / 2} -130 ${i === 2 ? q4.dx * 0.6 : q4.dx} ${i === 2 ? -30 : -q4.dy}`} {...L} stroke={i === 2 && z > 0.5 ? VIVA : A.hex} strokeWidth={11} strokeDasharray="22 20" opacity={z} />; })}<Sap x={q4.x + (u4 + 0.5) * q4.dx - (i4 === 2 ? 22 : 0)} y={y4 - 8} s={1.35} r={i4 === 2 ? 14 * f4 : 0} k={li(c.v_erra) > 0.5 ? VIVA : ac(c.v_decora)} /></g> : null}
          {/* 5 · fita métrica */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><Esc q={q5} k={NOIR.branco} />{[0, 1, 2, 3, 4].map((i) => { const z = li(c.a_fita + i * 0.55), x = q5.x + i * q5.dx, y = topo(q5, i); return <g key={i} opacity={0.3 + 0.7 * z}><path d={`M${x - 26} ${y + q5.dy} V${y} m-14 0 h28 M${x - 40} ${y + q5.dy} h28`} {...L} stroke={z > 0.5 ? A.hex : NOIR.cinza} strokeWidth={10} /><Tx x={x + 80} y={y - 24} s={44} cor={z > 0.5 ? A.hex : NOIR.branco}>17 cm</Tx></g>; })}</g> : null}
          {/* 6 · primeiro e último */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><Esc q={q6} k={NOIR.cinza} pb={li(c.a_primeiro + 0.7)} kb={A.hex} /><path d={`M${q6.x} ${q6.y} V${topo(q6, 0)} H${q6.x + q6.dx}`} {...L} stroke={ac(c.a_primeiro)} strokeWidth={24} /><Tx x={250} y={1020} s={54} cor={ac(c.a_primeiro)}>primeiro</Tx><Tx x={850} y={640} s={54} cor={ac(c.a_primeiro + 0.7)}>último</Tx></g> : null}
          {/* 7 · avise antes */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><Esc q={q7} k={NOIR.branco} pb={li(c.a_avise)} /><g opacity={0.3 + 0.7 * li(c.a_avise)}><path d="M120 560 H560 Q584 560 584 584 V672 Q584 696 560 696 H400 L372 736 L344 696 H120 Q96 696 96 672 V584 Q96 560 120 560 Z" {...L} stroke={ac(c.a_avise)} fill={FUNDO} strokeWidth={13} /><Tx x={340} y={648} s={56} cor={ac(c.a_avise)}>olhe o degrau</Tx></g><Figura t={t} x={370} y={1172} s={1.35} pose="apontando" tom={li(c.a_avise) > 0.5 ? "verde" : "luz"} /><Figura t={t + 1} x={180} y={1172} s={1.3} pose="pe" tom="luz" /></g> : null}
          {/* 8 · corrimão */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><Esc q={q8} k={NOIR.branco} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${q8.x + (i + 0.5) * q8.dx} ${topo(q8, i) - 8} v-168`} {...L} stroke={NOIR.cinza} strokeWidth={11} />)}<path d={`M${q8.x + 0.5 * q8.dx} ${topo(q8, 0) - 180} L${q8.x + 3.5 * q8.dx} ${topo(q8, 3) - 180}`} {...L} stroke={ac(c.a_corrimao)} strokeWidth={24} /><path d={`M${q8.x + 3.5 * q8.dx} ${topo(q8, 3) - 180} L${q8.x + 5.5 * q8.dx} ${topo(q8, 5) - 180}`} {...L} stroke={ac(c.a_corrimao + 1.3)} strokeWidth={24} opacity={0.25 + 0.75 * li(c.a_corrimao + 1.3)} /></g> : null}
          {/* 9 · luz nas duas pontas */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={820} r={480} p={0.35 + 0.35 * li(c.a_luz + 0.5)} cor={A.hex} /><Esc q={q9} k={NOIR.branco} /><g transform="translate(470 640)" {...L} stroke={ac(c.a_luz + 0.5)} strokeWidth={14}><path d="M0 -100 V-52 M-66 10 Q-60 -52 0 -52 Q60 -52 66 10 Z" fill={FUNDO} />{[-1, 0, 1].map((i) => <path key={i} d={`M${i * 46} 46 l${i * 18} 56`} opacity={li(c.a_luz + 0.5)} />)}</g><Int x={140} y={960} o={li(c.a_luz + 0.5)} /><Int x={930} y={720} o={li(c.a_luz + 1.5)} /></g> : null}
          {/* 10 · o pé inteiro */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><path d="M110 1040 V920 H430 V800" {...L} strokeWidth={17} /><Sap x={290} y={910} s={1.75} k={ac(c.a_inteiro)} /><path d="M650 1040 V920 H800 V800" {...L} strokeWidth={17} /><Sap x={712} y={910} s={1.75} k={vv(c.a_inteiro + 0.6)} /><Tx x={270} y={1130} s={62} cor={ac(c.a_inteiro)}>cabe</Tx><Tx x={760} y={1130} s={62} cor={vv(c.a_inteiro + 0.6)}>sobra</Tx></g> : null}
          {/* 11 · criança e idoso */}
          {s11 > 0.01 ? <g opacity={s11}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><Esc q={q11} k={li(c.a_crianca + 2.6) > 0.5 ? A.hex : NOIR.branco} /><Figura t={t} x={200} y={1172} s={0.95} pose="pe" tom={li(c.a_crianca) > 0.5 ? "verde" : "luz"} /><Figura t={t + 1} x={410} y={1172} s={1.5} pose="cabisbaixo" tom={li(c.a_crianca + 1.3) > 0.5 ? "verde" : "luz"} /><path d="M476 1172 V990 Q476 956 506 962" {...L} stroke={ac(c.a_crianca + 1.3)} strokeWidth={14} /></g> : null}
          {/* 12 · preço do ajuste */}
          {s12 > 0.01 ? <g opacity={s12}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><g transform="translate(740 850)" {...L} stroke={ac(c.a_pedreiro - 0.6)} strokeWidth={15}><path d="M-170 -240 H170 V240 l-42 -30 l-43 30 l-42 -30 l-43 30 l-42 -30 l-43 30 l-42 -30 l-43 30 Z" fill={FUNDO} /><path d="M-110 -70 H110 M-110 0 H110 M-110 70 H40" strokeWidth={11} stroke={NOIR.cinza} /></g><Tx x={740} y={715} s={64} cor={ac(c.a_pedreiro - 0.6)}>ajuste</Tx><Figura t={t} x={300} y={1150} s={1.75} pose="apontando" tom={li(c.a_pedreiro) > 0.5 ? "verde" : "luz"} /></g> : null}
          {/* 13 · ninguém nota */}
          {s13 > 0.01 ? <g opacity={s13}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><g opacity={1 - 0.55 * li(c.d_nota)}><Esc q={q13} k={ac(c.d_escada)} /></g><Sob q={q13} u={lim((t - fim) * 1.35, 0, 5)} t={t} s={0.98} tom="verde" cai={false} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={cam - 0.2} linhas={[{ texto: "TODO MUNDO", size: 92 }, { texto: "TROPEÇAVA", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cam + 0.25} ate={med - 0.2} linhas={[{ texto: "SEMPRE NO", size: 96 }, { texto: "MESMO LUGAR", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={med + 0.25} ate={dec - 0.2} linhas={[{ texto: "QUASE", size: 104 }, { texto: "INVISÍVEL", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={dec + 0.25} ate={fit - 0.2} linhas={[{ texto: "O PÉ DECORA", size: 88 }, { texto: "A ALTURA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fit + 0.25} ate={pri - 0.2} linhas={[{ texto: "MEÇA", size: 108 }, { texto: "UM POR UM", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pri + 0.25} ate={avi - 0.2} linhas={[{ texto: "DESCONFIE", size: 98 }, { texto: "DAS PONTAS", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={avi + 0.25} ate={cor - 0.2} linhas={[{ texto: "ACHOU?", size: 108 }, { texto: "AVISE ANTES", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cor + 0.25} ate={lz - 0.2} linhas={[{ texto: "CORRIMÃO", size: 100 }, { texto: "FIRME?", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lz + 0.25} ate={pe - 0.2} linhas={[{ texto: "LUZ NAS", size: 104 }, { texto: "DUAS PONTAS?", cor: "verde", size: 82 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pe + 0.25} ate={cri - 0.2} linhas={[{ texto: "CABE O PÉ", size: 98 }, { texto: "INTEIRO?", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cri + 0.25} ate={ped - 0.2} linhas={[{ texto: "COMECE A VISITA", size: 72 }, { texto: "PELA ESCADA", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ped + 0.25} ate={fim - 0.2} linhas={[{ texto: "QUANTO CUSTA", size: 82 }, { texto: "ARRUMAR?", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "ESCADA BOA", size: 92 }, { texto: "NINGUÉM NOTA", cor: "verde", size: 82 }]} top={250} respiro={20} />
    </div>
  );
};
