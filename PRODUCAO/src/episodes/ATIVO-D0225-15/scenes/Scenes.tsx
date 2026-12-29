import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0225-15 — "O clipe que virou uma casa" (grade 25/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Clipe aceso → seis trocas em linha → papel no filme por casa → ele aceitou a caneta → cliente parado há três anos → quantos anos → três critérios → custo da troca → duas casas.
 * Objetos em desenho livre. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Clipe de papel (~180 × 420, centro em 0). */
export const Clp: React.FC<{ cor?: string; w?: number }> = ({ cor = A.hex, w = 22 }) => <path d="M44 -120 V110 Q44 164 -8 164 Q-60 164 -60 110 V-140 Q-60 -206 6 -206 Q78 -206 78 -140 V120 Q78 206 -6 206 Q-94 206 -94 120 V-90" {...L} stroke={cor} strokeWidth={w} />;
/** Objeto da troca (~200 × 200): 0 clipe, 1 caneta-peixe, 2 maçaneta, 3 fogareiro, 4 gerador, 5 moto de neve. */
const Obj: React.FC<{ k: number; cor: string }> = ({ k, cor }) => <g {...L} stroke={cor} strokeWidth={12}>{k === 0 ? <g transform="scale(0.46)"><Clp cor={cor} w={26} /></g> : k === 1 ? <><path d="M-86 0 Q-40 -56 34 -14 L84 -44 V44 L34 14 Q-40 56 -86 0 Z" fill={FUNDO} /><circle cx={-46} cy={-6} r={5} fill={cor} /><path d="M-86 0 H-108" /></> : k === 2 ? <><rect x={-30} y={-86} width={60} height={172} rx={20} fill={FUNDO} /><circle cy={-20} r={44} fill={FUNDO} /><circle cy={-20} r={16} /><path d="M0 42 V62" /></> : k === 3 ? <><path d="M-90 10 H90 V70 H-90 Z" fill={FUNDO} /><path d="M-60 10 V-10 H-14 M60 10 V-10 H14 M-70 70 V88 M70 70 V88" /><path d="M0 -14 Q-38 -46 0 -94 Q38 -46 0 -14 Z" /><circle cx={-50} cy={42} r={9} /><circle cx={50} cy={42} r={9} /></> : k === 4 ? <><path d="M-94 -40 H94 V60 H-94 Z" fill={FUNDO} /><path d="M-94 -74 H94 M-94 -74 V84 M94 -74 V84 M8 -24 L-20 14 H14 L-10 48" /></> : <><path d="M-96 30 Q-60 -34 10 -30 L44 -78 H70 M10 -30 Q70 -30 92 24 H-40 Z" fill={FUNDO} /><path d="M-104 74 H40 Q70 74 76 48 M58 84 H100 Q116 84 116 62" /></>}</g>;
/** Casa de dois andares (~360 × 420, base em 0). */
const Csd: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={14}><path d="M-150 0 V-280 L0 -400 L150 -280 V0 Z" fill={FUNDO} /><path d="M-190 -250 L0 -404 L190 -250 M-150 -146 H150 M-32 0 V-96 H32 V0 M-104 -240 H-48 V-186 H-104 Z M48 -240 H104 V-186 H48 Z M-116 -104 H-70 V-56 H-116 Z M70 -104 H116 V-56 H70 Z" /></g>;
/** Claquete (~320 × 260, centro em 0). */
const Clq: React.FC = () => <g {...L} strokeWidth={13}><path d="M-160 -50 H160 V130 H-160 Z" fill={FUNDO} /><path d="M-160 -60 L148 -140 L160 -98 L-148 -50 M-96 -76 L-66 -112 M-16 -96 L14 -132 M64 -118 L94 -152" /><Tx x={0} y={62} s={56}>cena 1</Tx></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const tro = c.t_canadense - 1.1, fil = c.p_filme - 1.5, ace = c.v_clipe - 1.7, par = c.a_parado - 0.7, qua = c.a_quantos - 0.8, cri = c.a_tamanho - 1.0, cus = c.a_imposto - 2.3, fim = c.d_primeiro - 0.6;
  const s1 = w(-0.5, tro - 0.2), s2 = w(tro, fil - 0.2), s3 = w(fil, ace - 0.2), s4 = w(ace, par - 0.2), s5 = w(par, qua - 0.2), s6 = w(qua, cri - 0.2), s7 = w(cri, cus - 0.2), s8 = w(cus, fim - 0.2), s9 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_clipe, s: 1.0, e: ease.inOut }, { t: c.h_casa, s: 1.02, e: ease.inOut }, { t: c.h_catorze, s: 1.0, e: ease.inOut }, { t: c.t_canadense, s: 1.02, e: ease.inOut }, { t: c.t_caneta, s: 1.0, e: ease.inOut }, { t: c.t_macaneta, s: 1.02, e: ease.inOut }, { t: c.t_fogareiro, s: 1.0, e: ease.inOut }, { t: c.t_gerador, s: 1.02, e: ease.inOut }, { t: c.t_moto, s: 1.0, e: ease.inOut }, { t: c.p_filme, s: 1.02, e: ease.inOut }, { t: c.p_andares, s: 1.0, e: ease.inOut }, { t: c.v_clipe, s: 1.02, e: ease.inOut }, { t: c.v_caneta, s: 1.0, e: ease.inOut }, { t: c.a_parado, s: 1.02, e: ease.inOut }, { t: c.a_vida, s: 1.0, e: ease.inOut }, { t: c.a_quantos, s: 1.02, e: ease.inOut }, { t: c.a_cinco, s: 1.0, e: ease.inOut }, { t: c.a_tamanho, s: 1.02, e: ease.inOut }, { t: c.a_folga, s: 1.0, e: ease.inOut }, { t: c.a_facil, s: 1.02, e: ease.inOut }, { t: c.a_imposto, s: 1.0, e: ease.inOut }, { t: c.d_primeiro, s: 1.02, e: ease.inOut }, { t: c.d_ultimo, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o clipe e a casa */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={840} r={480} p={0.7} cor={A.hex} /><g transform={`translate(${540 - 250 * li(c.h_casa)} 840) rotate(${14 * (1 - li(c.h_casa))}) scale(${1.35 - 0.35 * li(c.h_casa)})`}><Clp /></g><g opacity={li(c.h_casa)}><path d="M420 840 H540 M508 806 L544 840 L508 874" {...L} strokeWidth={15} /><Csd x={760} y={1040} s={0.95} /></g><Tx x={540} y={1160} s={62} cor={A.hex} o={li(c.h_catorze)}>1 ano, 14 trocas</Tx></g> : null}
          {/* 2 · as trocas */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={500} p={0.6} />{[-9, c.t_caneta, c.t_macaneta, c.t_fogareiro, c.t_gerador, c.t_moto].map((k, i) => { const q = i ? li(Number(k)) : 1, x = 240 + (i % 3) * 300, y = 720 + Math.floor(i / 3) * 310, ult = i === 5 || t < [c.t_caneta, c.t_macaneta, c.t_fogareiro, c.t_gerador, c.t_moto][i]! - 0.3; return <g key={i} transform={`translate(${x} ${y})`} opacity={0.2 + 0.8 * q}><rect x={-128} y={-128} width={256} height={256} rx={34} {...L} stroke={q > 0.5 && ult ? A.hex : NOIR.cinza} strokeWidth={11} fill={FUNDO} />{q > 0.1 ? <g transform={`scale(${0.7 + 0.22 * q})`}><Obj k={i} cor={q > 0.5 && ult ? A.hex : NOIR.branco} /></g> : null}</g>; })}</g> : null}
          {/* 3 · papel no filme por casa */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={850} r={480} p={0.6} cor={A.hex} /><g transform="translate(280 860)"><Clq /></g><path d="M480 860 H590 M558 826 L594 860 L558 894" {...L} strokeWidth={15} opacity={li(c.p_andares - 0.9)} /><g opacity={0.15 + 0.85 * li(c.p_andares - 0.5)}><Csd x={790} y={1060} s={1.0} cor={li(c.p_andares - 0.5) > 0.5 ? A.hex : NOIR.branco} /></g></g> : null}
          {/* 4 · aceitou a caneta */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={850} r={480} p={0.6} cor={A.hex} /><g transform="translate(230 740) scale(0.62)"><Clp cor={NOIR.branco} /></g><Csd x={850} y={860} s={0.68} /><path d="M330 740 H700" {...L} stroke={VIVA} strokeWidth={13} strokeDasharray="30 24" /><path d="M480 686 L560 794 M560 686 L480 794" {...L} stroke={VIVA} strokeWidth={18} opacity={li(c.v_clipe)} /><g opacity={0.25 + 0.75 * li(c.v_caneta)}><path d="M230 900 Q240 1050 380 1054 M344 1020 L384 1054 L346 1090" {...L} stroke={A.hex} strokeWidth={14} /><g transform="translate(540 1054) scale(1.3)"><Obj k={1} cor={A.hex} /></g></g></g> : null}
          {/* 5 · três anos parado */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={600} y={840} r={480} p={0.5} /><path d="M80 1184 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={220} y={1178} s={1.3} pose="cabisbaixo" tom="luz" /><g opacity={0.4 + 0.3 * li(c.a_vida)}><Csd x={730} y={1180} s={1.35} /></g><g transform="translate(270 700)"><rect x={-140} y={-74} width={280} height={148} rx={28} {...L} stroke={VIVA} strokeWidth={12} fill={FUNDO} /><Tx x={0} y={24} s={68} cor={VIVA}>3 anos</Tx></g></g> : null}
          {/* 6 · quantos anos */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={850} r={480} p={0.6} cor={A.hex} /><path d="M80 1184 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={230} y={1178} s={1.3} pose="apontando" tom="luz" /><path d="M420 640 H940 V840 H560 L480 910 L490 840 H420 Z" {...L} strokeWidth={13} fill={FUNDO} /><Tx x={680} y={758} s={50}>ficar até quando?</Tx><g transform="translate(720 1040)" opacity={li(c.a_cinco)}><rect x={-160} y={-90} width={320} height={180} rx={30} {...L} stroke={A.hex} strokeWidth={14} fill={FUNDO} /><Tx x={0} y={30} s={86} cor={A.hex}>5 anos</Tx></g></g> : null}
          {/* 7 · três critérios */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.5} />{([["cabe hoje", c.a_tamanho], ["parcela com folga", c.a_folga], ["fácil de vender", c.a_facil]] as [string, number][]).map(([x, k], i) => { const q = li(k); return <g key={x} transform={`translate(540 ${650 + i * 190})`} opacity={0.45 + 0.55 * q}><rect x={-400} y={-76} width={800} height={152} rx={32} {...L} stroke={q > 0.5 ? A.hex : NOIR.branco} strokeWidth={13} fill={FUNDO} /><path d="M-342 2 l26 28 l50 -58" {...L} stroke={A.hex} strokeWidth={15} opacity={q} /><Tx x={56} y={22} s={66}>{x}</Tx></g>; })}</g> : null}
          {/* 8 · o custo da troca */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={850} r={480} p={0.5} /><Csd x={250} y={960} s={0.75} /><Csd x={830} y={960} s={0.75} cor={A.hex} /><path d="M420 830 H650 M616 794 L654 830 L616 866" {...L} strokeWidth={15} /><g opacity={0.35 + 0.65 * li(c.a_imposto - 0.2)}><rect x={190} y={1030} width={700} height={140} rx={28} {...L} stroke={VIVA} strokeWidth={13} fill={FUNDO} /><Tx x={540} y={1120} s={58} cor={VIVA}>imposto + cartório</Tx></g></g> : null}
          {/* 9 · duas casas */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={860} r={500} p={0.6} cor={A.hex} /><path d="M80 1184 H520 V1060 H1000" {...L} stroke={NOIR.cinza} strokeWidth={11} /><Csd x={330} y={1180} s={0.8} cor={li(c.d_primeiro) > 0.5 ? A.hex : NOIR.branco} /><g opacity={0.3 + 0.7 * li(c.d_ultimo)}><Csd x={790} y={1056} s={1.1} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={tro - 0.2} linhas={[{ texto: "ESTE CLIPE", size: 94 }, { texto: "VIROU UMA CASA", cor: "verde", size: 82 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tro + 0.25} ate={fil - 0.2} linhas={[{ texto: "TROCA POR TROCA", size: 80 }, { texto: "EM 2005", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fil + 0.25} ate={ace - 0.2} linhas={[{ texto: "PAPEL NUM FILME", size: 80 }, { texto: "POR UMA CASA", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ace + 0.25} ate={par - 0.2} linhas={[{ texto: "ELE ACEITOU", size: 92 }, { texto: "A CANETA", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={par + 0.25} ate={qua - 0.2} linhas={[{ texto: "ESPERANDO A", size: 90 }, { texto: "CASA DA VIDA", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={qua + 0.25} ate={cri - 0.2} linhas={[{ texto: "PERGUNTE", size: 98 }, { texto: "QUANTOS ANOS", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cri + 0.25} ate={cus - 0.2} linhas={[{ texto: "A BUSCA", size: 98 }, { texto: "MUDA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cus + 0.25} ate={fim - 0.2} linhas={[{ texto: "CADA TROCA", size: 92 }, { texto: "TEM CUSTO", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "O PRIMEIRO", size: 94 }, { texto: "NÃO É O ÚLTIMO", cor: "verde", size: 84 }]} top={250} respiro={20} />
    </div>
  );
};
