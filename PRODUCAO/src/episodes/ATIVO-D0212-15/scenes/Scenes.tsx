import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0212-15 — "O botão que não fecha a porta" (grade 12/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * O botão e a porta aberta → quem precisa do tempo → cinco apertos → vou verificar → até as cinco → ainda sem resposta → o botão acende.
 * Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Botão de fechar porta (raio 100, centro em 0); `on` acende; `p` 0–1 pressionado. */
export const Bot: React.FC<{ on: number; p?: number }> = ({ on, p = 0 }) => { const cor = on > 0.5 ? A.hex : NOIR.branco; return <g {...L} stroke={cor} transform={`scale(${1 - 0.06 * p})`}><circle r={100} strokeWidth={13} fill={on > 0.5 ? DS.cor.acento.deep : FUNDO} /><circle r={78} strokeWidth={5} opacity={0.6} /><path d="M0 -44 V44 M-56 -26 L-18 0 L-56 26 Z M56 -26 L18 0 L56 26 Z" strokeWidth={9} fill={cor} /></g>; };
/** Elevador (420 × 560, base em 0): `a` 0–1 abertura da porta. */
export const Ev: React.FC<{ a: number; cor?: string }> = ({ a, cor = NOIR.branco }) => <g {...L} stroke={cor}><path d="M-210 0 V-560 H210 V0" strokeWidth={13} fill={FUNDO} /><path d="M-60 -600 H60 M-20 -616 L0 -640 L20 -616" strokeWidth={9} /><rect x={-200} y={-548} width={Math.max(6, 198 * (1 - 0.86 * a))} height={546} strokeWidth={8} fill="#22252C" /><rect x={200 - Math.max(6, 198 * (1 - 0.86 * a))} y={-548} width={Math.max(6, 198 * (1 - 0.86 * a))} height={546} strokeWidth={8} fill="#22252C" /></g>;
/** Pessoa em cadeira de rodas (~300 de altura, base em 0). */
const Roda: React.FC = () => <g {...L} stroke={A.hex} strokeWidth={26}><circle cx={0} cy={-262} r={34} fill={A.hex} strokeWidth={6} /><path d="M0 -210 V-110 H78 L104 -26 H134 M0 -168 H64" /><circle cx={-4} cy={-82} r={80} strokeWidth={14} /></g>;
/** Dedo que aponta para a esquerda (ponta em 0,0). */
const Dedo: React.FC = () => <path d="M0 0 Q-4 -30 26 -30 H150 Q190 -52 240 -40 V110 H130 Q96 104 100 76 M26 30 H112 Q84 34 92 58 M26 30 Q-4 30 0 0" {...L} stroke={NOIR.branco} strokeWidth={11} fill={FUNDO} />;
/** Balão de duas linhas (w × 250, centro em 0). */
export const Bl: React.FC<{ w: number; l1: string; l2: string; s: number; cor: string; cheio?: boolean }> = ({ w, l1, l2, s, cor, cheio = false }) => <g><path d={`M${-w / 2 + 40} -125 H${w / 2 - 40} Q${w / 2} -125 ${w / 2} -85 V85 Q${w / 2} 125 ${w / 2 - 40} 125 H${-w / 2 + 170} L${-w / 2 + 100} 185 L${-w / 2 + 106} 125 H${-w / 2 + 40} Q${-w / 2} 125 ${-w / 2} 85 V-85 Q${-w / 2} -125 ${-w / 2 + 40} -125 Z`} {...L} stroke={cor} strokeWidth={12} fill={cheio ? DS.cor.acento.deep : FUNDO} /><Tx x={0} y={-16} s={s} cor={cor === A.hex ? A.hex : NOIR.branco}>{l1}</Tx><Tx x={0} y={70} s={s} cor={cor === A.hex ? A.hex : NOIR.branco}>{l2}</Tx></g>;
/** Relógio (raio 120): `h` hora cheia. */
const Rl: React.FC<{ h: number; cor: string }> = ({ h, cor }) => <g {...L} stroke={cor}><circle r={120} strokeWidth={13} fill={FUNDO} /><path d="M0 0 V-84" strokeWidth={10} /><path d="M0 0 V-56" transform={`rotate(${h * 30})`} strokeWidth={13} />{[0, 90, 180, 270].map((a) => <path key={a} d="M0 -104 V-92" transform={`rotate(${a})`} strokeWidth={8} />)}</g>;

export const Elevador: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const reg = c.t_minimo - 1.9, avi = c.p_avisa - 0.75, vir = c.v_verificar - 0.75, som = c.a_some - 1.7, tro = c.a_troque - 0.35, sem = c.a_avise - 0.35, fim = c.d_aguenta - 0.75;
  const s1 = w(-0.5, reg - 0.2), s2 = w(reg, avi - 0.2), s3 = w(avi, vir - 0.2), s4 = w(vir, som - 0.2), s5 = w(som, tro - 0.2), s6 = w(tro, sem - 0.2), s7 = w(sem, fim - 0.2), s8 = prog(t, fim, 0.3);
  const ap = Math.min(5, 1 + Math.floor(4.9 * prog(t, c.p_avisa + 0.7, c.p_cinco - c.p_avisa - 0.5, ease.linear))), bate = (x: number) => Math.max(0, Math.sin(x)), num = t > c.a_novo - 0.35 ? 3 : t > c.a_some - 0.3 ? 2 : 1, luzB = prog(t, c.d_acender - 0.35, 0.15);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.04, y: 0 }, { t: c.h_elevadores, s: 1.0, e: ease.inOut }, { t: c.h_botao, s: 1.02, e: ease.inOut }, { t: c.h_porta, s: 1.0, e: ease.inOut }, { t: c.t_minimo, s: 1.02, e: ease.inOut }, { t: c.t_muleta, s: 1.0, e: ease.inOut }, { t: c.t_cadeira, s: 1.02, e: ease.inOut }, { t: c.p_motivo, s: 1.0, e: ease.inOut }, { t: c.p_avisa, s: 1.02, e: ease.inOut }, { t: c.p_cinco, s: 1.0, e: ease.inOut }, { t: c.v_verificar, s: 1.02, e: ease.inOut }, { t: c.a_some, s: 1.0, e: ease.inOut }, { t: c.a_novo, s: 1.02, e: ease.inOut }, { t: c.a_troque, s: 1.0, e: ease.inOut }, { t: c.a_dono, s: 1.02, e: ease.inOut }, { t: c.a_cinco, s: 1.0, e: ease.inOut }, { t: c.a_avise, s: 1.02, e: ease.inOut }, { t: c.a_resposta, s: 1.0, e: ease.inOut }, { t: c.a_dez, s: 1.02, e: ease.inOut }, { t: c.d_aguenta, s: 1.0, e: ease.inOut }, { t: c.d_acender, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o botão e a porta que continua aberta */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={460} p={0.6} /><g transform="translate(330 1150) scale(1 0.92)"><Ev a={1} /></g><g transform="translate(730 860) scale(1.5)"><Bot on={0} p={bate(t * 7)} /></g><g transform={`translate(${830 + 26 * (1 - bate(t * 7))} 900) scale(0.62)`} opacity={prog(t, c.h_botao - 0.7, 0.2)}><Dedo /></g></g> : null}
          {/* 2 · quem precisa do tempo */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><path d="M60 1150 H1020" {...L} stroke={NOIR.cinza} strokeWidth={9} /><g transform="translate(760 1150) scale(1.05 0.95)"><Ev a={1} /></g><g opacity={prog(t, c.t_muleta - 0.4, 0.2)} transform={`translate(${60 * prog(t, c.t_muleta - 0.4, 2.2)} 0)`}><Figura t={t} x={400} y={1142} s={1.2} pose="pe" tom="verde" /><path d="M462 940 H430 M446 940 V1142 M446 1040 H424" {...L} stroke={A.hex} strokeWidth={12} /></g><g opacity={prog(t, c.t_cadeira - 0.35, 0.2)} transform={`translate(${170 + 60 * prog(t, c.t_cadeira - 0.35, 2)} 1142)`}><Roda /></g></g> : null}
          {/* 3 · cinco apertos */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={440} y={830} r={440} p={0.5} /><g transform="translate(430 820) scale(1.9)"><Bot on={0} p={bate(t * 11)} /></g><g transform={`translate(${590 + 50 * (1 - bate(t * 11))} 860) scale(1.05)`} opacity={prog(t, c.p_avisa + 0.4, 0.2)}><Dedo /></g><Tx x={540} y={1130} s={92} cor={VIVA} o={prog(t, c.p_avisa + 0.6, 0.2)}>{`${ap}×`}</Tx></g> : null}
          {/* 4 · vou verificar */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={840} r={460} p={0.45} /><g transform="translate(540 720)"><Bl w={760} l1="vou" l2="verificar" s={92} cor={NOIR.cinza} /></g><g transform="translate(540 1070) scale(0.95)"><Bot on={0} /></g></g> : null}
          {/* 5 · e some */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={460} p={0.45} /><path d="M60 1150 H1020" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={250} y={1142} s={1.25} pose="celular" tom="luz" />{[0, 1, 2].map((i) => num > i ? <g key={i} transform={`translate(${520 + i * 170} ${760 + (i % 2) * 90})`}><rect x={-70} y={-70} width={140} height={140} rx={34} {...L} stroke={VIVA} strokeWidth={11} fill={FUNDO} /><Tx x={0} y={38} s={110} cor={VIVA}>?</Tx></g> : null)}<Figura t={t} x={860} y={1142} s={1.25} pose="pe" tom="fantasma" /></g> : null}
          {/* 6 · até as cinco */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={840} r={480} p={0.55} cor={A.hex} /><g transform="translate(540 720)"><Bl w={860} l1="falo com o dono hoje," l2="respondo até as 5" s={72} cor={A.hex} cheio /></g><g transform="translate(540 1060) scale(0.95)" opacity={prog(t, c.a_cinco - 0.4, 0.2)}><Rl h={5} cor={A.hex} /></g></g> : null}
          {/* 7 · ainda sem resposta */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={840} r={480} p={0.55} cor={A.hex} /><g transform="translate(540 720)"><Bl w={860} l1="ainda sem resposta," l2="amanhã às 10 eu volto" s={72} cor={A.hex} cheio /></g><g transform="translate(540 1060) scale(0.95)"><Rl h={t > c.a_dez - 0.35 ? 10 : 5} cor={A.hex} /></g></g> : null}
          {/* 8 · o botão acende */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={730} y={840} r={440} p={0.35 + 0.4 * luzB} cor={luzB > 0.5 ? A.hex : undefined} /><path d="M60 1150 H1020" {...L} stroke={NOIR.cinza} strokeWidth={9} /><g transform="translate(320 1150) scale(1 0.92)"><Ev a={1} /></g><Figura t={t} x={320} y={1142} s={1.25} pose="pe" tom="luz" /><g transform="translate(740 830) scale(1.6)"><Bot on={luzB} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={reg - 0.2} linhas={[{ texto: "O BOTÃO QUE NÃO", size: 80 }, { texto: "FECHA A PORTA", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={reg + 0.25} ate={avi - 0.2} linhas={[{ texto: "ABERTA POR", size: 88 }, { texto: "UM MOTIVO", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={avi + 0.25} ate={vir - 0.2} linhas={[{ texto: "MAS NINGUÉM", size: 90 }, { texto: "AVISA", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={som - 0.2} linhas={[{ texto: "IGUAL AO SEU", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={som + 0.25} ate={tro - 0.2} linhas={[{ texto: "E VOCÊ SOME", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={tro + 0.25} ate={sem - 0.2} linhas={[{ texto: "TROQUE A FRASE", size: 94 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={sem + 0.25} ate={fim - 0.2} linhas={[{ texto: "NADA AINDA?", size: 90 }, { texto: "AVISE IGUAL", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "ELE SÓ PRECISA", size: 84 }, { texto: "VER ACENDER", cor: "verde", size: 104 }]} top={250} respiro={20} />
    </div>
  );
};
