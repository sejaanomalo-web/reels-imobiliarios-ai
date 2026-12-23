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
 * ATIVO-D0108-21 — "Das dez às dez e vinte" (grade 08/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * O convite sem resposta e o relógio sem fim → a tarde inteira na cabeça do cliente (trânsito, três imóveis) → "essa semana está corrida" →
 * vinte minutos ele tem, uma tarde não → o convite com começo e fim → cumprir → perguntar se quer continuar → a porta com hora. Cena ilustrativa.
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
/** Folha de proposta ou carta; as linhas entram em `l`. */
const Papel: React.FC<{ titulo: string; w?: number; h?: number; children?: React.ReactNode }> = ({ titulo, w = 520, h = 400, children }) => <g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="#E8E2D6" /><Tx y={-h / 2 + 72} s={52}>{titulo}</Tx><path d={`M${-w / 2 + 40} ${-h / 2 + 100} H${w / 2 - 40}`} strokeWidth={7} />{children}</g>;
const Item: React.FC<{ y: number; p: number; k: string; w?: number }> = ({ y, p, k, w = 450 }) => p < 0.01 ? null : <g opacity={p} transform={`translate(0 ${y}) scale(${0.85 + 0.15 * p})`}><rect x={-w / 2} y={-46} width={w} height={92} rx={18} fill={A.hex} stroke={INK} strokeWidth={8} /><Tx y={18} s={50} cor={DS.cor.acento.ink}>{k}</Tx></g>;
/** Porta que abre (`k` 0→1) e mostra a luz de dentro. */
export const Porta: React.FC<{ k: number }> = ({ k }) => <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={-190} y={-620} width={380} height={620} fill="#5D4636" /><rect x={-160} y={-590} width={320} height={590} fill="#2B3448" /><path d={`M-160 -590 L${160 - 270 * k} ${-590 - 34 * k} V${34 * k} L-160 0 Z`} fill="#9A6444" /><circle cx={118 - 250 * k} cy={-290} r={15} fill="#E8E2D6" strokeWidth={7} /></g>;
const Lar: React.FC = () => <g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-170} y={-40} width={340} height={220} fill="#C9B79C" /><path d="M-215 -30 L0 -190 L215 -30 Z" fill="#6E3A2C" /><rect x={-34} y={60} width={78} height={120} fill="#9A6444" /><rect x={-134} y={24} width={70} height={66} fill="#8FA7B8" /><rect x={74} y={24} width={70} height={66} fill="#8FA7B8" /></g>;
/** Relógio-personagem: fatia de `de` a `ate` (em horas do mostrador) pintada; rosto opcional. */
export const Relo: React.FC<{ t: number; s?: number; de?: number; ate?: number; verde?: boolean; rosto?: "feliz" | "espanto"; gira?: number }> = ({ t, s = 1, de = 0, ate = 0, verde = false, rosto, gira = 0 }) => {
  const R = 150; const pt = (h: number, r = R): [number, number] => { const a = (h / 12) * 2 * Math.PI - Math.PI / 2; return [r * Math.cos(a), r * Math.sin(a)]; };
  const f = Math.min(ate - de, 11.98); const [x0, y0] = pt(de), [x1, y1] = pt(de + f); const pis = (t * 0.4) % 1 < 0.05; const m = pt((ate * 12 + gira) % 12, 118), h = pt(ate + gira / 12, 78);
  return (
    <g transform={`scale(${s})`} stroke={INK} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round"><path d="M-96 -150 L-132 -186 M96 -150 L132 -186" strokeWidth={30} /><circle r={190} fill={verde ? A.hex : "#8C939F"} /><circle r={160} fill="#F4F4F2" />{f > 0.01 ? <path d={`M0 0 L${x0} ${y0} A${R} ${R} 0 ${f > 6 ? 1 : 0} 1 ${x1} ${y1} Z`} fill={verde ? A.hex : DS.cor.alerta.fundo} strokeWidth={6} /> : null}
      {Array.from({ length: 12 }, (_, i) => { const [a, b] = pt(i, 142), [d, e] = pt(i, i % 3 ? 130 : 118); return <path key={i} d={`M${a} ${b} L${d} ${e}`} strokeWidth={8} />; })}
      {rosto ? <g strokeWidth={8}>{[-50, 50].map((x) => <g key={x}><ellipse cx={x} cy={-18} rx={26} ry={pis ? 4 : 30} fill="#F4F4F2" /><circle cx={x + 5} cy={-16} r={pis ? 0 : 11} fill={INK} stroke="none" /></g>)}<path d={rosto === "feliz" ? "M-38 48 Q0 88 38 48" : "M-17 62 a17 20 0 1 0 34 0 a17 20 0 1 0 -34 0"} fill={rosto === "espanto" ? INK : "none"} /></g> : <g><path d={`M0 0 L${h[0]} ${h[1]}`} strokeWidth={17} /><path d={`M0 0 L${m[0]} ${m[1]}`} strokeWidth={11} /><circle r={13} fill={INK} /></g>}</g>
  );
};
const Carro: React.FC<{ cor: string }> = ({ cor }) => <g stroke={INK} strokeWidth={8} strokeLinejoin="round"><path d="M-84 20 V-16 L-52 -22 L-30 -58 H34 L60 -22 L88 -14 V20 Z" fill={cor} /><path d="M-20 -26 L-8 -46 H24 L38 -26 Z" fill="#8FA7B8" strokeWidth={6} />{[-46, 50].map((x) => <circle key={x} cx={x} cy={22} r={18} fill="#22252C" />)}</g>;
/** Nuvem de pensamento. */
const Nuvem: React.FC<{ children: React.ReactNode }> = ({ children }) => <g strokeLinejoin="round"><path d="M-330 120 C-430 100 -430 -30 -335 -45 C-345 -160 -200 -210 -130 -150 C-80 -225 80 -225 130 -150 C210 -205 345 -160 335 -45 C430 -30 430 100 330 120 C290 200 150 200 110 150 C60 205 -60 205 -110 150 C-150 200 -290 200 -330 120 Z" fill="#F4F4F2" stroke={INK} strokeWidth={10} />{children}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_tarde - 1.6;
  const t3 = c.p_responde - 0.6;
  const t4 = c.v_vinte - 0.3;
  const t5 = c.a_convite - 0.95;
  const t6 = c.a_comecar - 1.35;
  const t7 = c.a_avise - 1.35;
  const t8 = c.d_acabar - 1.35;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 sem resposta", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.014, hits: [c.h_marcou, c.h_tempo, c.h_dura], punch: [{ at: c.h_dura, s: 1.06 }],
      svg: (t) => { const r = t > c.h_tempo - 0.85; return (
        <>
          {!r ? <Pop t={t} at={-0.4} x={500} y={610}><Balao w={760} h={270} t={t} bico={-1.7}><Tx y={-20} s={66}>Vamos ver o apê?</Tx><g opacity={prog(t, c.h_marcou - 0.4, 0.2)}><rect x={-250} y={26} width={500} height={80} rx={18} fill={DS.cor.alerta.fundo} stroke={INK} strokeWidth={8} /><Tx y={84} s={50} cor="#F4F4F2">sem resposta</Tx></g></Balao></Pop> : <Pop t={t} at={c.h_tempo - 0.85} x={540} y={655}><Relo t={t} s={0.72 + 0.16 * prog(t, c.h_tempo - 0.5, 1.2)} de={0} ate={11.9 * prog(t, c.h_tempo - 0.5, 1.4)} rosto="espanto" /></Pop>}
          <Personagem t={t} x={290} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor={r ? "espanto" : t > c.h_marcou - 0.2 ? "triste" : "feliz"} olhar={0.6} braco={r ? gesto(t, c.h_tempo - 0.6, 10, 140) : gesto(t, 0.1, 40, 85)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.86} v={VIS.comprador} flip seed={2} humor="neutro" olhar={r ? 0.3 : -0.8} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.h_dura - 0.2} x={540} y={862} texto="DURA QUANTO?" cor="red" size={86} rot={-4} />,
      selo: (t) => <Selo t={t} at={0.02} texto="O CONVITE" />,
    },
    {
      id: "2 a tarde inteira", a: t2, b: t3, clima: "tensao", vin: 0.82, push: 0.012, hits: [c.t_tarde, c.t_transito, c.t_tres], punch: [{ at: c.t_tres, s: 1.05 }],
      svg: (t) => { const f = t < c.t_transito - 0.45 ? 0 : t < c.t_tres - 0.5 ? 1 : 2; return (
        <>
          <g stroke={INK} strokeWidth={8} fill="#F4F4F2"><circle cx={590} cy={868} r={26} /><circle cx={566} cy={922} r={16} /></g>
          <Pop t={t} at={t2 - 0.05} x={540} y={655}><g transform="scale(0.93)"><Nuvem>
            {f === 0 ? <g transform="translate(0 0)"><Relo t={t} s={0.72} de={2} ate={2 + 4 * prog(t, c.t_tarde - 0.5, 0.9)} /></g> : null}
            {f === 1 ? <g>{["#A5483F", "#59606E", "#C9B79C"].map((k, i) => <g key={k} transform={`translate(${-220 + i * 220 + 6 * Math.sin(t * 6 + i)} -40)`}><Carro cor={k} /></g>)}{["#8C939F", "#6E3A2C", "#3A4A60"].map((k, i) => <g key={k} transform={`translate(${-220 + i * 220 - 6 * Math.sin(t * 6 + i)} 82)`}><Carro cor={k} /></g>)}</g> : null}
            {f === 2 ? <g>{[0, 1, 2].map((i) => <Pop key={i} t={t} at={c.t_tres - 0.45 + i * 0.17} x={-220 + i * 220} y={-16}><g transform="scale(0.5)"><Lar /></g><Tx y={140} s={56}>{`+${i + 1}`}</Tx></Pop>)}</g> : null}
          </Nuvem></g></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.comprador} seed={2} acentos={ac} humor={f === 0 ? "neutro" : "espanto"} olhar={0.4 * Math.sin(t * 2)} braco={gesto(t, c.t_tres - 0.4, 10, 140)} bracoE={-gesto(t, c.t_tres - 0.4, 10, 140)} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NA CABEÇA DELE" cor="red" />,
    },
    {
      id: "3 está corrida", a: t3, b: t4, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.p_corrida], punch: [{ at: c.p_corrida, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.p_responde - 0.2} x={560} y={610}><Balao w={780} h={300} t={t} bico={1.6}><Tx y={-24} s={72}>Essa semana</Tx><Tx y={72} s={72}>está corrida.</Tx></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.86} v={VIS.A} seed={3} humor="triste" olhar={0.6} />
          <Personagem t={t} x={790} y={FLOOR} s={0.88} v={VIS.comprador} flip seed={2} acentos={ac} humor="neutro" olhar={-0.6} braco={gesto(t, c.p_corrida - 0.4, 10, 95)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="A DESCULPA" cor="red" />,
    },
    {
      id: "4 vinte minutos", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.016, hits: [c.v_vinte, c.v_arriscar], punch: [{ at: c.v_arriscar, s: 1.06 }],
      svg: (t) => { const n = t > c.v_arriscar - 1.3; return (
        <>
          <Pop t={t} at={t4 - 0.05} x={305} y={635}><g opacity={n ? 0.6 : 1}><Relo t={t} s={0.86} de={0} ate={4 * prog(t, c.v_vinte - 0.1, 0.5)} verde /></g></Pop>
          {n ? <Pop t={t} at={c.v_arriscar - 1.3} x={775} y={635}><Relo t={t} s={0.86} de={0} ate={11.9 * prog(t, c.v_arriscar - 1.1, 0.9)} /></Pop> : null}
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.comprador} seed={2} acentos={ac} humor={n ? "espanto" : "feliz"} olhar={n ? 0.8 : -0.8} braco={n ? gesto(t, c.v_arriscar - 0.5, 10, 95) : 10} bracoE={n ? -10 : -gesto(t, c.v_vinte, 10, 130)} />
        </>
      ); },
      html: (t) => (<><Carimbo t={t} at={c.v_vinte + 0.1} x={305} y={850} texto="20 MIN" cor="green" size={66} rot={-3} /><Carimbo t={t} at={c.v_arriscar - 0.35} x={775} y={850} texto="A TARDE" cor="red" size={66} rot={3} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 mude o convite", a: t5, b: t6, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_convite, c.a_sabado, c.a_dez, c.a_so], punch: [{ at: c.a_so, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t5 - 0.05} x={540} y={645}><Papel titulo="CONVITE" w={660} h={460}><g opacity={0.16} stroke="none">{[-66, 38, 142].map((y) => <rect key={y} x={-280} y={y - 46} width={560} height={92} rx={18} fill={INK} />)}</g><Item y={-66} p={prog(t, c.a_sabado - 0.25, 0.2)} k="SÁBADO" w={560} /><Item y={38} p={prog(t, c.a_dez - 0.25, 0.2)} k="10h às 10h20" w={560} /><Item y={142} p={prog(t, c.a_so - 0.5, 0.2)} k="1 IMÓVEL SÓ" w={560} /></Papel></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.a_convite - 0.2, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="MUDE O CONVITE" cor="green" />,
    },
    {
      id: "6 começo e fim", a: t6, b: t7, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_comecar, c.a_acabar, c.a_cumpra], punch: [{ at: c.a_cumpra, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t6 - 0.05} x={540} y={600}><Relo t={t} s={0.92} de={0} ate={0.02 + 3.98 * prog(t, c.a_comecar, Math.max(0.4, c.a_acabar - c.a_comecar))} verde rosto="feliz" /></Pop>
          {([["COMEÇA", "10h", c.a_comecar, 195], ["ACABA", "10h20", c.a_acabar, 885]] as [string, string, number, number][]).map(([a, b, at, x]) => t > at - 0.3 ? <Pop key={a} t={t} at={at - 0.3} x={x} y={600}><g stroke={INK} strokeWidth={9} strokeLinejoin="round"><rect x={-125} y={-90} width={250} height={180} rx={22} fill={A.hex} /><Tx y={-18} s={48} cor={DS.cor.acento.ink}>{a}</Tx><Tx y={58} s={72} cor={DS.cor.acento.ink}>{b}</Tx></g></Pop> : null)}
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4 * Math.sin(t * 2)} braco={gesto(t, c.a_acabar - 0.3, 10, 95)} bracoE={-gesto(t, c.a_comecar - 0.3, 10, 95)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.a_cumpra - 0.2} x={540} y={850} texto="E CUMPRA" cor="green" size={90} rot={-4} />,
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="COMEÇO E FIM" cor="green" />,
    },
    {
      id: "7 quer continuar", a: t7, b: t8, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_avise, c.a_continuar], punch: [{ at: c.a_continuar, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t7 - 0.05} x={500} y={610}><Balao w={800} h={320} t={t} bico={-1.6}><Tx y={-52} s={62}>Deu o nosso tempo.</Tx><g opacity={prog(t, c.a_continuar - 0.6, 0.2)}><rect x={-310} y={0} width={620} height={110} rx={22} fill={A.hex} stroke={INK} strokeWidth={8} /><Tx y={76} s={66} cor={DS.cor.acento.ink}>Quer continuar?</Tx></g></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.7} braco={gesto(t, c.a_avise, 10, 110)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.86} v={VIS.comprador} flip seed={2} acentos={ac} humor={t > c.a_continuar - 0.5 ? "feliz" : "neutro"} olhar={0.5} braco={gesto(t, c.a_continuar - 0.1, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="AOS 20 MINUTOS" cor="green" />,
    },
    {
      id: "8 fácil de começar", a: t8, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_acabar, c.d_comecar], punch: [{ at: c.d_comecar, s: 1.06 }],
      svg: (t) => { const k = prog(t, c.d_comecar - 1.0, 0.5); return (
        <>
          <Pop t={t} at={t8 - 0.05} x={540} y={600}><Relo t={t} s={0.92} de={0} ate={4} verde rosto="feliz" /></Pop>
          <g transform={`translate(560 ${FLOOR}) scale(1.0 0.77)`}><Porta k={k} /></g>
          <Holofote x={560} chao={FLOOR} w={760} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={215} y={FLOOR} s={0.84} v={VIS.A} seed={3} humor="feliz" olhar={0.7} braco={gesto(t, c.d_acabar - 0.3, 10, 85)} />
          <Personagem t={t} x={900 - 330 * prog(t, c.d_comecar - 0.6, 0.8)} y={FLOOR} s={0.84} v={VIS.comprador} flip seed={2} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.d_comecar, 10, 140)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.d_comecar - 0.1} x={540} y={852} texto="FÁCIL DE COMEÇAR" cor="green" size={78} rot={-3} />,
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="10h ÀS 10h20" cor="green" />,
      flash: c.d_comecar,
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
