import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0226-15 — "O furo na tampa da caneta" (grade 26/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Tampa com o furo aceso → ar passando pelo furo → norma → régua de um metro → agachar na sala → janela, tomada, escada e piscina → lista e preço da rede → ver de baixo.
 * Tampa em desenho livre, sem marca; nenhuma cena de criança em risco. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Tampa de caneta em pé (~230 × 600, centro em 0): `f` 0–1 furo aceso. */
export const Tmp: React.FC<{ f: number }> = ({ f }) => <g {...L} strokeWidth={15}><path d="M-84 290 V-220 Q-84 -290 0 -290 Q84 -290 84 -220 V290 Z" fill={FUNDO} /><path d="M84 -200 H128 Q146 -200 146 -178 V110 Q146 140 122 140 Q104 140 104 116 V-150" /><path d="M-84 220 H84" /><ellipse cy={-246} rx={42} ry={19} stroke={f > 0.5 ? A.hex : NOIR.branco} strokeWidth={13} fill={f > 0.5 ? A.hex : FUNDO} /></g>;
/** Pessoa agachada (~230 × 260, base em 0). */
const Agx: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={NOIR.branco} strokeWidth={44} strokeLinecap="round" strokeLinejoin="round"><circle cx={24} cy={-226} r={34} fill={NOIR.branco} strokeWidth={6} /><path d="M10 -158 L-44 -72 L50 -84 L34 -22 H64" /><path d="M10 -150 L84 -120" strokeWidth={30} /></g>;
/** Ponto do imóvel em quadro (~360 × 270): 0 janela, 1 tomada, 2 escada, 3 piscina; `q` 0–1 aceso, `r` 0–1 proteção desenhada. */
const Pto: React.FC<{ k: number; q: number; r: number }> = ({ k, q, r }) => <g opacity={0.35 + 0.65 * q}><rect x={-185} y={-140} width={370} height={280} rx={30} {...L} stroke={q > 0.5 ? A.hex : NOIR.cinza} strokeWidth={12} fill={FUNDO} /><g {...L} strokeWidth={11}>{k === 0 ? <><path d="M-110 -86 H110 V50 H-110 Z M0 -86 V50" /><g stroke={A.hex} strokeWidth={6} opacity={r}>{[-82, -54, -27, 27, 54, 82].map((x) => <path key={x} d={`M${x} -80 V44`} />)}{[-58, -30, -2, 26].map((y) => <path key={y} d={`M-104 ${y} H104`} />)}</g></> : k === 1 ? <><rect x={-74} y={-86} width={148} height={136} rx={24} /><circle cx={-28} cy={-18} r={13} fill={NOIR.branco} /><circle cx={28} cy={-18} r={13} fill={NOIR.branco} /><path d="M-60 -18 H60" stroke={A.hex} strokeWidth={48} opacity={0.75 * r} /></> : k === 2 ? <><path d="M-130 50 H-70 V14 H-10 V-22 H50 V-58 H120" /><g stroke={A.hex} opacity={r}><path d="M-126 -60 V46 M-86 -60 V8 M-134 -60 H-78 M-106 -60 V24" strokeWidth={9} /></g></> : <><path d="M-120 -4 Q-90 -30 -60 -4 T0 -4 T60 -4 T120 -4 M-120 36 Q-90 10 -60 36 T0 36 T60 36 T120 36" /><g stroke={A.hex} strokeWidth={9} opacity={r}><path d="M-140 -34 H140 M-140 -84 H140" />{[-120, -72, -24, 24, 72, 120].map((x) => <path key={x} d={`M${x} -96 V-22`} />)}</g></>}</g><Tx x={0} y={112} s={46} cor={q > 0.5 ? NOIR.branco : NOIR.cinza}>{["janela", "tomada", "escada", "piscina"][k]!}</Tx></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const ar = c.t_criancas - 1.1, nor = c.p_norma - 0.9, met = c.v_perigo - 1.7, fam = c.a_familia - 1.9, sal = c.a_janela - 1.4, lis = c.a_anote - 0.4, fim = c.d_segura - 0.8;
  const s1 = w(-0.5, ar - 0.2), s2 = w(ar, nor - 0.2), s3 = w(nor, met - 0.2), s4 = w(met, fam - 0.2), s5 = w(fam, sal - 0.2), s6 = w(sal, lis - 0.2), s7 = w(lis, fim - 0.2), s8 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_tampa, s: 1.0, e: ease.inOut }, { t: c.h_furo, s: 1.02, e: ease.inOut }, { t: c.h_tinta, s: 1.0, e: ease.inOut }, { t: c.t_criancas, s: 1.02, e: ease.inOut }, { t: c.t_garganta, s: 1.0, e: ease.inOut }, { t: c.t_ar, s: 1.02, e: ease.inOut }, { t: c.p_norma, s: 1.0, e: ease.inOut }, { t: c.p_pior, s: 1.02, e: ease.inOut }, { t: c.v_perigo, s: 1.0, e: ease.inOut }, { t: c.v_metro, s: 1.02, e: ease.inOut }, { t: c.a_familia, s: 1.0, e: ease.inOut }, { t: c.a_agache, s: 1.02, e: ease.inOut }, { t: c.a_janela, s: 1.0, e: ease.inOut }, { t: c.a_tomada, s: 1.02, e: ease.inOut }, { t: c.a_escada, s: 1.0, e: ease.inOut }, { t: c.a_piscina, s: 1.02, e: ease.inOut }, { t: c.a_anote, s: 1.0, e: ease.inOut }, { t: c.a_preco, s: 1.02, e: ease.inOut }, { t: c.d_segura, s: 1.0, e: ease.inOut }, { t: c.d_baixo, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a tampa */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={480} p={0.7} cor={A.hex} /><g transform={`translate(${520 - 130 * li(c.h_tinta)} 870)`}><Tmp f={li(c.h_furo)} /></g><g opacity={li(c.h_tinta)} transform="translate(740 880)" {...L}><path d="M0 -110 Q84 6 0 78 Q-84 6 0 -110 Z" strokeWidth={14} fill={FUNDO} /><path d="M-110 -120 L110 100" stroke={VIVA} strokeWidth={22} /></g></g> : null}
          {/* 2 · o ar passa */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><Figura t={t} x={250} y={1178} s={0.72} pose="pe" tom="luz" /><g opacity={0.3 + 0.7 * li(c.t_garganta - 0.2)}><path d="M520 560 V1180 M860 560 V1180" {...L} stroke={NOIR.cinza} strokeWidth={16} /><g transform="translate(676 880) scale(0.8)"><Tmp f={1} /></g></g><g {...L} stroke={A.hex} strokeWidth={13} opacity={li(c.t_ar - 0.5)}>{[-26, 0, 26].map((dx, i) => <path key={dx} d={`M${676 + dx} 1160 V${590 + i * 12}`} strokeDasharray="40 46" strokeDashoffset={(t * 160 + i * 28) % 86} />)}</g></g> : null}
          {/* 3 · a norma */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.5} /><g transform="translate(330 860)"><path d="M-190 -250 H130 L190 -190 V250 H-190 Z" {...L} strokeWidth={14} fill={FUNDO} /><Tx x={0} y={-130} s={76} cor={A.hex}>norma</Tx><g transform="translate(-16 30) scale(0.36)"><Tmp f={1} /></g><path d="M-120 190 H120" {...L} stroke={NOIR.cinza} strokeWidth={11} /></g><g transform="translate(760 860)" opacity={0.25 + 0.75 * li(c.p_pior)}><rect x={-170} y={-180} width={340} height={360} rx={30} {...L} stroke={VIVA} strokeWidth={14} fill={FUNDO} /><path d="M-170 -96 H170 M-84 -214 V-150 M84 -214 V-150" {...L} stroke={VIVA} strokeWidth={14} /><Tx x={0} y={24} s={78} cor={VIVA}>o pior</Tx><Tx x={0} y={112} s={78} cor={VIVA}>dia</Tx></g></g> : null}
          {/* 4 · um metro de altura */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={600} y={900} r={460} p={0.6} cor={A.hex} /><path d="M80 1184 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={300} y={1178} s={1.45} pose="pe" tom="cinza" /><g opacity={0.3 + 0.7 * li(c.v_metro - 0.5)}><Figura t={t} x={620} y={1178} s={0.78} pose="pe" tom="luz" /><path d="M790 1180 V860 M760 860 H820 M760 1180 H820 M776 940 H804 M776 1020 H804 M776 1100 H804" {...L} stroke={A.hex} strokeWidth={14} /><Tx x={880} y={1046} s={72} cor={A.hex}>1 m</Tx></g></g> : null}
          {/* 5 · agachar na sala */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.6} /><path d="M110 1180 V640 H970 V1180 Z" {...L} strokeWidth={14} fill={FUNDO} /><path d="M690 720 H900 V900 H690 Z M795 720 V900" {...L} stroke={NOIR.cinza} strokeWidth={11} /><g opacity={1 - li(c.a_agache - 0.5)}><Figura t={t} x={330} y={1176} s={1.05} pose="pe" tom="luz" /><Figura t={t} x={480} y={1176} s={1.0} pose="pe" tom="luz" /><Figura t={t} x={600} y={1176} s={0.6} pose="pe" tom="verde" /></g><g opacity={li(c.a_agache - 0.4)}><Agx x={440} y={1168} s={1.25} /><path d="M560 890 L680 830" {...L} stroke={A.hex} strokeWidth={13} strokeDasharray="24 22" /></g></g> : null}
          {/* 6 · os quatro pontos */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={870} r={480} p={0.5} />{[c.a_janela, c.a_tomada, c.a_escada, c.a_piscina].map((k, i) => <g key={i} transform={`translate(${330 + (i % 2) * 420} ${700 + Math.floor(i / 2) * 330})`}><Pto k={i} q={li(k)} r={i ? prog(t, k + 0.35, 0.3) : li(c.a_rede)} /></g>)}</g> : null}
          {/* 7 · anote */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.5} />{([["já protegido", c.a_anote], ["o que falta", c.a_anote + 1.6], ["preço da rede", c.a_preco]] as [string, number][]).map(([x, k], i) => { const q = li(k); return <g key={x} transform={`translate(540 ${650 + i * 190})`} opacity={0.5 + 0.5 * q}><rect x={-390} y={-76} width={780} height={152} rx={32} {...L} stroke={q > 0.5 ? A.hex : NOIR.branco} strokeWidth={13} fill={FUNDO} />{i === 0 ? <path d="M-332 2 l26 28 l50 -58" {...L} stroke={A.hex} strokeWidth={15} opacity={q} /> : i === 1 ? <path d="M-322 -30 l54 54 M-268 -30 l-54 54" {...L} stroke={VIVA} strokeWidth={15} opacity={q} /> : <Tx x={-292} y={24} s={64} cor={A.hex} o={q}>R$</Tx>}<Tx x={60} y={22} s={66}>{x}</Tx></g>; })}</g> : null}
          {/* 8 · ver de baixo */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={620} y={820} r={500} p={0.6} cor={A.hex} /><path d="M80 1184 H1000" {...L} stroke={NOIR.cinza} strokeWidth={11} /><Agx x={290} y={1172} s={1.3} /><path d="M400 880 L520 790" {...L} stroke={A.hex} strokeWidth={13} strokeDasharray="24 22" /><g transform="translate(720 780) scale(1.75)" {...L} strokeWidth={8}><path d="M-110 -86 H110 V70 H-110 Z M0 -86 V70" /><g stroke={A.hex} strokeWidth={4.5} opacity={0.3 + 0.7 * li(c.d_segura)}>{[-82, -54, -27, 27, 54, 82].map((x) => <path key={x} d={`M${x} -80 V64`} />)}{[-54, -22, 10, 42].map((y) => <path key={y} d={`M-104 ${y} H104`} />)}</g></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={ar - 0.2} linhas={[{ texto: "POR QUE TEM", size: 92 }, { texto: "ESTE FURO?", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ar + 0.25} ate={nor - 0.2} linhas={[{ texto: "PARA O AR", size: 96 }, { texto: "PASSAR", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={nor + 0.25} ate={met - 0.2} linhas={[{ texto: "ALGUÉM PENSOU", size: 86 }, { texto: "NO PIOR DIA", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={met + 0.25} ate={fam - 0.2} linhas={[{ texto: "COM UM METRO", size: 88 }, { texto: "DE ALTURA", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fam + 0.25} ate={sal - 0.2} linhas={[{ texto: "ENTRE ANTES", size: 92 }, { texto: "E AGACHE", cor: "verde", size: 102 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sal + 0.25} ate={lis - 0.2} linhas={[{ texto: "OLHE QUATRO", size: 92 }, { texto: "PONTOS", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lis + 0.25} ate={fim - 0.2} linhas={[{ texto: "ANOTE E CONTE", size: 86 }, { texto: "NA VISITA", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "CASA SEGURA", size: 92 }, { texto: "SE VÊ DE BAIXO", cor: "verde", size: 86 }]} top={250} respiro={20} />
    </div>
  );
};
