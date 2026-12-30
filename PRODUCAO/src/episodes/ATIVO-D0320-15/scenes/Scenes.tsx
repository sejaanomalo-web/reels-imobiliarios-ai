import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0320-15 — "A caixa quadrada da pizza" (grade 20/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Pizza redonda na caixa quadrada → folha só que dobra → pilha → quatro cantos vazios → dois terrenos de trezentos metros → frente de doze → corredor de seis por cinquenta → quatro lados → ponta → recuo da prefeitura → papel quadriculado → visita → inteiro × parte que serve.
 * Terrenos em escala entre si; medidas de exemplo. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Pizza inteira vista de cima (raio 200). */
export const Piz: React.FC<{ x: number; y: number; s?: number; k?: string }> = ({ x, y, s = 1, k = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L}><circle r={200} stroke={k} strokeWidth={18} fill={FUNDO} /><circle r={164} stroke={NOIR.cinza} strokeWidth={8} />{[0, 45, 90, 135].map((a) => <path key={a} d="M-164 0 H164" transform={`rotate(${a})`} stroke={NOIR.cinza} strokeWidth={7} />)}{[22, 67, 112, 157, 202, 247, 292, 337].map((a, i) => <circle key={a} cx={(i % 2 ? 118 : 88) * Math.cos((a * Math.PI) / 180)} cy={(i % 2 ? 118 : 88) * Math.sin((a * Math.PI) / 180)} r={18} fill={k} stroke="none" />)}</g>;
/** Caixa vista de cima (440 × 440): `q` 0–1 acende os quatro cantos. */
export const Cxa: React.FC<{ x: number; y: number; s?: number; k?: string; q?: number }> = ({ x, y, s = 1, k = NOIR.branco, q = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L}><rect x={-220} y={-220} width={440} height={440} rx={16} stroke={k} strokeWidth={18} fill={FUNDO} />{q > 0.02 ? [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => <path key={`${a}${b}`} d={`M${a * 206} ${b * 206} H${a * 78} Q${a * 172} ${b * 172} ${a * 206} ${b * 78} Z`} fill={VIVA} stroke="none" opacity={q} />) : null}</g>;
/** Folha única da caixa: `p` 0–1 dobra as abas. */
const Fol: React.FC<{ x: number; y: number; s?: number; p: number; k: string }> = ({ x, y, s = 1, p, k }) => { const a = 120 * (1 - p) + 26 * p; return <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={14}><rect x={-150} y={-150} width={300} height={300} fill={FUNDO} /><path d={`M-150 -150 L-${130} ${-150 - a} H130 L150 -150 M-150 150 L-130 ${150 + a} H130 L150 150 M-150 -150 L${-150 - a} -130 V130 L-150 150 M150 -150 L${150 + a} -130 V130 L150 150`} strokeDasharray={p < 0.5 ? undefined : "20 14"} /></g>; };
/** Caixa fechada de lado para a pilha. */
const Lad: React.FC<{ x: number; y: number; k: string }> = ({ x, y, k }) => <g transform={`translate(${x} ${y})`} {...L} stroke={k} strokeWidth={13}><rect x={-240} y={-78} width={480} height={78} rx={10} fill={FUNDO} /><path d="M-190 -40 H190" stroke={NOIR.cinza} strokeWidth={8} /></g>;
/** Casa vista de cima (telhado, `w` × `h`, centro em 0). */
const Tel: React.FC<{ x: number; y: number; w: number; h: number; k: string; o?: number }> = ({ x, y, w, h, k, o = 1 }) => <g transform={`translate(${x} ${y})`} opacity={o} {...L} stroke={k} strokeWidth={11}><rect x={-w / 2} y={-h / 2} width={w} height={h} fill={FUNDO} /><path d={`M${-w / 2} ${-h / 2} L${-w / 5} 0 H${w / 5} L${w / 2} ${-h / 2} M${-w / 2} ${h / 2} L${-w / 5} 0 M${w / 2} ${h / 2} L${w / 5} 0`} strokeWidth={8} /></g>;
/** Medida com setas na horizontal, de `a` a `b`. */
const Med: React.FC<{ a: number; b: number; y: number; k: string }> = ({ a, b, y, k }) => <path d={`M${a} ${y} H${b} M${a + 22} ${y - 20} L${a} ${y} L${a + 22} ${y + 20} M${b - 22} ${y - 20} L${b} ${y} L${b - 22} ${y + 20}`} {...L} stroke={k} strokeWidth={12} />;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const fol = seg("folha") - 0.05, pil = c.t_empilha - 1.0, can = seg("cantos") - 0.05, vir = seg("virada") - 0.05, fre = seg("acao") - 0.05, cor = c.a_corredor - 2.3, lad = c.a_lados - 1.3, pon = c.a_ponta - 0.95, pre = c.a_prefeitura - 1.1, qua = c.a_quadriculado - 2.3, vis = c.a_visita - 1.3, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, fol - 0.2), s2 = w(fol, pil - 0.2), s3 = w(pil, can - 0.2), s4 = w(can, vir - 0.2), s5 = w(vir, fre - 0.2), s6 = w(fre, cor - 0.2), s7 = w(cor, lad - 0.2), s8 = w(lad, pon - 0.2), s9 = w(pon, pre - 0.2), s10 = w(pre, qua - 0.2), s11 = w(qua, vis - 0.2), s12 = w(vis, fim - 0.2), s13 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_pizza, s: 1.0, e: ease.inOut }, { t: c.h_caixa, s: 1.02, e: ease.inOut }, { t: c.t_folha, s: 1.0, e: ease.inOut }, { t: c.t_empilha, s: 1.02, e: ease.inOut }, { t: c.p_cantos, s: 1.0, e: ease.inOut }, { t: c.p_vazios, s: 1.02, e: ease.inOut }, { t: c.v_trezentos, s: 1.0, e: ease.inOut }, { t: c.v_cabe, s: 1.02, e: ease.inOut }, { t: c.a_doze, s: 1.0, e: ease.inOut }, { t: c.a_corredor, s: 1.02, e: ease.inOut }, { t: c.a_lados, s: 1.0, e: ease.inOut }, { t: c.a_ponta, s: 1.02, e: ease.inOut }, { t: c.a_prefeitura, s: 1.0, e: ease.inOut }, { t: c.a_quadriculado, s: 1.02, e: ease.inOut }, { t: c.a_visita, s: 1.0, e: ease.inOut }, { t: c.d_inteiro, s: 1.02, e: ease.inOut }, { t: c.d_serve, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · redonda na quadrada */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><g opacity={0.16 + 0.84 * li(c.h_caixa)}><Cxa x={540} y={860} s={1.24} k={ac(c.h_caixa)} /></g><Piz x={540} y={860} s={1.14} /></g> : null}
          {/* 2 · uma folha só */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={850} r={480} p={0.5} cor={A.hex} /><Fol x={540} y={840} s={1.04} p={prog(t, c.t_folha + 0.2, 0.9, ease.inOut)} k={ac(c.t_folha)} /><Tx x={540} y={858} s={62}>1 folha</Tx></g> : null}
          {/* 3 · a pilha */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={850} r={480} p={0.5} cor={A.hex} /><path d="M160 1150 H920" {...L} stroke={NOIR.linha} strokeWidth={10} />{[0, 1, 2, 3, 4].map((i) => { const k = prog(t, pil + 0.05 + i * 0.22, 0.25, ease.out); return k > 0.02 ? <g key={i} opacity={k} transform={`translate(0 ${-40 * (1 - k)})`}><Lad x={540} y={1140 - i * 96} k={ac(c.t_empilha)} /></g> : null; })}</g> : null}
          {/* 4 · os cantos */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={840} r={480} p={0.55} cor={li(c.p_cantos) > 0.5 ? VIVA : A.hex} /><Cxa x={540} y={840} s={1.2} q={0.12 + 0.88 * li(c.p_cantos)} /><Piz x={540} y={840} s={1.12} /><Tx x={540} y={1185} s={60} cor={vv(c.p_vazios)} o={0.2 + 0.8 * li(c.p_vazios)}>4 cantos vazios</Tx></g> : null}
          {/* 5 · dois terrenos de 300 */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><g {...L} strokeWidth={14}><rect x={228} y={820} width={138} height={288} stroke={ac(c.v_cabe)} fill={FUNDO} /><rect x={700} y={532} width={69} height={576} stroke={vv(c.v_cabe + 0.8)} fill={FUNDO} /></g><path d="M120 1112 H960" {...L} stroke={NOIR.linha} strokeWidth={12} /><Tx x={297} y={1185} s={60} cor={ac(c.v_trezentos)}>300 m²</Tx><Tx x={735} y={1185} s={60} cor={ac(c.v_trezentos)}>300 m²</Tx><Tel x={297} y={960} w={98} h={120} k={A.hex} o={li(c.v_cabe)} /><Tel x={735} y={900} w={98} h={120} k={VIVA} o={li(c.v_cabe + 0.8)} /></g> : null}
          {/* 6 · frente de doze */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><rect x={330} y={560} width={420} height={440} {...L} strokeWidth={14} fill={FUNDO} /><Tel x={540} y={770} w={270} h={250} k={NOIR.branco} /><path d="M330 1000 H750" {...L} stroke={ac(c.a_doze)} strokeWidth={26} /><Med a={330} b={750} y={1064} k={ac(c.a_doze)} /><Tx x={540} y={1160} s={82} cor={ac(c.a_doze)}>12 m de rua</Tx></g> : null}
          {/* 7 · seis por cinquenta */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={400} y={860} r={440} p={0.5} cor={li(c.a_corredor) > 0.5 ? VIVA : A.hex} /><rect x={330} y={540} width={140} height={520} {...L} stroke={vv(c.a_corredor)} strokeWidth={14} fill={FUNDO} /><path d="M400 1020 V600 M366 640 L400 600 L434 640" {...L} stroke={vv(c.a_corredor)} strokeWidth={13} strokeDasharray="30 20" /><path d="M560 550 V1050 M538 574 L560 550 L582 574 M538 1026 L560 1050 L582 1026" {...L} stroke={vv(c.a_corredor + 0.7)} strokeWidth={12} /><Tx x={735} y={830} s={92} cor={vv(c.a_corredor + 0.7)}>50 m</Tx><Tx x={400} y={1160} s={74}>6 m</Tx></g> : null}
          {/* 8 · quatro lados */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><path d="M330 620 L760 700 L700 1060 L280 1060 Z" {...L} strokeWidth={14} fill={FUNDO} />{([["M330 620 L760 700", 0], ["M760 700 L700 1060", 1], ["M700 1060 L280 1060", 2], ["M280 1060 L330 620", 3]] as [string, number][]).map(([d, i]) => <path key={i} d={d} {...L} stroke={A.hex} strokeWidth={24} opacity={li(c.a_lados - 0.25 + i * 0.2)} />)}{([[560, 590, "1"], [800, 895, "2"], [490, 1150, "3"], [235, 860, "4"]] as [number, number, string][]).map(([x, y, n], i) => <Tx key={n} x={x} y={y} s={72} cor={ac(c.a_lados - 0.25 + i * 0.2)}>{n}</Tx>)}</g> : null}
          {/* 9 · a ponta */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={860} r={480} p={0.5} cor={li(c.a_ponta) > 0.5 ? VIVA : A.hex} /><path d="M260 1060 L820 1060 L430 550 Z" {...L} strokeWidth={14} fill={FUNDO} /><path d="M360 733 L570 733 L430 550 Z" fill={VIVA} opacity={0.9 * li(c.a_ponta)} /><path d="M640 1060 L820 1060 L700 903 Z" fill={VIVA} opacity={0.9 * li(c.a_ponta + 0.5)} /><Tel x={460} y={920} w={230} h={200} k={A.hex} /><Tx x={540} y={1160} s={64} cor={vv(c.a_ponta)}>a ponta se perde</Tx></g> : null}
          {/* 10 · recuo */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={540} y={850} r={480} p={0.5} cor={A.hex} /><rect x={270} y={560} width={540} height={500} {...L} strokeWidth={14} fill={FUNDO} /><path d="M270 560 H810 V1060 H270 Z M366 656 V940 H714 V656 Z" fill={VIVA} fillRule="evenodd" opacity={0.12 + 0.5 * li(c.a_prefeitura)} /><rect x={366} y={656} width={348} height={284} {...L} stroke={A.hex} strokeWidth={13} strokeDasharray="30 18" fill={FUNDO} /><Tx x={540} y={1020} s={50} cor={NOIR.branco} o={0.4 + 0.6 * li(c.a_prefeitura + 0.6)}>fica livre</Tx><Tx x={540} y={820} s={62} cor={A.hex} o={li(c.a_prefeitura + 1.4)}>a casa</Tx></g> : null}
          {/* 11 · papel quadriculado */}
          {s11 > 0.01 ? <g opacity={s11}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><rect x={240} y={550} width={600} height={600} rx={16} {...L} strokeWidth={14} fill={FUNDO} />{[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <path key={i} d={`M${240 + i * 60} 560 V1140 M250 ${550 + i * 60} H830`} {...L} stroke={li(c.a_quadriculado) > 0.5 ? NOIR.cinza : NOIR.linha} strokeWidth={5} />)}<path d={`M360 670 H${360 + 360 * prog(t, qua + 0.5, 0.5)} ${t > qua + 1.0 ? `V${670 + 360 * prog(t, qua + 1.0, 0.5)}` : ""} ${t > qua + 1.5 ? `H${720 - 360 * prog(t, qua + 1.5, 0.4)}` : ""} ${t > qua + 1.9 ? "V670" : ""}`} {...L} stroke={A.hex} strokeWidth={18} /><Tel x={540} y={850} w={240} h={240} k={A.hex} o={li(c.a_quadriculado + 0.9)} /></g> : null}
          {/* 12 · na visita */}
          {s12 > 0.01 ? <g opacity={s12}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><g transform="translate(540 800) rotate(-3)"><rect x={-120} y={-160} width={240} height={270} rx={14} {...L} stroke={ac(c.a_visita)} strokeWidth={13} fill={FUNDO} /><rect x={-74} y={-116} width={148} height={180} {...L} stroke={NOIR.branco} strokeWidth={10} /><Tel x={0} y={-24} w={90} h={90} k={A.hex} /></g><g transform="translate(540 1010)" opacity={0.35 + 0.65 * li(c.a_visita + 0.7)}><path d="M-130 -52 H80 L132 0 L80 52 H-130 Z" {...L} stroke={ac(c.a_visita + 0.7)} strokeWidth={12} fill={FUNDO} /><Tx x={-20} y={20} s={54} cor={ac(c.a_visita + 0.7)}>preço</Tx></g></g> : null}
          {/* 13 · inteiro × parte */}
          {s13 > 0.01 ? <g opacity={s13}><Halo x={540} y={850} r={480} p={0.55} cor={A.hex} /><path d="M250 1040 L830 1040 L770 560 L330 620 Z" {...L} stroke={li(c.d_inteiro) > 0.5 && li(c.d_serve) < 0.5 ? A.hex : NOIR.branco} strokeWidth={18} fill={FUNDO} /><rect x={390} y={700} width={320} height={260} {...L} stroke={li(c.d_serve - 0.5) > 0.5 ? A.hex : NOIR.linha} strokeWidth={14} strokeDasharray={li(c.d_serve - 0.5) > 0.5 ? undefined : "26 18"} fill={li(c.d_serve - 0.5) > 0.5 ? DS.cor.acento.deep : FUNDO} /><Tel x={550} y={830} w={180} h={170} k={ac(c.d_serve - 0.5)} o={0.3 + 0.7 * li(c.d_serve - 0.5)} /><Tx x={540} y={1150} s={64} cor={A.hex}>{li(c.d_serve - 0.5) > 0.5 ? "mora aqui" : "paga por tudo"}</Tx></g> : null}
        </svg>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s12 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={230} y={1160} s={1.2} pose="apontando" tom="verde" /><Figura t={t} x={850} y={1160} s={1.2} pose="pe" tom="luz" /></svg></div>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={fol - 0.2} linhas={[{ texto: "REDONDA NA", size: 92 }, { texto: "QUADRADA?", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fol + 0.25} ate={pil - 0.2} linhas={[{ texto: "UMA FOLHA", size: 100 }, { texto: "QUE DOBRA", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pil + 0.25} ate={can - 0.2} linhas={[{ texto: "BARATA", size: 104 }, { texto: "E EMPILHA", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={can + 0.25} ate={vir - 0.2} linhas={[{ texto: "O PREÇO", size: 104 }, { texto: "ESTÁ NOS CANTOS", cor: "verde", size: 76 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={fre - 0.2} linhas={[{ texto: "MESMO TAMANHO", size: 80 }, { texto: "OUTRA FORMA", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fre + 0.25} ate={cor - 0.2} linhas={[{ texto: "COMECE", size: 104 }, { texto: "PELA FRENTE", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cor + 0.25} ate={lad - 0.2} linhas={[{ texto: "TERRENO", size: 100 }, { texto: "OU CORREDOR?", cor: "verde", size: 84 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lad + 0.25} ate={pon - 0.2} linhas={[{ texto: "MEÇA OS", size: 104 }, { texto: "QUATRO LADOS", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pon + 0.25} ate={pre - 0.2} linhas={[{ texto: "TERMINA", size: 104 }, { texto: "EM PONTA?", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pre + 0.25} ate={qua - 0.2} linhas={[{ texto: "PERGUNTE", size: 100 }, { texto: "NA PREFEITURA", cor: "verde", size: 82 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={qua + 0.25} ate={vis - 0.2} linhas={[{ texto: "DESENHE", size: 104 }, { texto: "O QUE RESTOU", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vis + 0.25} ate={fim - 0.2} linhas={[{ texto: "LEVE JUNTO", size: 94 }, { texto: "COM O PREÇO", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "O INTEIRO", size: 100 }, { texto: "E O QUE SERVE", cor: "verde", size: 82 }]} top={250} respiro={20} />
    </div>
  );
};
