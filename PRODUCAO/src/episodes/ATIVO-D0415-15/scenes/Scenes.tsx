import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0415-15 — "O peixe novo não vai direto para o aquário" (grade 15/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Peixe no saquinho → boia quinze minutos → temperatura iguala → trinta anos de casa → apartamento → rotina assusta → cliente no saquinho → sábado → lixo → encomenda → regras → garagem → quintal → praça ou varanda → ligação → peixe solto.
 * Desenhos ilustrativos. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Peixe (centro em 0, ~200 × 110): `k` cor. */
export const Pex: React.FC<{ x: number; y: number; s?: number; k: string; q?: number }> = ({ x, y, s = 1, k, q = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={14}><path d={`M-52 0 L-104 ${-40 + 10 * q} V${40 + 10 * q} Z`} fill={FUNDO} /><path d="M-60 0 Q0 -66 78 0 Q0 66 -60 0 Z" fill={FUNDO} /><circle cx={40} cy={-6} r={6} fill={k} /><path d="M4 -24 Q16 0 4 24" strokeWidth={9} /></g>;
/** Saquinho com água (centro em 0, ~260 × 340). */
export const Saq: React.FC<{ x: number; y: number; s?: number; k: string; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, k, r = 0, children }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><g {...L} stroke={k} strokeWidth={14}><path d="M-34 -132 Q-130 -70 -130 40 Q-130 150 0 156 Q130 150 130 40 Q130 -70 34 -132 Z" fill={FUNDO} /><path d="M-40 -132 H40 M-34 -132 L-70 -190 H70 L34 -132" /><path d="M-112 -24 Q-56 -44 0 -24 T112 -24" strokeWidth={9} /></g>{children}</g>;
/** Aquário (topo em 0, 700 × 420): `k` cor, `q` onda. */
export const Aqu: React.FC<{ x: number; y: number; s?: number; k: string; q?: number }> = ({ x, y, s = 1, k, q = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={17}><path d="M-350 0 V390 Q-350 420 -320 420 H320 Q350 420 350 390 V0" /><path d={`M-342 70 Q-256 ${46 + 10 * q} -170 70 T0 70 T170 70 T342 70`} strokeWidth={10} /><path d="M-300 412 V330 M-268 412 V356 M262 412 V320 M296 412 V350" strokeWidth={11} opacity={0.6} /></g>;
/** Casa térrea com quintal (base em 0, ~420). */
const Trr: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M-160 0 V-150 L0 -260 L160 -150 V0 Z" fill={FUNDO} /><rect x={-34} y={-104} width={68} height={104} /><path d="M-196 -128 L0 -262 L196 -128" /></g>;
/** Prédio (base em 0, 240 × 460): `u` janela acesa. */
const Pdi: React.FC<{ x: number; y: number; s?: number; k: string; u?: number }> = ({ x, y, s = 1, k, u = -1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><rect x={-120} y={-460} width={240} height={460} fill={FUNDO} />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-88 + (i % 3) * 64} y={-420 + Math.floor(i / 3) * 86} width={46} height={50} strokeWidth={9} stroke={u === i ? A.hex : k} fill={u === i ? A.hex : "none"} fillOpacity={0.7} />)}<rect x={-28} y={-76} width={56} height={76} strokeWidth={10} /></g>;
/** Árvore (base em 0, ~260). */
const Arv: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M0 0 V-120" /><circle cy={-196} r={84} fill={FUNDO} /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const saq = seg("saquinho") - 0.05, tem = c.t_temperatura - 1.9, cas = seg("casa") - 0.05, apt = c.p_apartamento - 0.8, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, sab = c.a_sabado - 0.8, lix = c.a_lixo - 0.8, enc = c.a_encomenda - 0.6, reg = c.a_regras - 0.6, gar = c.a_garagem - 1.1, qui = c.a_quintal - 1.4, pra = c.a_praca - 0.6, lig = c.a_ligue - 1.6, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, saq - 0.2), s2 = w(saq, tem - 0.2), s3 = w(tem, cas - 0.2), s4 = w(cas, apt - 0.2), s5 = w(apt, vir - 0.2), s6 = w(vir, aca - 0.2), s7 = w(aca, sab - 0.2), s8 = w(sab, lix - 0.2), s9 = w(lix, enc - 0.2), s10 = w(enc, reg - 0.2), s11 = w(reg, gar - 0.2), s12 = w(gar, qui - 0.2), s13 = w(qui, pra - 0.2), s14 = w(pra, lig - 0.2), s15 = w(lig, fim - 0.2), s16 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const b = Math.sin(t * 2.4), igu = prog(t, c.t_temperatura - 1.3, 1.8, ease.inOut);
  const H = (p: { v?: boolean }) => <Halo x={540} y={880} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_peixe, s: 1.0, e: ease.inOut }, { t: c.h_aquario, s: 1.02, e: ease.inOut }, { t: c.t_saquinho, s: 1.0, e: ease.inOut }, { t: c.t_quinze, s: 1.02, e: ease.inOut }, { t: c.t_temperatura, s: 1.0, e: ease.inOut }, { t: c.p_trinta, s: 1.02, e: ease.inOut }, { t: c.p_apartamento, s: 1.0, e: ease.inOut }, { t: c.v_otimo, s: 1.02, e: ease.inOut }, { t: c.v_rotina, s: 1.0, e: ease.inOut }, { t: c.a_boiar, s: 1.02, e: ease.inOut }, { t: c.a_sabado, s: 1.0, e: ease.inOut }, { t: c.a_lixo, s: 1.02, e: ease.inOut }, { t: c.a_encomenda, s: 1.0, e: ease.inOut }, { t: c.a_regras, s: 1.02, e: ease.inOut }, { t: c.a_garagem, s: 1.0, e: ease.inOut }, { t: c.a_quintal, s: 1.02, e: ease.inOut }, { t: c.a_praca, s: 1.0, e: ease.inOut }, { t: c.a_varanda, s: 1.02, e: ease.inOut }, { t: c.a_ligue, s: 1.0, e: ease.inOut }, { t: c.d_mudanca, s: 1.02, e: ease.inOut }, { t: c.d_adaptacao, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · peixe no saquinho, fora da água */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Aqu x={540} y={860} s={0.78} k={ac(c.h_aquario)} q={b} /><Saq x={540} y={756} s={0.72} k={NOIR.branco} r={4 * b}><Pex x={0} y={50} s={0.72} k={ac(c.h_peixe)} q={b} /></Saq></g> : null}
          {/* 2 · boiando quinze minutos */}
          {s2 > 0.01 ? <g opacity={s2}><H /><Aqu x={540} y={780} s={0.9} k={NOIR.branco} q={b} /><Saq x={400} y={890 + 10 * b} s={0.78} k={ac(c.t_saquinho)} r={3 * b}><Pex x={0} y={50} s={0.76} k={A.hex} q={b} /></Saq><g opacity={0.3 + 0.7 * li(c.t_quinze)}><Tx x={690} y={990} s={132} cor={ac(c.t_quinze)}>15</Tx><Tx x={690} y={1062} s={60} cor={ac(c.t_quinze)}>minutos</Tx></g></g> : null}
          {/* 3 · temperaturas se igualam */}
          {s3 > 0.01 ? <g opacity={s3}><H />{[0, 1].map((i) => { const n = i ? 0.72 : 0.34 + 0.38 * igu; const k = igu > 0.8 ? A.hex : i ? NOIR.branco : VIVA; return <g key={i} transform={`translate(${340 + i * 400} 0)`}><g {...L} stroke={k} strokeWidth={16}><path d="M-34 960 V680 Q-34 640 0 640 Q34 640 34 680 V960" fill={FUNDO} /><circle cy={1006} r={62} fill={FUNDO} /></g><circle cy={1006} r={36} fill={k} /><path d={`M0 990 V${960 - 280 * n}`} {...L} stroke={k} strokeWidth={26} /><Tx x={0} y={1146} s={56} cor={k}>{i ? "fora" : "dentro"}</Tx></g>; })}<path d="M470 830 H610 m-34 -34 l34 34 l-34 34" {...L} stroke={igu > 0.8 ? A.hex : NOIR.cinza} strokeWidth={17} /></g> : null}
          {/* 4 · trinta anos de casa */}
          {s4 > 0.01 ? <g opacity={s4}><H /><path d="M150 1130 H930" {...L} stroke={NOIR.cinza} strokeWidth={13} /><Trr x={400} y={1130} s={1.3} k={NOIR.branco} /><Arv x={780} y={1130} s={1.24} k={NOIR.cinza} /><g opacity={li(c.p_trinta)}><Tx x={780} y={716} s={76} cor={A.hex}>30 anos</Tx></g></g> : null}
          {/* 5 · comprou um apartamento */}
          {s5 > 0.01 ? <g opacity={s5}><H /><path d="M150 1140 H930" {...L} stroke={NOIR.cinza} strokeWidth={13} /><g opacity={0.45}><Trr x={290} y={1140} s={0.9} k={NOIR.cinza} /></g><path d="M480 960 H580 m-34 -34 l34 34 l-34 34" {...L} stroke={ac(c.p_apartamento)} strokeWidth={18} /><Pdi x={760} y={1140} s={1.08} k={ac(c.p_apartamento)} u={4} /></g> : null}
          {/* 6 · ótimo imóvel, rotina que assusta */}
          {s6 > 0.01 ? <g opacity={s6}><H v={li(c.v_rotina) > 0.5} /><Pdi x={300} y={1140} s={1.0} k={ac(c.v_otimo)} u={4} /><g opacity={li(c.v_otimo)}><circle cx={420} cy={690} r={50} {...L} stroke={A.hex} strokeWidth={14} fill={FUNDO} /><path d="M396 692 l18 20 l34 -42" {...L} stroke={A.hex} strokeWidth={14} /></g><g transform="translate(740 910)" {...L} stroke={li(c.v_rotina) > 0.5 ? VIVA : NOIR.branco} strokeWidth={17} opacity={0.35 + 0.65 * li(c.v_rotina)}><circle r={150} fill={FUNDO} /><path d={`M0 0 L${90 * Math.sin(t * 3)} ${-90 * Math.cos(t * 3)} M0 0 L${56 * Math.sin(t * 0.8)} ${-56 * Math.cos(t * 0.8)}`} /><path d="M-196 -40 A200 200 0 0 1 -60 -190 M196 40 A200 200 0 0 1 60 190" strokeWidth={13} /></g></g> : null}
          {/* 7 · o cliente também boia */}
          {s7 > 0.01 ? <g opacity={s7}><H /><Aqu x={540} y={800} s={0.92} k={NOIR.branco} q={b} /><Saq x={540} y={880 + 12 * b} s={1.16} k={ac(c.a_boiar)} r={3 * b} /><Figura t={t} x={540} y={1036 + 12 * b} s={0.62} pose="bracosAbertos" tom={li(c.a_boiar) > 0.5 ? "verde" : "luz"} /></g> : null}
          {/* 8 · sábado no térreo */}
          {s8 > 0.01 ? <g opacity={s8}><H /><g {...L} stroke={ac(c.a_sabado)} strokeWidth={16}><rect x={150} y={650} width={330} height={300} rx={20} fill={FUNDO} /><path d="M150 736 H480 M236 620 V680 M394 620 V680" /></g><Tx x={315} y={878} s={104} cor={ac(c.a_sabado)}>sáb</Tx><path d="M470 1120 H930 M520 1120 V1160 M880 1120 V1160" {...L} stroke={NOIR.cinza} strokeWidth={15} /><Figura t={t} x={620} y={1130} s={0.86} pose="sentado" tom="luz" /><Figura t={t} x={820} y={1130} s={0.86} pose="sentado" tom="verde" fase={1} /></g> : null}
          {/* 9 · lixo */}
          {s9 > 0.01 ? <g opacity={s9}><H /><g {...L} stroke={ac(c.a_lixo)} strokeWidth={18}><path d="M390 780 H690 L664 1140 H416 Z" fill={FUNDO} /><path d="M350 780 H730 M480 780 V720 H600 V780 M470 850 L482 1070 M540 850 V1070 M610 850 L598 1070" /></g></g> : null}
          {/* 10 · encomenda */}
          {s10 > 0.01 ? <g opacity={s10}><H /><g {...L} stroke={ac(c.a_encomenda)} strokeWidth={17}><path d="M190 1140 V640 H560 V1140" fill={FUNDO} /><rect x={270} y={720} width={210} height={180} /><path d="M190 980 H560" /><rect x={620} y={860} width={290} height={280} rx={10} fill={FUNDO} /><path d="M620 950 H910 M765 860 V950" /></g><circle cx={375} cy={792} r={34} fill={ac(c.a_encomenda)} /><path d="M316 900 Q316 842 375 842 Q434 842 434 900 Z" fill={ac(c.a_encomenda)} /></g> : null}
          {/* 11 · três regras */}
          {s11 > 0.01 ? <g opacity={s11}><H />{["barulho", "obra", "cachorro"].map((a, i) => { const o = c.a_regras + 0.6 + i * 0.6; return <g key={a} transform={`translate(0 ${630 + i * 186})`} opacity={0.35 + 0.65 * li(o)}><rect x={190} y={0} width={700} height={160} rx={18} {...L} stroke={ac(o)} strokeWidth={15} fill={FUNDO} /><g transform="translate(300 80)" {...L} stroke={ac(o)} strokeWidth={13}>{i === 0 ? <path d="M-50 -20 H-20 L16 -50 V50 L-20 20 H-50 Z M40 -26 Q58 0 40 26" /> : i === 1 ? <path d="M-46 46 L10 -10 M-14 -34 L34 14 L56 -8 L8 -56 Z" /> : <path d="M-50 46 V-6 L-34 -46 L-16 -20 H30 Q50 -20 50 6 V46 M-22 46 V20 H24 V46" />}</g><Tx x={600} y={102} s={72} cor={ac(o)}>{a}</Tx></g>; })}</g> : null}
          {/* 12 · o que sai da garagem */}
          {s12 > 0.01 ? <g opacity={s12}><H />{[0, 1, 2].map((i) => { const o = c.a_garagem + 0.5 + i * 0.6; return <g key={i} transform={`translate(${230 + i * 310} 890)`} {...L} stroke={ac(o)} strokeWidth={15} opacity={0.35 + 0.65 * li(o)}>{i === 0 ? <path d="M-90 -80 H50 V0 H-90 Z M50 -40 H120 M-60 0 L-80 130 H-20 L-10 0" fill={FUNDO} /> : i === 1 ? <path d="M-60 180 L-30 -210 M60 180 L30 -210 M-36 -130 H36 M-42 -50 H42 M-48 30 H48 M-54 110 H54" /> : <g><circle cx={-76} cy={70} r={62} fill={FUNDO} /><circle cx={76} cy={70} r={62} fill={FUNDO} /><path d="M-76 70 L-30 -30 H40 L76 70 M-30 -30 L0 70 L40 -30 M0 70 H-76 M-50 -56 H-10 M40 -30 L30 -66 H62" /></g>}</g>; })}<path d="M130 1150 H950" {...L} stroke={NOIR.cinza} strokeWidth={13} /></g> : null}
          {/* 13 · e o quintal? */}
          {s13 > 0.01 ? <g opacity={s13}><H /><path d="M150 1140 H930" {...L} stroke={NOIR.cinza} strokeWidth={13} /><Arv x={330} y={1140} s={1.7} k={ac(c.a_quintal)} /><g {...L} stroke={ac(c.a_quintal)} strokeWidth={14}><path d="M560 1140 V1010 M900 1140 V1010 M560 1020 H900" /><path d="M610 1020 V1090 H700 V1020 M750 1020 V1076 H850 V1020" fill={FUNDO} /></g><g opacity={li(c.a_quintal + 1.0)}><Tx x={730} y={900} s={190} cor={A.hex}>?</Tx></g></g> : null}
          {/* 14 · praça ou varanda */}
          {s14 > 0.01 ? <g opacity={s14}><H /><g><Arv x={230} y={1080} s={1.4} k={ac(c.a_praca)} /><g {...L} stroke={ac(c.a_praca)} strokeWidth={15}><path d="M330 1010 H510 M350 1010 V1080 M490 1010 V1080 M330 950 H510" /></g><Tx x={330} y={1172} s={62} cor={ac(c.a_praca)}>praça</Tx></g><path d="M560 640 V1170" {...L} stroke={NOIR.cinza} strokeWidth={9} strokeDasharray="20 24" /><g opacity={0.35 + 0.65 * li(c.a_varanda)}><g {...L} stroke={ac(c.a_varanda)} strokeWidth={15}><path d="M620 700 H920 V900 M620 700 V900 M600 1080 H940 M600 900 H940 V1080 M600 900 V1080 M670 900 V1080 M740 900 V1080 M810 900 V1080 M880 900 V1080" /><path d="M730 900 V850 H810 V900 M770 850 V790 M770 820 L730 786 M770 820 L812 786" /></g><Tx x={770} y={1172} s={62} cor={ac(c.a_varanda)}>varanda</Tx></g></g> : null}
          {/* 15 · ligação no décimo quinto dia */}
          {s15 > 0.01 ? <g opacity={s15}><H /><g {...L} stroke={NOIR.branco} strokeWidth={16}><rect x={150} y={670} width={380} height={410} rx={20} fill={FUNDO} /><path d="M150 766 H530 M246 636 V700 M434 636 V700" /></g><Tx x={340} y={968} s={150} cor={A.hex}>15</Tx><Tx x={340} y={1040} s={54} cor={A.hex}>dias</Tx><g transform={`translate(760 890) rotate(${li(c.a_ligue) > 0.5 ? 5 * Math.sin(t * 22) : 0})`} {...L} stroke={ac(c.a_ligue)} strokeWidth={17}><rect x={-105} y={-200} width={210} height={400} rx={34} fill={FUNDO} /><path d="M-46 -30 Q-48 -56 -26 -58 L-12 -56 L-2 -28 L-18 -14 Q-4 14 22 24 L36 8 L62 20 Q66 46 42 48 Q-36 38 -46 -30 Z" fill={ac(c.a_ligue)} fillOpacity={0.3} strokeWidth={11} /></g></g> : null}
          {/* 16 · peixe solto */}
          {s16 > 0.01 ? <g opacity={s16}><H /><Aqu x={540} y={740} s={1.0} k={ac(c.d_mudanca)} q={b} /><Pex x={540 + 150 * Math.sin(t * 1.1) * li(c.d_adaptacao)} y={960 + 14 * b} s={1.3} k={ac(c.d_adaptacao)} q={b} />{li(c.d_adaptacao) < 0.99 ? <g opacity={1 - li(c.d_adaptacao)}><Saq x={540} y={930} s={1.12} k={NOIR.cinza} /></g> : null}{[0, 1, 2].map((i) => <circle key={i} cx={760 + i * 26} cy={1040 - ((t * 60 + i * 60) % 190)} r={9 + i * 3} {...L} stroke={A.hex} strokeWidth={7} />)}</g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={saq - 0.2} linhas={[{ texto: "O PEIXE NOVO", size: 108 }, { texto: "ESPERA", cor: "verde", size: 136 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={saq + 0.2} ate={tem - 0.2} linhas={[{ texto: "PRIMEIRO,", size: 120 }, { texto: "ELE BOIA", cor: "verde", size: 128 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tem + 0.2} ate={cas - 0.2} linhas={[{ texto: "A ÁGUA", size: 124 }, { texto: "SE IGUALA", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cas + 0.2} ate={apt - 0.2} linhas={[{ texto: "30 ANOS", size: 128 }, { texto: "NUMA CASA", cor: "verde", size: 120 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={apt + 0.2} ate={vir - 0.2} linhas={[{ texto: "E COMPROU", size: 112 }, { texto: "UM APÊ", cor: "verde", size: 136 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.2} ate={aca - 0.2} linhas={[{ texto: "O QUE ASSUSTA", size: 96 }, { texto: "É A ROTINA", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.2} ate={sab - 0.2} linhas={[{ texto: "DEIXE O CLIENTE", size: 92 }, { texto: "BOIAR", cor: "verde", size: 136 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sab + 0.2} ate={lix - 0.2} linhas={[{ texto: "1 · VOLTEM", size: 112 }, { texto: "NUM SÁBADO", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lix + 0.2} ate={enc - 0.2} linhas={[{ texto: "2 · MOSTRE", size: 112 }, { texto: "O LIXO", cor: "verde", size: 136 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={enc + 0.2} ate={reg - 0.2} linhas={[{ texto: "E AONDE CHEGA", size: 92 }, { texto: "A ENCOMENDA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={reg + 0.2} ate={gar - 0.2} linhas={[{ texto: "3 · LEIAM", size: 116 }, { texto: "TRÊS REGRAS", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={gar + 0.2} ate={qui - 0.2} linhas={[{ texto: "4 · A LISTA", size: 112 }, { texto: "DA GARAGEM", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={qui + 0.2} ate={pra - 0.2} linhas={[{ texto: "5 · E O QUE", size: 108 }, { texto: "ERA QUINTAL?", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pra + 0.2} ate={lig - 0.2} linhas={[{ texto: "VAI FAZER", size: 116 }, { texto: "AONDE?", cor: "verde", size: 136 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lig + 0.2} ate={fim - 0.2} linhas={[{ texto: "DEPOIS,", size: 124 }, { texto: "LIGUE", cor: "verde", size: 140 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.2} ate={c.cta_quer - 0.2} linhas={[{ texto: "ADAPTAÇÃO", size: 108 }, { texto: "LEVA TEMPO", cor: "verde", size: 112 }]} top={250} respiro={20} />
    </div>
  );
};
