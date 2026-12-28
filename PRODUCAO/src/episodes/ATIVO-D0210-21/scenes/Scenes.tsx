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
 * ATIVO-D0210-21 — "Tire três fotos feias" (grade 10/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Quadro, registro e etiqueta → a mensagem das nove → dois dias → manda na hora → pasta com data → a vaga → foto feia responde.
 * Fotos e mensagens ilustrativas.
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
/** Desenho de cada foto dentro de 200 × 200: 0 quadro de luz, 1 registro, 2 etiqueta do aquecedor, 3 número da vaga, 4 sala bonita. */
const Des: React.FC<{ k: number }> = ({ k }) => k === 0 ? <g><rect x={-84} y={-84} width={168} height={168} rx={12} fill="#C9CDD4" strokeWidth={10} />{[0, 1].flatMap((r) => [0, 1, 2].map((i) => <g key={`${r}${i}`}><rect x={-64 + i * 46} y={-62 + r * 66} width={36} height={56} rx={6} fill="#3A4A60" strokeWidth={7} /><path d={`M${-46 + i * 46} ${-50 + r * 66} V${-34 + r * 66}`} stroke="#F4F4F2" strokeWidth={9} /></g>))}</g> : k === 1 ? <g><path d="M-90 40 H90" stroke="#8E9096" strokeWidth={42} strokeLinecap="butt" /><path d="M-90 18 H90 M-90 62 H90" strokeWidth={8} /><path d="M0 18 V-34" strokeWidth={24} /><circle cx={0} cy={-46} r={40} fill="none" strokeWidth={18} /><path d="M-40 -46 H40 M0 -86 V-6" strokeWidth={11} /></g> : k === 2 ? <g><rect x={-66} y={-92} width={132} height={184} rx={22} fill="#F4F4F2" strokeWidth={10} /><rect x={-44} y={-66} width={88} height={70} rx={8} fill="#8FA3BF" strokeWidth={8} /><path d="M-28 -48 H28 M-28 -30 H28 M-28 -12 H8" strokeWidth={7} /><circle cx={0} cy={44} r={20} fill="#3A4A60" strokeWidth={8} /></g> : k === 3 ? <g><path d="M-88 88 V-88 M88 88 V-88" stroke="#F4F4F2" strokeWidth={14} /><Tx y={36} s={104} cor="#F4F4F2">42</Tx></g> : <g><rect x={-92} y={-92} width={184} height={184} rx={8} fill="#8FA3BF" strokeWidth={8} /><rect x={-40} y={-74} width={80} height={62} fill="#F4F4F2" strokeWidth={8} /><rect x={-76} y={18} width={152} height={56} rx={16} fill="#F4F4F2" strokeWidth={9} /><path d="M-92 78 H92" strokeWidth={8} /></g>;
/** Foto impressa com moldura (240 × 290). */
const Ft: React.FC<{ k: number; r?: number; ok?: boolean }> = ({ k, r = 0, ok = false }) => <g transform={`rotate(${r})`}><rect x={-120} y={-140} width={240} height={286} rx={12} fill={ok ? A.hex : "#F4F4F2"} /><rect x={-102} y={-122} width={204} height={204} fill={k === 3 ? "#3A3F4A" : "#59606E"} strokeWidth={8} /><g transform="translate(0 -20)"><Des k={k} /></g></g>;
const NM = ["quadro de luz", "registro", "aquecedor"];
/** Câmera do celular mirando um item (740 × 430). */
export const Mira: React.FC<{ k: number }> = ({ k }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={44} fill="#22252C" /><rect x={-330} y={-185} width={520} height={370} rx={16} fill={k === 3 ? "#3A3F4A" : "#59606E"} strokeWidth={9} /><g transform="translate(-70 0) scale(1.5)"><Des k={k} /></g><path d="M-296 -110 V-152 H-244 M156 -110 V-152 H104 M-296 110 V152 H-244 M156 110 V152 H104" stroke={A.hex} strokeWidth={13} fill="none" /><circle cx={280} cy={0} r={52} fill="#F4F4F2" /><circle cx={280} cy={0} r={34} fill={A.hex} strokeWidth={8} /></g>;
/** Fotos em linha: `n` visíveis; `acesa` índice em destaque. */
export const Fotos: React.FC<{ n: number; nome?: number }> = ({ n, nome = -1 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((k) => n > k ? <g key={k} transform={`translate(${-250 + 250 * k} -30)`}><Ft k={k} r={[-4, 2, -2][k]} ok={nome === k} /></g> : null)}{nome >= 0 ? <Tx y={196} s={70} cor="#F4F4F2">{NM[nome]}</Tx> : null}</g>;
/** Mensagem das nove da noite (740 × 430). */
export const Nove: React.FC = () => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={40} fill="#22252C" /><Tx x={0} y={-92} s={120} cor="#F4F4F2">21:00</Tx><rect x={-336} y={-44} width={672} height={222} rx={34} fill="#F4F4F2" /><Tx y={48} s={60} cor={INK}>Aguenta dois</Tx><Tx y={128} s={58} cor={INK}>ares-condicionados?</Tx></g>;
/** Folhinhas que passam (740 × 430). */
export const DoisD: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1].map((i) => <g key={i} transform={`translate(${-186 + i * 372} 0)`}><rect x={-160} y={-190} width={320} height={380} rx={22} fill="#F4F4F2" /><rect x={-160} y={-190} width={320} height={96} rx={22} fill={DS.cor.alerta.fundo} /><path d="M-90 -216 V-164 M90 -216 V-164" strokeWidth={15} /><Tx y={78} s={150} cor={INK}>{i ? "12" : "11"}</Tx>{n > i ? <path d="M-110 -60 L110 150 M110 -60 L-110 150" stroke={DS.cor.alerta.hex} strokeWidth={24} /> : null}</g>)}</g>;
/** Foto do quadro enviada na conversa (740 × 430). */
export const Envia: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={40} fill="#22252C" /><g transform={`translate(${-190} ${120 * (1 - p)}) scale(${0.6 + 0.62 * p})`} opacity={Math.min(1, p * 2)}><Ft k={0} ok /></g><rect x={-10} y={-120} width={350} height={220} rx={30} fill="#F4F4F2" opacity={p} /><g opacity={p}><Tx x={165} y={-38} s={56} cor={INK}>olha aqui</Tx><Tx x={165} y={44} s={56} cor={INK}>o quadro</Tx></g></g>;
/** Pasta do imóvel com as três fotos (740 × 430). */
export const PastaI: React.FC<{ p: number; d: number }> = ({ p, d }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-340 -120 H-120 L-80 -70 H340 V205 H-340 Z" fill="#59606E" />{[0, 1, 2].map((k) => <g key={k} transform={`translate(${-210 + 210 * k} ${-60 - 150 * (1 - Math.min(1, Math.max(0, p * 3 - k)))}) scale(0.78)`} opacity={Math.min(1, Math.max(0, p * 3 - k) * 2)}><Ft k={k} r={[-5, 1, 4][k]} /></g>)}<path d="M-360 40 H360 L336 212 H-336 Z" fill="#8E9096" /><rect x={-190} y={78} width={380} height={96} rx={16} fill={d > 0.5 ? A.hex : "#F4F4F2"} strokeWidth={9} /><Tx y={144} s={56} cor={d > 0.5 ? DS.cor.acento.ink : INK}>{d > 0.5 ? "fev/2027" : "apto 82"}</Tx></g>;
/** Foto bonita × foto feia (740 × 430). */
export const Par2: React.FC<{ f: number }> = ({ f }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-190 0) scale(1.32)"><Ft k={4} r={-3} /></g><g transform="translate(190 0) scale(1.32)"><Ft k={0} r={3} ok={f > 0.5} /></g><circle cx={-60} cy={-150} r={50} fill="#F4F4F2" /><Tx x={-60} y={-126} s={74} cor={INK}>?</Tx>{f > 0.5 ? <g transform="translate(320 -150)"><circle r={50} fill={A.hex} /><path d="M-22 2 L-6 19 L24 -17" fill="none" stroke={DS.cor.acento.ink} strokeWidth={14} /></g> : null}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_quadro - 0.3;
  const t3 = c.t_nenhuma - 0.2;
  const t4 = c.p_noite - 2.1;
  const t5 = c.v_responde - 1.5;
  const t6 = c.v_dois - 0.95;
  const t7 = c.a_manda - 1.2;
  const t8 = c.a_eletricista - 1.2;
  const t9 = c.a_guarde - 0.15;
  const t10 = c.a_mais - 0.8;
  const t11 = c.a_vaga - 0.5;
  const t12 = c.d_bonita - 0.45;
  const t13 = c.d_feia - 0.45;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 três fotos feias", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.015, hits: [c.h_captacao, c.h_feias], punch: [{ at: c.h_captacao, s: 1.03 }, { at: c.h_feias, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><Mira k={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="TIRE 3 FOTOS FEIAS" cor="green" size={60} />,
      flash: c.h_captacao - 0.05,
    },
    {
      id: "2 quadro registro etiqueta", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_quadro, c.t_registro, c.t_etiqueta], punch: [{ at: c.t_quadro, s: 1.02 }, { at: c.t_registro, s: 1.02 }, { at: c.t_etiqueta, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Fotos n={1 + (t > c.t_registro - 0.25 ? 1 : 0) + (t > c.t_etiqueta - 0.25 ? 1 : 0)} nome={t > c.t_etiqueta - 0.25 ? 2 : t > c.t_registro - 0.25 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NA CAPTAÇÃO" size={64} />,
    },
    {
      id: "3 não vai para o anúncio", a: t3, b: t4, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_nenhuma], punch: [{ at: c.t_nenhuma, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><g transform="scale(0.98)"><Cartao k="FORA DO ANÚNCIO" on={false} s={66} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NENHUMA APARECE" size={60} />,
    },
    {
      id: "4 nove da noite", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_noite, c.p_aguenta], punch: [{ at: c.p_noite, s: 1.03 }, { at: c.p_aguenta, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><Nove /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="A MENSAGEM DAS NOVE" size={58} />,
    },
    {
      id: "5 vou ver com o dono", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_responde], punch: [{ at: c.v_responde, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Vou ver com</Tx><Tx y={80} s={98}>o dono.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} fala braco={30} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="SEM FOTO" cor="red" size={68} />,
    },
    {
      id: "6 dois dias", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_dois], punch: [{ at: c.v_dois, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><DoisD n={1 + (t > c.v_dois + 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="LÁ SE VÃO DOIS DIAS" cor="red" size={58} />,
    },
    {
      id: "7 manda na hora", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_manda], punch: [{ at: c.a_manda, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><Envia p={prog(t, c.a_manda - 0.4, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t7, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="COM FOTO, NA HORA" cor="green" size={60} />,
    },
    {
      id: "8 seu eletricista", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_eletricista], punch: [{ at: c.a_eletricista, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Mostre para o</Tx><Tx y={80} s={84}>seu eletricista</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="QUEM RESPONDE É ELE" cor="green" size={56} />,
    },
    {
      id: "9 guarde com data", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_guarde, c.a_data], punch: [{ at: c.a_guarde, s: 1.02 }, { at: c.a_data, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><PastaI p={prog(t, t9, 1.1, ease.out)} d={prog(t, c.a_data - 0.25, 0.15)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NA PASTA DO IMÓVEL" cor="green" size={58} />,
    },
    {
      id: "10 mais uma", a: t10, b: t11, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_mais], punch: [{ at: c.a_mais, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><g transform="scale(0.98)"><Cartao k="MAIS UMA" on={false} s={118} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={160} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="APROVEITE E TIRE" size={62} />,
    },
    {
      id: "11 número da vaga", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_vaga], punch: [{ at: c.a_vaga, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><Mira k={3} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="O NÚMERO DA VAGA" cor="green" size={60} />,
    },
    {
      id: "12 foto bonita", a: t12, b: t13, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.d_bonita], punch: [{ at: c.d_bonita, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Par2 f={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="BONITA TRAZ A PERGUNTA" size={54} />,
    },
    {
      id: "13 foto feia responde", a: t13, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_feia], punch: [{ at: c.d_feia, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Par2 f={1} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={160} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="FEIA RESPONDE" cor="green" size={66} />,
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
