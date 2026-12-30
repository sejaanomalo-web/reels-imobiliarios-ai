import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0315-15 — "A armadilha no mapa" (grade 15/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Ponto aceso onde não há nada → dois desenhistas e o lugar falso → o mesmo ponto no mapa do concorrente → anúncio copiado com outro preço e telefone → vaso no canto da foto → uma vez por semana, lupa → print, denúncia, aviso ao dono → frase de proteção → mapa e vaso.
 * Mapa, anúncios e valores ilustrativos. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Mapa dobrado (600 × 420, centro em 0): `p` 0–1 acende o ponto falso. */
export const Mpa: React.FC<{ x: number; y: number; s?: number; p?: number; cor?: string; o?: number }> = ({ x, y, s = 1, p = 0, cor = A.hex, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} {...L} stroke={NOIR.branco} strokeWidth={14 / Math.sqrt(s)}><path d="M-300 -180 L-100 -220 L100 -180 L300 -220 V180 L100 220 L-100 180 L-300 220 Z" fill={FUNDO} /><path d="M-100 -220 V180 M100 -180 V220" strokeWidth={7} opacity={0.5} /><g stroke={NOIR.cinza} strokeWidth={10}><path d="M-290 90 Q-160 20 -60 60 T140 -20 T290 -90" /><path d="M-190 200 Q-150 60 -200 -50 T-150 -195" /><path d="M60 50 Q120 120 200 190" /></g>{[[-200, -20], [-60, 60], [200, -58]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={15} fill={NOIR.branco} strokeWidth={0} />)}<g opacity={0.25 + 0.75 * p}><circle cx={60} cy={-96} r={22 + 6 * p} fill={p > 0.4 ? cor : FUNDO} stroke={cor} strokeWidth={9} /><circle cx={60} cy={-96} r={58} stroke={cor} strokeWidth={9} strokeDasharray="20 16" /></g></g>;
/** Vaso com planta (~90 × 150, base em 0). */
export const Vas: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = A.hex }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={11}><path d="M-34 -62 H34 L24 0 H-24 Z" fill={FUNDO} /><path d="M0 -62 V-120 M0 -84 Q-40 -88 -46 -128 Q-6 -126 0 -84 M0 -96 Q36 -104 44 -146 Q6 -142 0 -96" /></g>;
/** Foto da sala (560 × 400, centro em 0): sofá, janela e o vaso no canto; `v` 0–1 acende o vaso. */
export const Fsv: React.FC<{ x: number; y: number; s?: number; v?: number; cor?: string; o?: number }> = ({ x, y, s = 1, v = 0, cor = NOIR.branco, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} {...L} stroke={cor} strokeWidth={14 / Math.sqrt(s)}><rect x={-280} y={-200} width={560} height={400} rx={26} fill={FUNDO} /><path d="M-280 140 H280" strokeWidth={9} opacity={0.6} /><rect x={-220} y={-150} width={170} height={140} strokeWidth={10} /><path d="M-135 -150 V-10 M-220 -80 H-50" strokeWidth={7} /><path d="M-200 140 V60 Q-200 34 -174 34 H40 Q66 34 66 60 V140" strokeWidth={12} fill={FUNDO} /><Vas x={196} y={140} s={1.1} cor={v > 0.4 ? A.hex : cor} />{v > 0.02 ? <circle cx={200} cy={62} r={104} stroke={A.hex} strokeWidth={9} strokeDasharray="24 18" opacity={v} /> : null}</g>;
/** Anúncio (400 × 520, centro em 0): foto, preço e telefone. */
const Ado: React.FC<{ x: number; y: number; cor: string; pr: string; fo: string; a: number; o?: number }> = ({ x, y, cor, pr, fo, a, o = 1 }) => <g transform={`translate(${x} ${y})`} opacity={o}><rect x={-200} y={-250} width={400} height={500} rx={28} {...L} stroke={cor} strokeWidth={15} fill={FUNDO} /><Fsv x={0} y={-108} s={0.62} cor={cor === VIVA ? VIVA : NOIR.branco} /><g opacity={0.2 + 0.8 * a}><Tx x={0} y={116} s={64} cor={cor}>{pr}</Tx><Tx x={0} y={196} s={50}>{fo}</Tx></g></g>;
/** Lupa (raio 100, centro em 0). */
const Lup: React.FC<{ x: number; y: number; cor: string }> = ({ x, y, cor }) => <g transform={`translate(${x} ${y})`} {...L} stroke={cor}><circle r={100} strokeWidth={18} /><path d="M72 72 L150 150" strokeWidth={30} /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const map = seg("mapa") - 0.05, cop = seg("copia") - 0.05, vir = seg("virada") - 0.05, arm = seg("acao") - 0.05, sem = c.a_semana - 0.95, pri = c.a_print - 2.6, fra = c.a_visitar - 3.6, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, map - 0.2), s2 = w(map, cop - 0.2), s3 = w(cop, vir - 0.2), s4 = w(vir, arm - 0.2), s5 = w(arm, sem - 0.2), s6 = w(sem, pri - 0.2), s7 = w(pri, fra - 0.2), s8 = w(fra, fim - 0.2), s9 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const lu = prog(t, c.a_busca - 0.8, 1.5, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_papel, s: 1.0, e: ease.inOut }, { t: c.h_ladrao, s: 1.02, e: ease.inOut }, { t: c.t_falso, s: 1.0, e: ease.inOut }, { t: c.t_copia, s: 1.02, e: ease.inOut }, { t: c.p_apareceu, s: 1.0, e: ease.inOut }, { t: c.p_concorrente, s: 1.02, e: ease.inOut }, { t: c.v_copiado, s: 1.0, e: ease.inOut }, { t: c.v_preco, s: 1.02, e: ease.inOut }, { t: c.v_vitima, s: 1.0, e: ease.inOut }, { t: c.a_detalhe, s: 1.02, e: ease.inOut }, { t: c.a_vaso, s: 1.0, e: ease.inOut }, { t: c.a_semana, s: 1.02, e: ease.inOut }, { t: c.a_busca, s: 1.0, e: ease.inOut }, { t: c.a_print, s: 1.02, e: ease.inOut }, { t: c.a_dono, s: 1.0, e: ease.inOut }, { t: c.a_visitar, s: 1.02, e: ease.inOut }, { t: c.d_cidade, s: 1.0, e: ease.inOut }, { t: c.d_vaso, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a cidade que só existia no papel */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={480} p={0.6} cor={li(c.h_ladrao) > 0.5 ? VIVA : A.hex} /><Mpa x={540} y={840} s={1.32} p={0.4 + 0.6 * prog(t, 0.1, 0.5)} cor={li(c.h_ladrao) > 0.5 ? VIVA : A.hex} /><Tx x={540} y={1190} s={60} cor={li(c.h_ladrao) > 0.5 ? VIVA : NOIR.branco} o={li(c.h_papel)}>{li(c.h_ladrao) > 0.5 ? "é uma armadilha" : "aqui não há nada"}</Tx></g> : null}
          {/* 2 · dois desenhistas e o lugar falso */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={820} r={480} p={0.55} cor={A.hex} /><Mpa x={540} y={760} s={0.92} p={li(c.t_falso)} /><Tx x={540} y={1090} s={58} cor={ac(c.t_copia)} o={li(c.t_falso)}>{li(c.t_copia) > 0.5 ? "mostrou? é cópia" : "lugar inventado"}</Tx></g> : null}
          {/* 3 · o mesmo ponto no concorrente */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={840} r={480} p={0.55} cor={VIVA} /><Mpa x={290} y={800} s={0.68} p={1} /><Mpa x={770} y={800} s={0.68} p={li(c.p_apareceu)} cor={VIVA} /><path d="M480 610 Q540 560 600 610 M566 596 L604 614 L608 572" {...L} stroke={NOIR.cinza} strokeWidth={11} /><Tx x={290} y={1040} s={56}>o deles</Tx><Tx x={770} y={1040} s={56} cor={VIVA} o={0.45 + 0.55 * li(c.p_concorrente)}>concorrente</Tx></g> : null}
          {/* 4 · o anúncio copiado */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={840} r={480} p={0.55} cor={li(c.v_copiado) > 0.5 ? VIVA : A.hex} /><Ado x={300} y={830} cor={A.hex} pr="R$ 500 mil" fo="seu telefone" a={1} /><Ado x={760} y={830} cor={VIVA} pr="R$ 290 mil" fo="outro telefone" a={li(c.v_preco)} o={0.25 + 0.75 * li(c.v_copiado)} /><Tx x={540} y={1180} s={58} cor={VIVA} o={li(c.v_vitima)}>e a vítima liga para você</Tx></g> : null}
          {/* 5 · o vaso no canto */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={840} r={480} p={0.6} cor={A.hex} /><Fsv x={540} y={820} s={1.3} v={li(c.a_vaso)} /><Tx x={540} y={1170} s={60} cor={ac(c.a_vaso)} o={li(c.a_detalhe)}>{li(c.a_vaso) > 0.5 ? "sempre no mesmo canto" : "um detalhe só seu"}</Tx></g> : null}
          {/* 6 · uma vez por semana, a lupa */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={840} r={480} p={0.55} cor={A.hex} />{["s", "t", "q", "q", "s", "s", "d"].map((d, i) => <g key={i} opacity={i === 0 ? 1 : 0.5}><rect x={128 + i * 120} y={575} width={104} height={104} rx={20} {...L} stroke={i === 0 ? ac(c.a_semana) : NOIR.cinza} strokeWidth={12} fill={FUNDO} /><Tx x={180 + i * 120} y={646} s={56} cor={i === 0 ? ac(c.a_semana) : NOIR.cinza}>{d}</Tx></g>)}<Fsv x={540} y={920} s={0.98} v={0} o={0.4 + 0.6 * li(c.a_semana + 0.4)} /><g opacity={0.35 + 0.65 * li(c.a_busca - 0.5)}><Lup x={330 + 400 * lu} y={880 + 70 * lu} cor={A.hex} /></g><Tx x={540} y={1190} s={56} cor={A.hex} o={li(c.a_busca)}>busca por imagem</Tx></g> : null}
          {/* 7 · print, denúncia e aviso */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={300} y={840} r={440} p={0.55} cor={VIVA} /><Ado x={290} y={830} cor={VIVA} pr="R$ 290 mil" fo="outro telefone" a={1} />{li(c.a_print) > 0.02 ? <path d="M70 640 V560 H150 M430 560 H510 V640 M510 1020 V1100 H430 M150 1100 H70 V1020" {...L} stroke={A.hex} strokeWidth={17} opacity={li(c.a_print)} /> : null}{([["print com data", c.a_print], ["denuncie", c.a_dono - 1.9], ["avise o dono", c.a_dono]] as [string, number][]).map(([a, k], i) => <g key={a} opacity={0.4 + 0.6 * li(k)}><circle cx={592} cy={668 + i * 165} r={34} {...L} stroke={ac(k)} strokeWidth={12} fill={li(k) > 0.5 ? A.hex : FUNDO} />{li(k) > 0.5 ? <path d={`M576 ${668 + i * 165} l12 14 l22 -28`} {...L} stroke={DS.cor.acento.ink} strokeWidth={11} /> : null}<Tx x={644} y={684 + i * 165} s={48} anchor="start" cor={li(k) > 0.5 ? NOIR.branco : NOIR.cinza}>{a}</Tx></g>)}</g> : null}
          {/* 8 · a frase no anúncio */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={840} r={480} p={0.6} cor={A.hex} /><path d="M160 600 H920 Q960 600 960 640 V940 Q960 980 920 980 H420 L330 1070 V980 H160 Q120 980 120 940 V640 Q120 600 160 600 Z" {...L} stroke={ac(c.a_visitar)} strokeWidth={17} fill={FUNDO} /><Tx x={540} y={754} s={74} o={0.35 + 0.65 * li(c.a_visitar - 1.6)}>Ninguém paga nada</Tx><Tx x={540} y={874} s={74} cor={ac(c.a_visitar)} o={0.35 + 0.65 * li(c.a_visitar - 0.5)}>antes de visitar.</Tx></g> : null}
          {/* 9 · o mapa e o vaso */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={840} r={480} p={0.65} cor={A.hex} /><Mpa x={300} y={800} s={0.7} p={li(c.d_cidade - 0.4)} /><g opacity={0.35 + 0.65 * li(c.d_vaso - 0.5)}><Fsv x={775} y={800} s={0.68} v={li(c.d_vaso)} /></g><Tx x={300} y={1040} s={58}>uma cidade</Tx><Tx x={775} y={1040} s={58} cor={ac(c.d_vaso)} o={0.35 + 0.65 * li(c.d_vaso - 0.5)}>um vaso</Tx></g> : null}
        </svg>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s2 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={170} y={1190} s={0.95} pose="apontando" tom="luz" /><Figura t={t} x={910} y={1190} s={0.95} pose="apontando" tom="luz" flip /></svg></div>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={map - 0.2} linhas={[{ texto: "UMA CIDADE", size: 96 }, { texto: "SÓ NO PAPEL", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={map + 0.25} ate={cop - 0.45} linhas={[{ texto: "DOIS DESENHISTAS", size: 80 }, { texto: "UM LUGAR FALSO", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cop + 0.0} ate={vir - 0.2} linhas={[{ texto: "E NÃO É QUE", size: 88 }, { texto: "APARECEU?", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={arm - 0.2} linhas={[{ texto: "SEU ANÚNCIO", size: 92 }, { texto: "TAMBÉM É COPIADO", cor: "verde", size: 72 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={arm + 0.25} ate={sem - 0.2} linhas={[{ texto: "MONTE A SUA", size: 92 }, { texto: "ARMADILHA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sem + 0.25} ate={pri - 0.2} linhas={[{ texto: "UMA VEZ", size: 92 }, { texto: "POR SEMANA", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pri + 0.25} ate={fra - 0.2} linhas={[{ texto: "ACHOU A CÓPIA?", size: 84 }, { texto: "FAÇA ISTO", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fra + 0.25} ate={fim - 0.2} linhas={[{ texto: "PONHA A FRASE", size: 86 }, { texto: "NO SEU ANÚNCIO", cor: "verde", size: 82 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "O DETALHE", size: 96 }, { texto: "PEGA A CÓPIA", cor: "verde", size: 90 }]} top={250} respiro={20} />
    </div>
  );
};
