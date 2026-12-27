import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A } from "../../NOV26/kit";
import { LINHA, Prancha, TRACO, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0129-18 — "O sino rachado que toca até hoje" (grade 29/01/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: elevação do sino com a rachadura; vista de cima, o giro de um quarto de volta e o martelo mais leve. Folha 2 (mergulho): a proposta
 * como o mesmo anel, com o preço rachado; o giro para entrada, pagamento e mudança; a pergunta; o sino toca. Fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 390, y: 600, w: 300, h: 220 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const RACHA = "M196 250 L164 188 L206 132 L150 70 L172 16";
/** Sino em elevação (centro em 0, 600 × 540); `r` desenha a rachadura. */
export const Sino: React.FC<{ r: number; cor?: string; w?: number; tr?: boolean }> = ({ r, cor = C.text, w = 13, tr = false }) => <g fill="none" stroke={cor} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round"><path d="M-70 -260 Q0 -300 70 -260 Q150 -200 165 -60 Q185 110 300 210 V250 H-300 V210 Q-185 110 -165 -60 Q-150 -200 -70 -260 Z" fill={ESC} strokeDasharray={tr ? "22 22" : undefined} /><path d="M-60 -276 V-320 H60 V-276" />{tr ? null : <><path d="M-226 150 H226 M-172 -40 H172" strokeWidth={6} opacity={0.6} /><Tr d={RACHA} p={r} cor={C.warn} w={w + 3} /></>}</g>;
/** Sino visto de cima: anel com a rachadura no ângulo `a` (graus, 0 = lado do martelo). */
const Anel: React.FC<{ a: number; x: number; y: number; r?: number; cor?: string }> = ({ a, x, y, r = 235, cor = C.text }) => <g transform={`translate(${x} ${y}) rotate(${a})`} fill="none"><circle r={r} stroke={cor} strokeWidth={13} fill={ESC} /><circle r={r - 62} stroke={cor} strokeWidth={8} /><path d={`M${r + 6} 0 L${r - 22} -16 L${r - 40} 14 L${r - 68} -4`} stroke={C.warn} strokeWidth={15} strokeLinejoin="round" strokeLinecap="round" /></g>;
/** Batidas: 1 no instante de cada tempo da lista. */
const bate = (t: number, ts: number[]) => ts.reduce((m, q) => Math.max(m, 1 - Math.abs(t - q) / 0.17), 0);
/** Martelo que vem da direita; ponta em `x`. */
const Mart: React.FC<{ x: number; y: number; b: number; s?: number; cor?: string }> = ({ x, y, b, s = 1, cor = C.text }) => <g transform={`translate(${x + 74 * (1 - b)} ${y}) scale(${s})`} fill={ESC} stroke={cor} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round"><rect x={0} y={-84} width={84} height={168} rx={16} /><path d="M84 0 H210" strokeWidth={24} /></g>;
/** Ondas de som dos dois lados. */
const Ondas: React.FC<{ p: number; x: number; y: number }> = ({ p, x, y }) => <g fill="none" stroke={A.hex} strokeWidth={12} strokeLinecap="round">{[0, 1, 2].map((i) => { const o = Math.max(0, Math.min(1, p * 3 - i)), d = 300 + i * 58, h = 90 + i * 40; return o < 0.02 ? null : <g key={i} opacity={o}><path d={`M${x + d} ${y - h} Q${x + d + 60} ${y} ${x + d} ${y + h}`} /><path d={`M${x - d} ${y - h} Q${x - d - 60} ${y} ${x - d} ${y + h}`} /></g>; })}</g>;

/* ------------------------------------------------ 1 · o sino ------------------------------------------------ */
export const Torre: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.v_recusou - 1.35, 0.6, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.v_recusou - 1.75, 0.25);
  const rc = prog(t, c.h_rachado - 0.35, 0.6), tro = prog(t, c.p_trocou - 0.8, 0.45, ease.inOut), top = prog(t, c.p_quarto - 1.3, 0.35), el = 1 - top, cal = prog(t, c.t_calado - 0.6, 0.4) * (1 - prog(t, c.p_trocou - 0.9, 0.3));
  const gi = prog(t, c.p_quarto - 0.55, 0.95, ease.inOut), lv = prog(t, c.p_leve - 0.3, 0.3), bt = bate(t, [c.p_quarto - 0.85, c.p_ponto - 0.1, c.p_ponto + 0.5, c.p_leve + 0.35]), bom = prog(t, c.p_ponto - 0.15, 0.2);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.05 }, { t: c.h_rachado, s: 1.0, e: ease.inOut }, { t: c.t_ben, s: 1.03, e: ease.inOut }, { t: c.t_rachou, s: 1.0, e: ease.inOut }, { t: c.t_calado, s: 1.03, e: ease.inOut }, { t: c.p_trocou, s: 1.0, e: ease.inOut }, { t: c.p_quarto, s: 1.02, e: ease.inOut }, { t: c.p_ponto, s: 1.0, e: ease.inOut }, { t: c.p_leve, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.9 * card)}>
            {el > 0.01 ? <g opacity={el}><g transform={`translate(${540 - 255 * tro} ${400 + 20 * tro}) scale(${1 - 0.26 * tro}) rotate(${cal > 0.5 ? 0 : 1.6 * Math.sin(t * 2.4)} 0 -300)`}><Sino r={rc} cor={cal > 0.5 ? C.muted : C.text} /></g>
              <Tt x={885} y={190} s={82} cor={C.warn} o={prog(t, c.h_rachado + 0.8, 0.3) * (1 - prog(t, c.t_rachou - 0.3, 0.2))}>1859</Tt>
              <Tt x={540} y={748} s={60} cor={C.warn} o={prog(t, c.t_rachou - 0.1, 0.3) * (1 - prog(t, c.t_calado - 0.7, 0.2))}>uns 2 meses depois da estreia</Tt>
              <Tt x={540} y={748} s={64} cor={C.warn} o={cal}>4 anos calado</Tt>
              {tro > 0.02 ? <g opacity={tro}><g transform="translate(795 420) scale(0.74)"><Sino r={0} cor={C.muted} tr /></g><Tt x={795} y={450} s={58} cor={C.muted}>novo?</Tt><path d="M650 270 L940 590 M940 270 L650 590" stroke={C.warn} strokeWidth={20} strokeLinecap="round" opacity={prog(t, c.p_trocou - 0.1, 0.2)} /></g> : null}</g> : null}
            {top > 0.01 ? <g opacity={top}><Anel a={-90 * gi} x={400} y={420} /><Tt x={400} y={440} s={50} cor={C.muted}>de cima</Tt>
              <path d="M400 118 A302 302 0 0 1 640 236 M640 236 L642 178 M640 236 L584 226" transform="rotate(-62 400 420)" stroke={A.hex} strokeWidth={10} fill="none" strokeLinecap="round" opacity={gi * (1 - bom)} />
              <Mart x={400 + 242} y={420} b={bt} s={1 - 0.42 * lv} cor={lv > 0.5 || bom > 0.5 ? A.hex : C.warn} />
              <Tt x={800} y={210} s={62} cor={A.hex} o={prog(t, c.p_quarto - 0.2, 0.3) * (1 - bom)}>1/4 de volta</Tt><Tt x={800} y={210} s={60} cor={A.hex} o={bom * (1 - lv)}>outro ponto</Tt><Tt x={800} y={210} s={62} cor={A.hex} o={lv}>mais leve</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={C.warn} strokeWidth={9} /><Tt x={540} y={730} s={62} cor={C.text}>proposta</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_ben - 0.55, 0.2))} size={58}>FAMOSO E <G>RACHADO</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_ben - 0.3, 0.3) * (1 - prog(t, c.p_trocou - 0.9, 0.2))} size={58}>É O <G>BIG BEN</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_trocou - 0.65, 0.3) * (1 - prog(t, c.v_recusou - 1.6, 0.2))} size={58}>NÃO TROCARAM: <G>GIRARAM</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a proposta ------------------------------------------------ */
