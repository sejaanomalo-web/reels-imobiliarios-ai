import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0410-15 — "A cor do capacete na obra" (grade 10/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Três capacetes → branco, azul, verde → não é lei → reconhecer de longe → prédio sem capacete → cinco pessoas → lista → quem sabe → anotação → boato.
 * Cores variam por empresa; desenhos ilustrativos. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
const AZUL = "#6E86B0";
/** Capacete de obra (centro em 0, ~290 × 180): `f` preenchimento, `k` linha. */
export const Cap: React.FC<{ x: number; y: number; s?: number; k: string; f?: string }> = ({ x, y, s = 1, k, f = FUNDO }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k}><path d="M-108 40 Q-112 -92 0 -92 Q112 -92 108 40 Z" strokeWidth={15} fill={f} /><path d="M-28 -90 V-20 M28 -90 V-20" strokeWidth={11} stroke={f === FUNDO ? k : NOIR.fundo} /><path d="M-146 40 H146 Q146 78 108 78 H-108 Q-146 78 -146 40 Z" strokeWidth={15} fill={f} /></g>;
/** Prédio em linha (base em 0, 300 × 460). */
const Pre: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k}><rect x={-150} y={-460} width={300} height={460} rx={10} strokeWidth={17} fill={FUNDO} />{[0, 1, 2].map((r) => [0, 1, 2].map((q) => <rect key={`${r}${q}`} x={-112 + q * 84} y={-416 + r * 100} width={56} height={62} rx={5} strokeWidth={9} />))}<path d="M-38 0 V-100 H38 V0" strokeWidth={13} /></g>;
/** Balão (centro em 0, `w` × `h`, bico para baixo em `b`). */
const Bla: React.FC<{ x: number; y: number; w: number; h: number; k: string; b?: number }> = ({ x, y, w, h, k, b = 0 }) => <path transform={`translate(${x} ${y})`} d={`M${-w / 2 + 24} ${-h / 2} H${w / 2 - 24} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 24} V${h / 2 - 24} Q${w / 2} ${h / 2} ${w / 2 - 24} ${h / 2} H${b + 34} L${b} ${h / 2 + 52} L${b - 22} ${h / 2} H${-w / 2 + 24} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 24} V${-h / 2 + 24} Q${-w / 2} ${-h / 2} ${-w / 2 + 24} ${-h / 2} Z`} {...L} stroke={k} strokeWidth={15} fill={FUNDO} />;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const cor = seg("cores") - 0.05, lon = seg("longe") - 0.05, ver = c.p_longe - 1.7, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, lis = c.a_lista - 1.6, sab = c.a_sabe - 1.8, ano = c.a_anote - 0.8, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, cor - 0.2), s2 = w(cor, lon - 0.2), s3 = w(lon, ver - 0.2), s4 = w(ver, vir - 0.2), s5 = w(vir, aca - 0.2), s6 = w(aca, lis - 0.2), s7 = w(lis, sab - 0.2), s8 = w(sab, ano - 0.2), s9 = w(ano, fim - 0.2), s10 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={870} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  const cores = li(c.h_cores) > 0.5;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_capacetes, s: 1.0, e: ease.inOut }, { t: c.h_cores, s: 1.02, e: ease.inOut }, { t: c.t_branco, s: 1.0, e: ease.inOut }, { t: c.t_azul, s: 1.02, e: ease.inOut }, { t: c.t_verde, s: 1.0, e: ease.inOut }, { t: c.p_lei, s: 1.02, e: ease.inOut }, { t: c.p_longe, s: 1.0, e: ease.inOut }, { t: c.v_capacete, s: 1.02, e: ease.inOut }, { t: c.v_porteiro, s: 1.0, e: ease.inOut }, { t: c.a_duvida, s: 1.02, e: ease.inOut }, { t: c.a_entrega, s: 1.0, e: ease.inOut }, { t: c.a_vazamento, s: 1.02, e: ease.inOut }, { t: c.a_obra, s: 1.0, e: ease.inOut }, { t: c.a_boleto, s: 1.02, e: ease.inOut }, { t: c.a_dono, s: 1.0, e: ease.inOut }, { t: c.a_lista, s: 1.02, e: ease.inOut }, { t: c.a_sabe, s: 1.0, e: ease.inOut }, { t: c.a_anote, s: 1.02, e: ease.inOut }, { t: c.d_errada, s: 1.0, e: ease.inOut }, { t: c.d_boato, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · três capacetes */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Cap x={540} y={740} s={1.2} k={NOIR.branco} f={cores ? NOIR.branco : FUNDO} /><Cap x={320} y={1010} s={1.2} k={cores ? AZUL : NOIR.branco} f={cores ? AZUL : FUNDO} /><Cap x={760} y={1010} s={1.2} k={cores ? A.hex : NOIR.branco} f={cores ? A.hex : FUNDO} /></g> : null}
          {/* 2 · quem é quem */}
          {s2 > 0.01 ? <g opacity={s2}><H />{([["engenheiro", c.t_branco, NOIR.branco], ["pedreiro", c.t_azul, AZUL], ["servente", c.t_verde, A.hex]] as [string, number, string][]).map(([a, k, q], i) => <g key={a} opacity={0.3 + 0.7 * li(k)}><Cap x={290} y={700 + i * 200} s={0.86} k={li(k) > 0.5 ? q : NOIR.cinza} f={li(k) > 0.5 ? q : FUNDO} /><Tx x={470} y={724 + i * 200} s={76} cor={li(k) > 0.5 ? q : NOIR.cinza} anchor="start">{a}</Tx></g>)}</g> : null}
          {/* 3 · não é lei */}
          {s3 > 0.01 ? <g opacity={s3}><H v={li(c.p_lei) > 0.5} /><rect x={350} y={610} width={380} height={540} rx={20} {...L} strokeWidth={18} fill={FUNDO} /><Tx x={540} y={760} s={110} cor={vv(c.p_lei)}>lei</Tx><path d="M420 850 H660 M420 920 H660 M420 990 H600" {...L} stroke={NOIR.cinza} strokeWidth={13} /><path d="M320 1130 L760 640" {...L} stroke={VIVA} strokeWidth={26} opacity={li(c.p_lei)} /></g> : null}
          {/* 4 · de longe */}
          {s4 > 0.01 ? <g opacity={s4}><H /><path d="M150 1150 H930" {...L} stroke={NOIR.cinza} strokeWidth={13} /><Figura t={t} x={250} y={1140} s={1.0} pose="apontando" tom="luz" /><g opacity={0.5 + 0.5 * li(c.p_longe)}><Figura t={t} x={620} y={1140} s={0.62} pose="pe" tom="cinza" /><Figura t={t} x={830} y={1140} s={0.62} pose="pe" tom={li(c.p_longe) > 0.5 ? "verde" : "luz"} /><Cap x={620} y={866} s={0.44} k={AZUL} f={AZUL} /><Cap x={830} y={866} s={0.44} k={ac(c.p_longe)} f={ac(c.p_longe)} /></g><path d="M360 760 Q560 640 780 780" {...L} stroke={A.hex} strokeWidth={13} strokeDasharray="24 22" opacity={li(c.p_longe)} /></g> : null}
          {/* 5 · prédio sem capacete */}
          {s5 > 0.01 ? <g opacity={s5}><H v={li(c.v_porteiro) > 0.5} /><Pre x={320} y={1140} s={1.08} k={NOIR.branco} /><g opacity={1 - li(c.v_porteiro - 0.5)}><Cap x={740} y={860} s={1.0} k={NOIR.cinza} /><path d="M610 980 L870 740" {...L} stroke={VIVA} strokeWidth={22} opacity={li(c.v_capacete)} /></g><g opacity={li(c.v_porteiro - 0.4)}><Figura t={t} x={740} y={1140} s={0.86} pose="pe" tom="luz" />{[[620, 680], [760, 640], [890, 700]].map(([x, y], i) => <g key={x} opacity={li(c.v_porteiro - 0.3 + i * 0.25)}><circle cx={x} cy={y} r={52} {...L} stroke={VIVA} strokeWidth={13} fill={FUNDO} /><Tx x={x} y={y + 24} s={68} cor={VIVA}>?</Tx></g>)}</g></g> : null}
          {/* 6 · cinco pessoas */}
          {s6 > 0.01 ? <g opacity={s6}><H />{([["entrega", "porteiro", c.a_entrega], ["vazamento", "zelador", c.a_vazamento], ["obra", "síndico", c.a_obra], ["boleto", "administradora", c.a_boleto], ["reforma", "dono", c.a_dono]] as [string, string, number][]).map(([a, b, k], i) => <g key={a} opacity={0.3 + 0.7 * li(k)}><Tx x={140} y={668 + i * 116} s={50} cor={NOIR.branco} anchor="start">{a}</Tx><path d={`M452 ${649 + i * 116} H520 m-22 -22 l22 22 l-22 22`} {...L} stroke={ac(k + 0.4)} strokeWidth={12} /><Tx x={556} y={668 + i * 116} s={54} cor={ac(k + 0.4)} anchor="start">{b}</Tx></g>)}</g> : null}
          {/* 7 · lista com cinco nomes */}
          {s7 > 0.01 ? <g opacity={s7}><H /><rect x={290} y={610} width={500} height={570} rx={22} {...L} stroke={ac(c.a_lista)} strokeWidth={18} fill={FUNDO} />{[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={0.3 + 0.7 * li(c.a_lista + 0.4 + i * 0.3)} {...L}><circle cx={360} cy={682 + i * 104} r={20} strokeWidth={10} /><path d={`M336 ${724 + i * 104} q24 -30 48 0`} strokeWidth={10} /><path d={`M424 ${700 + i * 104} H600`} strokeWidth={12} /><path d={`M668 ${676 + i * 104} q-6 38 40 46 l16 -20 l-22 -12 l-10 8 q-12 -8 -10 -16 l10 -8 l-8 -20 Z`} stroke={A.hex} strokeWidth={8} /></g>)}</g> : null}
          {/* 8 · quem sabe e quando volto */}
          {s8 > 0.01 ? <g opacity={s8}><H /><Figura t={t} x={260} y={1150} s={0.94} pose="apontando" tom="verde" /><g opacity={0.3 + 0.7 * li(c.a_sabe)}><Bla x={660} y={700} w={520} h={150} k={ac(c.a_sabe)} b={-200} /><Tx x={660} y={722} s={56} cor={ac(c.a_sabe)}>o síndico sabe</Tx></g><g opacity={0.3 + 0.7 * li(c.a_sabe + 0.9)}><Bla x={700} y={960} w={440} h={150} k={ac(c.a_sabe + 0.9)} b={-170} /><Tx x={700} y={982} s={56} cor={ac(c.a_sabe + 0.9)}>volto às 18h</Tx></g></g> : null}
          {/* 9 · anote quem falou */}
          {s9 > 0.01 ? <g opacity={s9}><H /><rect x={230} y={630} width={620} height={530} rx={22} {...L} strokeWidth={18} fill={FUNDO} /><path d="M230 740 H850" {...L} stroke={NOIR.cinza} strokeWidth={11} /><Tx x={540} y={708} s={52} cor={NOIR.branco}>anotações</Tx>{([["quem: síndico", c.a_anote + 0.3], ["dia: 10 de abril", c.a_anote + 1.1], ["obra: liberada", c.a_anote + 2.0]] as [string, number][]).map(([a, k], i) => <g key={a} opacity={0.3 + 0.7 * li(k)}><circle cx={290} cy={830 + i * 110} r={16} {...L} stroke={ac(k)} strokeWidth={10} /><Tx x={336} y={848 + i * 110} s={56} cor={ac(k)} anchor="start">{a}</Tx></g>)}</g> : null}
          {/* 10 · vira boato */}
          {s10 > 0.01 ? <g opacity={s10}><H v={li(c.d_errada) > 0.5} /><Figura t={t} x={250} y={1150} s={0.9} pose="apontando" tom="luz" /><Bla x={330} y={700} w={150} h={130} k={ac(c.d_errada - 0.9)} b={-20} /><Tx x={330} y={728} s={84} cor={ac(c.d_errada - 0.9)}>?</Tx><Figura t={t} x={560} y={1150} s={0.9} pose="pe" tom="cinza" />{[[680, 700, 1], [830, 830, 0.86], [700, 960, 0.72], [860, 1060, 0.62]].map(([x, y, q], i) => <g key={i} opacity={li(c.d_boato - 0.4 + i * 0.16)} transform={`translate(${x} ${y}) scale(${q}) rotate(${i % 2 ? 9 : -7})`}><Bla x={0} y={0} w={190} h={124} k={VIVA} b={-40} /><path d="M-56 -18 q18 -20 36 0 t36 0 t36 0 M-56 22 q18 -20 36 0 t36 0" {...L} stroke={VIVA} strokeWidth={10} /></g>)}</g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={cor - 0.2} linhas={[{ texto: "POR QUE TÊM", size: 100 }, { texto: "CORES DIFERENTES?", cor: "verde", size: 82 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cor + 0.25} ate={lon - 0.2} linhas={[{ texto: "CADA COR,", size: 112 }, { texto: "UMA FUNÇÃO", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lon + 0.25} ate={ver - 0.2} linhas={[{ texto: "NÃO É LEI,", size: 112 }, { texto: "É COMBINADO", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ver + 0.25} ate={vir - 0.2} linhas={[{ texto: "MAS AJUDA", size: 112 }, { texto: "DE LONGE", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={aca - 0.2} linhas={[{ texto: "E NO PRÉDIO,", size: 100 }, { texto: "QUEM RESPONDE?", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.25} ate={lis - 0.2} linhas={[{ texto: "CADA DÚVIDA", size: 104 }, { texto: "TEM UMA PESSOA", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lis + 0.25} ate={sab - 0.2} linhas={[{ texto: "CINCO NOMES,", size: 100 }, { texto: "CINCO TELEFONES", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sab + 0.25} ate={ano - 0.2} linhas={[{ texto: "NÃO CHUTE:", size: 108 }, { texto: "DIGA QUEM SABE", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ano + 0.25} ate={fim - 0.2} linhas={[{ texto: "ANOTE", size: 130 }, { texto: "QUEM FALOU", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "PESSOA ERRADA", size: 96 }, { texto: "VIRA BOATO", cor: "verde", size: 112 }]} top={250} respiro={20} />
    </div>
  );
};
