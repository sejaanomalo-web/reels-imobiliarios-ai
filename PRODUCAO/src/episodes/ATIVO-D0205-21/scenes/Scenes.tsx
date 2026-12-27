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
 * ATIVO-D0205-21 — "Não poste a foto da chave" (grade 05/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * A foto da venda → chaves copiadas por foto, uma a 60 m (estudo de 2008) → os dentes são a senha → três poses → posso postar?
 * Alerta de prevenção; pessoas e chaves ilustrativas. Fontes na Parte A.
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
/** Chave deitada (centro em 0, ~480 de largura). */
const Chv: React.FC<{ cor?: string; sem?: boolean }> = ({ cor = "#C9CDD4", sem = false }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><path d={sem ? "M-125 -36 H236 L270 0 L236 34 H-125 Z" : "M-125 -36 H236 L270 0 L236 30 H200 L180 66 L150 30 L122 86 L92 30 L68 54 L42 30 L16 96 L-14 30 H-125 Z"} fill={cor} /><circle cx={-200} cy={0} r={92} fill={cor} /><circle cx={-226} cy={0} r={28} fill="#22252C" /></g>;
/** Quadro com a chave grande (740 × 430); `senha` acende os números, `copia` traz a segunda chave. */
export const Dentes: React.FC<{ senha?: number; copia?: number; lupa?: number }> = ({ senha = 0, copia = 0, lupa = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#3A4A60" /><g transform={`translate(${copia > 0.02 ? -20 : 0} ${copia > 0.02 ? -100 : -60}) scale(${copia > 0.02 ? 1 : 1.25})`}><Chv /></g>{copia > 0.02 ? <g transform={`translate(${20 + 300 * (1 - copia)} 96)`} opacity={copia}><Chv cor={DS.cor.alerta.fundo} /></g> : null}{["4", "7", "2", "9"].map((d, i) => { const k = Math.max(0, Math.min(1, senha - i)); return k < 0.02 ? null : <g key={d} transform={`translate(${-120 + i * 118} 138) scale(${k})`}><rect x={-46} y={-52} width={92} height={104} rx={16} fill={DS.cor.alerta.fundo} strokeWidth={10} /><Tx y={29} s={82} cor="#F4F4F2">{d}</Tx></g>; })}{lupa > 0.02 ? <g transform={`translate(${150 - 40 * lupa} 0)`}><path d="M92 92 L176 176" stroke={INK} strokeWidth={44} strokeLinecap="round" /><path d="M96 96 L170 170" stroke="#F4F4F2" strokeWidth={20} strokeLinecap="round" /><circle r={116} fill="none" stroke={INK} strokeWidth={34} /><circle r={116} fill="none" stroke="#F4F4F2" strokeWidth={14} /></g> : null}</g>;
/** A publicação (740 × 430): foto do cliente à esquerda e a mão com a chave; `pose` 0 chave à mostra, 1 mão fechada, 2 chaveiro na frente, 3 chave de papelão. */
export const Post: React.FC<{ pose?: number; tags?: number; x?: number; curte?: number }> = ({ pose = 0, tags = 0, x = 0, curte = 0 }) => { const pele = DS.apoio.pele[1]; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#F4F4F2" /><rect x={-338} y={-184} width={676} height={368} rx={14} fill="#59606E" /><path d="M-300 184 V120 Q-296 56 -190 52 Q-84 56 -80 120 V184 Z" fill="#6E7480" /><circle cx={-190} cy={-32} r={84} fill={pele} /><path d="M-272 -50 Q-268 -128 -190 -126 Q-112 -128 -108 -50 Q-150 -84 -190 -82 Q-232 -84 -272 -50 Z" fill="#3A2A22" strokeWidth={9} /><circle cx={-220} cy={-32} r={9} fill={INK} strokeWidth={0} /><circle cx={-160} cy={-32} r={9} fill={INK} strokeWidth={0} /><path d="M-228 2 Q-190 44 -152 2 Z" fill="#F4F4F2" strokeWidth={8} />
  {pose === 0 ? <g transform="translate(150 -30) scale(0.72)"><Chv /></g> : null}{pose === 0 ? <circle cx={8} cy={-8} r={40} fill={pele} /> : null}
  {pose === 1 ? <g><path d="M-84 150 L70 60 L110 116 L-60 184 Z" fill="#6E7480" /><rect x={74} y={-66} width={150} height={150} rx={52} fill={pele} />{[-28, 6, 40].map((y) => <path key={y} d={`M124 ${y} H216`} strokeWidth={9} />)}<circle cx={148} cy={-86} r={26} fill="none" stroke="#C9CDD4" strokeWidth={14} /></g> : null}
  {pose === 2 ? <g><g transform="translate(150 -36) scale(0.72)"><Chv /></g><rect x={62} y={-88} width={240} height={150} rx={26} fill={A.hex} /><path d="M182 -64 L118 -12 H138 V38 H226 V-12 H246 Z" fill={DS.cor.acento.ink} strokeWidth={0} /><circle cx={8} cy={-8} r={40} fill={pele} /></g> : null}
  {pose === 3 ? <g><g transform="translate(112 -30) scale(0.86)"><Chv cor="#CDB56A" sem /></g><circle cx={-24} cy={26} r={38} fill={pele} /><circle cx={250} cy={34} r={38} fill={pele} /></g> : null}
  {["Ana, 34", "Ed. Ipê", "Centro"].map((n, i) => { const k = Math.max(0, Math.min(1, tags - i)); return k < 0.02 ? null : <g key={n} transform={`translate(${[-206, 48, 236][i]} ${[126, 138, -116][i]}) scale(${k}) rotate(${i % 2 ? 3 : -4})`}><rect x={-108} y={-40} width={216} height={80} rx={16} fill={DS.cor.alerta.fundo} strokeWidth={9} /><Tx y={18} s={50} cor="#F4F4F2">{n}</Tx></g>; })}
  {curte > 0.02 ? <g transform={`translate(276 124) scale(${curte})`}><path d="M0 40 L-46 -4 A26 26 0 0 1 0 -34 A26 26 0 0 1 46 -4 Z" fill={DS.cor.alerta.fundo} /></g> : null}
  {x > 0.02 ? <path d="M-250 -150 L250 150 M250 -150 L-250 150" stroke={DS.cor.alerta.fundo} strokeWidth={46} opacity={x} /> : null}</g>; };
/** Do telhado até a mesa (740 × 430): uma chave fotografada a 60 m. */
export const Longe: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#3A4A60" /><path d="M-364 160 H364 V209 H-364 Z" fill="#8E9096" strokeWidth={0} /><rect x={-340} y={-90} width={190} height={250} fill="#6E7480" />{[0, 1, 2, 3].map((i) => <rect key={i} x={-314 + (i % 2) * 84} y={-56 + Math.floor(i / 2) * 90} width={52} height={54} fill="#C9CDD4" strokeWidth={8} />)}<rect x={-246} y={-156} width={98} height={62} rx={10} fill="#22252C" /><path d="M-148 -148 H-104 V-102 H-148 Z" fill="#C9CDD4" strokeWidth={9} /><path d="M206 160 V96 M150 92 H262" strokeWidth={16} /><g transform="translate(212 64) scale(0.24)"><Chv cor="#F4F4F2" /></g><path d={`M-90 -118 L${-90 + 268 * p} ${-118 + 160 * p}`} stroke={DS.cor.alerta.fundo} strokeWidth={13} strokeDasharray="28 20" />{p > 0.95 ? <g><rect x={10} y={-190} width={300} height={122} rx={20} fill="#F4F4F2" /><Tx x={160} y={-94} s={100} cor={INK}>60 m</Tx></g> : null}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_chave - 0.4;
  const t3 = c.t_venda - 0.25;
  const t4 = c.t_segura - 0.95;
  const t5 = c.t_posta - 0.6;
  const t6 = c.p_2008 - 0.9;
  const t7 = c.p_copiaram - 0.75;
  const t8 = c.p_sessenta - 1.9;
  const t9 = c.v_dentes - 0.5;
  const t10 = c.v_senha - 0.55;
  const t11 = c.v_nome - 1.0;
  const t12 = c.a_continua - 0.7;
  const t13 = c.a_fechada - 0.5;
  const t14 = c.a_chaveiro - 0.6;
  const t15 = c.a_papelao - 1.0;
  const t16 = c.a_posso - 1.5;
  const t17 = c.d_sorriso - 0.75;
  const t18 = c.d_dentes - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 não poste", a: 0, b: t2, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_poste], punch: [{ at: c.h_poste, s: 1.07 }],
      svg: (t) => (<><g transform="translate(540 630)"><Post x={prog(t, c.h_poste - 0.25, 0.12)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NÃO POSTE ISTO" cor="red" size={62} />,
      flash: c.h_poste - 0.2,
    },
    {
      id: "2 a chave", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_chave], punch: [{ at: c.h_chave, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Dentes /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="A FOTO DA CHAVE" cor="red" size={60} />,
    },
    {
      id: "3 venda fechada", a: t3, b: t4, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_venda], punch: [{ at: c.t_venda, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><g transform="scale(0.98)"><Cartao k="VENDA FECHADA" on={true} s={82} /></g></Pop><Personagem t={t} x={330} y={FLOOR} s={0.96} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={160} /><Personagem t={t} x={760} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={160} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="TODO MUNDO FELIZ" cor="green" size={58} />,
    },
    {
      id: "4 segura a chave", a: t4, b: t5, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_segura], punch: [{ at: c.t_segura, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Post /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="OLHA A FOTO!" cor="green" size={62} />,
    },
    {
      id: "5 posta", a: t5, b: t6, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_posta, c.t_linda], punch: [{ at: c.t_posta, s: 1.03 }, { at: c.t_linda, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 630)"><Post curte={prog(t, c.t_posta - 0.2, 0.15, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="FICOU LINDA" cor="green" size={62} />,
    },
    {
      id: "6 2008", a: t6, b: t7, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.p_2008], punch: [{ at: c.p_2008, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><g transform="scale(0.98)"><Cartao k="2008" on={false} s={220} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NA CALIFÓRNIA" size={62} />,
    },
    {
      id: "7 copiaram", a: t7, b: t8, clima: "evento", vin: 0.8, push: 0.015, hits: [c.p_copiaram], punch: [{ at: c.p_copiaram, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Dentes copia={prog(t, c.p_copiaram - 0.2, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="COPIARAM POR FOTO" cor="red" size={58} />,
    },
    {
      id: "8 sessenta metros", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_sessenta], punch: [{ at: c.p_sessenta, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Longe p={prog(t, c.p_sessenta - 1.1, 0.95, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="DE LONGE" cor="red" size={66} />,
    },
    {
      id: "9 os dentes", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_dentes], punch: [{ at: c.v_dentes, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Dentes lupa={prog(t, t9, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="OS DENTES…" size={64} />,
    },
    {
      id: "10 a senha", a: t10, b: t11, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_senha], punch: [{ at: c.v_senha, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Dentes senha={4 * prog(t, c.v_senha - 0.35, 0.6, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="SÃO A SENHA" cor="red" size={64} />,
    },
    {
      id: "11 nome, prédio, bairro", a: t11, b: t12, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_nome, c.v_bairro], punch: [{ at: c.v_nome, s: 1.02 }, { at: c.v_bairro, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 630)"><Post tags={prog(t, c.v_nome - 0.2, 0.12) + prog(t, (c.v_nome + c.v_bairro) / 2 - 0.2, 0.12) + prog(t, c.v_bairro - 0.2, 0.12)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="E AINDA CONTOU ONDE" cor="red" size={56} />,
    },
    {
      id: "12 mude a pose", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_continua, c.a_pose], punch: [{ at: c.a_continua, s: 1.05 }, { at: c.a_pose, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><g transform="scale(0.98)"><Cartao k="MUDE A POSE" on={true} s={98} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="A FOTO CONTINUA" cor="green" size={60} />,
    },
    {
      id: "13 mão fechada", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_fechada], punch: [{ at: c.a_fechada, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Post pose={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="1. MÃO FECHADA" cor="green" size={60} />,
    },
    {
      id: "14 chaveiro", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_chaveiro], punch: [{ at: c.a_chaveiro, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Post pose={2} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={140} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="2. CHAVEIRO NA FRENTE" cor="green" size={52} />,
    },
    {
      id: "15 papelão", a: t15, b: t16, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_papelao], punch: [{ at: c.a_papelao, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Post pose={3} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="3. CHAVE DE PAPELÃO" cor="green" size={54} />,
    },
    {
      id: "16 posso", a: t16, b: t17, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_posso], punch: [{ at: c.a_posso, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t16} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={34} s={104}>Posso postar?</Tx></Balao></Pop><Personagem t={t} x={330} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} fala braco={140} /><Personagem t={t} x={760} y={FLOOR} s={0.96} v={CLI} seed={2} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="E PERGUNTE ANTES" cor="green" size={58} />,
    },
    {
      id: "17 sorriso", a: t17, b: t18, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_sorriso], punch: [{ at: c.d_sorriso, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Post pose={1} curte={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={160} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="MOSTRE O SORRISO" cor="green" size={60} />,
    },
    {
      id: "18 esconda os dentes", a: t18, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_dentes], punch: [{ at: c.d_dentes, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 630)"><Post pose={2} curte={1} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={160} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="ESCONDA OS DENTES" cor="green" size={58} />,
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
