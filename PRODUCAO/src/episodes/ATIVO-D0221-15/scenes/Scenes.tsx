import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0221-15 — "O bolsinho da calça jeans" (grade 21/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Bolsinho e relógio de corrente → par de 1879 → pulso e celular, bolso vazio → bolsinhos do atendimento → quem usa e quando → três perguntas → charme na calça, desistência na ficha.
 * Calça e ficha ilustrativas, sem marca. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Quadril da calça (~640 × 560, centro em 0): `b` 0–1 bolsinho aceso. */
export const Cal: React.FC<{ b?: number }> = ({ b = 0 }) => { const cor = b > 0.5 ? A.hex : NOIR.branco; return <g><path d="M-320 -240 H320 L340 280 H-340 Z" {...L} stroke={NOIR.branco} strokeWidth={13} fill={FUNDO} /><path d="M-324 -160 H324" {...L} stroke={NOIR.branco} strokeWidth={11} /><path d="M-220 -240 V-160 M150 -240 V-160 M250 -240 V-160" {...L} stroke={NOIR.branco} strokeWidth={16} /><circle cx={-60} cy={-200} r={18} {...L} stroke={NOIR.branco} strokeWidth={9} /><path d="M-60 -160 V280 M-20 -160 V40 Q-20 90 -56 100" {...L} stroke={NOIR.cinza} strokeWidth={9} /><path d="M60 -160 Q80 60 334 90" {...L} stroke={NOIR.branco} strokeWidth={13} /><path d="M80 -160 Q100 40 332 66" {...L} stroke={NOIR.cinza} strokeWidth={7} strokeDasharray="16 14" /><path d="M150 -110 H290 V20 L282 58 Q210 44 160 -10 Z" {...L} stroke={cor} strokeWidth={b > 0.5 ? 16 : 12} fill={b > 0.5 ? DS.cor.acento.deep : FUNDO} /><path d="M150 -86 H290" {...L} stroke={cor} strokeWidth={7} strokeDasharray="14 12" /><circle cx={158} cy={-104} r={8} fill={cor} /><circle cx={282} cy={-104} r={8} fill={cor} /></g>; };
/** Relógio de bolso com corrente (~240 × 300, centro em 0). */
export const Rel: React.FC<{ t: number; cor?: string }> = ({ t, cor = NOIR.branco }) => <g><path d="M0 -132 Q70 -210 -20 -250 Q-110 -290 -200 -240" {...L} stroke={cor} strokeWidth={11} strokeDasharray="22 14" /><rect x={-20} y={-140} width={40} height={34} rx={8} {...L} stroke={cor} strokeWidth={11} fill={FUNDO} /><circle r={106} {...L} stroke={cor} strokeWidth={14} fill={FUNDO} /><circle r={84} {...L} stroke={cor} strokeWidth={5} opacity={0.6} /><path d="M0 -74 V-60 M0 74 V60 M-74 0 H-60 M74 0 H60" {...L} stroke={cor} strokeWidth={10} /><path d="M0 0 V-46" {...L} stroke={cor} strokeWidth={13} transform={`rotate(${60 + t * 4})`} /><path d="M0 0 V-58" {...L} stroke={cor} strokeWidth={9} transform={`rotate(${t * 48})`} /></g>;
/** Pulso com relógio (~260 × 300). */
const Pul: React.FC<{ on: number }> = ({ on }) => { const cor = on > 0.5 ? NOIR.branco : NOIR.cinza; return <g><path d="M-70 -170 V170 M70 -170 V170" {...L} stroke={cor} strokeWidth={12} /><path d="M-70 -56 H70 V56 H-70 Z" {...L} stroke={cor} strokeWidth={11} fill={FUNDO} /><circle r={64} {...L} stroke={cor} strokeWidth={13} fill={FUNDO} /><path d="M0 0 V-36 M0 0 L26 14" {...L} stroke={cor} strokeWidth={9} /></g>; };
/** Celular com a hora (~200 × 340). */
const Cel: React.FC<{ on: number }> = ({ on }) => { const cor = on > 0.5 ? NOIR.branco : NOIR.cinza; return <g><rect x={-94} y={-170} width={188} height={340} rx={32} {...L} stroke={cor} strokeWidth={13} fill={FUNDO} /><Tx x={0} y={-10} s={60} cor={cor}>15:00</Tx><path d="M-40 60 H40" {...L} stroke={NOIR.cinza} strokeWidth={9} /></g>; };
/** Bolsinho solto (~170 × 170). */
const Bls: React.FC<{ cor?: string }> = ({ cor = NOIR.branco }) => <g><path d="M-78 -80 H78 V40 Q78 60 0 86 Q-78 60 -78 40 Z" {...L} stroke={cor} strokeWidth={12} fill={FUNDO} /><path d="M-78 -52 H78" {...L} stroke={cor} strokeWidth={7} strokeDasharray="14 12" /></g>;
/** Linha de ficha (~620 × 120): `o` 0–1 lida, `x` 0–1 cortada, `v` verde. */
const Lin: React.FC<{ y: number; txt: string; o: number; x?: number; v?: boolean }> = ({ y, txt, o, x = 0, v = false }) => <g transform={`translate(540 ${y})`} opacity={1 - 0.55 * x}><rect x={-330} y={-62} width={660} height={124} rx={24} {...L} stroke={x > 0.5 ? VIVA : v && o > 0.5 ? A.hex : o > 0.5 ? NOIR.branco : NOIR.cinza} strokeWidth={12} fill={v && o > 0.5 ? DS.cor.acento.deep : FUNDO} /><Tx x={0} y={20} s={58} o={0.5 + 0.5 * o} cor={x > 0.5 ? NOIR.cinza : NOIR.branco}>{txt}</Tx>{x > 0.01 ? <path d={`M-290 0 H${-290 + 580 * x}`} {...L} stroke={VIVA} strokeWidth={15} /> : null}</g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const rel = c.t_bolso - 0.75, vaz = c.p_pulso - 1.7, ate = c.v_bolsinhos - 1.9, fic = c.a_ficha - 0.9, tre = c.a_tres - 0.7, fim = c.d_charme - 0.95;
  const s1 = w(-0.5, rel - 0.2), s2 = w(rel, vaz - 0.2), s3 = w(vaz, ate - 0.2), s4 = w(ate, fic - 0.2), s5 = w(fic, tre - 0.2), s6 = w(tre, fim - 0.2), s7 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3), entra = prog(t, c.h_relogio - 1.3, 1.1, ease.inOut), ct = prog(t, c.a_corte - 0.35, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_bolsinho, s: 1.0, e: ease.inOut }, { t: c.h_relogio, s: 1.02, e: ease.inOut }, { t: c.t_corrente, s: 1.0, e: ease.inOut }, { t: c.t_antigo, s: 1.02, e: ease.inOut }, { t: c.t_setenta, s: 1.0, e: ease.inOut }, { t: c.p_pulso, s: 1.02, e: ease.inOut }, { t: c.p_celular, s: 1.0, e: ease.inOut }, { t: c.v_bolsinhos, s: 1.02, e: ease.inOut }, { t: c.v_usa, s: 1.0, e: ease.inOut }, { t: c.a_ficha, s: 1.02, e: ease.inOut }, { t: c.a_quando, s: 1.0, e: ease.inOut }, { t: c.a_fax, s: 1.02, e: ease.inOut }, { t: c.a_mae, s: 1.0, e: ease.inOut }, { t: c.a_corte, s: 1.02, e: ease.inOut }, { t: c.a_tres, s: 1.0, e: ease.inOut }, { t: c.a_procura, s: 1.02, e: ease.inOut }, { t: c.a_resto, s: 1.0, e: ease.inOut }, { t: c.d_charme, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o bolsinho */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={600} y={840} r={480} p={0.6} cor={A.hex} /><g transform="translate(520 900)"><Cal b={li(c.h_bolsinho)} /></g><g transform={`translate(740 ${600 + 210 * entra}) scale(${0.7 - 0.16 * entra})`} opacity={prog(t, c.h_relogio - 1.6, 0.3)}><Rel t={t} cor={A.hex} /></g></g> : null}
          {/* 2 · relógio de corrente */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={420} y={840} r={480} p={0.6} /><g transform="translate(400 900) scale(1.18)"><Rel t={t} /></g><g opacity={li(c.t_antigo)}><Tx x={810} y={760} s={46} cor={NOIR.branco}>o par mais</Tx><Tx x={810} y={816} s={46} cor={NOIR.branco}>antigo</Tx></g><Tx x={810} y={930} s={104} cor={A.hex} o={prog(t, c.t_setenta - 1.4, 0.3)}>1879</Tx><g transform="translate(810 1060) scale(0.8)" opacity={prog(t, c.t_setenta + 0.4, 0.3)}><Bls cor={A.hex} /></g></g> : null}
          {/* 3 · pulso, celular, bolso */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.5} /><g transform="translate(236 800) scale(0.84)"><Rel t={t} cor={li(c.p_pulso) > 0.5 ? NOIR.cinza : NOIR.branco} /></g><path d="M366 800 H424 M400 776 L426 800 L400 824" {...L} stroke={A.hex} strokeWidth={12} opacity={li(c.p_pulso)} /><g transform="translate(550 800)"><Pul on={li(c.p_pulso) * (1 - li(c.p_celular))} /></g><path d="M666 800 H724 M700 776 L726 800 L700 824" {...L} stroke={A.hex} strokeWidth={12} opacity={li(c.p_celular)} /><g transform="translate(850 800)"><Cel on={li(c.p_celular)} /></g><g transform="translate(540 1100) scale(0.86)" opacity={prog(t, c.p_celular + 0.35, 0.3)}><Bls cor={A.hex} /></g></g> : null}
          {/* 4 · os bolsinhos do atendimento */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.5} /><path d="M80 1180 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={230} y={1174} s={1.4} pose="apontando" tom="luz" /><rect x={430} y={570} width={490} height={570} rx={26} {...L} stroke={NOIR.branco} strokeWidth={13} fill={FUNDO} />{[0, 1, 2, 3].map((i) => { const a = prog(t, c.v_bolsinhos - 0.5 + i * 0.14, 0.25); return <g key={i} transform={`translate(${556 + (i % 2) * 238} ${712 + Math.floor(i / 2) * 280})`} opacity={0.2 + 0.8 * a}><g transform="scale(1.12)"><Bls cor={li(c.v_usa) > 0.5 ? VIVA : NOIR.branco} /></g><Tx x={0} y={26} s={64} cor={VIVA} o={li(c.v_usa)}>?</Tx></g>; })}</g> : null}
          {/* 5 · quem usa e quando */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.5} /><Lin y={650} txt="fax" o={li(c.a_fax)} x={ct} /><Lin y={810} txt="telefone fixo" o={li(c.a_fixo)} x={ct} /><Lin y={970} txt="nome da mãe" o={li(c.a_mae)} x={ct} /><Tx x={540} y={1130} s={58} cor={A.hex} o={li(c.a_quem) * (1 - ct)}>{t > c.a_quando - 0.25 ? "quem usa? e quando?" : "quem usa?"}</Tx><Tx x={540} y={1130} s={64} cor={VIVA} o={ct}>corte</Tx></g> : null}
          {/* 6 · bastam três */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><Lin y={650} txt="o nome" o={li(c.a_tres + 0.55)} v /><Lin y={810} txt="o que procura" o={li(c.a_procura)} v /><Lin y={970} txt="para quando" o={li(c.a_procura + 0.75)} v /><Tx x={540} y={1130} s={54} o={li(c.a_resto)}>o resto, só no dia de usar</Tx></g> : null}
          {/* 7 · calça e ficha */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={500} p={0.6} /><path d="M540 580 V1160" {...L} stroke={NOIR.cinza} strokeWidth={7} strokeDasharray="18 18" /><g transform="translate(296 820) scale(0.6)"><Cal b={1} /></g><Tx x={296} y={1090} s={58} cor={A.hex} o={li(c.d_charme)}>charme</Tx><g opacity={li(c.d_ficha)}><rect x={600} y={590} width={190} height={420} rx={18} {...L} stroke={VIVA} strokeWidth={12} fill={FUNDO} />{Array.from({ length: 7 }, (_, i) => <path key={i} d={`M630 ${640 + i * 52} H${i % 2 ? 730 : 760}`} {...L} stroke={VIVA} strokeWidth={10} />)}<Figura t={t} x={880} y={1006} s={1.05} pose="andando" fase={t * 6} tom="cinza" /><Tx x={760} y={1090} s={58} cor={VIVA}>desiste</Tx></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={rel - 0.2} linhas={[{ texto: "O BOLSINHO DO JEANS", size: 72 }, { texto: "TINHA UM DONO", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={rel + 0.25} ate={vaz - 0.2} linhas={[{ texto: "RELÓGIO DE BOLSO", size: 76 }, { texto: "COM CORRENTE", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vaz + 0.25} ate={ate - 0.2} linhas={[{ texto: "O RELÓGIO SAIU", size: 82 }, { texto: "O BOLSO FICOU", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ate + 0.25} ate={fic - 0.2} linhas={[{ texto: "SEU ATENDIMENTO", size: 78 }, { texto: "TAMBÉM TEM", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fic + 0.25} ate={tre - 0.2} linhas={[{ texto: "PEGUE A SUA FICHA", size: 76 }, { texto: "E PERGUNTE", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tre + 0.25} ate={fim - 0.2} linhas={[{ texto: "PARA COMEÇAR", size: 82 }, { texto: "BASTAM TRÊS", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "NA CALÇA É CHARME", size: 76 }, { texto: "NA FICHA, NÃO", cor: "verde", size: 90 }]} top={250} respiro={20} />
    </div>
  );
};
