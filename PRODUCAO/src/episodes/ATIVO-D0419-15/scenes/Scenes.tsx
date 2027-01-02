import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0419-15 — "A lâmpada que não apaga" (grade 19/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Clique e brilho fraco → sobra de energia → interruptor com luzinha → fio trocado → desliga embaixo, energia em cima → cortina → conte até dez → anote o cômodo → olhe o interruptor → não mexa → eletricista → recibo na pasta → o escuro prova.
 * Desenhos ilustrativos, não são esquema elétrico. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Lâmpada pendurada (bocal em 0): `g` brilho 0–1, `kg` cor do brilho. */
export const Lmp: React.FC<{ x: number; y: number; s?: number; k: string; g: number; kg: string }> = ({ x, y, s = 1, k, g, kg }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M0 -50 V-170" /><path d="M-44 -50 H44 V30 H-44 Z" fill={FUNDO} /><path d="M-44 -22 H44 M-44 4 H44" strokeWidth={9} /><path d="M-44 30 Q-52 70 -92 110 Q-134 160 -118 222 Q-90 300 0 300 Q90 300 118 222 Q134 160 92 110 Q52 70 44 30 Z" fill={FUNDO} /><path d="M-44 30 Q-52 70 -92 110 Q-134 160 -118 222 Q-90 300 0 300 Q90 300 118 222 Q134 160 92 110 Q52 70 44 30 Z" fill={kg} stroke="none" opacity={0.75 * g} /><path d="M-40 190 L-18 130 L18 190 L40 130" stroke={g > 0.05 ? kg : k} strokeWidth={10} opacity={g > 0.05 ? 0.5 + 0.5 * g : 0.5} />{[200, 236, 270, 304, 340].map((a) => <path key={a} d="M0 158 V186" transform={`rotate(${a - 270} 0 170) translate(0 166)`} stroke={kg} strokeWidth={13} opacity={g} />)}</g>;
/** Interruptor (centro em 0, 220 × 320): `on` tecla para cima, `p` luzinha. */
const Itr: React.FC<{ x: number; y: number; s?: number; k: string; on: boolean; p?: string }> = ({ x, y, s = 1, k, on, p }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><rect x={-110} y={-160} width={220} height={320} rx={26} fill={FUNDO} /><path d="M-56 -104 H56 V104 H-56 Z" /><path d={on ? "M-56 0 H56 V104 H-56 Z" : "M-56 -104 H56 V0 H-56 Z"} fill={k} fillOpacity={0.28} strokeWidth={11} />{p ? <circle cx={0} cy={on ? -52 : 52} r={19} fill={p} stroke={p} strokeWidth={5} /> : null}</g>;
/** Raio (centro em 0). */
const Rai: React.FC<{ x: number; y: number; s?: number; k: string; o?: number }> = ({ x, y, s = 1, k, o = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M14 -70 L-36 12 H-4 L-16 70 L38 -16 H6 Z" {...L} stroke={k} strokeWidth={11} fill={k} fillOpacity={0.3} opacity={o} />;
const LE = (a: number, b: number, q: number) => a + (b - a) * q;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const sob = seg("sobra") - 0.05, fio = seg("fio") - 0.05, tro = c.p_trocado - 0.9, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, dez = c.a_dez - 0.9, itr = c.a_interruptor - 0.9, mex = c.a_mexa - 0.95, ele = c.a_eletricista - 2.0, rec = c.a_recibo - 1.1, pap = c.a_papel - 3.6, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, sob - 0.2), s2 = w(sob, fio - 0.2), s3 = w(fio, tro - 0.2), s4 = w(tro, vir - 0.2), s5 = w(vir, aca - 0.2), s6 = w(aca, dez - 0.2), s7 = w(dez, itr - 0.2), s8 = w(itr, mex - 0.2), s9 = w(mex, ele - 0.2), s10 = w(ele, rec - 0.2), s11 = w(rec, pap - 0.2), s12 = w(pap, fim - 0.2), s13 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={880} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  const pis = 0.25 + 0.55 * Math.abs(Math.sin(t * 5));
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_apagou, s: 1.0, e: ease.inOut }, { t: c.h_acesa, s: 1.02, e: ease.inOut }, { t: c.t_fantasma, s: 1.0, e: ease.inOut }, { t: c.t_led, s: 1.02, e: ease.inOut }, { t: c.t_acende, s: 1.0, e: ease.inOut }, { t: c.p_interruptor, s: 1.02, e: ease.inOut }, { t: c.p_trocado, s: 1.0, e: ease.inOut }, { t: c.p_errado, s: 1.02, e: ease.inOut }, { t: c.v_desliga, s: 1.0, e: ease.inOut }, { t: c.v_cima, s: 1.02, e: ease.inOut }, { t: c.a_escuro, s: 1.0, e: ease.inOut }, { t: c.a_cortina, s: 1.02, e: ease.inOut }, { t: c.a_dez, s: 1.0, e: ease.inOut }, { t: c.a_piscando, s: 1.02, e: ease.inOut }, { t: c.a_anote, s: 1.0, e: ease.inOut }, { t: c.a_interruptor, s: 1.02, e: ease.inOut }, { t: c.a_isso, s: 1.0, e: ease.inOut }, { t: c.a_mexa, s: 1.02, e: ease.inOut }, { t: c.a_eletricista, s: 1.0, e: ease.inOut }, { t: c.a_fios, s: 1.02, e: ease.inOut }, { t: c.a_recibo, s: 1.0, e: ease.inOut }, { t: c.a_papel, s: 1.02, e: ease.inOut }, { t: c.d_desligado, s: 1.0, e: ease.inOut }, { t: c.d_escuro, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · desliga e sobra brilho */}
          {s1 > 0.01 ? <g opacity={s1}><Lmp x={380} y={790} s={1.16} k={NOIR.branco} g={t < c.h_apagou + 0.2 ? 1 : 0.3 * li(c.h_acesa - 0.8)} kg={NOIR.branco} /><Itr x={800} y={930} s={0.92} k={NOIR.branco} on={t < c.h_apagou + 0.2} /></g> : null}
          {/* 2 · uma sobra já acende */}
          {s2 > 0.01 ? <g opacity={s2}><H />{li(c.t_led - 0.6) < 0.5 ? <g><path d="M390 1130 V800 Q390 640 540 640 Q690 640 690 800 V1130 L640 1076 L590 1130 L540 1076 L490 1130 L440 1076 Z" {...L} stroke={NOIR.branco} strokeWidth={17} fill={FUNDO} /><circle cx={484} cy={810} r={22} fill={NOIR.branco} /><circle cx={596} cy={810} r={22} fill={NOIR.branco} /><path d="M330 1140 L760 640" {...L} stroke={VIVA} strokeWidth={28} opacity={li(c.t_fantasma)} /></g> : <g><Lmp x={700} y={800} s={1.1} k={NOIR.branco} g={0.55 * li(c.t_acende)} kg={A.hex} /><path d="M170 950 H560" {...L} stroke={NOIR.cinza} strokeWidth={13} strokeDasharray="26 24" />{[0, 1, 2].map((i) => <Rai key={i} x={190 + ((t * 170 + i * 125) % 375)} y={950} s={0.5} k={A.hex} />)}</g>}</g> : null}
          {/* 3 · interruptor com luzinha */}
          {s3 > 0.01 ? <g opacity={s3}><H /><Itr x={540} y={900} s={1.5} k={NOIR.branco} on={false} p={li(c.p_interruptor) > 0.5 ? A.hex : NOIR.cinza} /></g> : null}
          {/* 4 · fio trocado */}
          {s4 > 0.01 ? <g opacity={s4}><H v /><path d={li(c.p_trocado) > 0.5 ? "M160 720 H380 Q520 720 560 820 T740 920 H900" : "M160 720 H900"} {...L} stroke={NOIR.branco} strokeWidth={20} /><path d={li(c.p_trocado) > 0.5 ? "M160 920 H380 Q520 920 560 820 T740 720 H900" : "M160 920 H900"} {...L} stroke={VIVA} strokeWidth={20} /><Rai x={900} y={800} s={0.9} k={VIVA} o={li(c.p_trocado + 0.4)} /><g opacity={li(c.p_errado - 0.6)}><Itr x={290} y={1060} s={0.62} k={NOIR.branco} on={false} /><path d="M290 950 V740" {...L} stroke={NOIR.branco} strokeWidth={13} strokeDasharray="20 18" /><path d="M236 672 L344 772 M344 672 L236 772" {...L} stroke={VIVA} strokeWidth={22} /></g></g> : null}
          {/* 5 · desliga embaixo, energia em cima */}
          {s5 > 0.01 ? <g opacity={s5}><H v={li(c.v_cima) > 0.5} /><path d="M300 940 V620 H720 V660" {...L} stroke={li(c.v_cima) > 0.5 ? VIVA : NOIR.cinza} strokeWidth={17} /><Itr x={300} y={1040} s={0.8} k={ac(c.v_desliga)} on={t < c.v_desliga - 0.1} /><Lmp x={720} y={800} s={1.0} k={NOIR.branco} g={0} kg={VIVA} /><Rai x={860} y={790} s={0.9} k={VIVA} o={li(c.v_cima)} />{li(c.v_cima) > 0.01 ? <circle cx={720} cy={790} r={104} {...L} stroke={VIVA} strokeWidth={13} opacity={li(c.v_cima)} /> : null}</g> : null}
          {/* 6 · feche a cortina */}
          {s6 > 0.01 ? <g opacity={s6}><H /><path d="M270 640 H810 V1130 H270 Z M540 640 V1130 M270 880 H810" {...L} stroke={NOIR.cinza} strokeWidth={14} /><circle cx={680} cy={750} r={46} {...L} stroke={NOIR.branco} strokeWidth={13} /><path d="M200 620 H880" {...L} stroke={NOIR.branco} strokeWidth={19} />{[0, 1].map((i) => { const q = prog(t, c.a_cortina - 0.3, 1.1, ease.inOut), L0 = i ? LE(730, 542, q) : 220, R0 = i ? 860 : LE(350, 538, q), d = (R0 - L0) / 4; return <path key={i} d={`M${L0} 630 H${R0} V1150 q${-d / 2} -26 ${-d} 0 t${-d} 0 t${-d} 0 t${-d} 0 Z`} {...L} stroke={A.hex} strokeWidth={15} fill={FUNDO} />; })}</g> : null}
          {/* 7 · conte até dez e anote */}
          {s7 > 0.01 ? <g opacity={s7}><H v={li(c.a_piscando) > 0.5 && li(c.a_anote) < 0.5} />{["sala", "quarto", "cozinha"].map((a, i) => <g key={a}><Lmp x={250 + i * 290} y={760} s={0.76} k={NOIR.branco} g={i === 1 ? pis * li(c.a_piscando - 0.9) : 0} kg={VIVA} /><Tx x={250 + i * 290} y={1090} s={56} cor={i === 1 ? ac(c.a_anote) : NOIR.cinza}>{a}</Tx></g>)}{li(c.a_anote) > 0.01 ? <path d="M416 1126 H664" {...L} stroke={A.hex} strokeWidth={17} opacity={li(c.a_anote)} /> : null}</g> : null}
          {/* 8 · tem luzinha? */}
          {s8 > 0.01 ? <g opacity={s8}><H /><Itr x={340} y={880} s={1.15} k={ac(c.a_isso - 0.6)} on={false} p={A.hex} /><Itr x={740} y={880} s={1.15} k={NOIR.branco} on={false} /><Tx x={340} y={1150} s={56} cor={ac(c.a_isso - 0.6)}>tem</Tx><Tx x={740} y={1150} s={56} cor={NOIR.branco}>não tem</Tx></g> : null}
          {/* 9 · não mexa */}
          {s9 > 0.01 ? <g opacity={s9}><H v /><path d="M300 1150 L400 690 H470 L570 1150 M384 780 H490 M364 880 H508 M342 980 H532 M322 1080 H552" {...L} stroke={NOIR.branco} strokeWidth={17} /><Lmp x={740} y={790} s={0.96} k={NOIR.branco} g={0.3} kg={NOIR.branco} /><path d={`M230 1150 L${LE(230, 860, li(c.a_mexa))} ${LE(1150, 640, li(c.a_mexa))}`} {...L} stroke={VIVA} strokeWidth={30} opacity={li(c.a_mexa)} /></g> : null}
          {/* 10 · o eletricista */}
          {s10 > 0.01 ? <g opacity={s10}><H /><g opacity={0.3 + 0.7 * li(c.a_eletricista)}><Figura t={t} x={350} y={1146} s={1.4} pose="pe" tom="verde" /><path d="M292 772 Q292 716 350 716 Q408 716 408 772 Z M270 774 H430" {...L} stroke={A.hex} strokeWidth={14} fill={FUNDO} /></g><path d="M610 720 H900 M610 860 H900" {...L} stroke={ac(c.a_fios)} strokeWidth={20} /><path d="M700 1000 l50 54 l100 -116" {...L} stroke={A.hex} strokeWidth={28} opacity={li(c.a_fios + 0.5)} /></g> : null}
          {/* 11 · recibo na pasta */}
          {s11 > 0.01 ? <g opacity={s11}><H /><path d="M260 860 V770 H450 L500 830 H820 V1130 H260 Z" {...L} stroke={NOIR.cinza} strokeWidth={16} fill={FUNDO} /><g transform={`translate(0 ${170 * prog(t, c.a_recibo + 0.3, 0.9, ease.inOut)})`}><path d="M380 640 H700 V1000 l-40 -28 l-40 28 l-40 -28 l-40 28 l-40 -28 l-40 28 l-40 -28 l-40 28 Z" {...L} stroke={ac(c.a_recibo)} strokeWidth={15} fill={FUNDO} /><path d="M440 720 H640 M440 790 H580" {...L} stroke={ac(c.a_recibo)} strokeWidth={14} /></g><path d="M220 920 H860 L820 1150 H260 Z" {...L} stroke={NOIR.branco} strokeWidth={17} fill={FUNDO} /></g> : null}
          {/* 12 · mostra o papel */}
          {s12 > 0.01 ? <g opacity={s12}><H /><Figura t={t} x={270} y={1146} s={1.25} pose="pe" tom="luz" /><Figura t={t} x={810} y={1146} s={1.25} pose="pe" tom="verde" /><g transform={`translate(${LE(680, 540, prog(t, c.a_papel - 0.9, 0.8, ease.inOut))} 860)`} opacity={li(c.a_papel - 0.9)}><path d="M-84 -120 H84 V120 H-84 Z" {...L} stroke={A.hex} strokeWidth={15} fill={FUNDO} /><path d="M-46 -60 H46 M-46 -14 H46" {...L} stroke={A.hex} strokeWidth={13} /><path d="M-36 58 l24 26 l50 -56" {...L} stroke={A.hex} strokeWidth={17} /></g>{li(c.a_papel - 2.9) > 0.01 && li(c.a_papel - 0.9) < 0.5 ? <Tx x={540} y={900} s={150} cor={NOIR.branco}>?</Tx> : null}</g> : null}
          {/* 13 · o escuro prova */}
          {s13 > 0.01 ? <g opacity={s13}><g opacity={1 - 0.75 * li(c.d_escuro)}><Itr x={800} y={930} s={0.92} k={NOIR.branco} on={false} /></g><Halo x={380} y={960} r={360} p={0.6 * li(c.d_escuro)} cor={A.hex} /><Lmp x={380} y={790} s={1.16} k={NOIR.branco} g={0.25 + 0.6 * li(c.d_escuro)} kg={li(c.d_escuro) > 0.5 ? A.hex : NOIR.branco} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={sob - 0.2} linhas={[{ texto: "APAGOU,", size: 124 }, { texto: "E FICOU ACESA", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sob + 0.2} ate={fio - 0.2} linhas={[{ texto: "UMA SOBRA", size: 116 }, { texto: "JÁ ACENDE", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fio + 0.2} ate={tro - 0.2} linhas={[{ texto: "ÀS VEZES,", size: 116 }, { texto: "É A LUZINHA", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tro + 0.2} ate={vir - 0.2} linhas={[{ texto: "OU É", size: 130 }, { texto: "FIO TROCADO", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.2} ate={aca - 0.2} linhas={[{ texto: "DESLIGA AQUI,", size: 98 }, { texto: "FICA LÁ EM CIMA", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.2} ate={dez - 0.2} linhas={[{ texto: "TESTE", size: 130 }, { texto: "DO ESCURO", cor: "verde", size: 126 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={dez + 0.2} ate={itr - 0.2} linhas={[{ texto: "CONTE ATÉ DEZ", size: 98 }, { texto: "E ANOTE", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={itr + 0.2} ate={mex - 0.2} linhas={[{ texto: "OLHE O", size: 120 }, { texto: "INTERRUPTOR", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={mex + 0.2} ate={ele - 0.2} linhas={[{ texto: "NÃO MEXA", size: 120 }, { texto: "VOCÊ MESMO", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ele + 0.2} ate={rec - 0.2} linhas={[{ texto: "CHAME O", size: 120 }, { texto: "ELETRICISTA", cor: "verde", size: 114 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={rec + 0.2} ate={pap - 0.2} linhas={[{ texto: "GUARDE", size: 128 }, { texto: "O RECIBO", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pap + 0.2} ate={fim - 0.2} linhas={[{ texto: "PERGUNTOU?", size: 112 }, { texto: "MOSTRE O PAPEL", cor: "verde", size: 94 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.2} ate={c.cta_quer - 0.2} linhas={[{ texto: "O ESCURO", size: 124 }, { texto: "PROVA", cor: "verde", size: 144 }]} top={250} respiro={20} />
    </div>
  );
};
