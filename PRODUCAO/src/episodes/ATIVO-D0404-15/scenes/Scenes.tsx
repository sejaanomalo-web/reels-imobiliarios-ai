import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0404-15 — "A porta que não chega ao chão" (grade 04/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Cabine com o vão aceso → rodo passando → alguém caído e quem percebe → ar por baixo → banheiro de casa fechado → grade no teto → papel no exaustor → grudou × caiu → pontinhos no canto → destino do duto → anúncio honesto → janela × saída.
 * Desenhos ilustrativos. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Cabine de banheiro público (chão em 0, ~640 × 560): `k` cor do vão, `p` pés aparecendo. */
export const Cbn: React.FC<{ x: number; y: number; s?: number; k: string; p?: boolean }> = ({ x, y, s = 1, k, p }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-300 -560 V0 M300 -560 V0 M-300 -540 H300" {...L} strokeWidth={18} />{p ? [-46, 46].map((q) => <path key={q} d={`M${q} -110 V-26 m-34 12 q34 -36 68 0 Z`} {...L} stroke={NOIR.cinza} strokeWidth={15} fill={FUNDO} />) : null}<rect x={-270} y={-510} width={540} height={390} rx={10} {...L} strokeWidth={17} fill={FUNDO} /><circle cx={204} cy={-300} r={20} {...L} strokeWidth={13} /><path d="M-264 -58 H264" {...L} stroke={k} strokeWidth={14} strokeDasharray="30 26" /><path d="M-360 0 H360" {...L} stroke={k} strokeWidth={18} /></g>;
/** Grade do exaustor (centro em 0, 300 × 300): `g` giro das pás. */
const Grd: React.FC<{ x: number; y: number; s?: number; k: string; g?: number }> = ({ x, y, s = 1, k, g = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-150} y={-150} width={300} height={300} rx={26} {...L} stroke={k} strokeWidth={17} fill={FUNDO} /><circle r={112} {...L} stroke={k} strokeWidth={12} /><g transform={`rotate(${g})`}>{[0, 90, 180, 270].map((r) => <path key={r} transform={`rotate(${r})`} d="M0 -14 C40 -30 54 -70 22 -98 C-8 -84 -22 -50 0 -14 Z" {...L} stroke={k} strokeWidth={11} />)}</g><circle r={15} {...L} stroke={k} strokeWidth={11} fill={FUNDO} /></g>;
/** Folha de papel (centro em 0, 190 × 150), ondulada. */
const Ppl: React.FC<{ x: number; y: number; r?: number; k: string }> = ({ x, y, r = 0, k }) => <path transform={`translate(${x} ${y}) rotate(${r})`} d="M-95 -70 Q-48 -88 0 -70 T95 -70 V66 Q48 48 0 66 T-95 66 Z" {...L} stroke={k} strokeWidth={14} fill={FUNDO} />;
/** Seta de ar ondulada (origem em 0, para a direita). */
const Ar: React.FC<{ x: number; y: number; w: number; k: string; t: number; r?: number }> = ({ x, y, w, k, t, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`} {...L} stroke={k} strokeWidth={15}><path d={`M0 0 q${w / 8} ${-26 - 6 * Math.sin(t * 5)} ${w / 4} 0 t${w / 4} 0 t${w / 4} 0 t${w / 4} 0`} /><path d={`M${w - 30} -34 L${w + 8} 0 L${w - 30} 34`} /></g>;
/** Janela (centro em 0, 260 × 260): `z` riscada. */
const Jna: React.FC<{ x: number; y: number; s?: number; k: string; z?: number }> = ({ x, y, s = 1, k, z = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g {...L} stroke={k} strokeWidth={16}><rect x={-130} y={-130} width={260} height={260} rx={14} fill={FUNDO} /><path d="M0 -130 V130 M-130 0 H130" /></g>{z > 0.02 ? <path d="M-170 170 L170 -170" {...L} stroke={VIVA} strokeWidth={24} pathLength={1} strokeDasharray={`${z} 2`} /> : null}</g>;
/** Certo (centro em 0). */
const Sin: React.FC<{ x: number; y: number; o?: number; s?: number }> = ({ x, y, o = 1, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={A.hex} strokeWidth={15} opacity={o}><circle r={42} fill={FUNDO} /><path d="M-18 2 l13 14 l24 -30" /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const lim = seg("limpar") - 0.05, cai = c.t_cair - 2.0, arr = seg("ar") - 0.05, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, exa = c.a_exaustor - 0.9, gru = c.a_grudou - 0.35, can = c.a_cantos - 1.1, zel = c.a_anuncio - 3.5, anu = c.a_anuncio - 1.1, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, lim - 0.2), s2 = w(lim, cai - 0.2), s3 = w(cai, arr - 0.2), s4 = w(arr, vir - 0.2), s5 = w(vir, aca - 0.2), s6 = w(aca, exa - 0.2), s7 = w(exa, gru - 0.2), s8 = w(gru, can - 0.2), s9 = w(can, zel - 0.2), s10 = w(zel, anu - 0.2), s11 = w(anu, fim - 0.2), s12 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={870} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  const rodo = 200 + 640 * prog(t, c.t_limpar - 0.3, 1.2, ease.inOut);
  const sobe = prog(t, c.a_papel - 0.9, 0.8, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_porta, s: 1.0, e: ease.inOut }, { t: c.h_chao, s: 1.02, e: ease.inOut }, { t: c.t_limpar, s: 1.0, e: ease.inOut }, { t: c.t_cair, s: 1.02, e: ease.inOut }, { t: c.p_ar, s: 1.0, e: ease.inOut }, { t: c.p_cheiro, s: 1.02, e: ease.inOut }, { t: c.v_fecha, s: 1.0, e: ease.inOut }, { t: c.v_janela, s: 1.02, e: ease.inOut }, { t: c.a_grade, s: 1.0, e: ease.inOut }, { t: c.a_exaustor, s: 1.02, e: ease.inOut }, { t: c.a_grudou, s: 1.0, e: ease.inOut }, { t: c.a_cantos, s: 1.02, e: ease.inOut }, { t: c.a_pretos, s: 1.0, e: ease.inOut }, { t: c.a_anuncio, s: 1.02, e: ease.inOut }, { t: c.a_testado, s: 1.0, e: ease.inOut }, { t: c.d_janela, s: 1.02, e: ease.inOut }, { t: c.d_saida, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a cabine e o vão */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Cbn x={540} y={1160} s={1.02} k={ac(c.h_chao)} p /></g> : null}
          {/* 2 · o rodo passa */}
          {s2 > 0.01 ? <g opacity={s2}><H /><Cbn x={540} y={1160} s={1.02} k={A.hex} /><g transform={`translate(${rodo} 1140)`} {...L} strokeWidth={18}><path d="M-84 0 H84 M0 0 L-150 -330" /></g></g> : null}
          {/* 3 · quem caiu e quem percebe */}
          {s3 > 0.01 ? <g opacity={s3}><H v={li(c.t_cair) > 0.5} /><Cbn x={620} y={1150} s={1.0} k={vv(c.t_cair)} /><g opacity={li(c.t_cair)}><path d="M450 1112 H730" {...L} stroke={VIVA} strokeWidth={30} /><circle cx={784} cy={1108} r={26} {...L} stroke={VIVA} strokeWidth={15} fill={FUNDO} /></g><g opacity={li(cai + 0.3)}><Figura t={t} x={190} y={1150} s={1.24} pose={li(c.t_cair) > 0.5 ? "apontando" : "pe"} tom="luz" /></g></g> : null}
          {/* 4 · o ar passa por baixo */}
          {s4 > 0.01 ? <g opacity={s4}><H /><Cbn x={540} y={1130} s={0.96} k={ac(c.p_ar)} />{li(c.p_ar - 0.1) > 0.02 ? <g opacity={li(c.p_ar - 0.1)}><Ar x={120} y={1102} w={820 * prog(t, c.p_ar - 0.3, 0.9, ease.out) + 40} k={A.hex} t={t} /></g> : null}<g opacity={li(c.p_cheiro) * (1 - 0.8 * prog(t, c.p_cheiro + 0.2, 0.9))}>{[430, 540, 650].map((x, i) => <path key={x} transform={`translate(${x + 330 * prog(t, c.p_cheiro - 0.1, 1.1, ease.in)} 850)`} d={`M0 90 q-30 -40 0 -80 t0 -80 t0 -${60 + i * 8}`} {...L} stroke={NOIR.cinza} strokeWidth={15} />)}</g></g> : null}
          {/* 5 · em casa, tudo fechado */}
          {s5 > 0.01 ? <g opacity={s5}><H v={li(c.v_janela) > 0.5} /><path d="M130 580 H950 V1160 H130 Z" {...L} strokeWidth={18} /><rect x={200} y={700} width={270} height={452} rx={10} {...L} stroke={vv(c.v_fecha)} strokeWidth={17} fill={FUNDO} /><circle cx={424} cy={930} r={17} {...L} stroke={vv(c.v_fecha)} strokeWidth={13} /><g opacity={0.35 + 0.65 * li(c.v_janela)}><Jna x={720} y={830} s={0.94} k={NOIR.cinza} z={li(c.v_janela)} /></g></g> : null}
          {/* 6 · procure a grade */}
          {s6 > 0.01 ? <g opacity={s6}><H /><path d="M130 590 H950 V1170 H130 Z" {...L} strokeWidth={18} /><rect x={410} y={564} width={260} height={56} rx={10} {...L} stroke={ac(c.a_grade)} strokeWidth={15} fill={FUNDO} /><path d="M460 570 V614 M510 570 V614 M570 570 V614 M620 570 V614" {...L} stroke={ac(c.a_grade)} strokeWidth={11} /><g opacity={li(c.a_grade + 0.4)}><Grd x={800} y={740} s={0.52} k={A.hex} /></g><g {...L} stroke={NOIR.cinza} strokeWidth={15}><path d="M200 1160 V1010 H330 V1160 M190 1010 Q265 960 340 1010" /></g><Figura t={t} x={550} y={1160} s={1.3} pose="apontando" tom="luz" />{li(c.a_grade) > 0.5 ? <path d="M540 780 V664 m-26 30 l26 -32 l26 32" {...L} stroke={A.hex} strokeWidth={14} /> : null}</g> : null}
          {/* 7 · o papel na grade */}
          {s7 > 0.01 ? <g opacity={s7}><H /><Grd x={540} y={780} s={1.3} k={ac(c.a_exaustor)} g={li(c.a_exaustor) * (t - c.a_exaustor) * 420} /><g opacity={li(c.a_papel - 1.5)}><Ppl x={540} y={1100 - 170 * sobe} r={3 * Math.sin(t * 4)} k={NOIR.branco} /></g></g> : null}
          {/* 8 · grudou × caiu */}
          {s8 > 0.01 ? <g opacity={s8}><H />{["puxando", "fraco"].map((a, i) => { const k = i ? c.a_caiu : c.a_grudou, cor = i ? vv(k) : ac(k); return <g key={a} transform={`translate(${290 + i * 500} 0)`} opacity={0.35 + 0.65 * li(k)}><Grd x={0} y={740} s={1.0} k={cor} g={t * (i ? 40 : 420)} />{i ? <Ppl x={30 * Math.sin(t * 3)} y={770 + 240 * prog(t, k - 0.25, 0.7, ease.in)} r={14 * Math.sin(t * 3)} k={cor} /> : <Ppl x={0} y={770} k={cor} />}<Tx x={0} y={1170} s={84} cor={cor}>{a}</Tx></g>; })}</g> : null}
          {/* 9 · canto do teto */}
          {s9 > 0.01 ? <g opacity={s9}><H v={li(c.a_pretos) > 0.5} /><path d="M540 860 V1170 M540 860 L130 610 M540 860 L950 610" {...L} stroke={ac(c.a_cantos)} strokeWidth={19} />{[[430, 850], [490, 900], [585, 900], [650, 850], [460, 960], [610, 965], [380, 800], [700, 795], [505, 800], [575, 795], [500, 1020], [585, 1030]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={(13 + (i % 3) * 5) * prog(t, c.a_pretos - 0.35 + i * 0.05, 0.25)} {...L} strokeWidth={0} fill={VIVA} />)}</g> : null}
          {/* 10 · para onde vai o duto */}
          {s10 > 0.01 ? <g opacity={s10}><H /><path d="M190 1160 V640 H650 V1160 M190 900 H650 M130 1168 H950" {...L} strokeWidth={17} /><path d="M360 1010 V960 H560 V600" {...L} stroke={A.hex} strokeWidth={34} pathLength={1} strokeDasharray={`${prog(t, zel + 0.5, 1.2, ease.inOut)} 2`} /><g opacity={li(zel + 1.6)}><Ar x={560} y={580} w={170} k={A.hex} t={t} r={-20} /></g><Tx x={820} y={880} s={190} cor={A.hex} o={li(zel + 1.2)}>?</Tx><Figura t={t} x={820} y={1160} s={0.9} pose="pe" tom="luz" /></g> : null}
          {/* 11 · o anúncio */}
          {s11 > 0.01 ? <g opacity={s11}><H /><rect x={150} y={590} width={780} height={580} rx={36} {...L} stroke={ac(c.a_anuncio)} strokeWidth={18} fill={FUNDO} /><Tx x={540} y={706} s={84}>anúncio</Tx><path d="M210 758 H870" {...L} stroke={NOIR.cinza} strokeWidth={13} /><g opacity={li(c.a_anuncio + 0.9)}><Tx x={540} y={880} s={64}>banheiro sem janela</Tx></g><g opacity={li(c.a_testado)}><Sin x={264} y={1040} s={1.1} /><Tx x={600} y={1036} s={66} cor={A.hex}>exaustor</Tx><Tx x={600} y={1110} s={66} cor={A.hex}>testado</Tx></g></g> : null}
          {/* 12 · janela × saída */}
          {s12 > 0.01 ? <g opacity={s12}><H /><Jna x={290} y={860} s={1.14} k={NOIR.cinza} z={li(c.d_janela)} /><g opacity={0.3 + 0.7 * li(c.d_saida)}><Grd x={780} y={960} s={0.96} k={ac(c.d_saida)} g={t * 420} />{li(c.d_saida) > 0.5 ? <path d="M780 780 V620 m-44 50 l44 -54 l44 54" {...L} stroke={A.hex} strokeWidth={24} /> : null}</g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={lim - 0.2} linhas={[{ texto: "A PORTA", size: 116 }, { texto: "NÃO CHEGA", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lim + 0.25} ate={cai - 0.2} linhas={[{ texto: "PARA LIMPAR", size: 100 }, { texto: "MAIS RÁPIDO", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cai + 0.25} ate={arr - 0.2} linhas={[{ texto: "E PERCEBER", size: 104 }, { texto: "QUEM CAIU", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={arr + 0.25} ate={vir - 0.2} linhas={[{ texto: "O AR", size: 124 }, { texto: "PASSA", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={aca - 0.2} linhas={[{ texto: "EM CASA", size: 116 }, { texto: "POR ONDE SAI?", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.25} ate={exa - 0.2} linhas={[{ texto: "PROCURE", size: 116 }, { texto: "A GRADE", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={exa + 0.25} ate={gru - 0.2} linhas={[{ texto: "TESTE", size: 120 }, { texto: "DO PAPEL", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={gru + 0.25} ate={can - 0.2} linhas={[{ texto: "GRUDOU", size: 112 }, { texto: "OU CAIU?", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={can + 0.25} ate={zel - 0.2} linhas={[{ texto: "OLHE O CANTO", size: 96 }, { texto: "DO TETO", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={zel + 0.25} ate={anu - 0.2} linhas={[{ texto: "PARA ONDE", size: 108 }, { texto: "VAI O DUTO?", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={anu + 0.25} ate={fim - 0.2} linhas={[{ texto: "ESCREVA", size: 116 }, { texto: "SEM ESCONDER", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "NÃO É JANELA", size: 96 }, { texto: "É SAÍDA", cor: "verde", size: 120 }]} top={250} respiro={20} />
    </div>
  );
};
