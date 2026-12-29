import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0302-15 — "O risquinho da moeda" (grade 02/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Moeda com risquinhos → prata e ouro → raspar, guardar o pó e passar → o risco some → contrato de mão em mão → só o combinado? → mudança por escrito → versão antiga do lado da nova → pare e ligue → mudar escondido não.
 * Contrato e nomes ilustrativos. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Moeda em linha: `r` raio, `ris` 0–1 risquinhos acesos em volta, `rasp` 0–1 trecho raspado, `cor` do traço. */
export const Mda: React.FC<{ x: number; y: number; r: number; ris?: number; rasp?: number; giro?: number; cor?: string; txt?: string }> = ({ x, y, r, ris = 0, rasp = 0, giro = 0, cor = NOIR.branco, txt = "$" }) => { const n = 60, lim = rasp * 15; return <g transform={`translate(${x} ${y})`}><g transform={`rotate(${giro})`}><circle r={r} {...L} stroke={cor} strokeWidth={Math.max(10, r * 0.06)} fill={FUNDO} />{Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 - 0.75, fora = i < lim, on = i / n < ris; return fora || !on ? null : <path key={i} d={`M${Math.cos(a) * (r + r * 0.07)} ${Math.sin(a) * (r + r * 0.07)} L${Math.cos(a) * (r + r * 0.19)} ${Math.sin(a) * (r + r * 0.19)}`} {...L} stroke={A.hex} strokeWidth={Math.max(6, r * 0.045)} />; })}{rasp > 0.02 ? <path d={`M${Math.cos(-0.75) * r * 1.0} ${Math.sin(-0.75) * r * 1.0} A${r} ${r} 0 0 1 ${Math.cos(-0.75 + (lim / n) * Math.PI * 2) * r} ${Math.sin(-0.75 + (lim / n) * Math.PI * 2) * r}`} {...L} stroke={VIVA} strokeWidth={Math.max(14, r * 0.09)} /> : null}</g><circle r={r * 0.76} {...L} stroke={NOIR.cinza} strokeWidth={Math.max(6, r * 0.03)} />{txt ? <Tx x={0} y={r * 0.34} s={r * 0.98} cor={cor}>{txt}</Tx> : null}</g>; };
/** Folha de contrato em linha (200 × 260, centro em 0): `on` acende; `m` linha mudada 0–1. */
const Ctt: React.FC<{ x: number; y: number; s?: number; on?: boolean; m?: number; cor?: string }> = ({ x, y, s = 1, on = false, m = 0, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L}><path d="M-100 -130 H56 L100 -86 V130 H-100 Z M56 -130 V-86 H100" stroke={cor ?? (on ? A.hex : NOIR.branco)} strokeWidth={13} fill={FUNDO} /><path d="M-62 -64 H40 M-62 -20 H62 M-62 68 H30" stroke={NOIR.cinza} strokeWidth={10} /><path d="M-62 24 H62" stroke={m > 0.5 ? VIVA : NOIR.cinza} strokeWidth={m > 0.5 ? 16 : 10} /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const pra = c.t_prata - 1.3, ras = c.t_raspava - 1.4, ris = c.p_risquinhos - 0.95, con = c.v_contrato - 1.0, per = c.a_combinaram - 2.1, esc = c.a_escrita - 2.1, lad = c.a_antiga - 2.0, dif = c.a_diferenca - 0.7, fim = c.d_pode - 0.65;
  const s1 = w(-0.5, pra - 0.2), s2 = w(pra, ras - 0.2), s3 = w(ras, ris - 0.2), s4 = w(ris, con - 0.2), s5 = w(con, per - 0.2), s6 = w(per, esc - 0.2), s7 = w(esc, lad - 0.2), s8 = w(lad, dif - 0.2), s9 = w(dif, fim - 0.2), s10 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const rasga = prog(t, c.t_raspava - 0.3, 1.5, ease.linear), vai = prog(t, c.t_frente - 1.0, 0.9, ease.inOut), some = prog(t, c.p_raspou - 0.2, 0.8, ease.inOut);
  const p1 = prog(t, c.v_advogado - 0.9, 0.8, ease.inOut), p2 = prog(t, c.v_dono - 0.7, 0.6, ease.inOut), p3 = prog(t, c.v_dono + 0.4, 0.7, ease.inOut);
  const dx = 870 - 660 * p1 + 330 * p2 + 330 * p3, dy = 640 - 40 * Math.sin(Math.PI * p1) - 30 * Math.sin(Math.PI * p2) - 30 * Math.sin(Math.PI * p3);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_moeda, s: 1.0, e: ease.inOut }, { t: c.h_risquinhos, s: 1.02, e: ease.inOut }, { t: c.t_prata, s: 1.0, e: ease.inOut }, { t: c.t_raspava, s: 1.02, e: ease.inOut }, { t: c.t_po, s: 1.0, e: ease.inOut }, { t: c.t_frente, s: 1.02, e: ease.inOut }, { t: c.p_risquinhos, s: 1.0, e: ease.inOut }, { t: c.p_raspou, s: 1.02, e: ease.inOut }, { t: c.p_some, s: 1.0, e: ease.inOut }, { t: c.v_contrato, s: 1.02, e: ease.inOut }, { t: c.v_advogado, s: 1.0, e: ease.inOut }, { t: c.v_dono, s: 1.02, e: ease.inOut }, { t: c.a_combinaram, s: 1.0, e: ease.inOut }, { t: c.a_escrita, s: 1.02, e: ease.inOut }, { t: c.a_antiga, s: 1.0, e: ease.inOut }, { t: c.a_preco, s: 1.02, e: ease.inOut }, { t: c.a_datas, s: 1.0, e: ease.inOut }, { t: c.a_nomes, s: 1.02, e: ease.inOut }, { t: c.a_conta, s: 1.0, e: ease.inOut }, { t: c.a_diferenca, s: 1.02, e: ease.inOut }, { t: c.a_ligue, s: 1.0, e: ease.inOut }, { t: c.d_pode, s: 1.02, e: ease.inOut }, { t: c.d_escondido, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · os risquinhos acendem em volta */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={870} r={460} p={0.75} cor={A.hex} /><Mda x={540} y={870} r={250} ris={prog(t, c.h_risquinhos - 0.7, 1.2, ease.inOut)} giro={6 * Math.sin(t * 0.9)} /></g> : null}
          {/* 2 · prata e ouro */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={460} p={0.55} /><Mda x={310} y={840} r={165} txt="" /><Mda x={770} y={840} r={165} txt="" /><Tx x={310} y={862} s={70}>prata</Tx><Tx x={770} y={862} s={70}>ouro</Tx><Tx x={540} y={1130} s={58} cor={A.hex}>valia pelo peso</Tx></g> : null}
          {/* 3 · raspa, guarda o pó e passa */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.55} /><path d="M80 1174 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={200} y={1170} s={1.05} pose="apontando" tom="cinza" /><Figura t={t} x={880} y={1170} s={1.05} pose="pe" tom="luz" flip /><g transform={`translate(${290 * vai} ${-60 * Math.sin(Math.PI * vai)})`}><Mda x={470} y={740} r={118} rasp={rasga} /></g>{vai < 0.05 ? <g transform={`translate(${16 * Math.sin(t * 16) * (rasga < 1 ? 1 : 0)} ${22 * Math.sin(t * 16) * (rasga < 1 ? 1 : 0)}) rotate(48 620 700)`}><rect x={560} y={672} width={190} height={34} rx={9} {...L} strokeWidth={11} fill={FUNDO} /><path d="M750 689 H810" {...L} strokeWidth={24} /></g> : null}{Array.from({ length: 14 }, (_, i) => { const q = (t * 0.9 + i * 0.137) % 1; return rasga > 0.03 && rasga < 1 ? <circle key={i} cx={560 + ((i * 37) % 70)} cy={800 + 220 * q} r={6} fill={NOIR.branco} opacity={1 - q} /> : null; })}<g opacity={0.45 + 0.55 * li(c.t_po)}><path d="M500 1040 Q470 1170 560 1170 H620 Q710 1170 680 1040 Z M490 1040 H690" {...L} stroke={li(c.t_po) > 0.5 ? A.hex : NOIR.branco} strokeWidth={13} fill={FUNDO} /><Tx x={590} y={1130} s={58} cor={A.hex} o={li(c.t_po)}>pó</Tx></g></g> : null}
          {/* 4 · raspou, o risco some */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={520} y={870} r={460} p={0.7} cor={A.hex} /><Mda x={470} y={880} r={225} ris={prog(t, ris, 0.6)} rasp={some} /><g opacity={li(c.p_some)}><path d="M668 690 L770 630" {...L} stroke={VIVA} strokeWidth={13} /><Tx x={860} y={620} s={70} cor={VIVA}>sumiu</Tx></g></g> : null}
          {/* 5 · de mão em mão */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><path d="M80 1124 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} />{([["advogado", 210, p1 > 0.9 && p2 < 0.3], ["dono", 540, p2 > 0.9 && p3 < 0.3], ["você", 870, p1 < 0.1 || p3 > 0.9]] as [string, number, boolean][]).map(([x, px, h]) => <g key={x}><Figura t={t} x={px} y={1120} s={0.86} pose="pe" tom={h ? "verde" : "luz"} /><Tx x={px} y={1186} s={50} cor={h ? A.hex : NOIR.branco}>{x}</Tx></g>)}<Ctt x={dx} y={dy} s={0.72} on /></g> : null}
          {/* 6 · só o combinado? */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={460} p={0.5} /><Ctt x={420} y={860} s={2.0} m={li(c.a_combinaram)} /><g opacity={li(c.a_combinaram)}><path d="M570 910 H690" {...L} stroke={VIVA} strokeWidth={13} /><circle cx={800} cy={910} r={104} {...L} stroke={VIVA} strokeWidth={14} fill={FUNDO} /><Tx x={800} y={958} s={138} cor={VIVA}>?</Tx></g></g> : null}
          {/* 7 · a mudança vem escrita */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.65} cor={A.hex} />{([["o que mudou:", "o prazo", 0], ["por quê:", "o banco pediu", 1.5]] as [string, string, number][]).map(([x, z, d], i) => { const q = li(c.a_escrita + 0.5 + d), y = 710 + i * 290; return <g key={x} opacity={0.4 + 0.6 * q}><path d={`M170 ${y - 120} H910 Q944 ${y - 120} 944 ${y - 86} V${y + 86} Q944 ${y + 120} 910 ${y + 120} H250 L190 ${y + 166} V${y + 120} Q136 ${y + 120} 136 ${y + 86} V${y - 86} Q136 ${y - 120} 170 ${y - 120} Z`} {...L} strokeWidth={13} stroke={q > 0.5 ? A.hex : NOIR.branco} fill={FUNDO} /><Tx x={540} y={y - 26} s={56}>{x}</Tx><Tx x={540} y={y + 66} s={80} cor={A.hex}>{z}</Tx></g>; })}</g> : null}
          {/* 8 · antiga e nova lado a lado */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} />{["antiga", "nova"].map((x, i) => <g key={x} transform={`translate(${290 + i * 500} 0)`}><path d="M-205 640 H150 L205 695 V1180 H-205 Z M150 640 V695 H205" {...L} strokeWidth={13} fill={FUNDO} /><Tx x={0} y={606} s={62} cor={i ? A.hex : NOIR.branco} o={i ? li(c.a_antiga + 0.8) : li(c.a_antiga)}>{x}</Tx>{([["preço", c.a_preco], ["datas", c.a_datas], ["nomes", c.a_nomes], ["conta", c.a_conta]] as [string, number][]).map(([y, k], j) => { const q = li(k), ruim = j === 3 && i === 1 && t > c.a_conta + 0.5; return <g key={y} opacity={0.45 + 0.55 * q}><rect x={-165} y={724 + j * 112} width={330} height={92} rx={18} {...L} strokeWidth={10} stroke={ruim ? VIVA : q > 0.5 ? A.hex : NOIR.cinza} fill={FUNDO} /><Tx x={0} y={788 + j * 112} s={54} cor={ruim ? VIVA : NOIR.branco}>{y}</Tx></g>; })}</g>)}</g> : null}
          {/* 9 · pare e ligue */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={860} r={480} p={0.55} cor={t > c.a_ligue - 0.4 ? A.hex : VIVA} /><path d="M80 1174 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Ctt x={300} y={860} s={1.7} m={1} /><g opacity={1 - 0.65 * li(c.a_ligue)}><Tx x={300} y={610} s={64} cor={VIVA}>diferente</Tx></g><Figura t={t} x={740} y={1170} s={1.35} pose={t > c.a_ligue - 0.5 ? "celular" : "pe"} tom="luz" /><g opacity={li(c.a_ligue)} {...L} stroke={A.hex} strokeWidth={12}><path d="M880 700 Q920 740 880 780 M920 670 Q980 740 920 810" /></g></g> : null}
          {/* 10 · mudar com risquinho */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={330} y={860} r={440} p={0.7} cor={A.hex} /><g transform="translate(310 850)">{Array.from({ length: 13 }, (_, i) => <g key={i} opacity={prog(t, fim + 0.1 + i * 0.03, 0.2)}><path d={`M-218 ${-210 + i * 36} H-190 M190 ${-120 + Math.min(i, 9) * 36} H218`} {...L} stroke={A.hex} strokeWidth={11} /></g>)}</g><Ctt x={310} y={860} s={1.7} on /><path d="M250 880 L300 930 L390 820" {...L} stroke={A.hex} strokeWidth={22} opacity={li(c.d_pode)} /><Tx x={310} y={1180} s={56} cor={A.hex}>avisada</Tx><g opacity={0.35 + 0.65 * li(c.d_escondido)}><Ctt x={770} y={860} s={1.7} m={1} cor={li(c.d_escondido) > 0.5 ? VIVA : NOIR.branco} /><path d="M640 710 L900 1010" {...L} stroke={VIVA} strokeWidth={20} opacity={li(c.d_escondido)} /><Tx x={770} y={1180} s={56} cor={VIVA}>escondida</Tx></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={pra - 0.2} linhas={[{ texto: "PARA QUE", size: 98 }, { texto: "SERVE ISSO?", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pra + 0.25} ate={ras - 0.2} linhas={[{ texto: "ANTIGAMENTE,", size: 84 }, { texto: "METAL DE VALOR", cor: "verde", size: 80 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ras + 0.25} ate={ris - 0.2} linhas={[{ texto: "E TINHA GENTE", size: 82 }, { texto: "QUE RASPAVA", cor: "verde", size: 94 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ris + 0.25} ate={con - 0.2} linhas={[{ texto: "RASPOU?", size: 100 }, { texto: "TODO MUNDO VÊ", cor: "verde", size: 80 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={con + 0.25} ate={per - 0.2} linhas={[{ texto: "O CONTRATO", size: 92 }, { texto: "TAMBÉM PASSA", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={per + 0.25} ate={esc - 0.2} linhas={[{ texto: "SÓ MUDOU", size: 98 }, { texto: "O COMBINADO?", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={esc + 0.25} ate={lad - 0.2} linhas={[{ texto: "MUDANÇA VEM", size: 88 }, { texto: "POR ESCRITO", cor: "verde", size: 94 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lad + 0.25} ate={dif - 0.2} linhas={[{ texto: "UMA DO LADO", size: 90 }, { texto: "DA OUTRA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={dif + 0.25} ate={fim - 0.2} linhas={[{ texto: "NINGUÉM", size: 100 }, { texto: "AVISOU?", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "MUDAR, PODE.", size: 88 }, { texto: "MAS AVISE", cor: "verde", size: 100 }]} top={250} respiro={20} />
    </div>
  );
};
