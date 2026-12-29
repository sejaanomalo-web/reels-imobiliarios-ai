import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0217-15 — "Por que avião ainda tem cinzeiro" (grade 17/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Placa e cinzeiro na mesma porta → a regra exige → alguém vai acender → proibir não basta → a campainha no domingo e a frase pronta → regra com cinzeiro.
 * Fontes na Parte A do roteiro (14 CFR 25.853). Sem companhia aérea.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Placa de proibido fumar (raio 110). */
export const Plac: React.FC<{ cor?: string }> = ({ cor = VIVA }) => <g {...L} strokeWidth={12}><circle r={110} stroke={cor} fill={FUNDO} /><path d="M-66 14 H34 V-14 H-66 Z M50 14 V-14 M66 14 V-14" stroke={NOIR.branco} strokeWidth={9} /><path d="M56 -30 q-14 -14 0 -28 q14 -12 0 -26" stroke={NOIR.branco} strokeWidth={7} /><path d="M-78 -78 L78 78" stroke={cor} /></g>;
/** Cinzeiro de parede (~260 × 170): `on` aceso. */
export const Cinz: React.FC<{ on?: boolean }> = ({ on = true }) => <g {...L} strokeWidth={12} stroke={on ? A.hex : NOIR.cinza}><path d="M-140 0 Q-128 78 -66 84 H66 Q128 78 140 0" fill={on ? DS.cor.acento.deep : FUNDO} /><ellipse rx={140} ry={34} fill={on ? DS.cor.acento.deep : FUNDO} /><path d="M-52 8 L112 -44" stroke={NOIR.branco} strokeWidth={24} /><path d="M-52 8 L-40 4" stroke={VIVA} strokeWidth={24} /><path d="M-62 -26 q-22 -24 0 -46 q20 -20 0 -44" stroke={NOIR.cinza} strokeWidth={8} /></g>;
/** Avião de lado (~680 × 240). */
const Avi: React.FC = () => <g {...L} stroke={NOIR.branco} strokeWidth={12}><path d="M-300 -10 L-346 -120 H-292 L-226 -34 H210 Q316 -28 346 22 Q316 62 220 62 H-240 Q-290 50 -300 -10 Z" fill={FUNDO} /><path d="M-40 34 L-130 142 H-76 L74 34" fill={FUNDO} />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-170 + i * 58} y={-10} width={26} height={32} rx={9} stroke={NOIR.cinza} strokeWidth={7} />)}<path d="M262 -14 Q292 -4 304 16 H262 Z" stroke={NOIR.cinza} strokeWidth={7} /></g>;
/** Lixeira cheia de papel (~200 × 260, base em 0): `f` 0–1 fogo. */
const Lix: React.FC<{ f: number; t: number }> = ({ f, t }) => <g {...L} strokeWidth={12} stroke={NOIR.branco}><path d="M-60 -200 L-40 -250 L-6 -214 L26 -262 L62 -204" fill={FUNDO} stroke={NOIR.cinza} strokeWidth={9} /><path d="M-92 -196 H92 L70 0 H-70 Z" fill={FUNDO} /><path d="M-34 -150 L-26 -44 M34 -150 L26 -44" stroke={NOIR.cinza} strokeWidth={8} />{f > 0.02 ? <path d={`M-56 -210 Q-84 -290 -30 -330 Q-34 -290 -4 -${300 + 14 * Math.sin(t * 9)} Q4 -380 40 -${402 + 16 * Math.sin(t * 7)} Q30 -330 66 -306 Q88 -260 56 -210 Z`} stroke={VIVA} fill={FUNDO} opacity={f} /> : null}</g>;
/** Casa em linha (~520 × 470, base em 0) com porta e campainha: `b` 0–1 campainha tocando. */
const Cas: React.FC<{ b: number; cor?: string }> = ({ b, cor = NOIR.branco }) => <g {...L} strokeWidth={12} stroke={cor}><path d="M-230 0 V-290 L0 -440 L230 -290 V0" fill={FUNDO} /><rect x={20} y={-220} width={130} height={220} /><circle cx={126} cy={-106} r={7} fill={cor} strokeWidth={5} /><rect x={-170} y={-250} width={120} height={110} stroke={NOIR.cinza} strokeWidth={9} /><circle cx={190} cy={-130} r={14} stroke={b > 0.1 ? VIVA : NOIR.cinza} strokeWidth={9} />{b > 0.1 ? <path d="M222 -160 q22 30 0 60 M250 -180 q38 50 0 100" stroke={VIVA} strokeWidth={9} opacity={b} /> : null}</g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const avi = c.t_velho - 0.75, esc = c.p_acender - 1.6, pro = c.v_proibir - 0.55, com = c.a_combinou - 0.6, fra = c.a_frase - 1.0, mnd = c.a_manda - 0.9, fim = c.d_boa - 0.9;
  const s1 = w(-0.5, avi - 0.2), s2 = w(avi, esc - 0.2), s3 = w(esc, pro - 0.2), s4 = w(pro, com - 0.2), s5 = w(com, fra - 0.2), s6 = w(fra, mnd - 0.2), s7 = w(mnd, fim - 0.2), s8 = prog(t, fim, 0.3);
  const cz = prog(t, c.h_cinzeiro - 0.5, 0.3), apg = prog(t, c.p_apagar - 0.3, 0.3), fog = prog(t, c.p_lixeira - 0.2, 0.3);
  const toca = t > c.a_campainha - 0.2 ? 0.6 + 0.4 * Math.sin(t * 14) : 0, voa = prog(t, c.a_manda - 0.3, 0.7, ease.inOut), ok = prog(t, c.a_entra - 0.3, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_cinzeiro, s: 1.0, e: ease.inOut }, { t: c.t_velho, s: 1.02, e: ease.inOut }, { t: c.t_exige, s: 1.0, e: ease.inOut }, { t: c.p_acender, s: 1.02, e: ease.inOut }, { t: c.p_apagar, s: 1.0, e: ease.inOut }, { t: c.p_lixeira, s: 1.02, e: ease.inOut }, { t: c.v_proibir, s: 1.0, e: ease.inOut }, { t: c.v_desobedece, s: 1.02, e: ease.inOut }, { t: c.a_combinou, s: 1.0, e: ease.inOut }, { t: c.a_domingo, s: 1.02, e: ease.inOut }, { t: c.a_campainha, s: 1.0, e: ease.inOut }, { t: c.a_frase, s: 1.02, e: ease.inOut }, { t: c.a_nome, s: 1.0, e: ease.inOut }, { t: c.a_manda, s: 1.02, e: ease.inOut }, { t: c.a_entra, s: 1.0, e: ease.inOut }, { t: c.d_boa, s: 1.02, e: ease.inOut }, { t: c.d_cinzeiro, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a porta do banheiro */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={840} r={480} p={0.6} /><path d="M80 1150 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><rect x={350} y={570} width={380} height={580} rx={46} {...L} stroke={NOIR.branco} strokeWidth={13} fill={FUNDO} /><g transform="translate(540 730)"><Plac /></g><g transform="translate(540 1000) scale(0.82)" opacity={cz}><Cinz /></g></g> : null}
          {/* 2 · a regra ainda exige */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={840} r={480} p={0.5} /><g transform={`translate(${520 + 8 * Math.sin(t * 1.2)} ${720 + 8 * Math.sin(t * 1.8)})`}><Avi /></g><g opacity={prog(t, c.t_regra - 0.3, 0.3)}><rect x={210} y={930} width={660} height={210} rx={26} {...L} stroke={A.hex} strokeWidth={12} fill={DS.cor.acento.deep} /><g transform="translate(350 1040) scale(0.62)"><Cinz /></g><Tx x={650} y={1026} s={58} cor={NOIR.branco}>cinzeiro</Tx><Tx x={650} y={1098} s={58} cor={A.hex}>obrigatório</Tx></g></g> : null}
          {/* 3 · alguém vai acender */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={840} r={480} p={0.5} /><path d="M80 1130 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={200} y={1124} s={1.4} pose="cabisbaixo" tom="cinza" /><g transform="translate(296 860)"><path d="M-30 0 H20" {...L} stroke={NOIR.branco} strokeWidth={13} /><circle cx={30} r={9 + 3 * Math.sin(t * 8)} fill={VIVA} opacity={1 - apg} /><path d="M34 -24 q-14 -16 0 -32 q14 -14 0 -30" {...L} stroke={NOIR.cinza} strokeWidth={7} opacity={1 - apg} /></g><g transform="translate(540 790)" opacity={0.3 + 0.7 * apg}><Cinz on={apg > 0.4} /></g><Tx x={540} y={960} s={56} cor={A.hex} o={apg}>melhor aqui</Tx><g transform="translate(820 1124)" opacity={0.35 + 0.65 * fog}><Lix f={fog} t={t} /></g></g> : null}
          {/* 4 · proibir não basta */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={840} r={480} p={0.6} cor={t > c.v_desobedece - 1.4 ? A.hex : undefined} /><g transform={`translate(${540 - 220 * prog(t, c.v_desobedece - 1.6, 0.5, ease.inOut)} 830) scale(1.5)`}><Plac /></g><g opacity={prog(t, c.v_desobedece - 1.1, 0.3)}><path d="M530 830 H640 M606 796 L642 830 L606 864" {...L} stroke={A.hex} strokeWidth={14} /><g transform="translate(810 850)"><Cinz /></g></g><Tx x={810} y={1040} s={54} cor={A.hex} o={prog(t, c.v_desobedece - 0.3, 0.3)}>e se alguém…?</Tx></g> : null}
          {/* 5 · a campainha no domingo */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={840} r={480} p={0.5} /><path d="M80 1130 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><g transform="translate(350 1124) scale(1.08)"><Cas b={toca} /></g><g opacity={1 - prog(t, c.a_domingo - 0.5, 0.25)}><rect x={620} y={640} width={350} height={200} rx={26} {...L} stroke={A.hex} strokeWidth={11} fill={DS.cor.acento.deep} /><Tx x={795} y={724} s={56} cor={NOIR.branco}>visita só com</Tx><Tx x={795} y={798} s={56} cor={A.hex}>o corretor</Tx></g><g opacity={prog(t, c.a_domingo - 0.3, 0.25)}><Tx x={790} y={680} s={72} cor={NOIR.branco}>domingo</Tx><Figura t={t} x={700} y={1124} s={1.15} pose={toca > 0 ? "apontando" : "pe"} tom="cinza" flip /><Figura t={t} x={870} y={1124} s={1.15} pose="pe" tom="cinza" /></g></g> : null}
          {/* 6 · a frase pronta */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={560} y={840} r={480} p={0.5} cor={A.hex} /><path d="M80 1130 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={210} y={1124} s={1.4} pose="pe" tom="luz" /><path d="M330 560 H920 Q950 560 950 590 V780 Q950 810 920 810 H420 L346 870 V810 H330 Q300 810 300 780 V590 Q300 560 330 560 Z" {...L} stroke={A.hex} strokeWidth={12} fill={DS.cor.acento.deep} /><Tx x={625} y={666} s={60} cor={NOIR.branco}>hoje não consigo</Tx><Tx x={625} y={748} s={60} cor={NOIR.branco}>mostrar</Tx><g opacity={prog(t, c.a_nome - 0.6, 0.25)}><rect x={400} y={900} width={550} height={180} rx={26} {...L} stroke={NOIR.branco} strokeWidth={11} fill={FUNDO} /><Tx x={675} y={1012} s={60} cor={A.hex}>nome e telefone</Tx></g></g> : null}
          {/* 7 · manda na hora */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={840} r={480} p={0.5} cor={A.hex} /><path d="M80 1130 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><g transform="translate(310 1124) scale(0.92)"><Cas b={0} cor={ok > 0.5 ? A.hex : NOIR.branco} /></g><Figura t={t} x={860} y={1124} s={1.4} pose="celular" tom="verde" />{voa < 0.98 ? <g transform={`translate(${380 + 400 * voa} ${860 - 180 * Math.sin(Math.PI * voa)})`}><rect x={-90} y={-52} width={180} height={104} rx={20} {...L} stroke={NOIR.branco} strokeWidth={10} fill={FUNDO} /><path d="M-54 -14 H54 M-54 18 H20" {...L} stroke={A.hex} strokeWidth={10} /></g> : null}<g opacity={ok}><Tx x={650} y={580} s={58} cor={NOIR.branco}>ninguém entra,</Tx><Tx x={650} y={650} s={58} cor={A.hex}>ninguém se perde</Tx></g></g> : null}
          {/* 8 · os dois juntos */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={840} r={480} p={0.7} cor={A.hex} /><path d="M200 1130 H880" {...L} stroke={NOIR.cinza} strokeWidth={9} /><g transform="translate(540 700) scale(1.15)"><Plac cor={A.hex} /></g><g transform={`translate(540 980) scale(${1.05 + 0.02 * Math.sin(t * 3)})`}><Cinz /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={avi - 0.2} linhas={[{ texto: "É PROIBIDO.", size: 90 }, { texto: "E TEM CINZEIRO?", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={avi + 0.25} ate={esc - 0.2} linhas={[{ texto: "NÃO É", size: 86 }, { texto: "AVIÃO VELHO", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={esc + 0.25} ate={pro - 0.2} linhas={[{ texto: "UM DIA", size: 86 }, { texto: "ALGUÉM ACENDE", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pro + 0.25} ate={com - 0.2} linhas={[{ texto: "PROIBIR", size: 90 }, { texto: "NÃO BASTA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={com + 0.25} ate={fra - 0.2} linhas={[{ texto: "TOCARAM", size: 90 }, { texto: "A CAMPAINHA", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fra + 0.25} ate={mnd - 0.2} linhas={[{ texto: "A FRASE PRONTA", cor: "verde", size: 88 }]} top={290} respiro={20} />
      <TituloNoir t={t} at={mnd + 0.25} ate={fim - 0.2} linhas={[{ texto: "E VOCÊ LIGA", size: 86 }, { texto: "NO MESMO DIA", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "REGRA BOA", size: 88 }, { texto: "TEM CINZEIRO", cor: "verde", size: 96 }]} top={250} respiro={20} />
    </div>
  );
};
