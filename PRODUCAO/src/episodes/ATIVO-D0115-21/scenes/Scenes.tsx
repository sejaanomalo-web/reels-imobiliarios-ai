import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Casa, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0115-21 — "Para onde você vai?" (grade 15/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * A proposta chega e o dono desiste → o corretor sem cor → a noite na sala: para onde eu vou? → a linha vazia da ficha →
 * a pergunta na captação, procurar junto, faixa, bairro e prazo → a assinatura com a casa nova ao fundo. Situação ilustrativa.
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
export const DONO = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
const PALIDO = { ...VIS.A, pele: "#C4C8D0", terno: "#59606E", sombraTerno: "#3A3F49" };
/** Folha de proposta com assinatura. */
export const Proposta: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={11} strokeLinejoin="round"><path d="M-210 -230 H140 L210 -160 V230 H-210 Z" fill="#F4F4F2" /><path d="M140 -230 V-160 H210" fill="none" /><rect x={-170} y={-140} width={340} height={92} rx={16} fill={A.hex} /><Tx y={-78} s={56} cor={DS.cor.acento.ink}>PROPOSTA</Tx>{[0, 48, 96].map((y) => <path key={y} d={`M-160 ${y} H${y === 96 ? 60 : 160}`} stroke="#8C939F" strokeWidth={14} strokeLinecap="round" />)}<path d="M-150 176 q36 -48 64 -4 t70 -8 t60 0" fill="none" strokeWidth={9} strokeLinecap="round" /></g>;
/** Sofá e abajur apagado: o dono fica na frente. */
const SalaNoite: React.FC = () => <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={600} y={430} width={320} height={330} rx={16} fill="#1C2A40" /><circle cx={810} cy={540} r={46} fill="#E3E8EF" strokeWidth={8} /><path d="M760 430 V760 M600 595 H920" strokeWidth={9} /><rect x={150} y={1180} width={780} height={250} rx={60} fill="#3F4654" /><rect x={110} y={1290} width={860} height={220} rx={50} fill="#59606E" /></g>;
const Linha: React.FC<{ k: string; p: number; tipo: "ok" | "x" }> = ({ k, p, tipo }) => p < 0.01 ? null : <g opacity={p} transform={`scale(${0.8 + 0.2 * p})`}><rect x={-390} y={-58} width={780} height={116} rx={26} fill="#F4F4F2" stroke={INK} strokeWidth={11} /><circle cx={-316} r={38} fill={tipo === "ok" ? A.hex : DS.cor.alerta.fundo} stroke={INK} strokeWidth={8} /><path d={tipo === "ok" ? "M-334 0 L-320 15 L-297 -14" : "M-330 -14 L-302 14 M-302 -14 L-330 14"} fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" /><text x={-250} y={22} fontFamily={F.sans} fontWeight={800} fontSize={62} fill={INK}>{k}</text></g>;
/** Ficha de captação com PREÇO e DESTINO. */
const Ficha: React.FC<{ preco: number; falta: number }> = ({ preco, falta }) => <g stroke={INK} strokeWidth={11}><rect x={-400} y={-205} width={800} height={410} rx={32} fill="#F4F4F2" /><rect x={-150} y={-238} width={300} height={66} rx={20} fill="#8C939F" /><Tx x={-210} y={-54} s={64}>PREÇO</Tx><rect x={-30} y={-122} width={380} height={104} rx={18} fill={preco > 0.5 ? A.hex : "#D5D8DE"} strokeWidth={8} />{preco > 0.5 ? <Tx x={160} y={-46} s={70} cor={DS.cor.acento.ink}>500 MIL</Tx> : null}<Tx x={-200} y={110} s={64}>DESTINO</Tx><rect x={-30} y={36} width={380} height={104} rx={18} fill={falta > 0.5 ? DS.cor.alerta.fundo : "#D5D8DE"} strokeWidth={8} />{falta > 0.5 ? <Tx x={160} y={114} s={76} cor="#F4F4F2">?</Tx> : null}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_vender - 1.75;
  const t3 = c.t_cor - 1.1;
  const t4 = c.t_errado - 0.85;
  const t5 = c.p_noite - 0.55;
  const t6 = c.p_onde - 1.7;
  const t7 = c.v_preco - 1.25;
  const t8 = c.a_captacao - 0.4;
  const t9 = c.a_procurar - 1.75;
  const t10 = c.a_faixa - 0.6;
  const t11 = c.d_sabe - 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a proposta", a: 0, b: t2, clima: "ganho", vin: 0.78, push: 0.016, hits: [c.h_proposta, c.h_queria], punch: [{ at: c.h_proposta, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={-0.4} x={540} y={620} rot={-3}><Proposta s={0.94} /></Pop>
          <Personagem t={t} x={260} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, 0.1, 10, 160)} />
          <Personagem t={t} x={820} y={FLOOR} s={0.94} v={DONO} flip seed={6} humor={t > c.h_queria + 0.4 ? "triste" : "neutro"} olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="CHEGOU A PROPOSTA" cor="green" size={54} />,
    },
    {
      id: "2 não vou vender", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.018, hits: [c.h_vender], punch: [{ at: c.h_vender - 0.4, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t2 + 0.15} x={600} y={610}><Balao w={800} h={330} t={t} bico={-0.3}><Tx y={-26} s={82}>Acho que não</Tx><Tx y={74} s={82} cor={DS.cor.alerta.fundo}>vou vender mais.</Tx></Balao></Pop>
          <Personagem t={t} x={270} y={FLOOR} s={0.94} v={VIS.A} seed={3} humor={t > c.h_vender - 0.5 ? "espanto" : "feliz"} olhar={0.6} />
          <Personagem t={t} x={800} y={FLOOR} s={0.94} v={DONO} flip seed={6} acentos={ac} humor="triste" olhar={0.2} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="E ELE DISSE" cor="red" />,
    },
    {
      id: "3 sem cor", a: t3, b: t4, clima: "tensao", vin: 0.82, push: 0.01, hits: [c.t_cor, c.t_comprador], punch: [{ at: c.t_cor, s: 1.05 }],
      svg: (t) => (
        <>
          {([["Preço aceito", c.t_comprador - 0.55], ["Comprador pronto", c.t_comprador + 0.05], ["Meses de trabalho", c.t_comprador + 0.9]] as [string, number][]).map(([k, at], i) => <g key={k} transform={`translate(540 ${500 + i * 142})`}><Linha k={k} p={prog(t, at - 0.2, 0.2)} tipo="ok" /></g>)}
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={t > c.t_cor - 0.15 ? PALIDO : VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O CORRETOR SEM COR" cor="red" size={54} />,
    },
    {
      id: "4 o que deu errado", a: t4, b: t5, clima: "dilema", vin: 0.82, push: 0.018, hits: [c.t_errado], punch: [{ at: c.t_errado, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t4} x={540} y={640}><Tx y={130} s={420} cor={DS.cor.alerta.fundo}>?</Tx></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.98} v={PALIDO} seed={3} acentos={ac} humor="triste" olhar={0.5 * Math.sin(t * 4)} braco={gesto(t, c.t_errado - 0.4, 10, 70)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="O QUE DEU ERRADO?" cor="red" size={54} />,
    },
    {
      id: "5 naquela noite", a: t5, b: t6, clima: "memoria", vin: 0.92, push: 0.02, hits: [c.p_noite, c.p_sala], punch: [{ at: c.p_sala, s: 1.04 }],
      svg: (t) => (
        <>
          <SalaNoite />
          <Personagem t={t} x={400} y={FLOOR} s={0.94} v={DONO} seed={6} acentos={ac} humor="triste" olhar={0.9 * Math.sin(t * 1.2)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NAQUELA NOITE" />,
    },
    {
      id: "6 para onde eu vou", a: t6, b: t7, clima: "memoria", vin: 0.94, push: 0.022, hits: [c.p_onde], punch: [{ at: c.p_onde, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t6 + 0.1} x={540} y={610}><g stroke={INK} strokeWidth={11}><rect x={-400} y={-150} width={800} height={300} rx={150} fill="#F4F4F2" /><circle cx={-60} cy={204} r={32} fill="#F4F4F2" /><circle cx={-30} cy={266} r={18} fill="#F4F4F2" /></g><Tx y={t > c.p_onde - 0.35 ? -20 : 28} s={t > c.p_onde - 0.35 ? 66 : 80}>Se eu vender…</Tx>{t > c.p_onde - 0.35 ? <Tx y={74} s={80} cor={DS.cor.alerta.fundo}>para onde eu vou?</Tx> : null}</Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.98} v={DONO} seed={6} acentos={ac} humor="espanto" olhar={0} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="PELA PRIMEIRA VEZ" />,
    },
    {
      id: "7 a linha vazia", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.02, hits: [c.v_preco, c.v_destino], punch: [{ at: c.v_destino, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t7 - 0.05} x={540} y={640}><Ficha preco={prog(t, c.v_preco - 0.1, 0.1)} falta={prog(t, c.v_destino - 0.2, 0.1)} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor={t > c.v_destino - 0.2 ? "espanto" : "neutro"} olhar={0.2} braco={gesto(t, c.v_destino - 0.1, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="FICHA DE CAPTAÇÃO" size={54} />,
      flash: c.v_destino,
    },
    {
      id: "8 a pergunta", a: t8, b: t9, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_captacao, c.a_mes], punch: [{ at: c.a_mes + 0.8, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.a_captacao + 0.45} x={540} y={620}><Balao w={840} h={350} t={t} bico={0.35} cor={A.hex}><Tx y={-34} s={68} cor={DS.cor.acento.ink}>Se vender em um mês,</Tx>{t > c.a_mes + 0.3 ? <Tx y={78} s={72} cor={DS.cor.acento.ink}>para onde você vai?</Tx> : null}</Balao></Pop>
          <Personagem t={t} x={310} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.a_captacao, 10, 130)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.92} v={DONO} flip seed={6} humor="neutro" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="NA CAPTAÇÃO, PERGUNTE" cor="green" size={52} />,
    },
    {
      id: "9 procurar junto", a: t9, b: t10, clima: "explicacao", vin: 0.78, push: 0.014, hits: [c.a_procurar], punch: [{ at: c.a_procurar, s: 1.05 }],
      svg: (t) => (
        <>
          {[0, 1, 2].map((i) => <Pop key={i} t={t} at={t9 + 0.1 + i * 0.18} x={220 + i * 320} y={780}><Casa w={250} /></Pop>)}
          <Pop t={t} at={c.a_procurar - 0.1} x={540} y={520}><g fill="none" stroke={A.hex} strokeWidth={26} strokeLinecap="round"><circle r={66} fill="rgba(7,8,10,0.5)" /><path d="M50 50 L108 108" /></g></Pop>
          <Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} braco={gesto(t, c.a_procurar, 10, 150)} />
          <Personagem t={t} x={750} y={FLOOR} s={0.92} v={DONO} seed={6} humor="feliz" olhar={0.4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NÃO SABE? PROCURE JUNTO" cor="green" size={50} />,
    },
    {
      id: "10 a ficha do destino", a: t10, b: t11, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_faixa, c.a_bairro, c.a_prazo], punch: [{ at: c.a_prazo, s: 1.04 }],
      svg: (t) => (
        <>
          {([["Faixa de preço", c.a_faixa], ["Bairro", c.a_bairro], ["Prazo para sair", c.a_prazo]] as [string, number][]).map(([k, at], i) => <g key={k} transform={`translate(540 ${500 + i * 142})`}><Linha k={k} p={prog(t, at - 0.25, 0.2)} tipo="ok" /></g>)}
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.a_faixa - 0.2, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ANOTE O DESTINO" cor="green" size={54} />,
    },
    {
      id: "11 assina com calma", a: t11, b: tFim, clima: "ganho", vin: 0.74, push: 0.012, hits: [c.d_sabe, c.d_calma], punch: [{ at: c.d_calma, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={940} cor={aa(1)} p={0.75} />
          <Pop t={t} at={t11 - 0.05} x={300} y={840}><Casa w={340} /></Pop>
          {t > c.d_calma - 1.1 ? <Pop t={t} at={c.d_calma - 1.1} x={770} y={630} rot={4}><Proposta s={0.84} /></Pop> : null}
          <Personagem t={t} x={310} y={FLOOR} s={0.94} v={DONO} seed={6} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.d_calma - 0.6, 10, 130)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} humor="feliz" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ELE JÁ SABE PARA ONDE VAI" cor="green" size={50} />,
      flash: c.d_calma,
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
