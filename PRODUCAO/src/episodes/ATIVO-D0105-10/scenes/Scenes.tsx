import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0105-10 — "Cadê o lustre?" (grade 05/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Chave na mão e um fio no teto → sumiram o armário e o ar → a ligação: "era meu" → ninguém perguntou o que ficava → FICA OU VAI?, item por item →
 * foto, duas listas, contrato → o que não está escrito vai embora no caminhão. Situação ilustrativa.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
export const Fone: React.FC = () => <g><rect x={-20} y={-36} width={40} height={70} rx={8} fill="#22252C" stroke={INK} strokeWidth={5} /><rect x={-13} y={-26} width={26} height={48} rx={3} fill="#8FA7B8" /></g>;
/** Caminhão de mudança visto de lado; rodas giram com o deslocamento. */
export const Caminhao: React.FC<{ x: number; y: number; s?: number; roda?: number }> = ({ x, y, s = 1, roda = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-250} y={-250} width={330} height={200} rx={10} fill="#D7883A" stroke={INK} strokeWidth={9} />
    <text x={-85} y={-130} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={54} fill="#fff" stroke={INK} strokeWidth={9} paintOrder="stroke">MUDANÇA</text>
    <path d="M80 -200 h90 q22 0 32 24 l36 66 v60 h-158 Z" fill="#E9E2D6" stroke={INK} strokeWidth={9} strokeLinejoin="round" /><path d="M104 -176 h60 q10 0 16 14 l22 44 h-98 Z" fill="#8FA7B8" stroke={INK} strokeWidth={6} />
    <rect x={-262} y={-56} width={508} height={24} fill="#3A3F4A" stroke={INK} strokeWidth={7} />
    {[-160, 150].map((k) => <g key={k} transform={`translate(${k} -28) rotate(${roda})`}><circle r={42} fill="#22252C" stroke={INK} strokeWidth={8} /><circle r={16} fill="#B8BDC6" /><line x1={-16} y1={0} x2={16} y2={0} stroke={INK} strokeWidth={5} /></g>)}
  </g>
);
/** Lustre de cinco braços; `k` = luz acesa; `fant` = só o contorno tracejado. */
export const Lustre: React.FC<{ k?: number; fant?: boolean }> = ({ k = 1, fant = false }) => (
  <g stroke={fant ? "#F4F4F2" : INK} strokeWidth={fant ? 6 : 8} fill="none" strokeLinejoin="round" strokeLinecap="round" strokeDasharray={fant ? "16 14" : undefined}>
    {k > 0.05 && !fant ? <circle cy={40} r={210} fill="#F4F4F2" opacity={0.13 * k} stroke="none" /> : null}
    <path d="M0 -150 V-20" strokeWidth={fant ? 6 : 13} /><path d="M-26 -20 H26 L16 74 H-16 Z" fill={fant ? "none" : "#9A6444"} />
    {[-150, -78, 78, 150].map((x) => <path key={x} d={`M0 60 Q${x * 0.6} 110 ${x} 26`} stroke={fant ? "#F4F4F2" : "#B9712C"} strokeWidth={fant ? 6 : 15} />)}
    {[-150, -78, 0, 78, 150].map((x) => <g key={x} transform={`translate(${x} ${x === 0 ? 108 : 0})`}><path d="M-25 22 H25 L17 38 H-17 Z" fill={fant ? "none" : "#9A6444"} /><ellipse cy={-8} rx={19} ry={29} fill={fant ? "none" : k > 0.4 ? "#F4F4F2" : "#8A93A3"} /></g>)}
  </g>
);
/** Fio solto no teto, balançando. */
export const Fio: React.FC<{ t: number }> = ({ t }) => { const b = 12 * Math.sin(t * 2.3); return (
  <g strokeLinecap="round" fill="none"><rect x={-46} y={-26} width={92} height={28} rx={8} fill="#C9CDD4" stroke={INK} strokeWidth={8} /><path d={`M0 4 Q${b} 90 ${b * 1.6} 170`} stroke={INK} strokeWidth={20} /><path d={`M0 4 Q${b} 90 ${b * 1.6} 170`} stroke="#8A93A3" strokeWidth={9} /><path d={`M${b * 1.6} 170 q-34 24 -30 62 M${b * 1.6} 170 q34 24 30 62`} stroke="#D7883A" strokeWidth={11} /></g>
); };
const Ar: React.FC<{ fant?: boolean }> = ({ fant = false }) => <g stroke={fant ? "#F4F4F2" : INK} strokeWidth={fant ? 6 : 9} strokeDasharray={fant ? "16 14" : undefined} fill={fant ? "none" : "#C9CDD4"} strokeLinejoin="round"><rect x={-170} y={-62} width={340} height={124} rx={24} /><path d="M-136 30 H136" fill="none" />{fant ? null : <circle cx={130} cy={-24} r={9} fill={A.hex} stroke="none" />}</g>;
const Armario: React.FC<{ fant?: boolean }> = ({ fant = false }) => <g stroke={fant ? "#F4F4F2" : INK} strokeWidth={fant ? 6 : 9} strokeDasharray={fant ? "16 14" : undefined} fill={fant ? "none" : "#9A6444"} strokeLinejoin="round"><rect x={-190} y={-100} width={380} height={200} rx={8} /><path d="M-63 -100 V100 M63 -100 V100" fill="none" />{fant ? null : <g fill="#F4F4F2" stroke="none"><circle cx={-82} cy={0} r={8} /><circle cx={-44} cy={0} r={8} /><circle cx={82} cy={0} r={8} /></g>}</g>;
const Cortina: React.FC = () => <g stroke={INK} strokeWidth={9} strokeLinejoin="round"><rect x={-96} y={-86} width={192} height={180} fill="#5F7384" /><path d="M-120 -86 H-30 Q-40 20 -84 104 H-120 Z" fill="#6E3A2C" /><path d="M120 -86 H30 Q40 20 84 104 H120 Z" fill="#6E3A2C" /><path d="M-140 -92 H140" strokeWidth={16} strokeLinecap="round" /></g>;
/** Parafusos que sobraram na parede. */
const Furos: React.FC<{ w: number; h: number }> = ({ w, h }) => <g fill="#8A93A3" stroke={INK} strokeWidth={5}>{[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => <circle key={i} cx={a * w} cy={b * h} r={11} />)}</g>;
/** Lista FICA / VAI. */
const Lista: React.FC<{ tit: string; verde: boolean; itens: string[]; t: number; at: number }> = ({ tit, verde, itens, t, at }) => (
  <g stroke={INK} strokeLinejoin="round"><rect x={-178} y={-190} width={356} height={380} rx={16} fill="#E8E2D6" strokeWidth={9} /><path d="M-178 -174 a16 16 0 0 1 16 -16 h324 a16 16 0 0 1 16 16 v78 h-356 Z" fill={verde ? A.hex : "#59606E"} strokeWidth={9} /><text y={-122} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={58} fill={verde ? DS.cor.acento.ink : "#F4F4F2"} stroke="none">{tit}</text>
    {itens.map((k, i) => { const p = prog(t, at + i * 0.16, 0.2); return <g key={k} opacity={p}><circle cx={-136} cy={-42 + i * 74} r={13} fill={verde ? A.hex : "#59606E"} strokeWidth={5} /><text x={-104} y={-27 + i * 74} fontFamily={F.sans} fontWeight={800} fontSize={42} fill={INK} stroke="none">{k}</text></g>; })}</g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_cozinha - 0.9;
  const t3 = c.t_quarto - 0.35;
  const t4 = c.p_bravo - 0.7;
  const t5 = c.v_razao - 1.3;
  const t6 = c.a_casa - 1.2;
  const t7 = c.a_fotografe - 0.35;
  const t8 = c.d_escrito - 1.05;
  const tFim = c.cta_quer - 0.05;
  const itens = [c.a_lustre, c.a_lustre + (c.a_cortina - c.a_lustre) * 0.36, c.a_lustre + (c.a_cortina - c.a_lustre) * 0.7, c.a_cortina];
  const teto = <g><rect x={0} y={0} width={1080} height={462} fill="#1B1E25" opacity={0.85} /><line x1={0} x2={1080} y1={462} y2={462} stroke={INK} strokeWidth={12} /></g>;
  return [
    {
      id: "1 o fio no teto", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.014, hits: [c.h_chave, c.h_lustre, c.h_fio], punch: [{ at: c.h_fio, s: 1.06 }],
      svg: (t) => (
        <>
          {teto}<g transform="translate(540 464)"><Fio t={t} /></g>
          {t > c.h_lustre - 0.25 ? <g transform="translate(540 625)" opacity={0.75 * prog(t, c.h_lustre - 0.25, 0.25)}><Lustre fant k={0} /></g> : null}
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.comprador} seed={2} acentos={ac} humor={t > c.h_lustre - 0.2 ? "espanto" : "feliz"} braco={t > c.h_lustre - 0.3 ? gesto(t, c.h_lustre - 0.3, 95, 150) : 95} item={<g stroke={A.hex} strokeWidth={9} fill="none" strokeLinecap="round"><circle cy={-22} r={15} /><path d="M0 -7 v44 M0 20 h14 M0 34 h14" /></g>} />
        </>
      ),
      html: (t) => (<>{t < c.h_lustre - 0.25 ? <Etiqueta t={t} at={-0.2} x={250} y={800} texto="CHAVE NA MÃO" cor="white" size={46} /> : null}<Carimbo t={t} at={c.h_fio - 0.05} x={540} y={850} texto="CADÊ O LUSTRE?" cor="red" size={70} rot={-3} /></>),
      selo: (t) => <Selo t={t} at={0.02} texto="DIA DA ENTREGA" />,
    },
    {
      id: "2 a cozinha", a: t2, b: t3, clima: "conflito", vin: 0.84, push: 0.012, hits: [c.t_cozinha, c.t_armario], punch: [{ at: c.t_armario, s: 1.05 }],
      svg: (t) => (
        <>
          <g transform="translate(540 600)">{t < c.t_armario - 0.1 ? null : <Furos w={150} h={66} />}<Armario fant /></g>
          <g stroke={INK} strokeWidth={9}><rect x={610} y={1290} width={400} height={250} fill="#59606E" /><rect x={590} y={1262} width={440} height={34} fill="#C9CDD4" /><path d="M810 1262 V1190 q0 -40 44 -40 v22" fill="none" stroke="#8A93A3" strokeWidth={16} /></g>
          <Personagem t={t} x={350} y={FLOOR} s={0.84} v={VIS.comprador} seed={2} acentos={ac} humor="espanto" olhar={0.6} braco={gesto(t, c.t_armario - 0.4, 10, 130)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.t_armario - 0.1} x={540} y={820} texto="SEM ARMÁRIO" cor="red" size={84} rot={-3} />,
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NA COZINHA" cor="red" />,
    },
    {
      id: "3 o quarto", a: t3, b: t4, clima: "tensao", vin: 0.84, push: 0.014, hits: [c.t_quarto, c.t_quarto + 0.8], punch: [{ at: c.t_quarto + 0.8, s: 1.05 }],
      svg: (t) => (
        <>
          <g transform="translate(540 590)"><Furos w={130} h={34} /><Ar fant /><path d="M176 40 q60 20 54 90" stroke="#C9CDD4" strokeWidth={16} fill="none" strokeLinecap="round" /></g>
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.comprador} seed={2} acentos={ac} humor="bravo" braco={gesto(t, c.t_quarto + 0.4, 10, 90)} bracoE={-gesto(t, c.t_quarto + 0.4, 10, 90)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.t_quarto + 0.75} x={540} y={820} texto="NEM O AR" cor="red" size={92} rot={-4} />,
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NO QUARTO" cor="red" />,
    },
    {
      id: "4 a ligação", a: t4, b: t5, clima: "conflito", vin: 0.82, push: 0.012, hits: [c.p_bravo, c.p_meu], punch: [{ at: c.p_meu, s: 1.05 }],
      svg: (t) => { const m = t > c.p_tranquilo - 0.9; return (
        <>
          <path d="M560 300 L500 960 M590 1100 L520 1600" stroke={INK} strokeWidth={16} />
          <Pop t={t} at={c.p_tranquilo - 0.8} x={800} y={620}><g transform="scale(0.95)"><Lustre k={1} /></g></Pop>
          <Personagem t={t} x={270} y={FLOOR} s={0.84} v={VIS.comprador} seed={2} acentos={ac} humor="bravo" olhar={0.6} fala={!m} braco={gesto(t, t4 + 0.05, 10, 128)} item={<Fone />} />
          {m ? <Personagem t={t} x={800} y={FLOOR} s={0.84} v={VIS.lider} flip seed={6} humor="feliz" olhar={0.5} braco={128} item={<Fone />} /> : null}
        </>
      ); },
      html: (t) => (<><Carimbo t={t} at={c.p_bravo - 0.15} x={265} y={640} texto="LEVARAM!" cor="red" size={72} rot={-6} /><Etiqueta t={t} at={c.p_meu - 0.15} x={775} y={850} texto="“ISSO ERA MEU”" cor="white" size={44} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="A LIGAÇÃO" cor="red" />,
    },
    {
      id: "5 ninguém perguntou", a: t5, b: t6, clima: "dilema", vin: 0.8, push: 0.012, hits: [c.v_razao, c.v_perguntou], punch: [{ at: c.v_perguntou, s: 1.05 }],
      svg: (t) => { const p = t > c.v_perguntou - 0.3; return (
        <>
          <Pop t={t} at={t5 - 0.1} x={540} y={590}><Lustre k={0.6} /></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.84} v={VIS.comprador} seed={2} acentos={ac} humor={p ? "espanto" : "bravo"} olhar={0.8} braco={gesto(t, c.v_razao - 0.5, 10, 140)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.84} v={VIS.lider} flip seed={6} humor={p ? "espanto" : "bravo"} olhar={0.8} braco={gesto(t, c.v_razao - 0.5, 10, 140)} />
        </>
      ); },
      html: (t) => (<>{t < c.v_perguntou - 0.45 ? <><Etiqueta t={t} at={c.v_razao - 0.5} x={240} y={800} texto="É MEU" cor="white" size={58} /><Etiqueta t={t} at={c.v_razao - 0.35} x={840} y={800} texto="É MEU" cor="white" size={58} /></> : null}<Carimbo t={t} at={c.v_perguntou - 0.1} x={540} y={815} texto="NINGUÉM PERGUNTOU" cor="red" size={74} rot={-3} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="A VIRADA" cor="green" />,
    },
    {
      id: "6 fica ou vai", a: t6, b: t7, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_aponte, c.a_fica, c.a_lustre, c.a_cortina], punch: [{ at: c.a_fica, s: 1.04 }],
      svg: (t) => (
        <>
          {t > itens[0] - 0.4 ? itens.map((at, i) => <Pop key={i} t={t} at={at - 0.25} x={174 + i * 244} y={640}><rect x={-110} y={-120} width={220} height={240} rx={22} fill="#1B1E25" stroke={A.hex} strokeWidth={7} /><g transform={`translate(0 ${i === 0 ? 0 : 4}) scale(${[0.52, 0.47, 0.5, 0.66][i]})`}>{i === 0 ? <Lustre k={1} /> : i === 1 ? <Armario /> : i === 2 ? <Ar /> : <Cortina />}</g></Pop>) : null}
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={330 + 30 * prog(t, t6, 0.9)} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} braco={gesto(t, c.a_aponte - 0.35, 10, 140)} />
          <Personagem t={t} x={720 + 30 * prog(t, t6, 0.9)} y={FLOOR} s={0.82} v={VIS.lider} seed={6} humor="feliz" olhar={-0.3} />
        </>
      ),
      html: (t) => (<>{t < itens[0] - 0.4 ? <Carimbo t={t} at={c.a_fica - 0.15} x={540} y={650} texto="FICA OU VAI?" cor="green" size={110} rot={-3} /> : <Etiqueta t={t} at={itens[0] - 0.35} x={540} y={855} texto="ITEM POR ITEM" cor="green" size={50} />}</>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ANTES DA PROPOSTA" cor="green" />,
    },
    {
      id: "7 duas listas no contrato", a: t7, b: t8, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_fotografe, c.a_listas, c.a_contrato], punch: [{ at: c.a_contrato, s: 1.04 }],
      svg: (t) => { const l = c.a_listas - 0.45; const j = prog(t, c.a_contrato - 0.35, 0.3); return (
        <>
          {t < l ? <g><Pop t={t} at={c.a_fotografe - 0.3} x={540} y={620}><g stroke={INK} strokeWidth={10}><rect x={-230} y={-170} width={460} height={340} rx={14} fill="#F4F4F2" /><rect x={-202} y={-144} width={404} height={246} fill="#3A3F4A" /><g transform="translate(0 -28) scale(0.68)"><Lustre k={1} /></g></g></Pop><rect x={0} y={0} width={1080} height={1920} fill="#fff" opacity={0.35 * Math.max(0, 1 - Math.abs(t - c.a_fotografe - 0.05) * 9)} /></g>
            : <g><g transform={`translate(${320 + 20 * j} 640)`}><Pop t={t} at={l} x={0} y={0} rot={-2}><Lista tit="FICA" verde itens={["Lustre", "Armário", "Ar"]} t={t} at={l + 0.2} /></Pop></g><g transform={`translate(${760 - 20 * j} 640)`}><Pop t={t} at={l + 0.15} x={0} y={0} rot={2}><Lista tit="VAI" verde={false} itens={["Cortina", "Espelho"]} t={t} at={l + 0.35} /></Pop></g></g>}
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" braco={gesto(t, c.a_fotografe - 0.35, 10, t < l ? 120 : 60)} item={<Fone />} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.a_contrato - 0.1} x={540} y={850} texto="NO CONTRATO" cor="green" size={76} rot={-3} />,
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="FOTO E LISTA" cor="green" />,
    },
    {
      id: "8 vai embora no caminhão", a: t8, b: tFim, clima: "tensao", vin: 0.78, push: 0.012, hits: [c.d_escrito, c.d_caminhao], punch: [{ at: c.d_escrito, s: 1.04 }],
      svg: (t) => { const k = prog(t, c.d_caminhao - 1.0, 1.7); const xk = 560 + 470 * k * k; return (
        <>
          <Pop t={t} at={t8 - 0.1} x={540} y={620}><g stroke={INK} strokeWidth={9}><rect x={-150} y={-185} width={300} height={370} rx={14} fill="#E8E2D6" /><text y={-118} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={44} fill={INK} stroke="none">CONTRATO</text>{[-70, -20, 30, 80, 130].map((y) => <line key={y} x1={-108} x2={108} y1={y} y2={y} stroke="#A9AFB9" strokeWidth={9} strokeDasharray="20 16" />)}</g></Pop>
          <g transform={`translate(${xk} 1540)`}><Caminhao x={0} y={0} s={1.12} roda={(xk - 560) * 1.4} /><g transform="translate(-92 -386) scale(0.72) rotate(6)"><Lustre k={0} /></g></g>
          <Personagem t={t} x={145} y={FLOOR} s={0.74} v={VIS.comprador} seed={2} acentos={ac} humor="triste" olhar={0.9} braco={gesto(t, c.d_caminhao - 0.8, 10, 140)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.d_escrito - 0.15} x={540} y={835} texto="NÃO ESTÁ ESCRITO" cor="red" size={76} rot={-3} />,
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="SEM LISTA" cor="red" />,
      flash: c.d_escrito,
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
