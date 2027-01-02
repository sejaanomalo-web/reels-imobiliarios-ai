import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0420-15 — "A casa que estala à noite" (grade 20/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Casa no escuro e estalo → sol e peças que crescem → lua, peças encolhem, raspam → rua quieta, estalo aparece → aviso na primeira noite → quatro perguntas → esfriando → engenheiro → eletricista → anotar com data → avisado × escondido.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Lua (centro em 0). */
const Lua: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M26 -60 A62 62 0 1 0 60 34 A52 52 0 0 1 26 -60 Z" {...L} stroke={k} strokeWidth={13} />;
/** Sol (centro em 0). */
const Sol: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={14}><circle r={50} />{[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d="M0 -78 V-108" transform={`rotate(${a})`} />)}</g>;
/** Estalo: riscos abertos (centro em 0). */
const Est: React.FC<{ x: number; y: number; s?: number; k: string; p: number }> = ({ x, y, s = 1, k, p }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={17} opacity={Math.min(1, p * 1.4)}>{[-60, -20, 20, 60].map((a) => <path key={a} d={`M0 ${-46 - 20 * p} V${-70 - 50 * p}`} transform={`rotate(${a})`} />)}</g>;
/** Casa de noite (base em 0, ~520 × 430): `e` estalo 0–1. */
export const Csn: React.FC<{ x: number; y: number; s?: number; k: string; e: number; ke: string }> = ({ x, y, s = 1, k, e, ke }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={17}><path d="M-190 0 V-200 H190 V0 Z" fill={FUNDO} /><path d="M-250 -190 L0 -380 L250 -190 Z" fill={FUNDO} /><path d="M-130 -232 H130 M-70 -282 H70" strokeWidth={11} /><path d="M-40 0 V-110 H40 V0 M-140 -140 H-84 V-84 H-140 Z M84 -140 H140 V-84 H84 Z" strokeWidth={12} /><path d="M30 -360 l20 34 l-22 20 l26 30" stroke={ke} strokeWidth={14} opacity={e} /><Est x={64} y={-352} k={ke} p={e} /></g>;
const LE = (a: number, b: number, q: number) => a + (b - a) * q;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const dia = seg("dia") - 0.05, noi = seg("noite") - 0.05, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, qua = c.a_quatro - 1.9, esf = c.a_esfriando - 2.3, eng = c.a_engenheiro - 1.9, ele = c.a_eletricista - 1.9, dgn = c.a_diagnostico - 1.1, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, dia - 0.2), s2 = w(dia, noi - 0.2), s3 = w(noi, vir - 0.2), s4 = w(vir, aca - 0.2), s5 = w(aca, qua - 0.2), s6 = w(qua, esf - 0.2), s7 = w(esf, eng - 0.2), s8 = w(eng, ele - 0.2), s9 = w(ele, dgn - 0.2), s10 = w(dgn, fim - 0.2), s11 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const av = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={880} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  const cre = prog(t, c.t_crescem - 0.4, 0.9, ease.inOut), enc = prog(t, c.p_encolhe - 0.4, 0.8, ease.inOut), ras = li(c.p_raspa) * (1 - li(c.p_estala + 0.3)) * 10 * Math.sin(t * 26);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_teto, s: 1.0, e: ease.inOut }, { t: c.h_cima, s: 1.02, e: ease.inOut }, { t: c.t_sol, s: 1.0, e: ease.inOut }, { t: c.t_metal, s: 1.02, e: ease.inOut }, { t: c.t_crescem, s: 1.0, e: ease.inOut }, { t: c.p_encolhe, s: 1.02, e: ease.inOut }, { t: c.p_raspa, s: 1.0, e: ease.inOut }, { t: c.p_estala, s: 1.02, e: ease.inOut }, { t: c.v_alto, s: 1.0, e: ease.inOut }, { t: c.v_quieta, s: 1.02, e: ease.inOut }, { t: c.a_primeira, s: 1.0, e: ease.inOut }, { t: c.a_avise, s: 1.02, e: ease.inOut }, { t: c.a_quente, s: 1.0, e: ease.inOut }, { t: c.a_forte, s: 1.02, e: ease.inOut }, { t: c.a_trinca, s: 1.0, e: ease.inOut }, { t: c.a_cheiro, s: 1.02, e: ease.inOut }, { t: c.a_esfriando, s: 1.0, e: ease.inOut }, { t: c.a_engenheiro, s: 1.02, e: ease.inOut }, { t: c.a_eletricista, s: 1.0, e: ease.inOut }, { t: c.a_diagnostico, s: 1.02, e: ease.inOut }, { t: c.a_data, s: 1.0, e: ease.inOut }, { t: c.d_avisado, s: 1.02, e: ease.inOut }, { t: c.d_escondido, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o teto estalou */}
          {s1 > 0.01 ? <g opacity={s1}><Lua x={210} y={690} s={0.9} k={NOIR.cinza} /><Csn x={570} y={1160} s={1.1} k={NOIR.branco} e={li(c.h_teto)} ke={VIVA} />{li(c.h_cima) > 0.01 ? <g opacity={li(c.h_cima)}><Tx x={890} y={800} s={170} cor={NOIR.branco}>?</Tx></g> : null}</g> : null}
          {/* 2 · de dia, cresce */}
          {s2 > 0.01 ? <g opacity={s2}><H /><Sol x={540} y={700} s={0.84} k={ac(c.t_sol)} />{[["telha", c.t_sol + 0.9], ["madeira", c.t_metal - 0.8], ["metal", c.t_metal]].map(([a, k], i) => { const L0 = 470 + 190 * cre; return <g key={a as string}><rect x={540 - L0 / 2} y={836 + i * 112} width={L0} height={88} rx={16} {...L} stroke={cre > 0.5 ? A.hex : ac(k as number)} strokeWidth={14} fill={FUNDO} /><Tx x={540} y={898 + i * 112} s={54} cor={cre > 0.5 ? A.hex : ac(k as number)}>{a}</Tx></g>; })}</g> : null}
          {/* 3 · de noite, encolhe e raspa */}
          {s3 > 0.01 ? <g opacity={s3}><H v={li(c.p_estala) > 0.5} /><Lua x={540} y={690} s={0.84} k={NOIR.branco} />{[0, 1].map((i) => { const L0 = LE(660, 480, enc); return <rect key={i} x={540 - L0 / 2 + (i ? ras : -ras)} y={862 + i * 130} width={L0} height={122} rx={18} {...L} stroke={li(c.p_estala) > 0.5 ? VIVA : NOIR.branco} strokeWidth={16} fill={FUNDO} />; })}<path d="M190 1160 H330 m-34 -26 l34 26 l-34 26 M890 1160 H750 m34 -26 l-34 26 l34 26" {...L} stroke={A.hex} strokeWidth={15} opacity={enc * (1 - li(c.p_estala))} /><Est x={540} y={900} s={1.1} k={VIVA} p={li(c.p_estala)} /></g> : null}
          {/* 4 · a rua ficou quieta */}
          {s4 > 0.01 ? <g opacity={s4}><H />{Array.from({ length: 13 }, (_, i) => { const q = li(c.v_quieta), h = i === 6 ? 400 : LE(120 + 130 * Math.abs(Math.sin(i * 1.9 + t * 6)), 20, q); return <path key={i} d={`M${216 + i * 54} ${880 - h / 2} V${880 + h / 2}`} {...L} stroke={i === 6 ? (q > 0.5 ? A.hex : NOIR.branco) : NOIR.cinza} strokeWidth={24} opacity={i === 6 ? 0.35 + 0.65 * li(c.v_alto) : 1} />; })}<Tx x={290} y={1150} s={54} cor={NOIR.cinza}>a rua</Tx><Tx x={560} y={1150} s={54} cor={li(c.v_quieta) > 0.5 ? A.hex : NOIR.branco}>estalo</Tx></g> : null}
          {/* 5 · avise antes */}
          {s5 > 0.01 ? <g opacity={s5}><H /><Figura t={t} x={270} y={1146} s={1.25} pose="pe" tom="verde" /><Figura t={t} x={820} y={1146} s={1.25} pose="pe" tom="luz" /><g opacity={li(c.a_primeira - 0.6)}><path d="M300 640 H790 V780 H440 L372 830 L384 780 H300 Z" {...L} stroke={ac(c.a_avise)} strokeWidth={15} fill={FUNDO} /><Tx x={545} y={732} s={62} cor={ac(c.a_avise)}>ela estala</Tx></g></g> : null}
          {/* 6 · quatro perguntas */}
          {s6 > 0.01 ? <g opacity={s6}><H />{[c.a_quente, c.a_forte, c.a_trinca, c.a_cheiro].map((k, i) => <g key={k} transform={`translate(${348 + (i % 2) * 384} ${750 + Math.floor(i / 2) * 270})`}><rect x={-172} y={-122} width={344} height={244} rx={24} {...L} stroke={ac(k)} strokeWidth={15} fill={FUNDO} />{i === 0 ? <Sol x={0} y={0} s={0.74} k={ac(k)} /> : i === 1 ? <path d="M-90 60 V20 M-30 60 V-14 M30 60 V-48 M90 60 V-80" {...L} stroke={ac(k)} strokeWidth={26} /> : i === 2 ? <path d="M-20 -86 l34 50 l-44 30 l50 40 l-26 50" {...L} stroke={ac(k)} strokeWidth={17} /> : <path d="M-56 74 q-34 -40 0 -76 t0 -76 M6 74 q-34 -40 0 -76 t0 -76 M68 74 q-34 -40 0 -76 t0 -76" {...L} stroke={ac(k)} strokeWidth={16} />}</g>)}</g> : null}
          {/* 7 · só esfriando */}
          {s7 > 0.01 ? <g opacity={s7}><H /><path d="M300 1010 V690 Q300 640 350 640 Q400 640 400 690 V1010 A84 84 0 1 1 300 1010 Z" {...L} stroke={NOIR.branco} strokeWidth={16} fill={FUNDO} /><circle cx={350} cy={1076} r={46} fill={A.hex} /><path d={`M350 1060 V${LE(700, 960, prog(t, c.a_esfriando - 1.2, 1.2, ease.inOut))}`} {...L} stroke={A.hex} strokeWidth={30} /><path d="M560 900 l90 96 l190 -220" {...L} stroke={A.hex} strokeWidth={34} opacity={li(c.a_esfriando)} /></g> : null}
          {/* 8 · engenheiro */}
          {s8 > 0.01 ? <g opacity={s8}><H /><Figura t={t} x={300} y={1146} s={1.35} pose="pe" tom={li(c.a_engenheiro) > 0.5 ? "verde" : "luz"} /><path d="M244 786 Q244 732 300 732 Q356 732 356 786 Z M222 788 H378" {...L} stroke={ac(c.a_engenheiro)} strokeWidth={13} fill={FUNDO} /><path d="M520 650 H900 V1140 H520 Z" {...L} stroke={NOIR.branco} strokeWidth={17} fill={FUNDO} /><path d="M740 660 l-44 110 l66 70 l-80 110 l50 180" {...L} stroke={VIVA} strokeWidth={20} /></g> : null}
          {/* 9 · eletricista */}
          {s9 > 0.01 ? <g opacity={s9}><H /><rect x={370} y={790} width={340} height={340} rx={40} {...L} stroke={NOIR.branco} strokeWidth={17} fill={FUNDO} /><circle cx={480} cy={960} r={24} fill={av(c.a_eletricista - 1.2)} /><circle cx={600} cy={960} r={24} fill={av(c.a_eletricista - 1.2)} /><path d={`M460 760 q-34 -36 0 -70 t0 -70 M540 760 q-34 -36 0 -70 t0 -70 M620 760 q-34 -36 0 -70 t0 -70`} {...L} stroke={VIVA} strokeWidth={17} opacity={li(c.a_eletricista - 1.2)} /><path d="M832 800 L770 922 H820 L796 1040 L880 890 H830 Z" {...L} stroke={ac(c.a_eletricista)} strokeWidth={15} fill={FUNDO} /></g> : null}
          {/* 10 · anote a data */}
          {s10 > 0.01 ? <g opacity={s10}><H /><path d="M260 640 H820 V1150 H260 Z M260 740 H820" {...L} stroke={NOIR.branco} strokeWidth={17} fill={FUNDO} /><Tx x={540} y={712} s={56} cor={ac(c.a_data)}>20/04</Tx>{["dia quente", "sem trinca", "sem cheiro"].map((a, i) => <g key={a} opacity={0.2 + 0.8 * li(c.a_diagnostico + 0.5 + i * 0.35)}><path d={`M316 ${824 + i * 116} l18 20 l36 -42`} {...L} stroke={A.hex} strokeWidth={15} /><Tx x={590} y={844 + i * 116} s={58} cor={NOIR.branco}>{a}</Tx></g>)}</g> : null}
          {/* 11 · avisado × escondido */}
          {s11 > 0.01 ? <g opacity={s11}><H /><Lua x={220} y={690} s={0.9} k={A.hex} /><Csn x={560} y={1160} s={1.1} k={A.hex} e={0.55} ke={li(c.d_escondido) > 0.5 ? VIVA : A.hex} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={dia - 0.2} linhas={[{ texto: "O TETO", size: 124 }, { texto: "ESTALOU", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={dia + 0.2} ate={noi - 0.2} linhas={[{ texto: "NO CALOR,", size: 120 }, { texto: "TUDO CRESCE", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={noi + 0.2} ate={vir - 0.2} linhas={[{ texto: "NO FRIO,", size: 120 }, { texto: "ENCOLHE E RASPA", cor: "verde", size: 84 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.2} ate={aca - 0.2} linhas={[{ texto: "DE MADRUGADA,", size: 92 }, { texto: "APARECE MAIS", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.2} ate={qua - 0.2} linhas={[{ texto: "AVISE", size: 130 }, { texto: "ANTES", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={qua + 0.2} ate={esf - 0.2} linhas={[{ texto: "QUATRO", size: 124 }, { texto: "PERGUNTAS", cor: "verde", size: 122 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={esf + 0.2} ate={eng - 0.2} linhas={[{ texto: "SÓ CALOR?", size: 116 }, { texto: "É NORMAL", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={eng + 0.2} ate={ele - 0.2} linhas={[{ texto: "TRINCA?", size: 124 }, { texto: "ENGENHEIRO", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ele + 0.2} ate={dgn - 0.2} linhas={[{ texto: "QUEIMADO?", size: 114 }, { texto: "ELETRICISTA", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={dgn + 0.2} ate={fim - 0.2} linhas={[{ texto: "PERGUNTE", size: 118 }, { texto: "E ANOTE", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.2} ate={c.cta_quer - 0.2} linhas={[{ texto: "BARULHO AVISADO", size: 82 }, { texto: "VIRA DETALHE", cor: "verde", size: 104 }]} top={250} respiro={20} />
    </div>
  );
};
