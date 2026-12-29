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
 * ATIVO-D0221-21 — "Dê zoom na foto antes de publicar" (grade 21/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Dê zoom → envelope com nome → uniforme e horário → a rotina publicada → mesa, estante, geladeira → cortar e guardar → a família não está à venda.
 * Família, nome e horários fictícios.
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
/** Foto da sala: `z` zoom sobre (`x`,`y`), `l` 0–1 limpa de papéis e retrato, `no` 0–1 nome do envelope. */
export const Sal: React.FC<{ z?: number; x?: number; y?: number; l?: number; no?: number }> = ({ z = 1, x = 0, y = 0, l = 0, no = 1 }) => { const k = z > 1 ? Math.min(1, (z - 1) / 2) : 0; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><clipPath id="sal21"><rect x={-345} y={-210} width={690} height={420} rx={26} /></clipPath><g clipPath="url(#sal21)"><g transform={`translate(${-x * z * k} ${-y * z * k}) scale(${z})`}><rect x={-360} y={-225} width={720} height={450} fill="#3A4A60" /><rect x={-360} y={104} width={720} height={130} fill="#59606E" strokeWidth={8} /><rect x={-318} y={-166} width={180} height={150} fill="#C9CDD4" strokeWidth={9} /><path d="M-228 -166 V-16 M-318 -90 H-138" strokeWidth={7} /><path d="M-316 60 Q-316 26 -284 26 H-128 Q-96 26 -96 60 V130 H-316 Z" fill="#8E9096" strokeWidth={9} /><path d="M-300 90 H-112" strokeWidth={7} /><path d="M-80 -62 H128" strokeWidth={14} /><path d="M66 -68 V-128 H96 V-68 M104 -68 V-112 H122 V-68" fill="#59606E" strokeWidth={6} />{l < 0.98 ? <g opacity={1 - l} transform="translate(-10 -112)"><rect x={-50} y={-42} width={100} height={84} rx={6} fill="#F4F4F2" strokeWidth={7} />{[-20, 20].map((q) => <g key={q}><path d={`M${q - 17} 38 Q${q - 17} 4 ${q} 4 Q${q + 17} 4 ${q + 17} 38 Z`} fill={DS.cor.alerta.hex} strokeWidth={4} /><circle cx={q} cy={-10} r={13} fill={DS.apoio.pele[0]} strokeWidth={4} /><path d={`M${q - 13} -14 Q${q} -34 ${q + 13} -14`} fill={INK} strokeWidth={3} /></g>)}<g transform="scale(0.2)"><rect x={-190} y={96} width={180} height={62} rx={10} fill="#F4F4F2" strokeWidth={8} /><rect x={10} y={96} width={180} height={62} rx={10} fill="#F4F4F2" strokeWidth={8} /><Tx x={-100} y={144} s={48} cor={INK}>escola</Tx><Tx x={100} y={144} s={48} cor={INK}>escola</Tx></g></g> : null}<path d="M-60 118 V74 H150 V118" fill="none" strokeWidth={12} /><path d="M-76 70 H166" strokeWidth={16} />{l < 0.98 ? <g opacity={1 - l} transform="translate(44 40)"><rect x={-56} y={-34} width={112} height={56} rx={4} fill="#F4F4F2" strokeWidth={6} /><path d="M-56 -34 L0 -4 L56 -34" fill="none" strokeWidth={5} /><g transform="scale(0.25)" opacity={no}><Tx y={64} s={62} cor={INK}>Sr. Paulo</Tx></g></g> : null}<rect x={196} y={-150} width={130} height={286} rx={12} fill="#C9CDD4" strokeWidth={9} /><path d="M196 -46 H326 M214 -110 V-74 M214 -20 V40" strokeWidth={8} />{l < 0.98 ? <g opacity={1 - l} transform="translate(272 20)"><rect x={-38} y={-52} width={76} height={98} fill="#F4F4F2" strokeWidth={5} /><g transform="scale(0.25)"><Tx y={-120} s={62} cor={INK}>7h escola</Tx><Tx y={-20} s={62} cor={INK}>8h Rita</Tx><Tx y={80} s={62} cor={INK}>18h casa</Tx></g></g> : null}</g></g><rect x={-345} y={-210} width={690} height={420} rx={26} fill="none" stroke={z > 1.3 ? DS.cor.alerta.hex : "#F4F4F2"} strokeWidth={14} /></g>; };
/** Dois dedos abrindo a imagem: `p` 0–1. */
export const Ded: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[-1, 1].map((k) => <g key={k} transform={`translate(${k * (50 + 130 * p)} ${-k * (30 + 70 * p)})`}><circle r={62} fill={aa(0.35)} stroke={A.hex} strokeWidth={12} /><circle r={24} fill={A.hex} strokeWidth={9} /></g>)}<path d={`M-40 24 L${-50 - 80 * p} ${30 + 44 * p} M40 -24 L${50 + 80 * p} ${-30 - 44 * p}`} stroke={A.hex} strokeWidth={12} strokeDasharray="16 18" /></g>;
/** Botão publicar por baixo da foto: `p` 0–1. */
export const Pubb: React.FC<{ p: number }> = ({ p }) => p < 0.02 ? null : <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(0 130) scale(${0.8 + 0.2 * p})`} opacity={p}><rect x={-200} y={-52} width={400} height={104} rx={52} fill={A.hex} /><Tx y={22} s={64} cor={DS.cor.acento.ink}>publicar</Tx></g></g>;
/** A rotina exposta: `n` 0–3 linhas. */
export const Agd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-320} y={-210} width={640} height={420} rx={26} fill="#F4F4F2" /><path d="M-320 -110 V-184 Q-320 -210 -294 -210 H294 Q320 -210 320 -184 V-110 Z" fill={DS.cor.alerta.hex} /><Tx y={-138} s={66} cor={INK}>a família de Paulo</Tx>{["7h  crianças saem", "8h  Rita trabalha", "18h  todos em casa"].map((x, i) => { const q = Math.max(0, Math.min(1, n - i)); return <g key={x} opacity={q} transform={`translate(${-20 * (1 - q)} 0)`}><Tx y={-28 + i * 94} s={56} cor={INK}>{x}</Tx></g>; })}</g>;
/** Lista de anúncios: `n` 0–3. */
export const Anc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-210} width={690} height={420} rx={30} fill="#1B2433" />{[0, 1, 2].map((i) => { const on = n > i; return <g key={i} transform={`translate(${-222 + i * 222} 0)`}><rect x={-98} y={-170} width={196} height={340} rx={18} fill={on ? "#F4F4F2" : "#59606E"} strokeWidth={10} /><g transform="translate(0 -80) scale(0.25)"><rect x={-330} y={-270} width={660} height={500} fill="#3A4A60" strokeWidth={24} /><path d="M-230 160 V-30 L0 -190 L230 -30 V160 Z" fill="#C9CDD4" strokeWidth={26} /></g><path d="M-68 20 H68 M-68 62 H36" stroke={on ? "#8E9096" : "#3A4A60"} strokeWidth={16} /><circle cy={118} r={32} fill={on ? A.hex : "#8E9096"} strokeWidth={9} /><path d="M-12 118 H12 M0 106 V130" stroke={on ? DS.cor.acento.ink : INK} strokeWidth={9} /></g>; })}</g>;
/** Onde olhar: `n` 0–3 acesos. */
export const Tri: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["mesa", "estante", "geladeira"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-234 + i * 234} 0)`}><rect x={-108} y={-180} width={216} height={360} rx={28} fill={on ? A.hex : "#59606E"} /><g transform="translate(0 -40)" fill={on ? "#F4F4F2" : "#8E9096"}>{i === 0 ? <path d="M-74 -26 H74 V2 H56 V70 H36 V2 H-36 V70 H-56 V2 H-74 Z" strokeWidth={10} /> : i === 1 ? <path d="M-66 -86 H66 V74 H-66 Z M-66 -32 H66 M-66 22 H66 M-40 -32 V-66 M-16 -32 V-72 M20 22 V-10 M42 22 V-14" strokeWidth={10} /> : <path d="M-50 -92 H50 V78 H-50 Z M-50 -30 H50 M-30 -70 V-48 M-30 -10 V26" strokeWidth={10} />}</g><Tx y={130} s={38} cor={on ? DS.cor.acento.ink : "#F4F4F2"}>{x}</Tx></g>; })}</g>;
/** O que procurar: `n` 0–3. */
export const Ach: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["nome", "rosto", "horário"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-142 + i * 142})`}><rect x={-300} y={-60} width={600} height={120} rx={26} fill={on ? DS.cor.alerta.hex : "#59606E"} /><Tx y={26} s={76} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Recorte da foto: `p` 0–1 moldura fechando na parte limpa. */
export const Cor: React.FC<{ p: number }> = ({ p }) => { const a = -345 + 20 * p, w = 690 - 448 * p, y = -210 + 24 * p, h = 420 - 60 * p; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Sal no={0} /><path d={`M-345 -210 H345 V210 H-345 Z M${a} ${y} V${y + h} H${a + w} V${y} Z`} fill={INK} fillOpacity={0.72 * p} fillRule="evenodd" stroke="none" /><rect x={a} y={y} width={w} height={h} fill="none" stroke={A.hex} strokeWidth={16} /><g opacity={p}><rect x={0} y={-60} width={290} height={120} rx={24} fill={A.hex} /><Tx x={145} y={26} s={74} cor={DS.cor.acento.ink}>corte</Tx></g></g>; };
/** Caixa do dono: `n` 0–2 itens guardados. */
export const Cxa: React.FC<{ n: number }> = ({ n }) => { const k = (i: number) => Math.max(0, Math.min(1, n - i)); return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-240 -10 H240 V200 H-240 Z" fill="#59606E" /><g transform={`translate(-110 ${-130 + 130 * k(0)})`} opacity={k(0) > 0.98 ? 0 : 1}><rect x={-90} y={-70} width={180} height={116} rx={8} fill="#F4F4F2" /><path d="M-90 -70 L0 -6 L90 -70" fill="none" strokeWidth={9} /></g><g transform={`translate(116 ${-130 + 130 * k(1)})`} opacity={k(1) > 0.98 ? 0 : 1}><rect x={-76} y={-76} width={152} height={130} rx={8} fill="#F4F4F2" /><circle cx={-26} cy={-22} r={20} fill={DS.apoio.pele[0]} strokeWidth={7} /><circle cx={28} cy={-22} r={20} fill={DS.apoio.pele[0]} strokeWidth={7} /><path d="M-56 50 Q-56 6 -26 6 Q2 6 2 50 M4 50 Q4 6 28 6 Q56 6 56 50" fill={DS.cor.alerta.hex} strokeWidth={7} /></g><path d="M-270 -10 H270 L240 60 H-240 Z" fill="#8E9096" /><path d="M-240 60 H240 V200 H-240 Z" fill="#8E9096" /><Tx y={156} s={70} cor={INK}>guardar</Tx></g>; };
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_zoom - 0.6;
  const t3 = c.t_sala - 1.3;
  const t4 = c.t_envelope - 1.5;
  const t5 = c.p_estante - 0.45;
  const t6 = c.p_geladeira - 0.55;
  const t7 = c.v_mostrar - 1.3;
  const t8 = c.v_rotina - 1.05;
  const t9 = c.a_anuncios - 1.5;
  const t10 = c.a_tres - 1.5;
  const t11 = c.a_rosto - 0.7;
  const t12 = c.a_corte - 0.2;
  const t13 = c.a_peca - 1.0;
  const t14 = c.a_papeis - 0.85;
  const t15 = c.a_cinco - 0.25;
  const t16 = c.d_casa - 1.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a foto", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_foto], punch: [{ at: c.h_foto, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Sal /><Pubb p={prog(t, 0.1, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="VAI PUBLICAR?" size={72} />,
      flash: c.h_foto - 0.05,
    },
    {
      id: "2 dê zoom", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.h_zoom], punch: [{ at: c.h_zoom, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Sal z={1 + 0.35 * prog(t, c.h_zoom - 0.3, 0.6, ease.inOut)} /><Ded p={prog(t, c.h_zoom - 0.35, 0.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="DÊ ZOOM" cor="green" size={84} />,
    },
    {
      id: "3 de longe", a: t3, b: t4, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_sala], punch: [{ at: c.t_sala, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Sal /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="DE LONGE, BONITA" size={66} />,
    },
    {
      id: "4 o envelope", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_envelope, c.t_nome], punch: [{ at: c.t_envelope, s: 1.0 }, { at: c.t_nome, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 648)"><Sal z={1 + 2.2 * prog(t, c.t_envelope - 0.7, 0.6, ease.inOut)} x={44} y={34} no={prog(t, c.t_nome - 0.3, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NA MESA, UM NOME" cor="red" size={66} />,
    },
    {
      id: "5 o uniforme", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_estante, c.p_uniforme], punch: [{ at: c.p_estante, s: 1.02 }, { at: c.p_uniforme, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Sal z={1.6 + 2 * prog(t, c.p_uniforme - 1.0, 0.6, ease.inOut)} x={-10} y={-112} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NA ESTANTE, A ESCOLA" cor="red" size={60} />,
    },
    {
      id: "6 o horário", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_geladeira, c.p_horario], punch: [{ at: c.p_geladeira, s: 1.02 }, { at: c.p_horario, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Sal z={1.8 + 1.7 * prog(t, c.p_horario - 0.6, 0.5, ease.inOut)} x={272} y={18} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NA GELADEIRA, A HORA" cor="red" size={60} />,
    },
    {
      id: "7 queria mostrar", a: t7, b: t8, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_mostrar], punch: [{ at: c.v_mostrar, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Sal /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="VOCÊ QUERIA ISTO" size={66} />,
    },
    {
      id: "8 a rotina", a: t8, b: t9, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_rotina], punch: [{ at: c.v_rotina, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 668)"><Agd n={3 * prog(t, t8 + 0.1, 1.2, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="E PUBLICOU ISTO" cor="red" size={70} />,
    },
    {
      id: "9 abra os anúncios", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_anuncios], punch: [{ at: c.a_anuncios, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Anc n={3 * prog(t, c.a_anuncios - 0.7, 1.2, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ABRA OS SEUS" size={72} />,
    },
    {
      id: "10 três lugares", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_tres, c.a_mesa, c.a_estante, c.a_geladeira], punch: [{ at: c.a_tres, s: 1.0 }, { at: c.a_mesa, s: 1.0 }, { at: c.a_estante, s: 1.0 }, { at: c.a_geladeira, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tri n={(t > c.a_mesa - 0.2 ? 1 : 0) + (t > c.a_estante - 0.2 ? 1 : 0) + (t > c.a_geladeira - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ZOOM EM TRÊS LUGARES" cor="green" size={58} />,
    },
    {
      id: "11 o que procurar", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_rosto], punch: [{ at: c.a_rosto, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ach n={(t > c.a_rosto - 0.45 ? 1 : 0) + (t > c.a_rosto - 0.1 ? 1 : 0) + (t > c.a_rosto + 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ACHOU ALGUM?" size={72} />,
    },
    {
      id: "12 corte", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_corte], punch: [{ at: c.a_corte, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cor p={prog(t, c.a_corte + 0.05, 0.45, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="OU TIRE OUTRA" cor="green" size={70} />,
    },
    {
      id: "13 peça ao dono", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_peca], punch: [{ at: c.a_peca, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Pode guardar</Tx><Tx y={80} s={92}>umas coisas?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="ANTES DA PRÓXIMA" size={66} />,
    },
    {
      id: "14 papéis e retratos", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_papeis], punch: [{ at: c.a_papeis, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cxa n={prog(t, c.a_papeis - 0.2, 0.4, ease.in) + prog(t, c.a_papeis + 0.5, 0.4, ease.in)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="PAPÉIS E RETRATOS" cor="green" size={64} />,
    },
    {
      id: "15 cinco minutos", a: t15, b: t16, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_cinco], punch: [{ at: c.a_cinco, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t15} x={540} y={610}><g transform="scale(0.98)"><Cartao k="5 MINUTOS" on={true} s={110} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="E PRONTO" cor="green" size={80} />,
    },
    {
      id: "16 só a casa", a: t16, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_casa, c.d_familia], punch: [{ at: c.d_casa, s: 1.02 }, { at: c.d_familia, s: 1.02 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Sal l={prog(t, t16 + 0.15, 0.5)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="SÓ A CASA À VENDA" cor="green" size={64} />,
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
