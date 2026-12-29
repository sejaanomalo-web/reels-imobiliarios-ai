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
 * ATIVO-D0222-21 — "Pesquise o seu nome" (grade 22/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Pesquise → nome, corretor, cidade → telefone, foto e imobiliária velhos → ninguém avisa → janela anônima → corrija ou tire do ar → seu número → a cada 3 meses.
 * Busca, nome e números fictícios; sem marca de buscador.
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
/** Lupa. */
const Lpa: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = INK }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={cor} strokeWidth={13} strokeLinecap="round"><circle r={26} /><path d="M20 20 L44 44" /></g>;
/** Barra de busca: `n` letras de "seu nome", `f` 0–3 termos completos. */
export const Bus: React.FC<{ n: number; f?: number }> = ({ n, f = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-200} width={690} height={400} rx={36} fill="#3A4A60" /><rect x={-310} y={-150} width={620} height={136} rx={68} fill="#F4F4F2" /><Lpa x={-250} y={-90} />{n > 0.5 ? <Tx x={40} y={-60} s={66} cor={INK}>{"seu nome".slice(0, Math.floor(n))}</Tx> : null}{["seu nome", "corretor", "cidade"].map((x, i) => { const q = Math.max(0, Math.min(1, f - i)); return <g key={x} transform={`translate(${-212 + i * 212} 92)`} opacity={0.35 + 0.65 * q}><rect x={-100} y={-56} width={200} height={112} rx={26} fill={q > 0.5 ? A.hex : "#59606E"} strokeWidth={10} /><Tx y={13} s={37} cor={q > 0.5 ? DS.cor.acento.ink : "#F4F4F2"}>{x}</Tx></g>; })}</g>;
/** Resultados da busca: `n` 0–3 aparecem, `bom` corrigidos. */
export const Ress: React.FC<{ n: number; bom?: boolean }> = ({ n, bom = false }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-212} width={690} height={424} rx={34} fill="#1B2433" />{(bom ? ["telefone certo", "foto de hoje", "onde trabalho"] : ["telefone antigo", "foto antiga", "outra imobiliária"]).map((x, i) => { const q = Math.max(0, Math.min(1, n - i)); return q < 0.02 ? null : <g key={x} opacity={q} transform={`translate(${-24 * (1 - q)} ${-136 + i * 136})`}><rect x={-316} y={-58} width={632} height={116} rx={22} fill={bom ? A.hex : "#F4F4F2"} strokeWidth={9} /><Tx x={-34} y={18} s={52} cor={bom ? DS.cor.acento.ink : INK}>{x}</Tx><g transform="translate(262 0)"><circle r={36} fill={bom ? "#F4F4F2" : DS.cor.alerta.hex} strokeWidth={9} /><path d={bom ? "M-15 0 L-4 13 L17 -13" : "M-14 -14 L14 14 M14 -14 L-14 14"} fill="none" strokeWidth={10} /></g></g>; })}</g>;
/** Foto de dez anos atrás. */
export const Fot: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`rotate(${-4 * p})`}><rect x={-190} y={-212} width={380} height={424} rx={12} fill="#F4F4F2" /><rect x={-156} y={-178} width={312} height={278} fill="#59606E" strokeWidth={10} /><path d="M-108 -30 Q-140 -150 0 -164 Q140 -150 108 -30 Q96 6 70 -8 H-70 Q-96 6 -108 -30 Z" fill={INK} /><circle cy={-44} r={62} fill={DS.apoio.pele[0]} strokeWidth={10} /><path d="M-60 -66 Q0 -110 60 -66 Q30 -96 0 -92 Q-30 -96 -60 -66 Z" fill={INK} strokeWidth={6} /><rect x={-46} y={-54} width={40} height={26} rx={8} fill="#C9CDD4" strokeWidth={7} /><rect x={6} y={-54} width={40} height={26} rx={8} fill="#C9CDD4" strokeWidth={7} /><path d="M-18 -8 Q0 6 18 -8" fill="none" strokeWidth={7} /><path d="M-100 98 Q-92 22 0 22 Q92 22 100 98 Z" fill="#8E9096" strokeWidth={10} /><Tx y={168} s={46} cor={INK}>10 anos atrás</Tx></g></g>;
/** Placa da imobiliária anterior: `x` 0–1 riscada. */
export const Plc: React.FC<{ x: number }> = ({ x }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-200 60 V200 M200 60 V200" strokeWidth={26} stroke="#59606E" /><rect x={-330} y={-190} width={660} height={260} rx={26} fill="#C9CDD4" /><Tx y={-82} s={72} cor={INK}>Imobiliária</Tx><Tx y={14} s={72} cor={INK}>anterior</Tx>{x > 0.02 ? <path d={`M-300 40 L${-300 + 600 * x} ${40 - 200 * x}`} stroke={DS.cor.alerta.hex} strokeWidth={24} /> : null}</g>;
/** Dois contatos: `p` 0–1 o cliente toca no outro. */
export const Out: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1].map((i) => { const on = i === 1 && p > 0.5; return <g key={i} transform={`translate(${i ? 178 : -178} 0)`} opacity={i === 0 ? 1 - 0.5 * p : 1}><rect x={-164} y={-200} width={328} height={400} rx={28} fill={on ? A.hex : "#59606E"} /><circle cy={-96} r={58} fill={DS.apoio.pele[0]} strokeWidth={10} /><path d="M-90 66 Q-84 -26 0 -26 Q84 -26 90 66 Z" fill={i ? "#F4F4F2" : "#8E9096"} strokeWidth={10} /><Tx y={150} s={56} cor={on ? DS.cor.acento.ink : "#F4F4F2"}>{i ? "outro" : "você"}</Tx>{on ? <path d="M96 -170 Q140 -140 140 -90 M74 -132 Q104 -118 104 -82" fill="none" stroke={DS.cor.acento.ink} strokeWidth={13} /> : null}</g>; })}</g>;
/** Janela anônima: `p` 0–1 máscara desce. */
export const Ano: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-205} width={690} height={410} rx={30} fill="#1B2433" /><path d="M-345 -120 H345" stroke="#59606E" strokeWidth={10} />{[-300, -256, -212].map((x) => <circle key={x} cx={x} cy={-162} r={13} fill="#8E9096" strokeWidth={5} />)}<g transform={`translate(0 ${-26 - 34 * (1 - p)})`} opacity={0.3 + 0.7 * p}><path d="M-84 -28 Q-74 -76 -40 -70 Q0 -58 40 -70 Q74 -76 84 -28 Z" fill="#C9CDD4" /><path d="M-134 -26 H134" strokeWidth={20} stroke="#C9CDD4" /><circle cx={-50} cy={32} r={34} fill="none" stroke="#F4F4F2" strokeWidth={12} /><circle cx={50} cy={32} r={34} fill="none" stroke="#F4F4F2" strokeWidth={12} /><path d="M-16 30 Q0 18 16 30" fill="none" stroke="#F4F4F2" strokeWidth={11} /></g><Tx y={156} s={62} cor={p > 0.5 ? A.hex : "#8E9096"}>janela anônima</Tx></g>;
/** Páginas de resultado: `p` 0–1 só a primeira acesa. */
export const Pagi: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[1, 2, 3].map((x, i) => { const on = i === 0; return <g key={x} transform={`translate(${-230 + i * 230} 0)`} opacity={on ? 1 : 1 - 0.65 * p}><rect x={-102} y={-190} width={204} height={380} rx={22} fill={on && p > 0.5 ? A.hex : "#59606E"} /><path d="M-66 -140 H66 M-66 -100 H30 M-66 -46 H66 M-66 -6 H30" stroke={on && p > 0.5 ? DS.cor.acento.ink : "#C9CDD4"} strokeWidth={15} /><Tx y={146} s={104} cor={on && p > 0.5 ? DS.cor.acento.ink : "#F4F4F2"}>{String(x)}</Tx></g>; })}</g>;
/** Dado corrigido: `p` 0–1. */
export const Corr: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-200} width={690} height={400} rx={34} fill="#F4F4F2" /><rect x={-306} y={-160} width={612} height={130} rx={24} fill="#C9CDD4" strokeWidth={10} /><Tx y={-74} s={58} cor="#59606E">telefone antigo</Tx><path d={`M-250 -94 H${-250 + 500 * Math.min(1, p * 2)}`} stroke={DS.cor.alerta.hex} strokeWidth={18} opacity={p > 0.02 ? 1 : 0} /><g opacity={Math.max(0, p * 2 - 1)}><rect x={-306} y={20} width={612} height={136} rx={24} fill={A.hex} strokeWidth={10} /><Tx y={110} s={62} cor={DS.cor.acento.ink}>telefone de hoje</Tx></g></g>;
/** Sem a senha: `n` 0–2 caminhos. */
export const Sen: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(0 -118)"><path d="M-40 -14 V-48 Q-40 -88 0 -88 Q40 -88 40 -48 V-14" fill="none" stroke="#C9CDD4" strokeWidth={18} /><rect x={-68} y={-16} width={136} height={96} rx={18} fill="#8E9096" /><circle cy={30} r={13} fill={INK} /></g>{["recuperar", "tirar do ar"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${i ? 176 : -176} 108)`}><rect x={-162} y={-76} width={324} height={152} rx={28} fill={on ? A.hex : "#59606E"} /><Tx y={20} s={56} cor={on ? DS.cor.acento.ink : "#F4F4F2"}>{x}</Tx></g>; })}</g>;
/** O seu número no anúncio de outro: `p` 0–1. */
export const Nou: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-210} width={690} height={420} rx={34} fill="#3A4A60" /><rect x={-310} y={-178} width={620} height={110} rx={55} fill="#F4F4F2" strokeWidth={10} /><Lpa x={-258} y={-130} s={0.82} /><Tx x={34} y={-104} s={56} cor={INK}>o seu número</Tx><g opacity={p} transform={`translate(0 ${20 * (1 - p)})`}><rect x={-310} y={-38} width={620} height={214} rx={22} fill={DS.cor.alerta.hex} strokeWidth={10} /><g transform="translate(-208 70) scale(0.26)"><path d="M-250 230 V-40 L0 -250 L250 -40 V230 Z" fill="#F4F4F2" strokeWidth={34} /></g><Tx x={78} y={56} s={56} cor={INK}>anúncio de</Tx><Tx x={78} y={122} s={56} cor={INK}>outra pessoa</Tx></g></g>;
/** Calendário a cada três meses: `n` 0–4. */
export const Cale: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-205} width={690} height={410} rx={30} fill="#F4F4F2" />{["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"].map((x, i) => { const on = i % 3 === 1 && n > Math.floor(i / 3); return <g key={x} transform={`translate(${-255 + (i % 4) * 170} ${-126 + Math.floor(i / 4) * 126})`}><rect x={-74} y={-52} width={148} height={104} rx={18} fill={on ? A.hex : "#C9CDD4"} strokeWidth={8} /><Tx y={16} s={48} cor={on ? DS.cor.acento.ink : INK}>{x}</Tx></g>; })}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_corretor - 1.5;
  const t3 = c.t_cliente - 0.9;
  const t4 = c.p_telefone - 1.7;
  const t5 = c.p_foto - 0.45;
  const t6 = c.p_imobiliaria - 0.55;
  const t7 = c.v_avisa - 0.9;
  const t8 = c.v_outro - 0.75;
  const t9 = c.a_anonima - 1.6;
  const t10 = c.a_pagina - 1.3;
  const t11 = c.a_velho - 0.6;
  const t12 = c.a_senha - 0.7;
  const t13 = c.a_numero - 1.9;
  const t14 = c.a_calendario - 1.1;
  const t15 = c.d_nome - 0.8;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a barra", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_pesquise], punch: [{ at: c.h_pesquise, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Bus n={1.01 + 8 * prog(t, 0.2, 1.6, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="PEGUE O CELULAR" size={68} />,
      flash: c.h_pesquise - 0.05,
    },
    {
      id: "2 nome corretor cidade", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_corretor, c.t_cidade], punch: [{ at: c.t_corretor, s: 1.02 }, { at: c.t_cidade, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Bus n={9} f={(t > t2 + 0.3 ? 1 : 0) + (t > c.t_corretor - 0.2 ? 1 : 0) + (t > c.t_cidade - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ESCREVA ASSIM" cor="green" size={74} />,
    },
    {
      id: "3 o cliente faz isso", a: t3, b: t4, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_cliente], punch: [{ at: c.t_cliente, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Deixa eu ver</Tx><Tx y={80} s={96}>quem é ele…</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ANTES DA VISITA" size={70} />,
    },
    {
      id: "4 telefone antigo", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_telefone], punch: [{ at: c.p_telefone, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ress n={prog(t, c.p_telefone - 0.35, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E AÍ APARECE" cor="red" size={78} />,
    },
    {
      id: "5 a foto", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_foto], punch: [{ at: c.p_foto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fot p={prog(t, t5, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ESSE ERA VOCÊ" cor="red" size={74} />,
    },
    {
      id: "6 a imobiliária", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_imobiliaria], punch: [{ at: c.p_imobiliaria, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Plc x={prog(t, c.p_imobiliaria + 0.5, 0.35)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="VOCÊ NEM TRABALHA LÁ" cor="red" size={58} />,
    },
    {
      id: "7 ninguém avisa", a: t7, b: t8, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_avisa], punch: [{ at: c.v_avisa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={108}>Ué, que</Tx><Tx y={80} s={108}>estranho…</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="espanto" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="NINGUÉM AVISA" size={72} />,
    },
    {
      id: "8 chama outro", a: t8, b: t9, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_outro], punch: [{ at: c.v_outro, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Out p={prog(t, c.v_outro - 0.15, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="E CHAMA OUTRO" cor="red" size={70} />,
    },
    {
      id: "9 janela anônima", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_anonima, c.a_desconhecido], punch: [{ at: c.a_anonima, s: 1.05 }, { at: c.a_desconhecido, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Ano p={prog(t, c.a_anonima - 0.35, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="COMO UM DESCONHECIDO" size={58} />,
    },
    {
      id: "10 a primeira página", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_pagina], punch: [{ at: c.a_pagina, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Pagi p={prog(t, c.a_pagina - 0.4, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="SÓ A PRIMEIRA" cor="green" size={74} />,
    },
    {
      id: "11 corrija", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_velho, c.a_corrija], punch: [{ at: c.a_velho, s: 1.02 }, { at: c.a_corrija, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Corr p={prog(t, c.a_corrija - 0.7, 0.8, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="CORRIJA NO SITE" cor="green" size={68} />,
    },
    {
      id: "12 sem a senha", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_senha, c.a_tirar], punch: [{ at: c.a_senha, s: 1.02 }, { at: c.a_tirar, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Sen n={(t > c.a_senha + 0.8 ? 1 : 0) + (t > c.a_tirar - 0.25 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="PERDEU A SENHA?" size={68} />,
    },
    {
      id: "13 o seu número", a: t13, b: t14, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_numero, c.a_anuncio], punch: [{ at: c.a_numero, s: 1.02 }, { at: c.a_anuncio, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nou p={prog(t, c.a_anuncio - 0.4, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="PESQUISE O NÚMERO" cor="red" size={64} />,
    },
    {
      id: "14 a cada três meses", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_calendario, c.a_meses], punch: [{ at: c.a_calendario, s: 1.02 }, { at: c.a_meses, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cale n={4 * prog(t, c.a_meses - 0.7, 0.9, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="A CADA 3 MESES" cor="green" size={70} />,
    },
    {
      id: "15 atende antes", a: t15, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_nome, c.d_veja], punch: [{ at: c.d_nome, s: 1.02 }, { at: c.d_veja, s: 1.02 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 664)"><Ress n={0.01 + 3 * prog(t, c.d_nome - 0.5, 0.9, ease.linear)} bom /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="ATENDE ANTES DE VOCÊ" cor="green" size={58} />,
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
