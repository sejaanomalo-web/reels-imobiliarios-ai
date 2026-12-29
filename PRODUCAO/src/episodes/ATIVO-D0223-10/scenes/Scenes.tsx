import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { ease, prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0223-10 — "A porta bateu" (grade 23/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A porta bate com a chave dentro → bolsa e celular → seis desculpas → a história sem final → plano, passeio e três hábitos → o que você fez depois.
 * Situação e personagens fictícios.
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
const CLI = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
/** Corte do corredor: `b` 0–1 porta bate, `k` chave acesa, `bo` bolsa acesa, `em` empurrão em x. */
export const Pta: React.FC<{ b: number; k: number; bo?: number; em?: number }> = ({ b, k, bo = 0, em = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-210} width={400} height={420} rx={20} fill="#3A4A60" /><rect x={55} y={-210} width={290} height={420} rx={20} fill="#59606E" /><Tx x={-150} y={-146} s={48} cor="#F4F4F2">dentro</Tx><Tx x={212} y={-146} s={48} cor="#F4F4F2">fora</Tx><path d="M-320 70 H-70 V196 H-320 Z" fill="#8E9096" /><path d="M-334 70 H-56" strokeWidth={18} /><g transform="translate(-246 8)"><circle r={34} fill={k > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={10} /><circle cx={-8} r={9} fill={INK} strokeWidth={0} /><path d="M32 -10 H104 V32 H80 V12 H34 Z" fill={k > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={10} /></g>{bo > 0.02 ? <g transform={`translate(-22 150) scale(${bo})`}><path d="M-34 -40 Q-34 -92 0 -92 Q34 -92 34 -40" fill="none" strokeWidth={11} /><path d="M-52 -42 H52 L62 46 H-62 Z" fill="#F4F4F2" /><rect x={-20} y={-24} width={40} height={52} rx={8} fill={DS.cor.alerta.hex} strokeWidth={8} /></g> : null}<g transform={`translate(${55 + em} 0)`}>{b > 0.5 ? <><rect x={-20} y={-110} width={40} height={318} fill="#F4F4F2" /><circle cx={32} cy={60} r={11} fill={INK} strokeWidth={6} /></> : <path d="M-18 -110 L96 -84 V182 L-18 208 Z" fill="#F4F4F2" />}</g>{b > 0.5 && em === 0 ? <path d="M108 -70 l44 -30 M112 0 h54 M108 70 l44 30" fill="none" strokeWidth={13} stroke={DS.cor.alerta.hex} /> : null}</g>;
/** Bolsos vazios: `p` 0–1. */
export const Bso: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[-170, 170].map((x) => <g key={x} transform={`translate(${x} 0)`}><path d="M-130 -170 H130 V60 Q130 170 0 170 Q-130 170 -130 60 Z" fill="#3A4A60" /><path d="M-130 -110 H130" fill="none" strokeWidth={10} /><g transform={`translate(0 ${-60 * p})`} opacity={p}><path d="M-86 -110 Q-96 40 0 40 Q96 40 86 -110 Z" fill="#F4F4F2" /><Tx y={-16} s={54} cor={INK}>nada</Tx></g></g>)}</g>;
/** Contador de desculpas: `n` 0–6. */
export const Dsc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-200} width={660} height={400} rx={36} fill="#F4F4F2" /><Tx y={20} s={210} cor={DS.cor.alerta.fundo}>{`${Math.max(1, Math.min(6, Math.round(n)))}×`}</Tx><Tx y={142} s={78} cor={INK}>desculpa!</Tx></g>;
/** Relógio de espera: `p` voltas. */
export const Rlg: React.FC<{ p: number; bom?: boolean }> = ({ p, bom = false }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><circle r={196} fill={bom ? A.hex : "#F4F4F2"} />{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => <path key={i} d="M0 -166 V-142" transform={`rotate(${i * 30})`} strokeWidth={12} />)}<path d="M0 0 V-120" transform={`rotate(${p * 360})`} strokeWidth={15} /><path d="M0 0 V-76" transform={`rotate(${40 + p * 30})`} strokeWidth={18} /><circle r={14} fill={INK} strokeWidth={0} /></g>;
/** A história contada no jantar: `f` 0–1 cartão do final aceso; `bom` final escrito. */
export const Jnt: React.FC<{ f: number; bom?: boolean }> = ({ f, bom = false }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-330 60 H330" strokeWidth={22} stroke="#C9CDD4" /><path d="M-290 72 V200 M290 72 V200" strokeWidth={18} stroke="#C9CDD4" />{[-240, -80, 80, 240].map((x, i) => <g key={x} transform={`translate(${x} 0)`}><path d="M-58 48 Q-54 -26 0 -26 Q54 -26 58 48 Z" fill={i === 1 ? "#F4F4F2" : "#8E9096"} strokeWidth={10} /><circle cy={-66} r={44} fill={DS.apoio.pele[i % 2]} strokeWidth={10} /><path d={i === 1 ? "M-14 -52 Q0 -34 14 -52" : "M-10 -50 H10"} fill="none" strokeWidth={7} /><circle cx={-14} cy={-74} r={5} fill={INK} strokeWidth={0} /><circle cx={14} cy={-74} r={5} fill={INK} strokeWidth={0} /></g>)}<g transform={`translate(0 138) scale(${0.85 + 0.15 * f})`} opacity={0.3 + 0.7 * f}><rect x={-215} y={-52} width={430} height={104} rx={24} fill={bom ? A.hex : "#F4F4F2"} /><Tx y={20} s={58} cor={bom ? DS.cor.acento.ink : INK}>{bom ? "final: bom" : "final: ?"}</Tx></g></g>;
/** Passeio: `n` 0–3 paradas acesas. */
export const Pas: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["garagem", "salão", "padaria"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-236 + i * 236} 0)`}><rect x={-110} y={-180} width={220} height={360} rx={28} fill={on ? A.hex : "#59606E"} /><g transform="translate(0 -40)" fill={on ? "#F4F4F2" : "#8E9096"} strokeWidth={10}>{i === 0 ? <><path d="M-78 50 V4 L-54 -8 L-34 -56 H34 L54 -8 L78 4 V50 Z" /><circle cx={-44} cy={54} r={20} /><circle cx={44} cy={54} r={20} /></> : i === 1 ? <><path d="M-74 -10 H74" strokeWidth={16} /><path d="M-54 -4 V72 M54 -4 V72" /><path d="M0 -94 L30 -26 H-30 Z" /></> : <><path d="M-76 60 V-20 H76 V60 Z" /><path d="M-88 -20 L-70 -80 H70 L88 -20 Z M-30 -78 L-38 -22 M30 -78 L38 -22" /><path d="M-22 60 V12 H22 V60" /></>}</g><Tx y={134} s={42} cor={on ? DS.cor.acento.ink : "#F4F4F2"}>{x}</Tx></g>; })}</g>;
/** Os três hábitos: `n` 0–3. */
export const Hab: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["bolso", "calço", "cópia"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-236 + i * 236} 0)`}><rect x={-110} y={-180} width={220} height={360} rx={28} fill={on ? A.hex : "#59606E"} /><g transform="translate(0 -40)" fill={on ? "#F4F4F2" : "#8E9096"} strokeWidth={10}>{i === 0 ? <><path d="M-66 -70 H66 V24 Q66 76 0 76 Q-66 76 -66 24 Z" /><path d="M-66 -38 H66" fill="none" /></> : i === 1 ? <><path d="M-22 -92 H26 V50 H-22 Z" /><path d="M30 74 H-86 L30 34 Z" /></> : <>{[-34, 34].map((k) => <g key={k} transform={`translate(${k} -30)`}><circle r={26} /><path d="M0 28 V104 M0 74 H20 M0 100 H20" fill="none" strokeWidth={12} /></g>)}</>}</g><Tx y={134} s={56} cor={on ? DS.cor.acento.ink : "#F4F4F2"}>{x}</Tx></g>; })}</g>;
/** Chave guardada: `p` 0–1 desce da bancada (riscada) para o bolso. */
export const Grd: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-330 40 H-60" strokeWidth={22} stroke="#8E9096" /><path d="M-290 54 V190 M-100 54 V190" strokeWidth={16} stroke="#8E9096" /><Tx x={-195} y={-96} s={50} cor="#F4F4F2">bancada</Tx><path d="M60 -150 H320 V80 Q320 190 190 190 Q60 190 60 80 Z" fill="#3A4A60" /><Tx x={190} y={120} s={54} cor="#F4F4F2">bolso</Tx><g transform={`translate(${-215 + 385 * p} ${-10 - 230 * p * (1 - p)})`}><circle r={34} fill={A.hex} strokeWidth={10} /><circle cx={-8} r={9} fill={INK} strokeWidth={0} /><path d="M32 -10 H104 V32 H80 V12 H34 Z" fill={A.hex} strokeWidth={10} /></g>{p > 0.6 ? <path d="M-290 -40 L-110 120 M-110 -40 L-290 120" stroke={DS.cor.alerta.hex} strokeWidth={20} opacity={(p - 0.6) / 0.4} /> : null}</g>;
/** Porta com calço: `p` 0–1 calço entra. */
export const Clc: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-210} width={690} height={420} rx={30} fill="#59606E" /><path d="M-345 160 H345" strokeWidth={14} /><path d="M-130 -170 L70 -140 V156 H-130 Z" fill="#F4F4F2" /><circle cx={34} cy={10} r={15} fill={INK} strokeWidth={0} /><g transform={`translate(${200 * (1 - p)} 0)`}><path d="M230 156 H20 L230 92 Z" fill={A.hex} /></g><Tx x={222} y={40} s={56} cor="#F4F4F2">calço</Tx></g>;
/** Anotação de quem tem a cópia: `n` 0–2 linhas. */
export const Ano: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-200} width={660} height={400} rx={32} fill="#F4F4F2" /><Tx y={-110} s={64} cor={INK}>quem tem cópia</Tx>{["portaria", "dona do imóvel"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-4 + i * 122})`}><rect x={-296} y={-50} width={592} height={104} rx={24} fill={on ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={20} s={58} cor={on ? DS.cor.acento.ink : "#59606E"}>{x}</Tx></g>; })}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_bolsa - 1.0;
  const t3 = c.p_empurra - 0.9;
  const t4 = c.p_bolso - 0.9;
  const t5 = c.p_desculpa - 0.5;
  const t6 = c.p_minuto - 0.8;
  const t7 = c.v_familia - 1.8;
  const t8 = c.a_plano - 1.3;
  const t9 = c.a_desca - 0.6;
  const t10 = c.a_calma - 1.3;
  const t11 = c.a_habitos - 1.6;
  const t12 = c.a_bancada - 1.6;
  const t13 = c.a_calco - 1.0;
  const t14 = c.a_anote - 0.8;
  const t15 = c.d_acidente - 0.5;
  const t16 = c.d_depois - 1.7;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a porta bate", a: 0, b: t2, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_porta, c.h_chave], punch: [{ at: c.h_porta, s: 1.02 }, { at: c.h_chave, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pta b={t > c.h_porta + 0.25 ? 1 : 0} k={t > c.h_chave - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="A PORTA BATEU" cor="red" size={72} />,
      flash: c.h_porta + 0.2,
    },
    {
      id: "2 a bolsa também", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_bolsa, c.t_celular], punch: [{ at: c.t_bolsa, s: 1.02 }, { at: c.t_celular, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pta b={1} k={1} bo={prog(t, c.t_bolsa - 0.3, 0.3, ease.out)} em={0.01} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="E A BOLSA DELA" cor="red" size={70} />,
    },
    {
      id: "3 empurra", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_empurra], punch: [{ at: c.p_empurra, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pta b={1} k={0} bo={1} em={-9 * Math.max(0, Math.sin((t - t3) * 16))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NÃO ABRE" cor="red" size={78} />,
    },
    {
      id: "4 bolso vazio", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_bolso], punch: [{ at: c.p_bolso, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Bso p={prog(t, c.p_bolso - 0.3, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="DE NOVO?" cor="red" size={80} />,
    },
    {
      id: "5 seis desculpas", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_desculpa], punch: [{ at: c.p_desculpa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 648)"><Dsc n={1 + 5 * prog(t, c.p_desculpa - 0.3, 0.8, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="PEDE DESCULPA" cor="red" size={70} />,
    },
    {
      id: "6 o minuto comprido", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_minuto], punch: [{ at: c.p_minuto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 662)"><Rlg p={0.18 * (t - t6)} /></g><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="O MINUTO NÃO PASSA" size={60} />,
    },
    {
      id: "7 a história no jantar", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_familia, c.v_final], punch: [{ at: c.v_familia, s: 1.02 }, { at: c.v_final, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Jnt f={prog(t, c.v_final - 0.3, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ELA VAI CONTAR" size={70} />,
    },
    {
      id: "8 o plano", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_plano, c.a_copia, c.a_vinte], punch: [{ at: c.a_plano, s: 1.0 }, { at: c.a_copia, s: 1.0 }, { at: c.a_vinte, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Busco a cópia.</Tx><Tx y={80} s={92}>20 minutos!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="FALE O PLANO" cor="green" size={74} />,
    },
    {
      id: "9 o passeio", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_garagem, c.a_padaria], punch: [{ at: c.a_garagem, s: 1.02 }, { at: c.a_padaria, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Pas n={(t > c.a_garagem - 0.2 ? 1 : 0) + (t > c.a_padaria - 0.75 ? 1 : 0) + (t > c.a_padaria - 0.15 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ENQUANTO ESPERA" cor="green" size={66} />,
    },
    {
      id: "10 com calma", a: t10, b: t11, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.a_calma], punch: [{ at: c.a_calma, s: 1.05 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Pop t={t} at={t10} x={540} y={610}><g transform="scale(0.98)"><Cartao k="COM CALMA" on={true} s={100} /></g></Pop><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NINGUÉM VÊ ISSO" cor="green" size={68} />,
    },
    {
      id: "11 três hábitos", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_habitos], punch: [{ at: c.a_habitos, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Hab n={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="TRÊS HÁBITOS" size={74} />,
    },
    {
      id: "12 a chave no bolso", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_bancada], punch: [{ at: c.a_bancada, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Grd p={prog(t, c.a_bancada - 1.1, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="1. COM VOCÊ" cor="green" size={76} />,
    },
    {
      id: "13 o calço", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_calco], punch: [{ at: c.a_calco, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Clc p={prog(t, c.a_calco - 0.5, 0.4, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="2. NA PORTA" cor="green" size={76} />,
    },
    {
      id: "14 a cópia", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_anote], punch: [{ at: c.a_anote, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Ano n={2 * prog(t, c.a_anote - 0.3, 1.0, ease.linear) + 0.01} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="3. ANTES DE SAIR" cor="green" size={70} />,
    },
    {
      id: "15 acontece", a: t15, b: t16, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.d_acidente], punch: [{ at: c.d_acidente, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pta b={1} k={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="ACONTECE" size={78} />,
    },
    {
      id: "16 o final", a: t16, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_depois], punch: [{ at: c.d_depois, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Jnt f={prog(t, t16 + 0.3, 0.3)} bom /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="O QUE FICA" cor="green" size={76} />,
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
