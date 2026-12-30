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
 * ATIVO-D0315-10 — "O aluguel que o Leão já sabe" (grade 15/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Dono diz que não declara → a Receita já tem a ficha → a imobiliária informa → o inquilino informa → comparação e multa → três avisos → conta todo mês → descontos → folha de entradas e saídas → leão com lupa.
 * Documentos e valores ilustrativos. Fontes na Parte A do roteiro.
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
/** Tela da Receita com a ficha do dono: `n` 0–3 linhas. */
export const Tlr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-205} width={620} height={350} rx={26} fill={INK} stroke="#F4F4F2" strokeWidth={12} /><rect x={-286} y={-182} width={572} height={304} rx={14} fill="#F4F4F2" strokeWidth={6} /><rect x={-286} y={-182} width={572} height={74} rx={14} fill="#8E9096" strokeWidth={8} /><Tx y={-126} s={52} cor={INK}>Receita</Tx>{["o dono", "o endereço", "12 aluguéis"].map((a, i) => <g key={a} opacity={n > i ? 1 : 0.12}><circle cx={-226} cy={-66 + i * 72} r={23} fill={A.hex} strokeWidth={8} /><g style={{ fontFamily: "Manrope", fontWeight: 800 }}><text x={-182} y={-49 + i * 72} fontSize={50} fill={INK} stroke="none">{a}</text></g></g>)}<path d="M-50 146 L-70 196 H70 L50 146" fill="#8E9096" strokeWidth={10} /><path d="M-130 198 H130" strokeWidth={18} /></g>;
/** Imobiliária informando (`n` 0–3): nome, endereço, valor. */
export const Ifm: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-215 0)"><path d="M-110 190 V-110 L0 -190 L110 -110 V190 Z" fill="#8E9096" /><rect x={-36} y={90} width={72} height={100} fill="#F4F4F2" strokeWidth={9} />{[-1, 1].map((l) => <rect key={l} x={l * 52 - 24} y={-60} width={48} height={56} fill="#C9CDD4" strokeWidth={8} />)}</g><path d="M-86 0 H-40 m-18 -18 l18 18 l-18 18" fill="none" stroke="#F4F4F2" strokeWidth={14} />{["nome", "endereço", "quanto entrou"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(155 ${-134 + i * 134})`} opacity={on ? 1 : 0.35}><rect x={-185} y={-56} width={370} height={112} rx={26} fill={on ? (i === 2 ? A.hex : "#F4F4F2") : "#59606E"} /><Tx y={18} s={i === 2 ? 48 : 58} cor={on ? INK : "#C9CDD4"}>{a}</Tx></g>; })}</g>;
/** Declaração do inquilino: `p` 0–1 preenche. */
export const Dqn: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-200} width={600} height={390} rx={24} fill="#F4F4F2" /><Tx y={-122} s={58} cor={INK}>declaração dele</Tx><path d="M-250 -88 H250" stroke="#C9CDD4" strokeWidth={13} />{([["paguei", "aluguel"], ["para", "o dono"]] as [string, string][]).map(([a, b], i) => { const on = p > 0.35 + i * 0.4; return <g key={a} transform={`translate(0 ${-14 + i * 118})`}><Tx x={-158} y={18} s={52} cor={INK}>{a}</Tx><rect x={-46} y={-46} width={306} height={92} rx={20} fill={on ? A.hex : "#C9CDD4"} strokeWidth={9} />{on ? <Tx x={107} y={18} s={54} cor={INK}>{b}</Tx> : null}</g>; })}</g>;
/** Duas colunas comparadas: `n` 0–12 aluguéis; `v` 0–1 mostra o vazio; `m` 0–1 multa. */
export const Cpr: React.FC<{ n: number; v: number; m: number }> = ({ n, v, m }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["a Receita", "o dono"].map((a, i) => <g key={a} transform={`translate(${-178 + i * 356} 0)`}><rect x={-160} y={-200} width={320} height={390} rx={26} fill={i && v > 0.5 ? "#59606E" : "#F4F4F2"} /><Tx y={-136} s={56} cor={i && v > 0.5 ? "#F4F4F2" : INK}>{a}</Tx>{i ? null : Array.from({ length: 12 }, (_, k) => <rect key={k} x={-126 + (k % 3) * 88} y={-104 + Math.floor(k / 3) * 70} width={76} height={56} rx={12} fill={n > k ? A.hex : "#C9CDD4"} strokeWidth={7} />)}{i ? <Tx y={v > 0.5 ? 10 : 80} s={v > 0.5 ? 96 : 60} cor={v > 0.5 ? DS.cor.alerta.hex : "#8E9096"}>{v > 0.5 ? "nada" : "..."}</Tx> : null}</g>)}{m > 0.02 ? <g transform={`translate(10 122) rotate(-6) scale(${1.5 - 0.5 * m})`} opacity={m}><rect x={-190} y={-66} width={380} height={132} rx={26} fill={DS.cor.alerta.hex} strokeWidth={13} /><Tx y={34} s={100} cor={INK}>multa</Tx></g> : null}</g>;
/** Três avisos da assinatura (`n` 0–3). */
export const Tav: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["entra na declaração", "conta todo mês", "dá para descontar"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-138 + i * 138})`} opacity={on ? 1 : 0.45}><rect x={-345} y={-58} width={690} height={116} rx={30} fill={on ? "#F4F4F2" : "#59606E"} /><circle cx={-282} r={38} fill={on ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx x={-282} y={17} s={48} cor={INK}>{String(i + 1)}</Tx>{on ? <Tx x={46} y={20} s={54} cor={INK}>{x}</Tx> : <path d="M-200 0 H240" stroke="#8E9096" strokeWidth={16} />}</g>; })}</g>;
/** Doze meses (`n` 0–12 marcados). */
export const Mzs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-195} width={660} height={385} rx={28} fill="#F4F4F2" />{["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"].map((m, i) => <g key={m} transform={`translate(${-240 + (i % 4) * 160} ${-124 + Math.floor(i / 4) * 122})`}><rect x={-68} y={-50} width={136} height={100} rx={18} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={17} s={50} cor={INK}>{m}</Tx></g>)}</g>;
/** Descontos na conta (`n` 0–3). */
export const Dsn: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-215 0)"><rect x={-120} y={-170} width={240} height={340} rx={24} fill={A.hex} /><Tx y={-50} s={52} cor={INK}>aluguel</Tx><Tx y={70} s={120} cor={INK}>$</Tx></g>{["condomínio", "IPTU", "taxa"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(148 ${-134 + i * 134})`} opacity={on ? 1 : 0.35}><rect x={-192} y={-56} width={384} height={112} rx={26} fill={on ? "#F4F4F2" : "#59606E"} /><path d="M-158 0 H-116" stroke={on ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={18} /><Tx x={42} y={16} s={44} cor={on ? INK : "#C9CDD4"}>{a}</Tx></g>; })}</g>;
/** Folha do ano: entrou e saiu (`n` 0–2). */
export const Fes: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-205} width={600} height={400} rx={26} fill="#F4F4F2" /><Tx y={-128} s={60} cor={INK}>o ano no aluguel</Tx>{["entrou", "saiu"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(${-142 + i * 284} 40)`} opacity={on ? 1 : 0.35}><rect x={-128} y={-122} width={256} height={240} rx={22} fill={on ? (i ? "#C9CDD4" : A.hex) : "#8E9096"} strokeWidth={10} /><Tx y={-48} s={60} cor={INK}>{a}</Tx><path d="M-86 0 H86 M-86 38 H86 M-86 76 H20" stroke={INK} strokeWidth={12} /></g>; })}</g>;
/** Leão com lupa: `p` 0–1 traz a lupa. */
export const Lea: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-60 0)">{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={140 * Math.cos((i * Math.PI) / 6)} cy={-10 + 140 * Math.sin((i * Math.PI) / 6)} r={54} fill="#8E9096" />)}<circle cy={-10} r={142} fill="#8E9096" strokeWidth={0} /><circle cy={-10} r={118} fill={DS.apoio.pele[0]} />{[-1, 1].map((l) => <g key={l}><circle cx={l * 44} cy={-40} r={15} fill={INK} strokeWidth={0} /><path d={`M${l * 70} 26 H${l * 150} M${l * 70} 48 L${l * 146} 66`} strokeWidth={8} /></g>)}<path d="M-26 -2 H26 L0 26 Z" fill={INK} /><path d="M0 26 V44 M0 44 Q-24 66 -44 46 M0 44 Q24 66 44 46" fill="none" strokeWidth={11} /></g><g transform={`translate(${330 - 160 * p} ${120 - 90 * p})`}><path d="M56 56 L120 130" strokeWidth={36} /><circle r={88} fill="#C9CDD4" fillOpacity={0.55} strokeWidth={18} />{p > 0.8 ? <path d="M-34 4 L-8 30 L40 -26" fill="none" stroke={A.hex} strokeWidth={22} /> : null}</g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_sabia - 0.8;
  const t3 = c.t_informa - 2.3;
  const t4 = c.p_inquilino - 0.95;
  const t5 = c.v_compara - 0.8;
  const t6 = c.a_contador - 0.75;
  const t7 = c.a_mes - 2.9;
  const t8 = c.a_descontar - 0.45;
  const t9 = c.a_folha - 2.0;
  const t10 = c.d_adivinha - 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 nao declaro", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_declaro], punch: [{ at: c.h_declaro, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={86}>Esse aluguel</Tx><Tx y={80} s={86}>eu não declaro.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NINGUÉM SABE?" size={74} />,
    },
    {
      id: "2 ja sabia", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_sabia], punch: [{ at: c.h_sabia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tlr n={[0, 1, 2].filter((i) => t > c.h_sabia - 0.5 + i * 0.2).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="A RECEITA JÁ SABIA" cor="red" size={66} />,
      flash: c.h_sabia,
    },
    {
      id: "3 imobiliaria", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_informa, c.t_endereco], punch: [{ at: c.t_informa, s: 1.0 }, { at: c.t_endereco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ifm n={(t > c.t_endereco - 0.6 ? 1 : 0) + (t > c.t_endereco - 0.15 ? 1 : 0) + (t > c.t_endereco + 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="UMA VEZ POR ANO" size={72} />,
    },
    {
      id: "4 inquilino", a: t4, b: t5, clima: "dados", vin: 0.8, push: 0.015, hits: [c.p_inquilino, c.p_pagou], punch: [{ at: c.p_inquilino, s: 1.0 }, { at: c.p_pagou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dqn p={prog(t, c.p_pagou - 0.8, 1.6)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="O INQUILINO TAMBÉM" size={64} />,
    },
    {
      id: "5 compara", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_compara, c.v_nada, c.v_multa], punch: [{ at: c.v_compara, s: 1.0 }, { at: c.v_nada, s: 1.0 }, { at: c.v_multa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cpr n={Math.round(12 * prog(t, c.v_compara + 0.3, 1.2, ease.linear))} v={prog(t, c.v_nada - 0.15, 0.2)} m={prog(t, c.v_multa - 0.15, 0.25, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="O COMPUTADOR COMPARA" cor="red" size={56} />,
    },
    {
      id: "6 avise antes", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_contador, c.a_declaracao], punch: [{ at: c.a_contador, s: 1.0 }, { at: c.a_declaracao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tav n={(t > c.a_declaracao - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t6, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="DIGA NA ASSINATURA" cor="green" size={64} />,
    },
    {
      id: "7 todo mes", a: t7, b: t8, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_mes], punch: [{ at: c.a_mes, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mzs n={Math.round(12 * prog(t, t7 + 1.0, 2.2, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="INQUILINO PESSOA FÍSICA" size={52} />,
    },
    {
      id: "8 descontar", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_descontar, c.a_taxa], punch: [{ at: c.a_descontar, s: 1.0 }, { at: c.a_taxa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dsn n={(t > c.a_descontar + 0.4 ? 1 : 0) + (t > c.a_taxa - 0.8 ? 1 : 0) + (t > c.a_taxa - 0.15 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="SE É ELE QUE PAGA" cor="green" size={66} />,
    },
    {
      id: "9 folha", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_folha, c.a_saiu], punch: [{ at: c.a_folha, s: 1.0 }, { at: c.a_saiu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fes n={(t > c.a_folha + 0.8 ? 1 : 0) + (t > c.a_saiu - 0.15 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="UMA FOLHA SÓ" cor="green" size={76} />,
    },
    {
      id: "10 confere", a: t10, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_adivinha, c.d_confere], punch: [{ at: c.d_adivinha, s: 1.0 }, { at: c.d_confere, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={664}><Lea p={prog(t, c.d_confere - 0.45, 0.4, ease.out)} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ELE SÓ CONFERE" cor="green" size={72} />,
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
