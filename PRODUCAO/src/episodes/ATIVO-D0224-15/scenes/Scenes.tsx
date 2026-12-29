import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0224-15 — "Dez mil passos por dia" (grade 24/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Boneco andando e o número → o aparelho japonês de 1965 → meta mundial sem estudo na época → o metro quadrado do bairro → três perguntas → três vendas com origem.
 * Aparelho em desenho livre, sem marca. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Contador de passos (~420 × 440, centro em 0). */
export const Apa: React.FC<{ on?: number; g?: number }> = ({ on = 0, g = 0.7 }) => <g {...L} stroke={NOIR.branco} strokeWidth={14}><path d="M-60 -228 H60 V-176 H-60 Z" fill={FUNDO} /><rect x={-200} y={-180} width={400} height={400} rx={86} fill={FUNDO} /><circle r={138} cy={20} stroke={on > 0.5 ? A.hex : NOIR.cinza} strokeWidth={11} />{Array.from({ length: 10 }, (_, i) => <path key={i} d="M0 -112 V-90" transform={`translate(0 20) rotate(${i * 36})`} strokeWidth={9} />)}<path d="M0 0 V-84" transform={`translate(0 20) rotate(${360 * g})`} stroke={A.hex} strokeWidth={15} /><circle cy={20} r={12} fill={A.hex} stroke={A.hex} /></g>;
/** Relógio de pulso com a meta. */
const Pul: React.FC<{ x: number; y: number; s: number; o: number }> = ({ x, y, s, o }) => o < 0.02 ? null : <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} {...L} stroke={NOIR.branco} strokeWidth={12}><path d="M-56 -92 L-44 -170 H44 L56 -92 M-56 92 L-44 170 H44 L56 92" /><rect x={-104} y={-92} width={208} height={184} rx={40} fill={FUNDO} /><Tx x={0} y={17} s={47} cor={A.hex}>10.000</Tx></g>;
/** Quarteirão em linha com etiqueta de preço: `p` 0–1. */
const Qrt: React.FC<{ p: number }> = ({ p }) => <g {...L} stroke={NOIR.branco} strokeWidth={13}><path d="M110 1130 H970" stroke={NOIR.cinza} /><path d="M150 1130 V820 H330 V1130 M390 1130 V930 L490 850 L590 930 V1130 M650 1130 V740 H780 V1130 M820 1130 V960 H940 V1130" fill={FUNDO} /><path d="M190 880 H230 M260 880 H300 M190 950 H230 M260 950 H300 M190 1020 H230 M260 1020 H300 M690 800 H740 M690 870 H740 M690 940 H740 M690 1010 H740 M465 1130 V1040 H515 V1130" stroke={NOIR.cinza} strokeWidth={10} />{p > 0.02 ? <g transform={`translate(390 640) scale(${p})`}><rect x={-240} y={-78} width={480} height={156} rx={30} stroke={VIVA} strokeWidth={13} fill={FUNDO} /><Tx x={0} y={26} s={78} cor={VIVA}>R$ ? por m²</Tx></g> : null}</g>;
/** Ficha de venda: `p` 0–1 origem preenchida. */
const Fch: React.FC<{ y: number; a: string; b: string; p: number; q: number }> = ({ y, a, b, p, q }) => <g transform={`translate(540 ${y})`} opacity={0.35 + 0.65 * p}><rect x={-400} y={-78} width={800} height={156} rx={28} {...L} stroke={q > 0.5 ? A.hex : NOIR.branco} strokeWidth={12} fill={FUNDO} /><path d="M-340 34 V-10 L-300 -44 L-260 -10 V34 Z" {...L} stroke={NOIR.branco} strokeWidth={10} /><Tx x={-90} y={20} s={54}>{a}</Tx><Tx x={230} y={20} s={48} cor={A.hex} o={q}>{b}</Tx></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const apa = c.t_japonesa - 1.7, met = c.p_meta - 1.1, est = c.p_pesquisadora - 1.0, bai = c.v_bairro - 1.0, per = c.a_perguntas - 1.6, pre = c.a_predio - 0.6, ven = c.a_vendas - 1.3, ori = c.d_origem - 0.7;
  const s1 = w(-0.5, apa - 0.2), s2 = w(apa, met - 0.2), s3 = w(met, est - 0.2), s4 = w(est, bai - 0.2), s5 = w(bai, per - 0.2), s6 = w(per, pre - 0.2), s7 = w(pre, ven - 0.2), s8 = w(ven, ori - 0.2), s9 = prog(t, ori, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_passos, s: 1.0, e: ease.inOut }, { t: c.h_numero, s: 1.02, e: ease.inOut }, { t: c.h_propaganda, s: 1.0, e: ease.inOut }, { t: c.t_japonesa, s: 1.02, e: ease.inOut }, { t: c.t_contador, s: 1.0, e: ease.inOut }, { t: c.t_medidor, s: 1.02, e: ease.inOut }, { t: c.p_meta, s: 1.0, e: ease.inOut }, { t: c.p_pesquisadora, s: 1.02, e: ease.inOut }, { t: c.p_estudado, s: 1.0, e: ease.inOut }, { t: c.v_bairro, s: 1.02, e: ease.inOut }, { t: c.v_metro, s: 1.0, e: ease.inOut }, { t: c.v_repete, s: 1.02, e: ease.inOut }, { t: c.a_perguntas, s: 1.0, e: ease.inOut }, { t: c.a_pedido, s: 1.02, e: ease.inOut }, { t: c.a_tipo, s: 1.0, e: ease.inOut }, { t: c.a_predio, s: 1.02, e: ease.inOut }, { t: c.a_vendas, s: 1.0, e: ease.inOut }, { t: c.a_data, s: 1.02, e: ease.inOut }, { t: c.a_proprietario, s: 1.0, e: ease.inOut }, { t: c.d_origem, s: 1.02, e: ease.inOut }, { t: c.d_propaganda, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o número e o cartaz */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={840} r={480} p={0.6} cor={A.hex} /><path d="M80 1184 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><g transform="translate(640 830)"><rect x={-290} y={-190} width={580} height={380} rx={30} {...L} stroke={li(c.h_propaganda) > 0.5 ? VIVA : NOIR.branco} strokeWidth={14} fill={FUNDO} /><path d="M-180 190 V350 M180 190 V350" {...L} stroke={NOIR.cinza} strokeWidth={12} /><Tx x={0} y={10} s={132} cor={A.hex}>10.000</Tx><Tx x={0} y={108} s={56} cor={li(c.h_propaganda) > 0.5 ? VIVA : NOIR.branco}>{li(c.h_propaganda) > 0.5 ? "propaganda!" : "passos por dia"}</Tx></g><Figura t={t} x={210} y={1178} s={1.35} pose="andando" fase={t * 1.6} tom="luz" /></g> : null}
          {/* 2 · o aparelho */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={830} r={480} p={0.6} /><g transform="translate(540 830) scale(1.12)"><Apa on={li(c.t_contador)} g={prog(t, apa, 5, ease.inOut)} /></g><Tx x={540} y={1160} s={58} cor={A.hex} o={li(c.t_medidor)}>medidor de 10.000 passos</Tx></g> : null}
          {/* 3 · virou meta */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={840} r={500} p={0.6} cor={A.hex} /><Pul x={540} y={840} s={1.35} o={1} /><Pul x={220} y={700} s={0.85} o={li(c.p_meta - 0.3)} /><Pul x={860} y={700} s={0.85} o={li(c.p_meta - 0.1)} /><Pul x={220} y={1010} s={0.85} o={li(c.p_meta + 0.15)} /><Pul x={860} y={1010} s={0.85} o={li(c.p_meta + 0.35)} /></g> : null}
          {/* 4 · sem estudo */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={850} r={480} p={0.5} /><path d="M80 1184 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={230} y={1178} s={1.45} pose="apontando" tom="luz" /><g transform="translate(670 880)" {...L}><path d="M-250 -180 H-90 L-50 -130 H250 V190 H-250 Z" stroke={NOIR.branco} strokeWidth={14} fill={FUNDO} /><Tx x={0} y={10} s={66}>estudo</Tx><Tx x={0} y={110} s={72} cor={VIVA} o={li(c.p_estudado)}>nenhum</Tx></g></g> : null}
          {/* 5 · o bairro */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={500} p={0.5} /><Qrt p={li(c.v_metro)} />{[[810, 700], [890, 900]].map(([x, y], i) => { const k = li(c.v_repete - 0.5 + i * 0.3); return k < 0.02 ? null : <g key={i} opacity={k} transform={`translate(${x} ${y - 60}) scale(0.55)`} {...L}><path d="M-150 -90 H150 V70 H10 L-50 130 V70 H-150 Z" stroke={VIVA} strokeWidth={18} fill={FUNDO} /><Tx x={0} y={20} s={92} cor={VIVA}>R$ ?</Tx></g>; })}</g> : null}
          {/* 6 · três perguntas */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.5} />{[["pedido ou vendido?", c.a_pedido], ["de que mês?", c.a_mes], ["de que tipo?", c.a_tipo]].map(([x, k], i) => { const q = li(Number(k)); return <g key={i} transform={`translate(540 ${650 + i * 190})`} opacity={0.4 + 0.6 * q}><rect x={-390} y={-76} width={780} height={152} rx={32} {...L} stroke={q > 0.5 ? A.hex : NOIR.branco} strokeWidth={13} fill={FUNDO} /><Tx x={0} y={24} s={68}>{String(x)}</Tx></g>; })}</g> : null}
          {/* 7 · prédio novo e casa antiga */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.5} /><path d="M110 1130 H970" {...L} stroke={NOIR.cinza} strokeWidth={9} /><g {...L} stroke={NOIR.branco} strokeWidth={14}><path d="M180 1130 V620 H410 V1130" fill={FUNDO} />{[690, 780, 870, 960, 1050].map((y) => <path key={y} d={`M230 ${y} H270 M320 ${y} H360`} stroke={NOIR.cinza} strokeWidth={12} />)}<path d="M670 1130 V920 L790 810 L910 920 V1130" fill={FUNDO} /><path d="M762 1130 V1020 H818 V1130" /></g><path d="M490 860 H590 M490 920 H590 M575 810 L505 970" {...L} stroke={VIVA} strokeWidth={18} opacity={li(c.a_predio + 0.6)} /></g> : null}
          {/* 8 · três vendas */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={850} r={480} p={0.6} cor={A.hex} />{["venda 1", "venda 2", "venda 3"].map((x, i) => <Fch key={x} y={650 + i * 190} a={x} b={["janeiro", "dezembro", "outubro"][i]} p={li(c.a_vendas - 0.3 + i * 0.25)} q={li(c.a_data + i * 0.3)} />)}</g> : null}
          {/* 9 · com e sem origem */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={850} r={500} p={0.6} cor={A.hex} />{[0, 1].map((i) => <g key={i} transform={`translate(540 ${690 + i * 300})`} opacity={i ? 1 - 0.35 * li(c.d_propaganda) : 1}><rect x={-370} y={-112} width={740} height={224} rx={34} {...L} stroke={i ? VIVA : A.hex} strokeWidth={14} fill={FUNDO} /><Tx x={0} y={-6} s={76}>R$ por m²</Tx><Tx x={0} y={74} s={52} cor={i ? VIVA : A.hex}>{i ? "“dizem por aí”" : "3 vendas, com data"}</Tx></g>)}</g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={apa - 0.2} linhas={[{ texto: "ESTA META VEIO", size: 82 }, { texto: "DE ONDE?", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={apa + 0.25} ate={met - 0.2} linhas={[{ texto: "UM APARELHO", size: 88 }, { texto: "JAPONÊS, 1965", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={met + 0.25} ate={est - 0.2} linhas={[{ texto: "O NOME PEGOU", size: 86 }, { texto: "E VIROU META", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={est + 0.25} ate={bai - 0.2} linhas={[{ texto: "NA ÉPOCA,", size: 88 }, { texto: "NINGUÉM ESTUDOU", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={bai + 0.25} ate={per - 0.2} linhas={[{ texto: "O SEU BAIRRO", size: 86 }, { texto: "TEM UM ASSIM", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={per + 0.25} ate={pre - 0.2} linhas={[{ texto: "TRÊS PERGUNTAS", size: 80 }, { texto: "PARA O NÚMERO", cor: "verde", size: 82 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pre + 0.25} ate={ven - 0.2} linhas={[{ texto: "NÃO CABEM", size: 92 }, { texto: "NA MESMA CONTA", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ven + 0.25} ate={ori - 0.2} linhas={[{ texto: "TRÊS VENDAS", size: 88 }, { texto: "PARECIDAS", cor: "verde", size: 94 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ori + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "NÚMERO PRECISA", size: 80 }, { texto: "DE ORIGEM", cor: "verde", size: 94 }]} top={250} respiro={20} />
    </div>
  );
};
