import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0328-15 — "Complete a palavra" (grade 28/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Quente e quatro tracinhos → frio aparece → quem lê e quem completa → corretor entrega tudo pronto → cliente só escuta → palavra passa ou fica na cabeça → três lacunas → mesa com lugares → sol na varanda → caminho até a padaria → esperar a resposta → defeito, dívida e preço direto → três perguntas, não vinte → mensagem da noite → casa com um pedaço para encaixar.
 * Desenho ilustrativo; o estudo mediu palavras, não visitas. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Lacunas: `n` tracinhos de 150 px a partir de x; letras acesas até `q`. */
export const Lac: React.FC<{ x: number; y: number; w?: number; p: string; q: number; k: string; sz?: number }> = ({ x, y, w = 150, p, q, k, sz = 170 }) => <g>{p.split("").map((a, i) => { const X = x + (i - (p.length - 1) / 2) * (w + 34); return <g key={i}><path d={`M${X - w / 2} ${y} h${w}`} {...L} stroke={q > i ? k : NOIR.branco} strokeWidth={17} />{q > i ? <Tx x={X} y={y - 36} s={sz} cor={k}>{a}</Tx> : null}</g>; })}</g>;
/** Cabeça de perfil olhando para a direita (centro em 0, ~360 × 440): `k` traço. */
const Cab: React.FC<{ x: number; y: number; s?: number; k: string; children?: React.ReactNode }> = ({ x, y, s = 1, k, children }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M-90 220 V120 Q-180 60 -176 -50 Q-168 -200 -10 -206 Q140 -204 150 -60 L192 24 Q196 40 176 44 L152 48 V104 Q150 140 110 140 H64 V220" fill={FUNDO} />{children}</g>;
/** Balão (centro em 0, w × h) com a ponta embaixo em `b`. */
const Bla: React.FC<{ x: number; y: number; w: number; h: number; k: string; b?: number; children?: React.ReactNode }> = ({ x, y, w, h, k, b = 0, children }) => <g transform={`translate(${x} ${y})`} {...L} stroke={k} strokeWidth={13}><path d={`M${-w / 2 + 24} ${-h / 2} H${w / 2 - 24} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 24} V${h / 2 - 24} Q${w / 2} ${h / 2} ${w / 2 - 24} ${h / 2} H${b + 34} L${b} ${h / 2 + 40} L${b - 24} ${h / 2} H${-w / 2 + 24} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 24} V${-h / 2 + 24} Q${-w / 2} ${-h / 2} ${-w / 2 + 24} ${-h / 2} Z`} fill={FUNDO} />{children}</g>;
/** Mesa vista de lado (base em 0, ~260 × 130). */
const Mes: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={14}><path d="M-130 -110 H130 M-100 -110 V0 M100 -110 V0" /></g>;
/** Sol (centro em 0, raio ~50). */
const Sol: React.FC<{ x: number; y: number; s?: number; k: string; t?: number }> = ({ x, y, s = 1, k, t = 0 }) => <g transform={`translate(${x} ${y}) rotate(${t * 8}) scale(${s})`} {...L} stroke={k} strokeWidth={13}><circle r={44} fill={FUNDO} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d="M0 -66 V-92" transform={`rotate(${i * 45})`} />)}</g>;
/** Pão (centro em 0, ~120 × 64). */
const Pao: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={12}><path d="M-62 26 Q-74 -34 0 -36 Q74 -34 62 26 Z" fill={FUNDO} /><path d="M-26 -26 L-14 2 M8 -30 L20 -2" strokeWidth={9} /></g>;
/** Certo ou xis pequeno (centro em 0). */
const Sin: React.FC<{ x: number; y: number; ok: boolean; o?: number }> = ({ x, y, ok, o = 1 }) => <g transform={`translate(${x} ${y})`} {...L} stroke={ok ? A.hex : VIVA} strokeWidth={15} opacity={o}><circle r={42} fill={FUNDO} /><path d={ok ? "M-18 2 l13 14 l24 -30" : "M-15 -15 L15 15 M15 -15 L-15 15"} /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const est = seg("estudo") - 0.05, doi = c.t_estudo + 1.35, vis = seg("visita") - 0.05, esc = c.p_escuta - 2.3, vir = seg("virada") - 0.05, laq = seg("acao") - 0.05, sal = c.a_sala - 0.2, vrd = c.a_varanda - 0.5, cal = c.a_calcada - 0.5, esp = c.a_espere - 0.4, ser = c.a_seria - 1.75, tre = c.a_interrogator - 1.55, noi = c.a_noite - 0.35, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, est - 0.2), s2 = w(est, doi - 0.2), s3 = w(doi, vis - 0.2), s4 = w(vis, esc - 0.2), s5 = w(esc, vir - 0.2), s6 = w(vir, laq - 0.2), s7 = w(laq, sal - 0.2), s8 = w(sal, vrd - 0.2), s9 = w(vrd, cal - 0.2), s10 = w(cal, esp - 0.2), s11 = w(esp, ser - 0.2), s12 = w(ser, tre - 0.2), s13 = w(tre, noi - 0.2), s14 = w(noi, fim - 0.2), s15 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_quente, s: 1.0, e: ease.inOut }, { t: c.h_completou, s: 1.02, e: ease.inOut }, { t: c.t_frio, s: 1.0, e: ease.inOut }, { t: c.t_estudo, s: 1.02, e: ease.inOut }, { t: c.t_lembrava, s: 1.0, e: ease.inOut }, { t: c.p_mesa, s: 1.02, e: ease.inOut }, { t: c.p_sol, s: 1.0, e: ease.inOut }, { t: c.p_escuta, s: 1.02, e: ease.inOut }, { t: c.v_passa, s: 1.0, e: ease.inOut }, { t: c.v_fica, s: 1.02, e: ease.inOut }, { t: c.a_lacunas, s: 1.0, e: ease.inOut }, { t: c.a_sala, s: 1.02, e: ease.inOut }, { t: c.a_varanda, s: 1.0, e: ease.inOut }, { t: c.a_calcada, s: 1.02, e: ease.inOut }, { t: c.a_espere, s: 1.0, e: ease.inOut }, { t: c.a_seria, s: 1.02, e: ease.inOut }, { t: c.a_direto, s: 1.0, e: ease.inOut }, { t: c.a_interrogator, s: 1.02, e: ease.inOut }, { t: c.a_noite, s: 1.0, e: ease.inOut }, { t: c.d_pronta, s: 1.02, e: ease.inOut }, { t: c.d_pedaco, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · quente e… */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Tx x={540} y={760} s={150} cor={ac(c.h_quente)}>quente e</Tx><Lac x={540} y={1040} p="frio" q={0} k={A.hex} /></g> : null}
          {/* 2 · frio */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Tx x={540} y={760} s={150} cor={NOIR.branco}>quente e</Tx><Lac x={540} y={1040} p="frio" q={li(c.t_frio - 0.1) > 0.5 ? 4 : 0} k={A.hex} /></g> : null}
          {/* 3 · quem lê × quem completa */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} />{["leu", "completou"].map((a, i) => { const z = i ? c.t_lembrava : c.t_estudo + 1.6, k = i ? ac(z) : NOIR.branco; return <g key={a} opacity={i ? 0.45 + 0.55 * li(z) : 0.9}><Cab x={290 + i * 480} y={820} s={0.98} k={k}>{i ? <Lac x={-12} y={-20} w={44} p="frio" q={li(z) > 0.5 ? 4 : 2} k={k} sz={62} /> : <Tx x={-10} y={-32} s={66} cor={NOIR.cinza}>frio</Tx>}</Cab><Tx x={270 + i * 490} y={1130} s={60} cor={k}>{a}</Tx></g>; })}</g> : null}
          {/* 4 · tudo pronto */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Figura t={t} x={210} y={1160} s={1.5} pose="apontando" tom="luz" />{[0, 1, 2].map((i) => { const z = i === 0 ? c.p_mesa : i === 1 ? c.p_sol : c.p_sol + 0.95, k = ac(z); return <g key={i} opacity={0.4 + 0.6 * li(z)}><Bla x={680} y={640 + i * 200} w={440} h={150} k={k} b={-180}>{i === 0 ? <Mes x={0} y={56} s={0.86} k={k} /> : i === 1 ? <Sol x={0} y={0} s={0.7} k={k} t={t} /> : <Pao x={0} y={4} s={1.2} k={k} />}</Bla></g>; })}</g> : null}
          {/* 5 · só escuta */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><Figura t={t} x={540} y={1170} s={1.75} pose="pe" tom="luz" />{[0, 1, 2, 3].map((i) => { const u = (t * 0.42 + i * 0.27) % 1; return <g key={i} opacity={Math.sin(u * Math.PI) * (0.6 + 0.4 * li(c.p_escuta))}><path d={`M${90 + u * 800} ${660 + i * 92} h110`} {...L} stroke={vv(c.p_escuta)} strokeWidth={20} strokeDasharray="46 24" /></g>; })}</g> : null}
          {/* 6 · passa × fica */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><g opacity={0.4 + 0.6 * li(c.v_passa)}><Cab x={290} y={800} s={0.94} k={vv(c.v_passa)} /><path d={`M${90 + ((t * 260) % 340)} 745 h90`} {...L} stroke={vv(c.v_passa)} strokeWidth={20} /><Tx x={275} y={1120} s={68} cor={vv(c.v_passa)}>passa</Tx></g><g opacity={0.4 + 0.6 * li(c.v_fica)}><Cab x={770} y={800} s={0.94} k={ac(c.v_fica)}><rect x={-108} y={-104} width={200} height={104} rx={18} strokeWidth={13} /><Lac x={-8} y={-26} w={32} p="abc" q={3} k={ac(c.v_fica)} sz={48} /></Cab><Tx x={755} y={1120} s={68} cor={ac(c.v_fica)}>fica</Tx></g></g> : null}
          {/* 7 · três lacunas */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} />{[0, 1, 2].map((i) => { const z = c.a_lacunas - 0.7 + i * 0.18; return <g key={i} opacity={0.45 + 0.55 * li(z)}><circle cx={210} cy={660 + i * 200} r={54} {...L} stroke={ac(z)} strokeWidth={13} fill={FUNDO} /><Tx x={210} y={680 + i * 200} s={58} cor={ac(z)}>{String(i + 1)}</Tx><path d={`M310 ${694 + i * 200} H880`} {...L} stroke={ac(z)} strokeWidth={17} strokeDasharray="90 42" /></g>; })}</g> : null}
          {/* 8 · sala: quantos sentam? */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} />{[-2, -1, 0, 1, 2].map((i) => <Figura key={i} t={t} x={540 + i * 158} y={1130} s={1.0} pose="pe" tom={li(c.a_sala + 0.9 + (i + 2) * 0.22) > 0.5 ? "verde" : "fantasma"} respira={false} />)}<rect x={130} y={990} width={820} height={34} rx={12} {...L} fill={FUNDO} stroke={ac(c.a_sala)} strokeWidth={15} /><path d="M210 1024 V1150 M870 1024 V1150" {...L} stroke={ac(c.a_sala)} strokeWidth={15} /><Tx x={540} y={720} s={150} cor={ac(c.a_sala + 0.5)}>?</Tx></g> : null}
          {/* 9 · varanda: que horas o sol chega? */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><path d="M110 1130 H560 M130 1130 V950 M540 1130 V950 M110 950 H560 M214 1130 V950 M296 1130 V950 M378 1130 V950 M460 1130 V950" {...L} stroke={ac(c.a_varanda)} strokeWidth={13} /><Sol x={330} y={740 - 50 * prog(t, c.a_varanda, 1.6, ease.out)} s={1.5} k={ac(c.a_varanda + 0.8)} t={t} /><g transform="translate(770 850)" {...L} stroke={ac(c.a_varanda + 0.8)} strokeWidth={15}><circle r={150} fill={FUNDO} /><path d="M0 -124 V-104 M124 0 H104 M0 124 V104 M-124 0 H-104" strokeWidth={11} /></g><Tx x={770} y={900} s={140} cor={ac(c.a_varanda + 0.8)}>?</Tx></g> : null}
          {/* 10 · calçada: quantos minutos? */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Figura t={t} x={220 + 130 * prog(t, c.a_calcada, 1.8, ease.linear)} y={1120} s={1.35} pose="andando" fase={t * 1.6} tom={li(c.a_calcada) > 0.5 ? "verde" : "luz"} /><path d="M110 1140 H950" {...L} stroke={NOIR.cinza} strokeWidth={14} strokeDasharray="60 34" /><g {...L} stroke={ac(c.a_calcada + 1.2)} strokeWidth={14}><path d="M680 1120 V860 H920 V1120" fill={FUNDO} /><path d="M656 860 L690 780 H910 L944 860 Z" fill={FUNDO} /></g><Pao x={800} y={960} s={1.25} k={ac(c.a_calcada + 1.2)} /><Tx x={400} y={680} s={80} cor={ac(c.a_calcada + 0.8)}>? min</Tx></g> : null}
          {/* 11 · espere */}
          {s11 > 0.01 ? <g opacity={s11}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Figura t={t} x={250} y={1160} s={1.4} pose="pe" tom="luz" /><Figura t={t} x={820} y={1160} s={1.4} pose="pe" tom={li(c.a_espere + 0.4) > 0.5 ? "verde" : "luz"} /><Bla x={700} y={620} w={400} h={150} k={ac(c.a_espere + 0.4)} b={110}>{[0, 1, 2].map((i) => <circle key={i} cx={-80 + i * 80} cy={0} r={15 + 6 * Math.max(0, Math.sin(t * 5 - i * 0.9))} fill={ac(c.a_espere + 0.4)} stroke="none" />)}</Bla><g transform="translate(535 960)" {...L} stroke={ac(c.a_espere)} strokeWidth={14}><path d="M-70 -120 H70 M-70 120 H70 M-52 -120 Q-52 -40 0 0 Q52 -40 52 -120 M-52 120 Q-52 40 0 0 Q52 40 52 120" fill={FUNDO} /><path d="M0 6 V80" strokeDasharray="10 16" strokeDashoffset={-t * 60} strokeWidth={9} /></g></g> : null}
          {/* 12 · fale direto */}
          {s12 > 0.01 ? <g opacity={s12}><Halo x={540} y={860} r={480} p={0.6} cor={VIVA} />{["defeito", "dívida", "preço"].map((a, i) => { const z = c.a_seria + 0.6 + i * 0.45; return <g key={a} opacity={0.45 + 0.55 * li(z)}><rect x={150} y={590 + i * 195} width={780} height={156} rx={26} {...L} stroke={vv(z)} strokeWidth={14} fill={FUNDO} /><Tx x={460} y={694 + i * 195} s={82} cor={vv(z)}>{a}</Tx><g transform={`translate(810 ${668 + i * 195})`} {...L} stroke={ac(c.a_direto)} strokeWidth={16} opacity={0.3 + 0.7 * li(c.a_direto)}><path d="M-70 0 H60 M22 -36 L60 0 L22 36" /></g></g>; })}</g> : null}
          {/* 13 · três, não vinte */}
          {s13 > 0.01 ? <g opacity={s13}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} />{[0, 1, 2].map((i) => <g key={i}><circle cx={270} cy={650 + i * 170} r={66} {...L} stroke={A.hex} strokeWidth={14} fill={FUNDO} /><Tx x={270} y={676 + i * 170} s={78} cor={A.hex}>?</Tx></g>)}<g opacity={0.35 + 0.65 * li(c.a_interrogator - 0.5)}>{Array.from({ length: 12 }, (_, i) => <Tx key={i} x={640 + (i % 4) * 88} y={690 + Math.floor(i / 4) * 160} s={92} cor={vv(c.a_interrogator - 0.5)}>?</Tx>)}<path d="M590 1070 L950 590" {...L} stroke={VIVA} strokeWidth={18} /></g><Sin x={270} y={1130} ok /><Sin x={772} y={1130} ok={false} o={li(c.a_interrogator - 0.5)} /></g> : null}
          {/* 14 · mensagem da noite */}
          {s14 > 0.01 ? <g opacity={s14}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><path d="M240 610 Q170 700 240 790 Q120 780 124 690 Q130 610 240 610 Z" {...L} stroke={ac(c.a_noite)} strokeWidth={14} fill={FUNDO} /><rect x={330} y={570} width={470} height={620} rx={44} {...L} strokeWidth={15} fill={FUNDO} />{[0, 1, 2].map((i) => { const z = c.a_noite + 0.9 + i * 0.7; return <g key={i} opacity={0.4 + 0.6 * li(z)}><rect x={376} y={640 + i * 172} width={378} height={132} rx={22} {...L} stroke={ac(z)} strokeWidth={12} fill={FUNDO} />{i === 0 ? <Mes x={565} y={756} s={0.72} k={ac(z)} /> : i === 1 ? <Sol x={565} y={878} s={0.6} k={ac(z)} /> : <Pao x={565} y={1054} s={1.05} k={ac(z)} />}</g>; })}</g> : null}
          {/* 15 · um pedaço para o cliente */}
          {s15 > 0.01 ? <g opacity={s15}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><g {...L} strokeWidth={16} stroke={ac(c.d_pronta)}><path d="M170 820 L420 600 L670 820 M220 780 V1150 H440 M620 780 V880" /><path d="M440 1150 V900 H620" strokeDasharray="26 20" /></g><g transform={`translate(${210 * (1 - prog(t, c.d_pedaco - 0.4, 0.8, ease.inOut))} 0)`}><rect x={452} y={912} width={168} height={238} rx={8} {...L} stroke={ac(c.d_pedaco)} strokeWidth={16} fill={FUNDO} /><circle cx={588} cy={1034} r={9} fill={ac(c.d_pedaco)} /></g><Figura t={t} x={870} y={1160} s={1.45} pose="bracosAbertos" tom={li(c.d_pedaco) > 0.5 ? "verde" : "luz"} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={est - 0.2} linhas={[{ texto: "COMPLETE", size: 100 }, { texto: "COMIGO", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={est + 0.25} ate={doi - 0.2} linhas={[{ texto: "VOCÊ", size: 108 }, { texto: "JÁ SABIA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={doi + 0.25} ate={vis - 0.2} linhas={[{ texto: "QUEM COMPLETA", size: 84 }, { texto: "LEMBRA MAIS", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vis + 0.25} ate={esc - 0.2} linhas={[{ texto: "NA VISITA,", size: 98 }, { texto: "TUDO PRONTO", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={esc + 0.25} ate={vir - 0.2} linhas={[{ texto: "O CLIENTE", size: 98 }, { texto: "SÓ ESCUTA", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={laq - 0.2} linhas={[{ texto: "PASSA", size: 108 }, { texto: "OU FICA?", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={laq + 0.25} ate={sal - 0.15} linhas={[{ texto: "DEIXE", size: 108 }, { texto: "3 LACUNAS", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sal + 0.3} ate={vrd - 0.2} linhas={[{ texto: "NA SALA:", size: 104 }, { texto: "QUANTOS?", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vrd + 0.25} ate={cal - 0.2} linhas={[{ texto: "NA VARANDA:", size: 90 }, { texto: "QUE HORAS?", cor: "verde", size: 94 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cal + 0.25} ate={esp - 0.2} linhas={[{ texto: "NA CALÇADA:", size: 90 }, { texto: "QUANTO TEMPO?", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={esp + 0.25} ate={ser - 0.2} linhas={[{ texto: "ESPERE", size: 108 }, { texto: "A RESPOSTA", cor: "verde", size: 94 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ser + 0.25} ate={tre - 0.2} linhas={[{ texto: "COISA SÉRIA,", size: 88 }, { texto: "FALE DIRETO", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tre + 0.25} ate={noi - 0.15} linhas={[{ texto: "SÓ TRÊS", size: 108 }, { texto: "PERGUNTAS", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={noi + 0.3} ate={fim - 0.2} linhas={[{ texto: "DE NOITE,", size: 100 }, { texto: "AS TRÊS", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "DEIXE UM PEDAÇO", size: 74 }, { texto: "PARA ELE", cor: "verde", size: 104 }]} top={250} respiro={20} />
    </div>
  );
};
