import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0409-15 — "O botão que vem a mais na camisa" (grade 09/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Camisa e botão → botão cai e não há igual → retalho na água → piso quebrado e outro tom → quatro sobras → cômodo escrito → teste no canto → foto da etiqueta → marca e modelo → camisa e piso.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Botão de quatro furos (centro em 0, raio 60). */
export const Bto: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k}><circle r={60} strokeWidth={15} fill={FUNDO} /><circle r={42} strokeWidth={7} />{[[-14, -14], [14, -14], [-14, 14], [14, 14]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r={6} fill={k} stroke="none" />)}</g>;
/** Camisa (centro em 0, ~460 × 520): `f` falta o botão do meio, `k` cor, `e` etiqueta com o botão reserva. */
export const Cam: React.FC<{ x: number; y: number; s?: number; k: string; f?: boolean; e?: string }> = ({ x, y, s = 1, k, f, e }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L}><path d="M-76 -246 L-150 -216 L-236 -70 L-160 -20 L-134 -66 V256 H134 V-66 L160 -20 L236 -70 L150 -216 L76 -246 Q0 -176 -76 -246 Z" stroke={k} strokeWidth={19} fill={FUNDO} /><path d="M-76 -246 L-44 -150 L0 -196 L44 -150 L76 -246 M0 -190 V256" stroke={k} strokeWidth={12} />{[-112, -32, 48, 128].map((q, i) => f && i === 1 ? <circle key={q} cx={0} cy={q} r={16} stroke={VIVA} strokeWidth={9} strokeDasharray="8 9" fill={FUNDO} /> : <circle key={q} cx={0} cy={q} r={14} stroke={k} strokeWidth={9} fill={FUNDO} />)}{e ? <g><rect x={38} y={166} width={74} height={66} rx={8} stroke={e} strokeWidth={10} fill={FUNDO} /><circle cx={75} cy={199} r={15} stroke={e} strokeWidth={8} /></g> : null}</g>;
/** Retalho com borda serrilhada (centro em 0, 220 × 180). */
const Rtl: React.FC<{ x: number; y: number; s?: number; r?: number; k: string }> = ({ x, y, s = 1, r = 0, k }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...L} stroke={k}><path d="M-110 -90 l18 -14 l18 14 l19 -14 l18 14 l18 -14 l19 14 l18 -14 l18 14 l19 -14 l18 14 l19 -14 l18 14 V90 l-18 14 l-19 -14 l-18 14 l-19 -14 l-18 14 l-18 -14 l-19 14 l-18 -14 l-18 14 l-19 -14 l-18 14 l-18 -14 Z" strokeWidth={14} fill={FUNDO} /><path d="M-70 -40 H70 M-70 0 H70 M-70 40 H70" strokeWidth={7} /></g>;
/** Piso em grade (canto em x,y; 4 × 3 peças de 170): `q` peça quebrada, `n` peça trocada em outro tom. */
export const Pis: React.FC<{ x: number; y: number; k: string; q: boolean; n: boolean }> = ({ x, y, k, q, n }) => <g transform={`translate(${x} ${y})`} {...L}>{[0, 1, 2].map((r) => [0, 1, 2, 3].map((c2) => { const u = r === 1 && c2 === 2; return <g key={`${r}${c2}`}><rect x={c2 * 176} y={r * 176} width={162} height={162} rx={8} stroke={u && q ? VIVA : k} strokeWidth={u && q ? 15 : 11} fill={u && n ? NOIR.vermelhoFundo : FUNDO} />{u && q && !n ? <path d={`M${c2 * 176 + 20} ${r * 176 + 8} l44 62 l-28 30 l54 58 M${c2 * 176 + 64} ${r * 176 + 70} l74 -22`} stroke={VIVA} strokeWidth={10} /> : null}{u && n ? <path d={`M${c2 * 176 + 24} ${r * 176 + 130} l106 -106 M${c2 * 176 + 24} ${r * 176 + 74} l50 -50 M${c2 * 176 + 88} ${r * 176 + 138} l50 -50`} stroke={VIVA} strokeWidth={8} /> : null}</g>; }))}</g>;
/** Caixa de piso (centro em 0, 230 × 180). */
const Cxp: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k}><path d="M-115 -40 L-60 -90 H115 V46 L60 96 H-115 Z" strokeWidth={15} fill={FUNDO} /><path d="M-115 -40 H60 V96 M60 -40 L115 -90 M-60 -90 V-40" strokeWidth={11} /><path d="M-84 6 H20 M-84 44 H-16" strokeWidth={9} /></g>;
/** Item das sobras (centro em 0): 0 caixa, 1 azulejo, 2 lata, 3 saco. */
const Itm: React.FC<{ i: number; x: number; y: number; k: string }> = ({ i, x, y, k }) => i === 0 ? <Cxp x={x} y={y} s={0.84} k={k} /> : <g transform={`translate(${x} ${y})`} {...L} stroke={k}>{i === 1 ? <g><rect x={-78} y={-78} width={156} height={156} rx={8} strokeWidth={15} fill={FUNDO} /><path d="M0 -50 Q50 0 0 50 Q-50 0 0 -50 Z M-78 -78 L-40 -40 M78 -78 L40 -40 M-78 78 L-40 40 M78 78 L40 40" strokeWidth={9} /></g> : i === 2 ? <g><path d="M-70 -46 V72 Q0 96 70 72 V-46" strokeWidth={15} fill={FUNDO} /><ellipse cx={0} cy={-46} rx={70} ry={22} strokeWidth={13} fill={FUNDO} /><path d="M-66 -52 Q0 -140 66 -52" strokeWidth={9} /></g> : <g><path d="M-62 -74 H62 L50 -48 Q92 10 66 82 H-66 Q-92 10 -50 -48 Z" strokeWidth={15} fill={FUNDO} /><path d="M-50 -48 H50" strokeWidth={10} /></g>}</g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const cai = seg("cai") - 0.05, ret = seg("retalho") - 0.05, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, com = c.a_comodo - 1.3, can = c.a_canto - 1.7, fot = c.a_foto - 0.45, mar = c.a_marca - 2.2, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, cai - 0.2), s2 = w(cai, ret - 0.2), s3 = w(ret, vir - 0.2), s4 = w(vir, aca - 0.2), s5 = w(aca, com - 0.2), s6 = w(com, can - 0.2), s7 = w(can, fot - 0.15), s8 = w(fot, mar - 0.2), s9 = w(mar, fim - 0.2), s10 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={870} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  const cq = prog(t, c.t_cai - 0.1, 0.7, ease.in);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_camisa, s: 1.0, e: ease.inOut }, { t: c.h_botao, s: 1.02, e: ease.inOut }, { t: c.t_cai, s: 1.0, e: ease.inOut }, { t: c.t_igual, s: 1.02, e: ease.inOut }, { t: c.p_retalho, s: 1.0, e: ease.inOut }, { t: c.p_lavagem, s: 1.02, e: ease.inOut }, { t: c.v_piso, s: 1.0, e: ease.inOut }, { t: c.v_quebrou, s: 1.02, e: ease.inOut }, { t: c.v_lote, s: 1.0, e: ease.inOut }, { t: c.a_sobras, s: 1.02, e: ease.inOut }, { t: c.a_caixa, s: 1.0, e: ease.inOut }, { t: c.a_azulejo, s: 1.02, e: ease.inOut }, { t: c.a_tinta, s: 1.0, e: ease.inOut }, { t: c.a_rejunte, s: 1.02, e: ease.inOut }, { t: c.a_comodo, s: 1.0, e: ease.inOut }, { t: c.a_canto, s: 1.02, e: ease.inOut }, { t: c.a_foto, s: 1.0, e: ease.inOut }, { t: c.a_marca, s: 1.02, e: ease.inOut }, { t: c.d_camisa, s: 1.0, e: ease.inOut }, { t: c.d_piso, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · camisa e botão */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Cam x={360} y={900} s={0.98} k={ac(c.h_camisa)} e={ac(c.h_botao)} /><path d="M470 1086 L640 960" {...L} stroke={NOIR.cinza} strokeWidth={9} opacity={li(c.h_botao)} /><g opacity={0.35 + 0.65 * li(c.h_botao)}><Bto x={790} y={880} s={2.3} k={ac(c.h_botao)} /></g></g> : null}
          {/* 2 · cai e não acha igual */}
          {s2 > 0.01 ? <g opacity={s2}><H v={li(c.t_igual) > 0.5} /><Cam x={350} y={890} s={0.98} k={NOIR.branco} f={cq > 0.05} /><Bto x={350 + 40 * cq} y={858 + 290 * cq} s={0.42} k={VIVA} />{[0, 1, 2].map((i) => <g key={i} opacity={li(c.t_igual - 0.6 + i * 0.2)}><Bto x={820} y={700 + i * 190} s={[0.9, 1.3, 1.08][i]} k={NOIR.branco} /><path d={`M770 ${650 + i * 190} l100 100`} {...L} stroke={VIVA} strokeWidth={13} opacity={li(c.t_igual)} /></g>)}</g> : null}
          {/* 3 · retalho na água */}
          {s3 > 0.01 ? <g opacity={s3}><H /><Rtl x={540} y={740 + 190 * li(c.p_lavagem)} s={1.15} r={-6} k={ac(c.p_retalho)} /><path d="M220 960 H860 L800 1170 H280 Z" {...L} stroke={ac(c.p_lavagem)} strokeWidth={19} fill={FUNDO} opacity={0.35 + 0.65 * li(c.p_lavagem - 0.6)} /><path d="M272 1030 q34 -30 68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0" {...L} stroke={ac(c.p_lavagem)} strokeWidth={11} opacity={li(c.p_lavagem - 0.3)} /></g> : null}
          {/* 4 · piso quebrado */}
          {s4 > 0.01 ? <g opacity={s4}><H v={li(c.v_quebrou) > 0.5} /><Pis x={196} y={620} k={NOIR.branco} q={li(c.v_quebrou) > 0.5} n={li(c.v_lote) > 0.5} /></g> : null}
          {/* 5 · quatro sobras */}
          {s5 > 0.01 ? <g opacity={s5}><H />{([["caixa", c.a_caixa], ["azulejo", c.a_azulejo], ["tinta", c.a_tinta], ["rejunte", c.a_rejunte]] as [string, number][]).map(([a, k], i) => { const x = 310 + (i % 2) * 460, y = 716 + Math.floor(i / 2) * 300; return <g key={a} opacity={0.35 + 0.65 * li(k)}><Itm i={i} x={x} y={y} k={ac(k)} /><Tx x={x} y={y + 150} s={54} cor={ac(k)}>{a}</Tx></g>; })}</g> : null}
          {/* 6 · de qual cômodo */}
          {s6 > 0.01 ? <g opacity={s6}><H /><Cxp x={540} y={800} s={1.7} k={NOIR.branco} /><g opacity={0.35 + 0.65 * li(c.a_comodo)}><rect x={300} y={1000} width={480} height={150} rx={18} {...L} stroke={ac(c.a_comodo)} strokeWidth={17} fill={FUNDO} /><Tx x={540} y={1100} s={76} cor={ac(c.a_comodo)}>piso da sala</Tx></g></g> : null}
          {/* 7 · teste no canto */}
          {s7 > 0.01 ? <g opacity={s7}><H /><path d="M540 610 V1010 M540 1010 L130 1170 M540 1010 L950 1170" {...L} strokeWidth={18} /><rect x={600} y={840} width={150} height={130} rx={10} {...L} stroke={ac(c.a_canto)} strokeWidth={15} fill={li(c.a_canto) > 0.5 ? A.hex : FUNDO} /><Itm i={2} x={290} y={880} k={NOIR.branco} /></g> : null}
          {/* 8 · foto da etiqueta */}
          {s8 > 0.01 ? <g opacity={s8}><H /><Cxp x={330} y={890} s={1.36} k={NOIR.branco} /><g {...L} stroke={ac(c.a_foto)}><rect x={590} y={620} width={330} height={550} rx={40} strokeWidth={19} fill={FUNDO} /><rect x={630} y={730} width={250} height={300} rx={10} strokeWidth={13} /><circle cx={755} cy={1098} r={30} strokeWidth={13} /></g><Tx x={755} y={814} s={50} cor={ac(c.a_foto)}>marca</Tx><Tx x={755} y={892} s={50} cor={ac(c.a_foto)}>lote</Tx><Tx x={755} y={970} s={50} cor={ac(c.a_foto)}>tom</Tx></g> : null}
          {/* 9 · não sobrou */}
          {s9 > 0.01 ? <g opacity={s9}><H /><g {...L}><path d="M150 860 V1100 H430 V860 M150 860 L90 780 M430 860 L490 780 M150 860 L210 800 M430 860 L370 800" strokeWidth={17} /></g><Tx x={290} y={1024} s={80} cor={VIVA}>0</Tx><g opacity={0.35 + 0.65 * li(c.a_marca - 0.4)}><rect x={560} y={680} width={390} height={460} rx={18} {...L} stroke={ac(c.a_marca)} strokeWidth={17} fill={FUNDO} /><Tx x={755} y={800} s={64} cor={ac(c.a_marca)}>marca</Tx><path d="M620 850 H890 M620 1070 H890" {...L} stroke={NOIR.cinza} strokeWidth={11} /><Tx x={755} y={1020} s={64} cor={ac(c.a_marca)}>modelo</Tx></g></g> : null}
          {/* 10 · camisa e piso */}
          {s10 > 0.01 ? <g opacity={s10}><H /><Cam x={300} y={880} s={0.76} k={ac(c.d_camisa)} e={ac(c.d_camisa)} /><g opacity={0.35 + 0.65 * li(c.d_piso)}><Cxp x={780} y={780} s={1.14} k={ac(c.d_piso)} /><g {...L} stroke={ac(c.d_piso)} strokeWidth={13}>{[0, 1, 2].map((i) => <rect key={i} x={620 + i * 112} y={960} width={100} height={100} rx={6} fill={FUNDO} />)}</g></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={cai - 0.2} linhas={[{ texto: "POR QUE VEM", size: 100 }, { texto: "UM A MAIS?", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cai + 0.25} ate={ret - 0.2} linhas={[{ texto: "UM DIA CAI", size: 108 }, { texto: "E NÃO TEM IGUAL", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ret + 0.25} ate={vir - 0.2} linhas={[{ texto: "E O RETALHO?", size: 96 }, { texto: "PARA O TESTE", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={aca - 0.2} linhas={[{ texto: "QUEBROU UMA PEÇA", size: 74 }, { texto: "E AGORA?", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.25} ate={com - 0.2} linhas={[{ texto: "ANTES DA CHAVE,", size: 82 }, { texto: "PEÇA AS SOBRAS", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={com + 0.25} ate={can - 0.2} linhas={[{ texto: "DE ONDE É?", size: 108 }, { texto: "ESCREVA", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={can + 0.25} ate={fot - 0.2} linhas={[{ texto: "ANTES DE PINTAR,", size: 78 }, { texto: "TESTE", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fot + 0.25} ate={mar - 0.2} linhas={[{ texto: "A ETIQUETA", size: 108 }, { texto: "VIRA FOTO", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={mar + 0.25} ate={fim - 0.2} linhas={[{ texto: "NÃO SOBROU?", size: 96 }, { texto: "ANOTE", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "UM BOTÃO,", size: 112 }, { texto: "UMA CAIXA", cor: "verde", size: 112 }]} top={250} respiro={20} />
    </div>
  );
};
