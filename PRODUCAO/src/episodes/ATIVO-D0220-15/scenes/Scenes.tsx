import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0220-15 — "O ar em dezesseis graus não gela mais rápido" (grade 20/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Controle no 16 → o número é meta, a força é a mesma → mais tempo e janela aberta → mês fraco e tudo aumentado → três frestas dos últimos sete dias → fechar a janela.
 * Aparelho e controle ilustrativos, sem marca. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Aparelho de parede (~600 × 190, centro em 0): `v` vento correndo, `cor` do vento. */
export const Arc: React.FC<{ t: number; v?: number; cor?: string }> = ({ t, v = 1, cor = NOIR.branco }) => <g><rect x={-300} y={-95} width={600} height={190} rx={36} {...L} stroke={NOIR.branco} strokeWidth={13} fill={FUNDO} /><path d="M-240 48 H240" {...L} stroke={NOIR.branco} strokeWidth={11} /><circle cx={226} cy={-40} r={13} fill={A.hex} />{v > 0.01 ? <g opacity={v} {...L} stroke={cor} strokeWidth={11} strokeDasharray="46 34" strokeDashoffset={-t * 90}>{[-180, -60, 60, 180].map((x) => <path key={x} d={`M${x} 130 q26 40 0 80 q-26 40 0 80`} />)}</g> : null}</g>;
/** Controle remoto (~210 × 420) com o número no visor. */
export const Ctl: React.FC<{ n: number; v?: number }> = ({ n, v = 0 }) => <g><rect x={-105} y={-210} width={210} height={420} rx={44} {...L} stroke={NOIR.branco} strokeWidth={13} fill={FUNDO} /><rect x={-76} y={-176} width={152} height={150} rx={20} {...L} stroke={v > 0.5 ? A.hex : NOIR.cinza} strokeWidth={9} fill={v > 0.5 ? DS.cor.acento.deep : FUNDO} /><Tx x={0} y={-74} s={84} cor={v > 0.5 ? A.hex : NOIR.branco}>{`${n}°`}</Tx><path d="M-30 40 L0 12 L30 40 M-30 100 L0 128 L30 100" {...L} stroke={NOIR.branco} strokeWidth={13} /><circle cy={172} r={13} fill={NOIR.cinza} /></g>;
/** Janela (~300 × 340): `ab` 0–1 aberta. */
const Jan: React.FC<{ ab: number; t: number; cor?: string }> = ({ ab, t, cor = NOIR.branco }) => <g><rect x={-150} y={-170} width={300} height={340} rx={14} {...L} stroke={cor} strokeWidth={13} fill={FUNDO} /><path d={`M-150 -170 L${-150 + 150 * (1 - 0.55 * ab)} ${-170 + 46 * ab} V${170 + 46 * ab - 0} L-150 170 Z M150 -170 L${150 - 150 * (1 - 0.55 * ab)} ${-170 + 46 * ab} V${170 + 46 * ab} L150 170 Z`} {...L} stroke={cor} strokeWidth={10} />{ab > 0.3 ? <g {...L} stroke={VIVA} strokeWidth={11} strokeDasharray="40 30" strokeDashoffset={-t * 90} opacity={ab}>{[-70, 0, 70].map((y) => <path key={y} d={`M-20 ${y} q50 -26 100 0 q50 26 100 0`} />)}</g> : null}</g>;
/** Botão giratório (~320): `g` 0–1 no máximo. */
const Btn: React.FC<{ g: number }> = ({ g }) => <g>{Array.from({ length: 11 }, (_, i) => { const a = (-210 + i * 24) * Math.PI / 180, on = i / 10 <= g; return <path key={i} d={`M${196 * Math.cos(a)} ${196 * Math.sin(a)} L${232 * Math.cos(a)} ${232 * Math.sin(a)}`} {...L} stroke={on ? VIVA : NOIR.cinza} strokeWidth={15} />; })}<circle r={150} {...L} stroke={NOIR.branco} strokeWidth={14} fill={FUNDO} /><g transform={`rotate(${-120 + 240 * g})`}><path d="M0 -60 V-122" {...L} stroke={VIVA} strokeWidth={20} /></g></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const met = c.t_numero - 0.35, tem = c.p_tempo - 2.0, mes = c.v_igual - 1.2, fre = c.a_fresta - 1.4, fim = c.d_forca - 0.9;
  const s1 = w(-0.5, met - 0.2), s2 = w(met, tem - 0.2), s3 = w(tem, mes - 0.2), s4 = w(mes, fre - 0.2), s5 = w(fre, fim - 0.2), s6 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3), num = Math.round(23 - 7 * prog(t, 0.1, Math.max(0.6, c.h_dezesseis - 0.1), ease.linear)), giro = 0.25 + 0.25 * li(c.v_anuncio) + 0.25 * li(c.v_mensagem) + 0.25 * li(c.v_hora), fec = prog(t, c.a_feche - 0.3, 0.4, ease.inOut), fj = prog(t, c.d_janela - 0.6, 0.45, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_ar, s: 1.0, e: ease.inOut }, { t: c.h_dezesseis, s: 1.02, e: ease.inOut }, { t: c.h_rapido, s: 1.0, e: ease.inOut }, { t: c.t_numero, s: 1.02, e: ease.inOut }, { t: c.t_meta, s: 1.0, e: ease.inOut }, { t: c.t_tudo, s: 1.02, e: ease.inOut }, { t: c.p_tempo, s: 1.0, e: ease.inOut }, { t: c.p_janela, s: 1.02, e: ease.inOut }, { t: c.v_igual, s: 1.0, e: ease.inOut }, { t: c.v_anuncio, s: 1.02, e: ease.inOut }, { t: c.v_mensagem, s: 1.0, e: ease.inOut }, { t: c.v_hora, s: 1.02, e: ease.inOut }, { t: c.a_fresta, s: 1.0, e: ease.inOut }, { t: c.a_conversas, s: 1.02, e: ease.inOut }, { t: c.a_tres, s: 1.0, e: ease.inOut }, { t: c.a_resposta, s: 1.02, e: ease.inOut }, { t: c.a_ligou, s: 1.0, e: ease.inOut }, { t: c.a_documento, s: 1.02, e: ease.inOut }, { t: c.a_feche, s: 1.0, e: ease.inOut }, { t: c.d_forca, s: 1.02, e: ease.inOut }, { t: c.d_janela, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · dezesseis graus */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={480} p={0.6} /><g transform="translate(400 700)"><Arc t={t} /></g><g transform="translate(830 950) scale(1.05)"><Ctl n={num} v={num === 16 ? 1 : 0} /></g></g> : null}
          {/* 2 · meta e força */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={480} p={0.5} /><g transform="translate(270 850) scale(1.25)"><Ctl n={16} v={1} /></g><Tx x={270} y={1184} s={56} cor={A.hex} o={li(c.t_meta)}>só a meta</Tx><g>{Array.from({ length: 8 }, (_, i) => <rect key={i} x={560} y={1056 - i * 66} width={320} height={48} rx={12} fill={NOIR.branco} opacity={prog(t, met + 0.3 + i * 0.06, 0.2)} />)}</g><Tx x={720} y={1184} s={56}>força: toda</Tx><path d="M530 572 H910" {...L} stroke={VIVA} strokeWidth={11} strokeDasharray="26 20" opacity={li(c.t_tudo)} /></g> : null}
          {/* 3 · mais tempo, janela aberta */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.5} /><g transform="translate(340 650) scale(0.85)"><Arc t={t} /></g><g transform="translate(300 1040)"><circle r={104} {...L} stroke={NOIR.branco} strokeWidth={13} fill={FUNDO} /><path d="M0 0 V-46" {...L} stroke={NOIR.branco} strokeWidth={14} transform={`rotate(${(t - tem) * 30})`} /><path d="M0 0 V-74" {...L} stroke={A.hex} strokeWidth={10} transform={`rotate(${(t - tem) * 190})`} /></g><g transform="translate(740 940) scale(1.1)"><Jan ab={prog(t, c.p_janela - 0.5, 0.4, ease.inOut)} t={t} /></g></g> : null}
          {/* 4 · aumenta tudo */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.5} /><path d="M80 1180 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={190} y={1174} s={1.4} pose="apontando" tom="luz" /><g transform="translate(480 860) scale(0.86)"><Btn g={giro} /></g>{([["+ anúncio", c.v_anuncio], ["+ mensagem", c.v_mensagem], ["+ hora", c.v_hora]] as [string, number][]).map(([x, k], i) => <Tx key={x} x={846} y={760 + i * 130} s={49} cor={VIVA} o={li(k)}>{x}</Tx>)}</g> : null}
          {/* 5 · três frestas */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><g opacity={li(c.a_conversas + 0.5)}><rect x={340} y={560} width={400} height={92} rx={46} {...L} stroke={A.hex} strokeWidth={10} fill={DS.cor.acento.deep} /><Tx x={540} y={624} s={54}>7 dias</Tx></g>{([["sem", "resposta", c.a_resposta], ["sem", "ligação", c.a_ligou], ["sem", "documento", c.a_documento]] as [string, string, number][]).map(([x, y, k], i) => { const a = li(k), base = prog(t, fre + 0.15 + i * 0.12, 0.3); return <g key={y} transform={`translate(${220 + i * 320} 860)`} opacity={base * (0.45 + 0.55 * a)}><g transform="scale(0.78)"><Jan ab={a * (1 - fec)} t={t} cor={fec > 0.5 ? A.hex : NOIR.branco} /></g><Tx x={0} y={1090 - 860} s={46} cor={fec > 0.5 ? A.hex : VIVA} o={a}>{x}</Tx><Tx x={0} y={1144 - 860} s={50} cor={fec > 0.5 ? A.hex : VIVA} o={a}>{y}</Tx></g>; })}</g> : null}
          {/* 6 · fechar a janela */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={500} p={0.75} cor={A.hex} /><path d="M80 1180 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><g transform="translate(330 660) scale(0.8)"><Arc t={t} cor={A.hex} /></g><Figura t={t} x={480} y={1174} s={1.3} pose="apontando" tom="luz" /><g transform="translate(790 930) scale(1.15)"><Jan ab={1 - fj} t={t} cor={fj > 0.5 ? A.hex : NOIR.branco} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={met - 0.2} linhas={[{ texto: "16 GRAUS NÃO GELA", size: 76 }, { texto: "MAIS RÁPIDO", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={met + 0.25} ate={tem - 0.2} linhas={[{ texto: "O NÚMERO MUDA", size: 82 }, { texto: "A FORÇA, NÃO", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tem + 0.25} ate={mes - 0.2} linhas={[{ texto: "SÓ TRABALHA", size: 86 }, { texto: "POR MAIS TEMPO", cor: "verde", size: 84 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={mes + 0.25} ate={fre - 0.2} linhas={[{ texto: "O MÊS NÃO RENDE", size: 78 }, { texto: "E AUMENTA TUDO", cor: "verde", size: 82 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fre + 0.25} ate={fim - 0.2} linhas={[{ texto: "ANTES, PROCURE", size: 80 }, { texto: "A FRESTA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "FORÇA VOCÊ TEM", size: 80 }, { texto: "FECHE A JANELA", cor: "verde", size: 84 }]} top={250} respiro={20} />
    </div>
  );
};
