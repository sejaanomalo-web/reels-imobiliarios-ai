import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0424-15 — "O canudo que aprendeu a dobrar" (grade 24/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Copo alto e menina → pai vendo o canudo reto → parafuso e fio → sanfona → dobrou o canudo → ficha longa → visita só às duas → quem sumiu → onde parou → três perguntas → noite → hospital → muita gente → reto × dobrado.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Copo com canudo (centro em 0, ~260 × 360 + canudo): `q` dobra 0–1, `k` cor do canudo. */
export const Cpo: React.FC<{ x: number; y: number; s?: number; k: string; q?: number; f?: number }> = ({ x, y, s = 1, k, q = 0, f = 1 }) => <g transform={`translate(${x} ${y}) scale(${s * f} ${s})`}><path d="M-20 130 L30 -230" {...L} stroke={k} strokeWidth={30} />{q > 0.02 ? <g><path d="M12 -196 H56 M8 -222 H60" {...L} stroke={FUNDO} strokeWidth={7} /><path d={`M30 -230 L${30 + 150 * q} ${-230 - 130 * (1 - q) - 20 * q}`} {...L} stroke={k} strokeWidth={30} /></g> : <path d="M30 -230 L48 -360" {...L} stroke={k} strokeWidth={30} />}<path d="M-130 -150 L-96 180 H96 L130 -150 Z" {...L} stroke={NOIR.branco} strokeWidth={19} fill="none" /><path d="M-118 -60 H118" {...L} stroke={NOIR.cinza} strokeWidth={13} /></g>;
/** Balcão (linha em y). */
const Bal: React.FC<{ y: number; x0?: number; x1?: number }> = ({ y, x0 = 470, x1 = 950 }) => <g><path d={`M${x0} ${y} H${x1}`} {...L} stroke={NOIR.branco} strokeWidth={24} /><path d={`M${x0 + 50} ${y} V1170 M${x1 - 50} ${y} V1170`} {...L} stroke={NOIR.cinza} strokeWidth={15} /></g>;
/** Canudo em pé (centro em 0, 90 × 520): `p` parafuso, `v` voltas do fio, `w` sanfona. */
const Cnd: React.FC<{ x: number; y: number; p: number; v: number; w: number }> = ({ x, y, p, v, w }) => <g transform={`translate(${x} ${y})`}><path d="M-48 -260 V260 M48 -260 V260 M-48 260 H48" {...L} stroke={NOIR.branco} strokeWidth={17} />{p > 0.02 && w < 0.5 ? <g transform={`translate(0 ${-250 * (1 - p)})`}><path d="M-66 -200 H66" {...L} stroke={NOIR.cinza} strokeWidth={34} /><path d="M0 -200 V150" {...L} stroke={NOIR.cinza} strokeWidth={26} />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M-26 ${-130 + i * 40} L26 ${-112 + i * 40}`} {...L} stroke={NOIR.cinza} strokeWidth={11} />)}</g> : null}{[0, 1, 2, 3, 4, 5].map((i) => v * 6 > i ? <path key={i} d={w > 0.5 ? `M-48 ${-110 + i * 40} L-76 ${-90 + i * 40} L-48 ${-70 + i * 40} M48 ${-110 + i * 40} L76 ${-90 + i * 40} L48 ${-70 + i * 40}` : `M-62 ${-106 + i * 40} L62 ${-88 + i * 40}`} {...L} stroke={A.hex} strokeWidth={w > 0.5 ? 17 : 13} /> : null)}{v > 0.9 && w < 0.5 ? <path d="M62 112 Q140 130 150 220" {...L} stroke={A.hex} strokeWidth={11} /> : null}</g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const bal = seg("balcao") - 0.05, par = seg("parafuso") - 0.05, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, vis = c.a_visita - 0.5, sum = c.a_sumiram - 2.2, prm = c.a_pararam - 0.5, dob = c.a_dobre - 0.5, noi = c.a_noite - 1.1, hos = c.a_hospitais - 2.5, rec = c.a_reclamou - 3.0, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, bal - 0.2), s2 = w(bal, par - 0.2), s3 = w(par, vir - 0.2), s4 = w(vir, aca - 0.2), s5 = w(aca, vis - 0.2), s6 = w(vis, sum - 0.2), s7 = w(sum, prm - 0.2), s8 = w(prm, dob - 0.2), s9 = w(dob, noi - 0.2), s10 = w(noi, hos - 0.2), s11 = w(hos, rec - 0.2), s12 = w(rec, fim - 0.2), s13 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const av = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const H = () => <Halo x={540} y={880} r={480} p={0.55} cor={A.hex} />;
  const rola = prog(t, c.a_ficha - 0.2, 2.0, ease.inOut), dv = prog(t, c.v_dobrou - 0.2, 0.6, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_canudo, s: 1.0, e: ease.inOut }, { t: c.h_menina, s: 1.02, e: ease.inOut }, { t: c.t_pai, s: 1.0, e: ease.inOut }, { t: c.t_reto, s: 1.02, e: ease.inOut }, { t: c.p_parafuso, s: 1.0, e: ease.inOut }, { t: c.p_fio, s: 1.02, e: ease.inOut }, { t: c.p_sanfona, s: 1.0, e: ease.inOut }, { t: c.v_crescer, s: 1.02, e: ease.inOut }, { t: c.v_dobrou, s: 1.0, e: ease.inOut }, { t: c.a_ficha, s: 1.02, e: ease.inOut }, { t: c.a_visita, s: 1.0, e: ease.inOut }, { t: c.a_sumiram, s: 1.02, e: ease.inOut }, { t: c.a_pararam, s: 1.0, e: ease.inOut }, { t: c.a_dobre, s: 1.02, e: ease.inOut }, { t: c.a_noite, s: 1.0, e: ease.inOut }, { t: c.a_hospitais, s: 1.02, e: ease.inOut }, { t: c.a_deitado, s: 1.0, e: ease.inOut }, { t: c.a_reclamou, s: 1.02, e: ease.inOut }, { t: c.d_esticar, s: 1.0, e: ease.inOut }, { t: c.d_dobre, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a menina não alcança */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Bal y={960} /><Cpo x={700} y={836} s={0.58} k={ac(c.h_canudo)} /><Figura t={t} x={320} y={1170} s={0.94} pose="comemorando" tom="luz" /><path d={`M330 ${840} V700 M296 738 L330 700 L364 738`} {...L} stroke={VIVA} strokeWidth={19} opacity={li(c.h_menina)} /></g> : null}
          {/* 2 · o pai vê o canudo reto */}
          {s2 > 0.01 ? <g opacity={s2}><Bal y={960} x0={560} /><Cpo x={760} y={836} s={0.58} k={av(c.t_reto)} /><Figura t={t} x={430} y={1170} s={0.92} pose="comemorando" tom="luz" /><Figura t={t} x={210} y={1170} s={1.5} pose="pe" tom={li(c.t_pai) > 0.5 ? "verde" : "luz"} /></g> : null}
          {/* 3 · parafuso, fio, sanfona */}
          {s3 > 0.01 ? <g opacity={s3}><H /><Cnd x={540} y={900} p={prog(t, c.p_parafuso - 0.5, 0.8, ease.inOut)} v={prog(t, c.p_fio - 0.7, 1.0, ease.inOut)} w={li(c.p_sanfona)} /></g> : null}
          {/* 4 · dobrou o canudo */}
          {s4 > 0.01 ? <g opacity={s4}><H /><Bal y={960} /><Cpo x={740} y={836} s={0.58} k={dv > 0.1 ? A.hex : NOIR.branco} q={dv} f={-1} /><Figura t={t} x={330} y={1170} s={0.94} pose="pe" tom={dv > 0.5 ? "verde" : "luz"} /></g> : null}
          {/* 5 · ficha de trinta campos */}
          {s5 > 0.01 ? <g opacity={s5}><path d="M280 620 H800 V1180 H280 Z" {...L} stroke={NOIR.branco} strokeWidth={19} fill={FUNDO} /><clipPath id="fch"><rect x={292} y={632} width={496} height={536} /></clipPath><g clipPath="url(#fch)">{Array.from({ length: 16 }, (_, i) => <g key={i} transform={`translate(0 ${680 + i * 92 - 860 * rola})`}><path d="M330 0 H470" {...L} stroke={NOIR.cinza} strokeWidth={13} /><rect x={500} y={-28} width={250} height={56} rx={10} {...L} stroke={av(c.a_ficha)} strokeWidth={11} /></g>)}</g></g> : null}
          {/* 6 · só às duas da tarde */}
          {s6 > 0.01 ? <g opacity={s6}><rect x={170} y={680} width={360} height={400} rx={28} {...L} stroke={NOIR.branco} strokeWidth={19} fill={FUNDO} /><path d="M170 780 H530 M260 640 V710 M440 640 V710" {...L} stroke={NOIR.branco} strokeWidth={17} />{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <rect key={i} x={208 + (i % 3) * 104} y={816 + Math.floor(i / 3) * 84} width={76} height={56} rx={8} {...L} stroke={i % 3 < 2 ? NOIR.cinza : VIVA} strokeWidth={11} />)}<circle cx={750} cy={880} r={180} {...L} stroke={av(c.a_visita)} strokeWidth={21} /><path d="M750 880 V750 M750 880 L814 842" {...L} stroke={av(c.a_visita)} strokeWidth={21} /></g> : null}
          {/* 7 · três que sumiram */}
          {s7 > 0.01 ? <g opacity={s7}>{[250, 540, 830].map((x, i) => <g key={x} opacity={1 - 0.8 * li(c.a_sumiram + i * 0.2)}><Figura t={t} x={x} y={1160} s={1.4} pose="pe" tom="luz" /></g>)}</g> : null}
          {/* 8 · em que passo pararam */}
          {s8 > 0.01 ? <g opacity={s8}><path d="M170 900 H910" {...L} stroke={NOIR.cinza} strokeWidth={15} />{(["fotos", "ficha", "visita"] as const).map((a, i) => <g key={a} transform={`translate(${220 + i * 320} 900)`}><circle r={i === 1 ? 96 : 66} {...L} stroke={i === 1 ? av(c.a_pararam) : i ? NOIR.cinza : NOIR.branco} strokeWidth={19} fill={FUNDO} />{i === 1 ? <path d="M-34 -34 L34 34 M34 -34 L-34 34" {...L} stroke={av(c.a_pararam)} strokeWidth={19} /> : i ? null : <path d="M-26 2 l18 20 l34 -42" {...L} stroke={NOIR.branco} strokeWidth={15} />}<Tx x={0} y={186} s={62} cor={i === 1 ? av(c.a_pararam) : NOIR.branco}>{a}</Tx></g>)}</g> : null}
          {/* 9 · três perguntas */}
          {s9 > 0.01 ? <g opacity={s9}><H />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${i % 2 ? 70 : -30} ${650 + i * 178})`} opacity={0.3 + 0.7 * li(c.a_perguntas + i * 0.25)}><path d="M270 0 H750 Q780 0 780 30 V104 Q780 134 750 134 H370 L310 166 L318 134 H270 Q240 134 240 104 V30 Q240 0 270 0 Z" {...L} stroke={ac(c.a_perguntas + i * 0.25)} strokeWidth={17} fill={FUNDO} /><path d="M300 68 H620" {...L} stroke={NOIR.branco} strokeWidth={19} /><Tx x={706} y={100} s={92} cor={ac(c.a_perguntas + i * 0.25)}>?</Tx></g>)}</g> : null}
          {/* 10 · uma noite por semana */}
          {s10 > 0.01 ? <g opacity={s10}><H /><path d="M820 640 A84 84 0 1 0 890 762 A70 70 0 0 1 820 640 Z" {...L} stroke={ac(c.a_noite)} strokeWidth={17} /><path d="M230 1170 V880 H650 V1170 Z M170 900 L440 690 L710 900" {...L} stroke={NOIR.branco} strokeWidth={21} /><rect x={290} y={940} width={120} height={110} rx={8} fill={ac(c.a_noite)} /><path d="M490 1170 V970 H590 V1170" {...L} stroke={NOIR.branco} strokeWidth={17} /><Figura t={t} x={820} y={1170} s={1.2} pose="pe" tom="verde" /></g> : null}
          {/* 11 · hospital */}
          {s11 > 0.01 ? <g opacity={s11}><H /><path d="M150 800 V1150 M150 1040 H800 M800 1040 V1150" {...L} stroke={NOIR.branco} strokeWidth={22} /><circle cx={250} cy={934} r={54} fill={li(c.a_deitado) > 0.5 ? A.hex : NOIR.branco} /><path d="M330 990 H730" {...L} stroke={li(c.a_deitado) > 0.5 ? A.hex : NOIR.branco} strokeWidth={66} /><g><Cpo x={560} y={806} s={0.56} k={ac(c.a_hospitais)} q={1} f={-1} /></g><path d="M890 640 V760 M830 700 H950" {...L} stroke={ac(c.a_hospitais)} strokeWidth={34} /></g> : null}
          {/* 12 · um facilita, muitos ganham */}
          {s12 > 0.01 ? <g opacity={s12}><H />{[540, 400, 680, 260, 820].map((x, i) => <g key={x} opacity={i ? 0.15 + 0.85 * li(c.a_reclamou - 1.7 + i * 0.35) : 1}><Figura t={t} x={x} y={1170 - (i ? 20 : 0)} s={i ? 1.16 : 1.44} pose="pe" tom="verde" /></g>)}</g> : null}
          {/* 13 · reto e dobrado */}
          {s13 > 0.01 ? <g opacity={s13}><g opacity={0.45 + 0.55 * (1 - li(c.d_dobre))}><Cpo x={300} y={980} s={0.9} k={VIVA} /></g><Cpo x={740} y={980} s={0.9} k={ac(c.d_dobre)} q={li(c.d_dobre)} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={bal - 0.2} linhas={[{ texto: "ELA NÃO", size: 130 }, { texto: "ALCANÇAVA", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={bal + 0.2} ate={par - 0.2} linhas={[{ texto: "O CANUDO", size: 124 }, { texto: "ERA RETO", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={par + 0.2} ate={vir - 0.2} linhas={[{ texto: "PARAFUSO", size: 124 }, { texto: "E FIO DENTAL", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.2} ate={aca - 0.2} linhas={[{ texto: "NÃO A MENINA:", size: 100 }, { texto: "O CANUDO", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.2} ate={vis - 0.2} linhas={[{ texto: "FICHA DE", size: 124 }, { texto: "TRINTA CAMPOS", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vis + 0.2} ate={sum - 0.2} linhas={[{ texto: "VISITA SÓ", size: 124 }, { texto: "ÀS DUAS", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sum + 0.2} ate={prm - 0.2} linhas={[{ texto: "TRÊS PESSOAS", size: 102 }, { texto: "SUMIRAM", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={prm + 0.2} ate={dob - 0.2} linhas={[{ texto: "ONDE ELAS", size: 120 }, { texto: "PARARAM?", cor: "verde", size: 126 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={dob + 0.2} ate={noi - 0.2} linhas={[{ texto: "DOBRE: SÓ", size: 120 }, { texto: "TRÊS AGORA", cor: "verde", size: 114 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={noi + 0.2} ate={hos - 0.2} linhas={[{ texto: "UMA NOITE", size: 120 }, { texto: "POR SEMANA", cor: "verde", size: 114 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={hos + 0.2} ate={rec - 0.2} linhas={[{ texto: "HOSPITAL FOI", size: 110 }, { texto: "O PRIMEIRO", cor: "verde", size: 118 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={rec + 0.2} ate={fim - 0.2} linhas={[{ texto: "UM PEDIU,", size: 124 }, { texto: "TODOS USAM", cor: "verde", size: 114 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.2} ate={c.cta_quer - 0.2} linhas={[{ texto: "NÃO ESTIQUE", size: 108 }, { texto: "O CLIENTE", cor: "verde", size: 124 }]} top={250} respiro={20} />
    </div>
  );
};
