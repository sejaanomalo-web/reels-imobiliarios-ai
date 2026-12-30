import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { ease, prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0327-10 — "A multa da vaga alugada" (grade 27/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Dinheiro e multa → vaga vazia que rende → carro de fora e convenção → vaga de um, portão de todos → pergunta → três tipos de vaga → página da garagem → morador que precisa → combinado escrito → portaria → renda riscada no anúncio → convenção antes do carro.
 * História inventada, documentos ilustrativos. Fontes na Parte A do roteiro.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
/** Balão de fala; `pontos` = silêncio (três pontos que pulsam). */
export const Balao: React.FC<{ w: number; h: number; t: number; pontos?: boolean; bico?: number; cor?: string; children?: React.ReactNode }> = ({ w, h, t, pontos = false, bico = 1, cor = "#F4F4F2", children }) => (
  <g strokeLinejoin="round"><path d={`M${-w / 2 + 40} ${-h / 2} H${w / 2 - 40} q40 0 40 40 V${h / 2 - 40} q0 40 -40 40 H${bico * 70 + 30} L${bico * 90} ${h / 2 + 62} L${bico * 70 - 40} ${h / 2} H${-w / 2 + 40} q-40 0 -40 -40 V${-h / 2 + 40} q0 -40 40 -40 Z`} fill={cor} stroke={INK} strokeWidth={10} />
    {pontos ? [-1, 0, 1].map((i) => <circle key={i} cx={i * 74} r={24 + 7 * Math.sin(t * 5 - i * 0.9)} fill={INK} />) : null}{children}</g>
);
const Tx: React.FC<{ y: number; s?: number; x?: number; cor?: string; children: React.ReactNode }> = ({ y, s = 60, x = 0, cor = INK, children }) => <text x={x} y={y} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={s} fill={cor} stroke="none">{children}</text>;
/** Carro de lado (~300 × 140, base em 0). */
const Cro: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-150 -30 V-70 Q-148 -84 -128 -86 L-92 -90 L-54 -134 H48 L92 -90 L134 -80 Q150 -76 150 -58 V-30 Z" fill={k} /><path d="M-66 -92 L-40 -120 H-8 V-92 Z M10 -120 H40 L66 -92 H10 Z" fill="#F4F4F2" strokeWidth={8} />{[-86, 86].map((q) => <g key={q}><circle cx={q} cy={-28} r={31} fill="#59606E" /><circle cx={q} cy={-28} r={10} fill="#C9CDD4" strokeWidth={7} /></g>)}</g>;
/** Convenção: folha com título (canto em 0). */
const Cvc: React.FC<{ x: number; y: number; w: number; h: number; k: string; a: string; sz: number }> = ({ x, y, w, h, k, a, sz }) => <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx={18} fill="#F4F4F2" /><rect width={w} height={88} rx={18} fill={k} /><Tx x={w / 2} y={60} s={sz} cor={INK}>{a}</Tx></g>;
/** Prédio (base em 0, 220 × 330): `n` janelas acesas. */
const Prd: React.FC<{ x: number; y: number; s?: number; k: string; n?: number }> = ({ x, y, s = 1, k, n = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-110} y={-330} width={220} height={330} rx={10} fill={k} />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-84 + (i % 3) * 62} y={-300 + Math.floor(i / 3) * 74} width={44} height={48} rx={6} fill={n > i ? A.hex : "#59606E"} strokeWidth={8} />)}<rect x={-34} y={-72} width={68} height={72} fill={INK} /></g>;
/** Renda e multa: `n` 0–2. */
export const Mlt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.45}>{[2, 1, 0].map((i) => <rect key={i} x={-330 + i * 12} y={-52 - i * 34} width={280} height={140} rx={18} fill={i ? "#8E9096" : A.hex} />)}<circle cx={-190} cy={18} r={42} fill="#F4F4F2" strokeWidth={10} /><Tx x={-190} y={36} s={52} cor={INK}>$</Tx><Tx x={-190} y={168} s={54} cor="#F4F4F2">a renda</Tx></g><g opacity={n > 1 ? 1 : 0.35} transform="rotate(4 190 0)"><rect x={40} y={-190} width={296} height={380} rx={20} fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={188} y={-96} s={76} cor={INK}>multa</Tx><path d="M84 -40 H292 M84 14 H292 M84 68 H210" stroke={INK} strokeWidth={14} /><circle cx={274} cy={128} r={34} fill="#F4F4F2" strokeWidth={10} /></g></g>;
/** Vaga vazia que rende: `n` 0–2. */
export const Vzg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-330 180 L-250 -170 M-20 180 L-20 -170 M-330 180 H-20" stroke="#F4F4F2" strokeWidth={26} /><rect x={-262} y={-44} width={212} height={96} rx={20} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={-156} y={22} s={56} cor={INK}>vazia</Tx><g opacity={n > 1 ? 1 : 0.35}><rect x={40} y={-176} width={296} height={352} rx={20} fill="#F4F4F2" /><Tx x={188} y={-100} s={44} cor={INK}>condomínio</Tx><rect x={84} y={-62} width={208} height={204} rx={14} fill="#C9CDD4" /><rect x={84} y={40} width={208} height={102} rx={14} fill={A.hex} /><Tx x={188} y={110} s={54} cor={INK}>metade</Tx></g></g>;
/** Carro de fora e convenção: `n` 0–2. */
export const For: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cro x={-176} y={60} s={1.08} k={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><rect x={-296} y={90} width={240} height={88} rx={18} fill={n > 0 ? "#F4F4F2" : "#C9CDD4"} /><Tx x={-176} y={151} s={56} cor={INK}>de fora</Tx><g opacity={n > 1 ? 1 : 0.38}><Cvc x={40} y={-190} w={300} h={370} k={n > 1 ? A.hex : "#C9CDD4"} a="convenção" sz={46} /><path d="M84 -56 H296 M84 -8 H296 M84 40 H200" stroke="#C9CDD4" strokeWidth={14} /><rect x={78} y={82} width={224} height={74} rx={14} fill={n > 1 ? A.hex : "#C9CDD4"} /><Tx x={190} y={134} s={42} cor={INK}>autoriza?</Tx></g></g>;
/** Vaga dele, portão de todos: `n` 0–2. */
export const Ptl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.45}><path d="M-326 60 L-276 -170 M-64 60 L-76 -170 M-326 60 H-64" stroke="#F4F4F2" strokeWidth={24} /><Cro x={-192} y={30} s={0.72} k={n > 0 ? A.hex : "#C9CDD4"} /><rect x={-300} y={92} width={220} height={92} rx={18} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={-190} y={156} s={58} cor={INK}>dele</Tx></g><g opacity={n > 1 ? 1 : 0.4}><rect x={36} y={-176} width={40} height={240} fill="#8E9096" /><rect x={296} y={-176} width={40} height={240} fill="#8E9096" /><rect x={72} y={-140} width={228} height={186} fill="#59606E" />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${100 + i * 43} -140 V46`} stroke="#C9CDD4" strokeWidth={12} />)}<rect x={56} y={92} width={260} height={92} rx={18} fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={186} y={155} s={52} cor={INK}>de todos</Tx></g></g>;
/** Três tipos de vaga: `n` 0–3. */
export const Tip: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["tem matrícula", "vem com o apê", "muda no sorteio"].map((a, i) => <g key={a} transform={`translate(0 ${-130 + i * 130})`} opacity={n > i ? 1 : 0.38}><rect x={-336} y={-54} width={672} height={112} rx={24} fill={n > i ? "#F4F4F2" : "#C9CDD4"} /><rect x={-310} y={-32} width={84} height={68} rx={12} fill={n > i ? A.hex : "#8E9096"} strokeWidth={9} /><Tx x={-268} y={20} s={50} cor={INK}>V</Tx><Tx x={48} y={20} s={i === 2 ? 60 : 64} cor={INK}>{a}</Tx></g>)}</g>;
/** Página da garagem no livro da convenção: `n` 0–1. */
export const Pgn: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M0 -150 Q-150 -200 -330 -160 V150 Q-150 110 0 160 Q150 110 330 150 V-160 Q150 -200 0 -150 Z" fill="#F4F4F2" /><path d="M0 -150 V160" /><path d="M-280 -90 Q-160 -116 -50 -88 M-280 -30 Q-160 -56 -50 -28 M-280 30 Q-160 4 -50 32 M-280 90 Q-190 68 -130 78" fill="none" stroke="#C9CDD4" strokeWidth={15} /><g transform="rotate(-3 170 0)"><rect x={46} y={-96} width={252} height={98} rx={16} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={172} y={-30} s={52} cor={INK}>garagem</Tx></g><path d="M60 60 Q170 34 280 56 M60 108 Q130 90 200 98" fill="none" stroke="#C9CDD4" strokeWidth={15} /></g>;
/** Morador que precisa de vaga: `n` 0–1. */
export const Mrd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Prd x={-200} y={186} s={1.1} k="#C9CDD4" n={n > 0 ? 5 : 0} /><path d="M-60 20 H30 m-26 -26 l26 26 l-26 26" fill="none" stroke={n > 0 ? A.hex : "#8E9096"} strokeWidth={20} /><Cro x={190} y={60} s={0.98} k={n > 0 ? A.hex : "#C9CDD4"} /><rect x={56} y={92} width={268} height={88} rx={18} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={190} y={152} s={48} cor={INK}>mora aqui</Tx></g>;
/** Combinado no papel: `n` 0–4. */
export const Cmb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-336} y={-196} width={672} height={392} rx={24} fill="#F4F4F2" />{["vaga", "placa", "valor", "prazo"].map((a, i) => <g key={a} transform={`translate(${-168 + (i % 2) * 336} ${-86 + Math.floor(i / 2) * 176})`} opacity={n > i ? 1 : 0.35}><rect x={-146} y={-66} width={292} height={132} rx={20} fill={n > i ? A.hex : "#C9CDD4"} /><Tx y={24} s={70} cor={INK}>{a}</Tx></g>)}</g>;
/** Portaria avisada: `n` 0–1. */
export const Pta: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-326 -110 L-180 -180 L-34 -110 Z" fill="#59606E" /><rect x={-300} y={-110} width={240} height={296} fill="#C9CDD4" /><rect x={-262} y={-70} width={164} height={130} rx={10} fill="#F4F4F2" /><circle cx={-180} cy={-10} r={34} fill={DS.apoio.pele[0]} strokeWidth={9} /><path d="M-222 60 Q-218 26 -180 26 Q-142 26 -138 60 Z" fill="#59606E" strokeWidth={9} /><g opacity={n > 0 ? 1 : 0.4}><path d="M10 -120 H316 Q336 -120 336 -100 V60 Q336 80 316 80 H80 L20 120 L36 80 H10 Q-10 80 -10 60 V-100 Q-10 -120 10 -120 Z" fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={163} y={-36} s={52} cor={INK}>placa do</Tx><Tx x={163} y={34} s={52} cor={INK}>carro</Tx></g></g>;
/** Anúncio sem a renda: `n` 0–2. */
export const Anp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-190} width={600} height={380} rx={24} fill="#F4F4F2" /><rect x={-264} y={-154} width={528} height={150} rx={14} fill="#8E9096" /><path d="M-120 -4 V-90 L-30 -136 L60 -90 V-4" fill="#C9CDD4" /><rect x={-264} y={34} width={528} height={112} rx={18} fill={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={110} s={60} cor={INK}>vaga dá renda</Tx>{n > 0 ? <><path d="M-286 156 L286 24" strokeWidth={32} /><path d="M-286 156 L286 24" stroke="#F4F4F2" strokeWidth={13} /></> : null}</g>;
/** Convenção primeiro, carro depois: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.45}><Cvc x={-336} y={-180} w={290} h={360} k={n > 0 ? A.hex : "#C9CDD4"} a="1º" sz={66} /><Tx x={-191} y={-20} s={44} cor={INK}>convenção</Tx><circle cx={-191} cy={82} r={56} fill={n > 0 ? A.hex : "#C9CDD4"} /><path d="M-217 82 l19 21 l34 -43" fill="none" strokeWidth={18} /></g><g opacity={n > 1 ? 1 : 0.4}><Cro x={170} y={60} s={1.08} k={n > 1 ? A.hex : "#C9CDD4"} /><rect x={90} y={92} width={160} height={88} rx={18} fill={n > 1 ? A.hex : "#C9CDD4"} /><Tx x={170} y={156} s={62} cor={INK}>2º</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_vazia - 1.0;
  const t3 = c.p_fora - 1.6;
  const t4 = c.v_dele - 0.6;
  const t5 = c.a_cliente - 0.5;
  const t6 = c.a_matricula - 1.9;
  const t7 = c.a_sindico - 2.0;
  const t8 = c.a_morador - 1.0;
  const t9 = c.a_escreva - 1.0;
  const t10 = c.a_portaria - 0.6;
  const t11 = c.a_autorizacao - 0.4;
  const t12 = c.d_renda - 0.95;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 multa", a: 0, b: t2, clima: "conflito", vin: 0.74, push: 0.015, hits: [c.h_alugou, c.h_multa], punch: [{ at: c.h_alugou, s: 1.0 }, { at: c.h_multa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mlt n={(t > 0.05 ? 1 : 0) + (t > c.h_multa - 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="A VAGA ERA DELE" cor="red" size={76} />,
    },
    {
      id: "2 vazia", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_vazia, c.t_dinheiro], punch: [{ at: c.t_vazia, s: 1.0 }, { at: c.t_dinheiro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vzg n={(t > c.t_vazia - 0.4 ? 1 : 0) + (t > c.t_dinheiro + 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="RENDA FÁCIL?" size={86} />,
    },
    {
      id: "3 fora", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_fora, c.p_convencao], punch: [{ at: c.p_fora, s: 1.0 }, { at: c.p_convencao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><For n={(t > c.p_fora - 0.3 ? 1 : 0) + (t > c.p_convencao - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O QUE A LEI PEDE" cor="red" size={74} />,
    },
    {
      id: "4 portao", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_dele, c.v_portao], punch: [{ at: c.v_dele, s: 1.0 }, { at: c.v_portao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ptl n={(t > c.v_dele - 0.35 ? 1 : 0) + (t > c.v_portao - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="DOIS DONOS" size={86} />,
    },
    {
      id: "5 pergunta", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_cliente + 0.6], punch: [{ at: c.a_cliente + 0.6, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t5 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>E essa vaga</Tx><Tx y={80} s={98}>que sobra?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ANTES DA RENDA" cor="green" size={78} />,
    },
    {
      id: "6 tipo", a: t6, b: t7, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_matricula], punch: [{ at: c.a_matricula, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tip n={(t > c.a_matricula - 0.5 ? 1 : 0) + (t > c.a_matricula + 0.65 ? 1 : 0) + (t > c.a_matricula + 1.75 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="QUE VAGA É ESSA?" size={74} />,
    },
    {
      id: "7 convencao", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_sindico], punch: [{ at: c.a_sindico, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pgn n={t > c.a_sindico - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PEÇA A PÁGINA" cor="green" size={82} />,
    },
    {
      id: "8 morador", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_morador], punch: [{ at: c.a_morador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mrd n={t > c.a_morador - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="QUEM MORA LÁ?" cor="green" size={82} />,
    },
    {
      id: "9 combinado", a: t9, b: t10, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_escreva], punch: [{ at: c.a_escreva, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cmb n={1 + Math.floor(3.9 * prog(t, c.a_escreva, 2.0, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="TUDO NO PAPEL" cor="green" size={82} />,
    },
    {
      id: "10 portaria", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_portaria], punch: [{ at: c.a_portaria, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pta n={t > c.a_portaria - 0.35 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="AVISE LÁ EMBAIXO" size={72} />,
    },
    {
      id: "11 anuncio", a: t11, b: t12, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_autorizacao], punch: [{ at: c.a_autorizacao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Anp n={t > c.a_autorizacao + 0.8 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="NÃO PROMETA" cor="red" size={84} />,
    },
    {
      id: "12 ordem", a: t12, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_renda, c.d_carro], punch: [{ at: c.d_renda, s: 1.0 }, { at: c.d_carro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_renda - 0.3 ? 1 : 0) + (t > c.d_carro - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="A ORDEM CERTA" cor="green" size={80} />,
    },
  ];
};

export const Planos: React.FC<{ t: number; shots: Shot[] }> = ({ t, shots }) => {
  const s = shots.find((q) => t >= q.a && t < q.b);
  if (!s) return null;
  return (
    <>
      <Raios t={t} clima={s.clima} vin={s.vin} />
      <CamCartoon t={t} t0={s.a} push={s.push} punch={s.punch} hits={s.hits}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>{s.svg?.(t)}</svg>
        {s.html?.(t)}
      </CamCartoon>
      {s.selo?.(t)}
      {s.flash !== undefined ? <Flash t={t} at={s.flash} /> : null}
    </>
  );
};
