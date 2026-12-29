import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0216-15 — "A cola que não colava" (grade 16/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Papel com a ponta levantada → queria forte e saiu fraca → o coral e o marcador → serve porque sai → convite com saída → fácil de soltar.
 * Fontes na Parte A do roteiro. Sem logotipo e sem a cor do produto.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Papelzinho (300 × 300, topo colado em 0): `l` 0–1 ponta levantada; `f` fundo. */
export const Nota: React.FC<{ l?: number; cor?: string; f?: string; w?: number; h?: number; children?: React.ReactNode }> = ({ l = 0.4, cor = NOIR.branco, f = FUNDO, w = 300, h = 300, children }) => <g><path d={`M${-w / 2} 0 H${w / 2} V${h - 110 * l} L${w / 2 - 120 * l} ${h} H${-w / 2} Z`} {...L} stroke={cor} strokeWidth={12} fill={f} /><path d={`M${w / 2} ${h - 110 * l} Q${w / 2 - 70 * l} ${h - 100 * l} ${w / 2 - 120 * l} ${h}`} {...L} stroke={cor} strokeWidth={10} fill={f} /><path d={`M${-w / 2 + 26} 34 H${w / 2 - 26}`} {...L} stroke={cor} strokeWidth={7} opacity={0.4} strokeDasharray="10 16" />{children}</g>;
/** Frasco de laboratório (~220 × 320, base em 0): `g` 0–1 gota. */
const Frasco: React.FC<{ cor: string; g: number }> = ({ cor, g }) => <g {...L} stroke={NOIR.branco} strokeWidth={12}><path d="M-34 -320 V-200 L-112 -40 Q-126 0 -84 0 H84 Q126 0 112 -40 L34 -200 V-320" fill={FUNDO} /><path d="M-52 -320 H52" /><path d="M-78 -108 H78 L104 -44 Q112 -16 82 -16 H-82 Q-112 -16 -104 -44 Z" stroke={cor} fill={DS.cor.acento.deep} strokeWidth={9} />{g > 0.02 ? <circle cx={0} cy={-150 - 40 * g} r={12} stroke={cor} opacity={1 - g} /> : null}</g>;
/** Livro aberto (~440 × 300, centro em 0): `m` deslocamento do marcador, `pg` cor. */
export const Livro: React.FC = () => <g {...L} strokeWidth={12} stroke={NOIR.branco}><path d="M0 -120 Q-90 -170 -220 -140 V120 Q-90 90 0 140 Q90 90 220 120 V-140 Q90 -170 0 -120 Z" fill={FUNDO} /><path d="M0 -120 V140" /><path d="M-176 -80 Q-110 -96 -48 -70 M-176 -30 Q-110 -46 -48 -20 M-176 20 Q-110 4 -48 30 M48 -70 Q110 -96 176 -80 M48 -20 Q110 -46 176 -30" stroke={NOIR.cinza} strokeWidth={8} /></g>;
/** Nota musical. */
const Mus: React.FC<{ x: number; y: number; o: number }> = ({ x, y, o }) => <g transform={`translate(${x} ${y})`} opacity={o} {...L} stroke={A.hex} strokeWidth={9}><circle r={14} fill={A.hex} /><path d="M14 0 V-62 L44 -50" /></g>;
/** Cadeado (~200 × 260, centro em 0): `a` 0–1 aberto. */
const Cad: React.FC<{ a: number }> = ({ a }) => <g {...L} strokeWidth={14} stroke={a > 0.5 ? A.hex : VIVA}><g transform={`rotate(${-34 * a} 60 -20)`}><path d="M-60 -10 V-70 Q-60 -134 0 -134 Q60 -134 60 -70 V-10" /></g><rect x={-96} y={-10} width={192} height={150} rx={26} fill={FUNDO} /><path d="M0 50 V86" /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const qui = c.t_quimico - 1.9, cor = c.p_coral - 1.7, tir = c.v_tirar - 1.5, con = c.a_convite - 0.7, fra = c.a_separei - 1.4, fim = c.d_soltar - 0.9;
  const s1 = w(-0.5, qui - 0.2), s2 = w(qui, cor - 0.2), s3 = w(cor, tir - 0.2), s4 = w(tir, con - 0.2), s5 = w(con, fra - 0.2), s6 = w(fra, fim - 0.2), s7 = prog(t, fim, 0.3);
  const cai1 = prog(t, c.h_colava - 0.1, 0.5, ease.in), sol = t > c.t_fraca - 0.4, vai = sol ? 0.5 + 0.5 * Math.sin((t - c.t_fraca) * 4) : 0;
  const mc = prog(t, c.p_caindo - 0.4, 0.55, ease.in), col = t > c.p_parou - 0.6, sai = prog(t, c.p_rasgar - 0.9, 0.7, ease.inOut), pux = 0.5 + 0.5 * Math.sin((t - tir) * 3.2 - 1.5);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_colava, s: 1.0, e: ease.inOut }, { t: c.t_quimico, s: 1.02, e: ease.inOut }, { t: c.t_forte, s: 1.0, e: ease.inOut }, { t: c.t_fraca, s: 1.02, e: ease.inOut }, { t: c.t_soltava, s: 1.0, e: ease.inOut }, { t: c.p_coral, s: 1.02, e: ease.inOut }, { t: c.p_caindo, s: 1.0, e: ease.inOut }, { t: c.p_parou, s: 1.02, e: ease.inOut }, { t: c.p_rasgar, s: 1.0, e: ease.inOut }, { t: c.v_tirar, s: 1.02, e: ease.inOut }, { t: c.a_convite, s: 1.0, e: ease.inOut }, { t: c.a_forte, s: 1.02, e: ease.inOut }, { t: c.a_separei, s: 1.0, e: ease.inOut }, { t: c.a_sexta, s: 1.02, e: ease.inOut }, { t: c.a_saida, s: 1.0, e: ease.inOut }, { t: c.a_soltar, s: 1.02, e: ease.inOut }, { t: c.d_soltar, s: 1.0, e: ease.inOut }, { t: c.d_pegar, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o papel solta */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={840} r={480} p={0.6} /><path d="M200 600 H880" {...L} stroke={NOIR.cinza} strokeWidth={12} /><g transform={`translate(${540 + 40 * cai1} ${606 + 190 * cai1}) rotate(${16 * cai1}) scale(1.15)`}><Nota l={0.45 + 0.2 * Math.sin(t * 4)} cor={A.hex} f={DS.cor.acento.deep} /></g></g> : null}
          {/* 2 · queria forte, saiu fraca */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={840} r={480} p={0.5} /><path d="M120 1100 H960" {...L} stroke={NOIR.cinza} strokeWidth={9} /><g transform="translate(300 1094) scale(1.15)"><Frasco cor={A.hex} g={(t * 0.8) % 1} /></g><Tx x={300} y={660} s={64} cor={NOIR.branco}>1968</Tx><path d="M520 640 H920" {...L} stroke={NOIR.branco} strokeWidth={14} opacity={prog(t, c.t_forte - 0.6, 0.25)} /><g transform={`translate(720 ${648 + 96 * vai})`} opacity={prog(t, c.t_forte - 0.4, 0.25)}><Nota l={sol ? 0.4 : 0} cor={sol ? A.hex : NOIR.branco} f={sol ? DS.cor.acento.deep : FUNDO} w={260} h={220}><Tx x={0} y={136} s={56} cor={sol ? A.hex : NOIR.branco}>{sol ? "fraca" : "forte"}</Tx></Nota></g></g> : null}
          {/* 3 · o coral e o marcador */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={840} r={480} p={0.5} /><path d="M80 1130 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={250} y={1124} s={1.3} pose="bracosAbertos" tom="luz" />{[0, 1, 2].map((i) => <Mus key={i} x={330 + i * 74} y={690 - 34 * ((t * 0.7 + i * 0.33) % 1) - i * 16} o={(1 - ((t * 0.7 + i * 0.33) % 1)) * (1 - prog(t, c.p_caindo - 0.6, 0.3))} />)}<g transform="translate(710 880) scale(1.15)"><Livro />{!col ? <g transform={`translate(${96 + 30 * mc} ${-150 + 330 * mc}) rotate(${70 * mc})`}><rect x={-24} y={0} width={48} height={150} rx={6} {...L} stroke={mc > 0.1 ? VIVA : NOIR.branco} strokeWidth={10} fill={FUNDO} /></g> : <g transform={`translate(110 ${-140 - 150 * sai})`} opacity={prog(t, c.p_parou - 0.6, 0.2)}><Nota l={0.25} cor={A.hex} f={DS.cor.acento.deep} w={120} h={140} /></g>}</g>{sai > 0.6 ? <g opacity={prog(t, c.p_rasgar - 0.4, 0.2)}><circle cx={540} cy={1040} r={46} {...L} stroke={A.hex} strokeWidth={10} fill={DS.cor.acento.deep} /><path d="M518 1040 L534 1058 L564 1020" {...L} stroke={A.hex} strokeWidth={11} /></g> : null}</g> : null}
          {/* 4 · sai e volta */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={840} r={480} p={0.6} cor={A.hex} /><path d="M200 640 H880" {...L} stroke={NOIR.cinza} strokeWidth={12} /><g transform={`translate(540 ${648 + 130 * pux}) scale(1.05)`}><Nota l={0.35 + 0.2 * pux} cor={A.hex} f={DS.cor.acento.deep} /></g>{[-1, 1].map((d) => <path key={d} d={d < 0 ? "M270 900 V740 M236 776 L270 736 L304 776" : "M810 740 V900 M776 864 L810 904 L844 864"} {...L} stroke={NOIR.branco} strokeWidth={13} />)}</g> : null}
          {/* 5 · o convite preso */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={840} r={480} p={0.5} /><path d="M80 1130 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><rect x={350} y={590} width={600} height={240} rx={30} {...L} stroke={t > c.a_forte - 0.6 ? VIVA : NOIR.branco} strokeWidth={12} fill={FUNDO} /><Tx x={650} y={686} s={60} cor={NOIR.branco}>vamos marcar</Tx><Tx x={650} y={766} s={60} cor={NOIR.branco}>a visita?</Tx><Figura t={t} x={220} y={1124} s={1.4} pose={t > c.a_forte - 0.6 ? "cabisbaixo" : "pe"} tom="cinza" /><g transform="translate(650 990) scale(0.85)" opacity={prog(t, c.a_forte - 0.6, 0.25)}><Cad a={0} /></g></g> : null}
          {/* 6 · o convite que solta */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={560} y={840} r={480} p={0.5} cor={A.hex} /><path d="M80 1130 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={210} y={1124} s={1.4} pose={t > c.a_saida - 0.3 ? "apontando" : "pe"} tom="luz" /><g transform={`translate(640 ${572 + 14 * Math.sin(t * 2)})`} opacity={prog(t, c.a_separei - 0.4, 0.25)}><Nota l={0.35} cor={A.hex} f={DS.cor.acento.deep} w={600} h={300}><Tx x={0} y={126} s={72} cor={NOIR.branco}>sábado às dez</Tx><Tx x={-26} y={226} s={56} cor={A.hex} o={prog(t, c.a_sexta - 1.3, 0.25)}>não dá? até sexta</Tx></Nota></g><g transform="translate(680 930)" opacity={prog(t, c.a_soltar - 0.3, 0.25)}><Nota l={0.3} w={400} h={150}><Tx x={-10} y={102} s={58} cor={NOIR.branco}>outro dia?</Tx></Nota></g></g> : null}
          {/* 7 · colado */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={840} r={480} p={0.7} cor={A.hex} /><path d="M80 1130 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={250} y={1124} s={1.4} pose={t > c.d_pegar - 0.4 ? "comemorando" : "apontando"} tom="verde" /><path d="M420 610 H940" {...L} stroke={NOIR.cinza} strokeWidth={12} /><g transform={`translate(${680 + 6 * Math.sin(t * 2)} 616)`}><Nota l={0.35} cor={A.hex} f={DS.cor.acento.deep} w={440} h={360}><Tx x={0} y={156} s={76} cor={NOIR.branco}>sábado</Tx><Tx x={-10} y={250} s={76} cor={A.hex}>às dez</Tx></Nota></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={qui - 0.2} linhas={[{ texto: "A COLA QUE", size: 90 }, { texto: "NÃO COLAVA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={qui + 0.25} ate={cor - 0.2} linhas={[{ texto: "SAIU ERRADA", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={cor + 0.25} ate={tir - 0.2} linhas={[{ texto: "O MARCADOR", size: 88 }, { texto: "PAROU DE CAIR", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tir + 0.25} ate={con - 0.2} linhas={[{ texto: "SERVE", size: 90 }, { texto: "PORQUE SAI", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={con + 0.25} ate={fra - 0.2} linhas={[{ texto: "COLA FORTE", size: 98 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={fra + 0.25} ate={fim - 0.2} linhas={[{ texto: "COLA FRACA", cor: "verde", size: 98 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "FÁCIL DE SOLTAR,", size: 78 }, { texto: "FÁCIL DE PEGAR", cor: "verde", size: 86 }]} top={250} respiro={20} />
    </div>
  );
};
