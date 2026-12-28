import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0209-15 — "O refrão da visita" (grade 09/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * A arquibancada canta um pedaço → o refrão volta → quarenta minutos de tudo → "legal" → uma frase em três momentos → ele sabe contar.
 * Desenhos e falas ilustrativos; fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Arquibancada em linha: 4 fileiras de 9 pessoas; `p` 0–1 acende de baixo para cima. Centro em x = 540, base em y = 0. */
export const Arq: React.FC<{ t: number; p: number }> = ({ t, p }) => <g {...L} strokeWidth={9}>{[0, 1, 2, 3].map((r) => <g key={r} transform={`translate(0 ${-r * 92})`}><path d={`M${90 + r * 14} 0 H${990 - r * 14}`} stroke={NOIR.cinza} strokeWidth={8} />{Array.from({ length: 9 }, (_, i) => { const k = p * 5.2 - r - Math.abs(i - 4) * 0.12 > 0.6, x = 156 + i * 96, y = k ? -9 * Math.abs(Math.sin(t * 6 + i * 0.7 + r)) : 0, cor = k ? A.hex : NOIR.cinza; return <g key={i} transform={`translate(${x} ${y - 8})`} stroke={cor} opacity={k ? 1 : 0.6}><circle cx={0} cy={-56} r={12} fill={cor} /><path d={k ? "M0 -34 V0 M0 -26 L-31 -62 M0 -26 L31 -62" : "M0 -34 V0 M0 -28 L-15 -10 M0 -28 L15 -10"} /></g>; })}</g>)}</g>;
/** Barra do samba (ou da visita): `n` blocos acesos entre os trechos comuns. 860 × 120, centro em 0. */
export const Barra: React.FC<{ n: number; vis?: boolean }> = ({ n, vis = false }) => <g {...L} strokeWidth={10}><rect x={-430} y={-60} width={860} height={120} rx={26} fill={FUNDO} stroke={vis ? NOIR.cinza : NOIR.branco} />{[0, 1, 2, 3].map((i) => { const on = !vis && n > i, x = -367 + i * 208; return <g key={i}><rect x={x} y={-44} width={110} height={88} rx={14} stroke={on ? A.hex : NOIR.cinza} strokeWidth={8} fill={on ? A.hex : "none"} opacity={vis ? 0 : on ? 1 : 0.5} />{on ? <path d={`M${x + 38} 20 V-22 L${x + 78} -30 V12`} stroke={DS.cor.acento.ink} strokeWidth={8} /> : null}{on ? <g fill={DS.cor.acento.ink} stroke="none"><circle cx={x + 30} cy={20} r={10} /><circle cx={x + 70} cy={12} r={10} /></g> : null}</g>; })}</g>;
/** Balão de fala com bico para baixo-esquerda (q = 1) ou direita (q = -1); centro em 0. */
const Bal: React.FC<{ w: number; h?: number; cor?: string; q?: number; children: React.ReactNode }> = ({ w, h = 130, cor = NOIR.branco, q = 1, children }) => <g><path d={`M${-w / 2 + 30} ${-h / 2} H${w / 2 - 30} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 30} V${h / 2 - 30} Q${w / 2} ${h / 2} ${w / 2 - 30} ${h / 2} H${q > 0 ? -w / 2 + 130 : w / 2 - 80} L${q > 0 ? -w / 2 + 76 : w / 2 - 76} ${h / 2 + 52} L${q > 0 ? -w / 2 + 80 : w / 2 - 130} ${h / 2} H${-w / 2 + 30} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 30} V${-h / 2 + 30} Q${-w / 2} ${-h / 2} ${-w / 2 + 30} ${-h / 2} Z`} {...L} stroke={cor} strokeWidth={11} fill={cor === A.hex ? DS.cor.acento.deep : FUNDO} />{children}</g>;
/** Três momentos em linha: porta, janela, elevador (centro em 0, ~200 × 230). */
const Mom: React.FC<{ k: number; cor: string }> = ({ k, cor }) => <g {...L} stroke={cor} strokeWidth={11}>{k === 0 ? <path d="M-62 100 V-100 H62 V100 M-62 -100 L22 -76 V116 L-62 100 M4 14 V30" fill={FUNDO} /> : k === 1 ? <path d="M-86 -80 H86 V80 H-86 Z M0 -80 V80 M-86 0 H86" fill={FUNDO} /> : <path d="M-74 -100 H74 V100 H-74 Z M0 -100 V100 M-44 10 L-28 -10 L-12 10 M12 -10 L28 10 L44 -10" fill={FUNDO} />}</g>;

export const Refrao: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const ref = c.t_refrao - 0.6, vis = c.p_visita - 0.95, cas = c.v_casa - 0.85, acao = c.a_refrao - 0.35, mom = c.a_chegada - 0.75, fim = c.d_cantar - 0.95;
  const s1 = w(-0.5, ref - 0.2), s2 = w(ref, vis - 0.2), s3 = w(vis, cas - 0.2), s4 = w(cas, acao - 0.2), s5 = w(acao, mom - 0.2), s6 = w(mom, fim - 0.2), s7 = prog(t, fim, 0.3);
  const leg = prog(t, c.v_legal - 0.25, 0.15), topo: [string, number][] = [["piso", c.p_piso], ["sol", c.p_piso + 0.55], ["condomínio", c.p_piso + 1.1], ["vaga", c.p_vaga]], fr = prog(t, c.a_sol - 1.0, 0.25, ease.out), ms: [string, number][] = [["na chegada", c.a_chegada], ["no melhor cômodo", c.a_comodo], ["na despedida", c.a_despedida]];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.04, y: 0 }, { t: c.h_desfile, s: 1.0, e: ease.inOut }, { t: c.h_cantando, s: 1.02, e: ease.inOut }, { t: c.t_refrao, s: 1.0, e: ease.inOut }, { t: c.t_volta, s: 1.02, e: ease.inOut }, { t: c.t_arquibancada, s: 1.0, e: ease.inOut }, { t: c.p_visita, s: 1.02, e: ease.inOut }, { t: c.p_piso, s: 1.0, e: ease.inOut }, { t: c.p_vaga, s: 1.02, e: ease.inOut }, { t: c.v_casa, s: 1.0, e: ease.inOut }, { t: c.v_pergunta, s: 1.02, e: ease.inOut }, { t: c.v_legal, s: 1.0, e: ease.inOut }, { t: c.a_refrao, s: 1.02, e: ease.inOut }, { t: c.a_frase, s: 1.0, e: ease.inOut }, { t: c.a_sol, s: 1.02, e: ease.inOut }, { t: c.a_chegada, s: 1.0, e: ease.inOut }, { t: c.a_comodo, s: 1.02, e: ease.inOut }, { t: c.a_despedida, s: 1.0, e: ease.inOut }, { t: c.d_cantar, s: 1.02, e: ease.inOut }, { t: c.d_escuta, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a arquibancada canta um pedaço */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={900} r={470} p={0.6} cor={t > c.h_cantando - 0.3 ? A.hex : undefined} /><g transform="translate(0 1130)"><Arq t={t} p={prog(t, c.h_cantando - 0.45, 0.7, ease.linear)} /></g><g opacity={1 - prog(t, c.h_cantando - 0.5, 0.2)}><circle cx={350} cy={655} r={54} {...L} strokeWidth={11} fill={FUNDO} /><path d={`M350 655 L${350 + 36 * Math.sin(t * 2.4)} ${655 - 36 * Math.cos(t * 2.4)} M350 588 V576`} {...L} stroke={A.hex} strokeWidth={10} /><Tx x={640} y={680} s={74}>70 a 80 min</Tx></g></g> : null}
          {/* 2 · o refrão volta */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={470} p={0.6} cor={A.hex} /><g transform="translate(540 660)"><Barra n={t < c.t_volta - 0.4 ? prog(t, c.t_refrao - 0.3, 0.1) : 1 + Math.floor(3.2 * prog(t, c.t_volta - 0.35, 0.9, ease.linear))} /></g><g transform="translate(0 1130)"><Arq t={t} p={prog(t, c.t_arquibancada - 0.4, 0.8, ease.linear)} /></g></g> : null}
          {/* 3 · quarenta minutos de tudo */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={460} p={0.45} /><path d="M70 1138 H1010" {...L} stroke={NOIR.cinza} strokeWidth={8} opacity={0.6} /><Figura t={t} x={250} y={1130} s={1.35} pose="apontando" tom="luz" /><Figura t={t} x={870} y={1130} s={1.35} pose={t > c.p_vaga - 0.4 ? "cabisbaixo" : "pe"} tom="cinza" flip />{topo.map(([x, a], i) => { const k = prog(t, a - 0.25, 0.2, ease.out); return k < 0.02 ? null : <g key={x} opacity={k} transform={`translate(${[410, 690, 545, 590][i]} ${[610, 610, 740, 870][i] + 12 * (1 - k)})`}><rect x={-(x.length * 19 + 44)} y={-52} width={2 * (x.length * 19 + 44)} height={104} rx={26} {...L} stroke={NOIR.cinza} fill={FUNDO} strokeWidth={9} /><Tx x={0} y={20} s={60} cor={NOIR.branco}>{x}</Tx></g>; })}<Tx x={560} y={1050} s={84} cor={VIVA} o={prog(t, c.p_visita, 0.2) * (1 - prog(t, c.p_piso - 0.5, 0.2)) + prog(t, c.p_vaga - 0.1, 0.2)}>40 min</Tx></g> : null}
          {/* 4 · e aí, como era? legal. */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={460} p={0.45} /><path d="M120 1138 V720 L540 560 L960 720 V1138" {...L} stroke={NOIR.cinza} strokeWidth={10} /><path d="M50 1138 H1030" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={360} y={1130} s={1.0} pose="pe" tom={leg > 0.5 ? "cinza" : "luz"} /><Figura t={t} x={720} y={1130} s={1.0} pose={leg > 0.5 ? "bracosAbertos" : "pe"} tom={leg > 0.5 ? "luz" : "cinza"} />{prog(t, c.v_pergunta - 0.2, 0.2) * (1 - leg) > 0.01 ? <g transform="translate(500 738)" opacity={prog(t, c.v_pergunta - 0.2, 0.2) * (1 - leg)}><Bal w={600}><Tx x={0} y={22} s={62}>e aí, como era?</Tx></Bal></g> : null}{leg > 0.01 ? <g transform="translate(680 738)" opacity={leg}><Bal w={300} cor={VIVA} q={1}><Tx x={0} y={24} s={78} cor={VIVA}>legal.</Tx></Bal></g> : null}</g> : null}
          {/* 5 · uma frase só */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><g transform="translate(540 860)"><rect x={-440} y={-170} width={880} height={340} rx={40} {...L} stroke={A.hex} strokeWidth={13} fill={fr > 0.5 ? A.hex : DS.cor.acento.deep} />{fr > 0.02 ? <g opacity={fr}><Tx x={0} y={-18} s={84} cor={DS.cor.acento.ink}>é o que tem sol</Tx><Tx x={0} y={84} s={84} cor={DS.cor.acento.ink}>no café da manhã</Tx></g> : <g><Tx x={0} y={24} s={72} o={prog(t, c.a_frase - 0.25, 0.2)}>até dez palavras</Tx>{t < c.a_frase - 0.25 ? <path d="M-300 0 H300" {...L} stroke={A.hex} strokeWidth={12} strokeDasharray="60 40" /> : null}</g>}</g></g> : null}
          {/* 6 · três momentos */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><g transform="translate(540 625)"><rect x={-440} y={-54} width={880} height={108} rx={30} fill={A.hex} /><Tx x={0} y={19} s={52} cor={DS.cor.acento.ink}>é o que tem sol no café da manhã</Tx></g>{ms.map(([x, a], i) => { const k = t > a - 0.3; return <g key={x} transform={`translate(${210 + i * 330} 880) scale(${k ? 1.06 : 0.94})`} opacity={k ? 1 : 0.45}><Mom k={i} cor={k ? A.hex : NOIR.cinza} /></g>; })}{ms.map(([x, a], i) => <Tx key={x} x={540} y={1100} s={76} o={prog(t, a - 0.3, 0.18) * (1 - prog(t, i < 2 ? ms[i + 1][1] - 0.5 : 99, 0.15))}>{x}</Tx>)}</g> : null}
          {/* 7 · ele sabe contar */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.65} cor={A.hex} /><path d="M120 1138 V720 L540 560 L960 720 V1138" {...L} stroke={A.hex} strokeWidth={11} /><path d="M50 1138 H1030" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={330} y={1130} s={1.0} pose="apontando" tom="verde" /><Figura t={t} x={740} y={1130} s={1.0} pose={t > c.d_escuta - 0.3 ? "bracosAbertos" : "pe"} tom="luz" /><g transform="translate(560 738)" opacity={prog(t, c.d_cantar - 0.4, 0.2)}><Bal w={640} h={140} cor={A.hex}><Tx x={0} y={20} s={58}>tem sol no café!</Tx></Bal></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={ref - 0.2} linhas={[{ texto: "VOCÊ SAI CANTANDO", size: 76 }, { texto: "UM PEDAÇO SÓ", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ref + 0.25} ate={vis - 0.2} linhas={[{ texto: "O REFRÃO", size: 90 }, { texto: "SEMPRE VOLTA", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vis + 0.25} ate={cas - 0.2} linhas={[{ texto: "NA SUA VISITA,", size: 84 }, { texto: "TUDO DE UMA VEZ", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cas + 0.25} ate={acao - 0.2} linhas={[{ texto: "EM CASA,", size: 88 }, { texto: "ELE RESUME", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={acao + 0.25} ate={mom - 0.2} linhas={[{ texto: "DÊ UM REFRÃO", size: 90 }, { texto: "PARA ELE", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={mom + 0.25} ate={fim - 0.2} linhas={[{ texto: "A MESMA FRASE,", size: 82 }, { texto: "TRÊS VEZES", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "AGORA ELE", size: 90 }, { texto: "SABE CONTAR", cor: "verde", size: 104 }]} top={250} respiro={20} />
    </div>
  );
};
