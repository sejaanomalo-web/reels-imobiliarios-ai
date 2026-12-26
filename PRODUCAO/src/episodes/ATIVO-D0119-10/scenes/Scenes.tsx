import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0119-10 — "Meu primo também é corretor" (grade 19/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A frase do dono → o corretor desiste → a pista do telefone → medo do almoço de domingo → perguntar, mostrar o que falta,
 * parceria por escrito → o imóvel anda. Situação ilustrativa.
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
const PRIMO = { ...VIS.B, terno: "#8E2A24", sombraTerno: "#74211C" };
const RED = DS.cor.alerta.fundo;
const Fone: React.FC<{ t: number; k: string; claro?: boolean }> = ({ t, k, claro = false }) => <g transform={`rotate(${4 * Math.sin(t * 34) * (Math.sin(t * 5) > 0 ? 1 : 0.15)})`} stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={-170} y={-215} width={340} height={430} rx={46} fill="#22252C" /><rect x={-144} y={-186} width={288} height={372} rx={26} fill={claro ? A.hex : "#3A4A60"} /><Tx y={-40} s={k.length > 5 ? 56 : 78} cor={claro ? DS.cor.acento.ink : "#F4F4F2"}>{k}</Tx><circle cx={-70} cy={114} r={40} fill={RED} /><circle cx={70} cy={114} r={40} fill={claro ? "#F4F4F2" : A.hex} /></g>;
/** Sofá de frente (origem no chão, no centro). */
export const Sofa: React.FC = () => <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={-260} y={-330} width={520} height={250} rx={46} fill="#59606E" /><rect x={-300} y={-220} width={96} height={200} rx={36} fill="#6E7480" /><rect x={204} y={-220} width={96} height={200} rx={36} fill="#6E7480" /><rect x={-210} y={-150} width={420} height={120} rx={26} fill="#6E7480" /><path d="M0 -150 V-30" /></g>;
const Pasta: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-130} y={-190 + 118 * p} width={260} height={220} rx={12} fill="#F4F4F2" /><path d={`M-80 ${-130 + 118 * p} H80 M-80 ${-90 + 118 * p} H40`} stroke="#59606E" /><path d="M-220 -40 H-60 L-30 0 H220 V170 H-220 Z" fill="#6B4632" /></g>;
/** Mesa de almoço: tampo, prato e travessa. */
const Mesa: React.FC = () => <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><path d="M-400 0 H400 L360 230 H-360 Z" fill="#8E9096" /><rect x={-430} y={-34} width={860} height={56} rx={20} fill="#F4F4F2" /><ellipse cx={0} cy={-46} rx={120} ry={26} fill="#C9CDD4" /><path d="M-84 -56 Q0 -170 84 -56 Z" fill="#6B4632" />{[-270, 270].map((x) => <ellipse key={x} cx={x} cy={-42} rx={74} ry={16} fill="#C9CDD4" />)}</g>;
const Raio: React.FC<{ t: number }> = ({ t }) => <g fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.7 + 0.3 * Math.sin(t * 14)}>{[[INK, 44], [RED, 24]].map(([cor, w]) => <path key={String(cor)} d="M30 -130 L-50 10 H40 L-30 140" stroke={String(cor)} strokeWidth={Number(w)} />)}</g>;
const Casa2: React.FC<{ s?: number; on?: boolean }> = ({ s = 1, on = false }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-170} y={-210} width={340} height={210} fill="#D9D5CB" /><path d="M-215 -200 L0 -370 L215 -200 Z" fill="#6B4632" /><rect x={-50} y={-120} width={100} height={120} fill="#59606E" /><rect x={-138} y={-160} width={66} height={62} rx={6} fill={on ? A.hex : "#8FB6D6"} strokeWidth={9} /><rect x={72} y={-160} width={66} height={62} rx={6} fill={on ? A.hex : "#8FB6D6"} strokeWidth={9} /></g>;
const Ficha: React.FC<{ p: number[] }> = ({ p }) => { const L = [["O QUE ELE JÁ FEZ?", 62], ["O QUE FALTA + DATA", 58], ["PARCERIA POR ESCRITO", 54]] as [string, number][]; return <g stroke={INK} strokeWidth={10}><rect x={-410} y={-226} width={820} height={452} rx={34} fill="#22252C" strokeWidth={12} />{L.map(([a, s], i) => <g key={a} transform={`translate(0 ${-142 + i * 142})`}><rect x={-378} y={-60} width={756} height={120} rx={22} fill={p[i] > 0.5 ? A.hex : "#59606E"} strokeWidth={6} /><Tx y={s * 0.35} s={s} cor={p[i] > 0.5 ? DS.cor.acento.ink : "#F4F4F2"}>{a}</Tx></g>)}</g>; };
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_final - 1.0;
  const t3 = c.t_guarda - 1.0;
  const t4 = c.p_resolvendo - 1.2;
  const t5 = c.p_chamado - 0.95;
  const t6 = c.v_nao - 0.9;
  const t7 = c.v_medo - 0.3;
  const t8 = c.a_fale - 0.5;
  const t9 = c.a_pergunte - 0.2;
  const t10 = c.a_saida - 0.9;
  const t11 = c.d_familia - 1.2;
  const t12 = c.d_imovel - 0.35;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 meu primo", a: 0, b: t2, clima: "evento", vin: 0.82, push: 0.016, hits: [c.h_primo], punch: [{ at: c.h_primo, s: 1.07 }],
      svg: (t) => (
        <>
          <g transform={`translate(330 ${FLOOR - 40})`}><Sofa /></g>
          <Pop t={t} at={-0.3} x={490} y={620}><Balao w={760} h={300} t={t} bico={-0.25}><Tx y={-18} s={74}>Meu primo também</Tx><Tx y={72} s={74}>é corretor!</Tx></Balao></Pop>
          <Personagem t={t} x={330} y={FLOOR} s={0.94} v={DONO} seed={2} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, 0.05, 10, 130)} />
          <Personagem t={t} x={810} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} humor={t > c.h_primo - 0.1 ? "espanto" : "feliz"} olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="NA CAPTAÇÃO" size={60} />,
    },
    {
      id: "2 o final", a: t2, b: t3, clima: "memoria", vin: 0.82, push: 0.018, hits: [c.t_final], punch: [{ at: c.t_final, s: 1.06 }],
      svg: (t) => <Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} />,
      html: (t) => <Carimbo t={t} at={c.t_final - 0.15} x={540} y={640} texto="FIM" cor="white" size={230} rot={-6} />,
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="VOCÊ JÁ IMAGINA" cor="red" size={56} />,
    },
    {
      id: "3 guarda a pasta", a: t3, b: t4, clima: "memoria", vin: 0.82, push: 0.016, hits: [c.t_guarda], punch: [{ at: c.t_guarda, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t3} x={540} y={660}><Pasta p={prog(t, c.t_guarda - 0.2, 0.4)} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor={t > c.t_guarda ? "triste" : "feliz"} olhar={0} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="SORRI E GUARDA A PASTA" cor="red" size={52} />,
    },
    {
      id: "4 se estivesse resolvendo", a: t4, b: t5, clima: "dilema", vin: 0.82, push: 0.016, hits: [c.p_resolvendo], punch: [{ at: c.p_resolvendo, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t4} x={540} y={630}><Cartao k={t > c.p_resolvendo - 0.15 ? "RESOLVENDO?" : "O primo…"} on={false} s={80} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={PRIMO} seed={5} humor="neutro" olhar={0.5 * Math.sin(t * 2)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="PENSA COMIGO" size={56} />,
    },
    {
      id: "5 ele te chamou", a: t5, b: t6, clima: "explicacao", vin: 0.78, push: 0.02, hits: [c.p_chamado], punch: [{ at: c.p_chamado, s: 1.08 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t5} x={540} y={640}><Fone t={t} k="Dono" /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={gesto(t, c.p_chamado - 0.2, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ELE CHAMOU VOCÊ" cor="green" size={56} />,
      flash: c.p_chamado,
    },
    {
      id: "6 não é um não", a: t6, b: t7, clima: "dilema", vin: 0.82, push: 0.016, hits: [c.v_nao], punch: [{ at: c.v_nao, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t6} x={540} y={630}><Balao w={560} h={290} t={t} bico={0}><Tx y={60} s={170}>NÃO</Tx></Balao>{t > c.v_nao + 0.15 ? <path d="M-230 90 L230 -90" stroke={INK} strokeWidth={44} strokeLinecap="round" /> : null}{t > c.v_nao + 0.15 ? <path d="M-230 90 L230 -90" stroke={RED} strokeWidth={26} strokeLinecap="round" /> : null}</Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={DONO} seed={2} acentos={ac} humor="neutro" olhar={0.3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NÃO FOI UM NÃO" cor="green" size={56} />,
    },
    {
      id: "7 almoço de domingo", a: t7, b: t8, clima: "conflito", vin: 0.8, push: 0.02, hits: [c.v_medo, c.v_almoco], punch: [{ at: c.v_almoco, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t7 + 0.1} x={540} y={620}><Raio t={t} /></Pop>
          <Personagem t={t} x={260} y={FLOOR} s={0.92} v={DONO} seed={2} acentos={ac} humor="espanto" olhar={0.6} />
          <Personagem t={t} x={820} y={FLOOR} s={0.92} v={PRIMO} flip seed={5} humor="triste" olhar={0.6} />
          <g transform="translate(540 1330)"><Mesa /></g>
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto={t > c.v_almoco - 0.3 ? "ALMOÇO DE DOMINGO" : "É MEDO DE BRIGA"} cor="red" size={56} />,
    },
    {
      id: "8 não fale mal", a: t8, b: t9, clima: "tensao", vin: 0.82, push: 0.014, hits: [c.a_fale], punch: [{ at: c.a_fale + 0.2, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t8} x={540} y={630}><Balao w={660} h={270} t={t} bico={0.35}><Tx y={36} s={84}>Seu primo…</Tx></Balao>{t > c.a_fale + 0.2 ? <><path d="M-150 -130 L150 130 M150 -130 L-150 130" stroke={INK} strokeWidth={46} strokeLinecap="round" /><path d="M-150 -130 L150 130 M150 -130 L-150 130" stroke={RED} strokeWidth={28} strokeLinecap="round" /></> : null}</Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={DONO} seed={2} humor="neutro" olhar={0.6} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} acentos={ac} humor="neutro" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="NÃO FALE MAL" cor="red" size={60} />,
    },
    {
      id: "9 pergunte e mostre", a: t9, b: t10, clima: "explicacao", vin: 0.76, push: 0.008, hits: [c.a_pergunte, c.a_falta], punch: [{ at: c.a_escute, s: 1.03 }, { at: c.a_falta, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t9 - 0.05} x={540} y={660}><Ficha p={[prog(t, c.a_pergunte, 0.15), prog(t, c.a_falta - 0.1, 0.15), 0]} /></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.92} v={DONO} seed={2} humor={t > c.a_escute ? "feliz" : "neutro"} olhar={0.6} braco={gesto(t, c.a_escute - 0.2, 10, 120)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.92} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.a_falta - 0.3, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto={t > c.a_falta - 0.4 ? "MOSTRE O QUE FALTA" : t > c.a_escute - 0.1 ? "E ESCUTE" : "PERGUNTE"} cor="green" size={56} />,
    },
    {
      id: "10 parceria", a: t10, b: t11, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_saida, c.a_parceria], punch: [{ at: c.a_parceria, s: 1.05 }, { at: c.a_escrito, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t10 - 0.05} x={540} y={660}><Ficha p={[1, 1, prog(t, c.a_parceria - 0.1, 0.15)]} /></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.92} v={PRIMO} seed={5} humor="feliz" olhar={0.6} braco={gesto(t, c.a_parceria - 0.3, 10, 95)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.92} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.a_parceria - 0.3, 10, 95)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="OFEREÇA UMA SAÍDA" cor="green" size={56} />,
    },
    {
      id: "11 família em paz", a: t11, b: t12, clima: "neutra", vin: 0.82, push: 0.014, hits: [c.d_familia], punch: [{ at: c.d_familia, s: 1.05 }],
      svg: (t) => (
        <>
          <Personagem t={t} x={260} y={FLOOR} s={0.92} v={DONO} seed={2} acentos={ac} humor="feliz" olhar={0.6} />
          <Personagem t={t} x={820} y={FLOOR} s={0.92} v={PRIMO} flip seed={5} humor="feliz" olhar={0.6} braco={gesto(t, t11 + 0.1, 10, 150)} />
          <g transform="translate(540 1330)"><Mesa /></g>
          <Pop t={t} at={t11 + 0.05} x={540} y={640}><Cartao k="EM FAMÍLIA" on={false} s={98} /></Pop>
        </>
      ),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="O PRIMO FICA" size={56} />,
    },
    {
      id: "12 o imóvel anda", a: t12, b: tFim, clima: "ganho", vin: 0.74, push: 0.02, hits: [c.d_imovel], punch: [{ at: c.d_imovel + 0.4, s: 1.07 }],
      svg: (t) => { const p = prog(t, c.d_imovel + 0.1, 0.9); return (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.75} />
          <g transform={`translate(${330 + 380 * p} 860)`}><Casa2 on s={1.05} /></g>
          {[0, 1, 2].map((i) => <path key={i} d={`M${60 + i * 60} ${700 + i * 50} H${60 + i * 60 + 130 * p}`} stroke={A.hex} strokeWidth={16} strokeLinecap="round" opacity={p > 0.05 ? 1 - 0.6 * p : 0} />)}
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.d_imovel, 10, 165)} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="E O IMÓVEL ANDA" cor="green" size={56} />,
      flash: c.d_imovel,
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