export const Giro: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_recusou - 0.85, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const an = 1 - prog(t, c.a_martelo - 1.0, 0.3), per = prog(t, c.a_martelo - 0.7, 0.35) * (1 - prog(t, c.d_rachadura - 0.9, 0.3)), si = prog(t, c.d_rachadura - 0.6, 0.35);
  const g1 = prog(t, c.a_gire - 0.15, 0.7, ease.inOut), g2 = prog(t, c.a_pagamento - 0.75, 0.5, ease.inOut), g3 = prog(t, c.a_meses - 0.9, 0.5, ease.inOut), pas = g1 + g2 + g3, k1 = prog(t, c.a_entrada - 0.2, 0.2), k2 = prog(t, c.a_pagamento - 0.15, 0.2), k3 = prog(t, c.a_meses - 0.35, 0.2), n = k3 > 0.5 ? 3 : k2 > 0.5 ? 2 : k1 > 0.5 ? 1 : 0;
  const bt = bate(t, [c.v_preco - 0.05, c.v_voltou + 0.95, c.a_bater - 0.05, c.a_bater + 1.3, c.a_entrada + 0.1, c.a_pagamento + 0.35, c.a_meses + 0.2]), pio = prog(t, c.a_bater + 1.0, 0.4) * (1 - g1), vm = g1 < 0.5, q = prog(t, c.a_pergunta - 0.1, 0.3);
  const nome = ["PREÇO", "ENTRADA", "PAGAMENTO", "MUDANÇA"][n];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_preco, s: 1.02, e: ease.inOut }, { t: c.a_bater, s: 1.0, e: ease.inOut }, { t: c.a_gire, s: 1.02, e: ease.inOut }, { t: c.a_pagamento, s: 1.0, e: ease.inOut }, { t: c.a_martelo, s: 1.02, e: ease.inOut }, { t: c.a_pergunta, s: 1.0, e: ease.inOut }, { t: c.d_rachadura, s: 1.03, e: ease.inOut }, { t: c.d_toca, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {an > 0.01 ? <g opacity={an}><g transform={`translate(${5 * bt * (vm ? 1 : 0)} 0)`}><Anel a={-90 * pas} x={360} y={390} r={250} cor={vm ? C.text : A.hex} />{pio > 0.02 ? <path d="M602 390 L548 340 M556 398 L520 452 M602 390 L556 430" stroke={C.warn} strokeWidth={13} strokeLinecap="round" opacity={pio} /> : null}{[1, 2, 3].map((i) => { const a = ((90 * i - 90 * pas) * Math.PI) / 180, on = [k1, k2, k3][i - 1] > 0.5; return <circle key={i} cx={360 + 219 * Math.cos(a)} cy={390 + 219 * Math.sin(a)} r={22} fill={on ? A.hex : ESC} stroke={on ? A.hex : C.muted} strokeWidth={8} />; })}<Tt x={360} y={410} s={n === 2 ? 50 : 62} cor={n ? A.hex : C.warn} o={prog(t, c.v_preco - 0.35, 0.25) * (vm || k1 > 0.2 ? 1 : 0)}>{nome}</Tt><Tt x={360} y={418} s={92} cor={C.warn} o={prog(t, c.v_recusou - 0.3, 0.2) * (1 - prog(t, c.v_preco - 0.55, 0.15))}>NÃO</Tt></g>
            <Mart x={618} y={390} b={bt} s={0.95} cor={vm ? C.warn : A.hex} />
            <Tt x={540} y={748} s={62} cor={C.warn} o={prog(t, c.v_voltou + 0.5, 0.3) * (1 - prog(t, c.a_gire - 0.3, 0.2))}>de novo no mesmo ponto</Tt>
            <Tt x={540} y={748} s={62} cor={A.hex} o={k1 * (1 - k2)}>uma entrada maior?</Tt><Tt x={540} y={748} s={62} cor={A.hex} o={k2 * (1 - k3)}>pagar mais rápido?</Tt><Tt x={540} y={748} s={62} cor={A.hex} o={k3}>+ 2 meses para se mudar?</Tt></g> : null}
          {per > 0.01 ? <g opacity={per}><g opacity={1 - q}><Mart x={400} y={370} b={1} s={2.1 - 0.9 * prog(t, c.a_martelo - 0.1, 0.4)} cor={A.hex} /><Tt x={540} y={700} s={62} cor={A.hex} o={prog(t, c.a_martelo + 0.1, 0.3)}>mude o jeito de falar</Tt></g><g opacity={q}><path d="M170 190 H910 Q950 190 950 230 V520 Q950 560 910 560 H420 L320 650 L336 560 H170 Q130 560 130 520 V230 Q130 190 170 190 Z" fill={ESC} stroke={A.hex} strokeWidth={10} strokeLinejoin="round" /><Tt x={540} y={350} s={74} cor={C.text}>O que faria essa</Tt><Tt x={540} y={450} s={74} cor={A.hex}>proposta funcionar?</Tt></g></g> : null}
          {si > 0.01 ? <g opacity={si}><g transform={`translate(540 400) rotate(${prog(t, c.d_toca - 0.5, 0.3) * 4 * Math.sin((t - c.d_toca) * 7)} 0 -300) scale(0.86)`}><Sino r={1} cor={t > c.d_toca - 0.2 ? A.hex : C.text} /></g><Ondas p={prog(t, c.d_toca - 0.3, 0.7)} x={540} y={400} /><Tt x={540} y={748} s={62} cor={A.hex} o={prog(t, c.d_toca - 0.2, 0.3)}>toca até hoje</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_gire - 0.35, 0.2))} size={58}>O <G>NÃO</G> FOI PARA O PREÇO</TituloFolha>
      <TituloFolha p={prog(t, c.a_gire - 0.1, 0.3) * (1 - prog(t, c.a_martelo - 1.0, 0.2))} size={58}>GIRE <G>A PROPOSTA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_martelo - 0.7, 0.3) * (1 - prog(t, c.d_rachadura - 0.9, 0.2))} size={58}>MARTELO <G>MAIS LEVE</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_rachadura - 0.6, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>RACHADO, <G>E TOCANDO</G></TituloFolha>
    </div>
  );
};
