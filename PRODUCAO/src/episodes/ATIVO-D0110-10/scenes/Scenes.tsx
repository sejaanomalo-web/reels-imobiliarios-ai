import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, Casa, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0110-10 — "Ele filmou a visita inteira" (grade 10/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O cliente filma torto → em casa ninguém entende → chão, teto, meia pia e a vaga → para que lado fica a sala? → cômodos soltos, falta o caminho →
 * o corretor grava um minuto da porta à janela → a visita de quem ficou em casa. Cena ilustrativa.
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
const CLI = { ...VIS.comprador, cabeloTipo: "curto" as const };
const ELA = { ...VIS.comprador, terno: "#6E7480", sombraTerno: "#59606E" };
/** Celular em pé com o vídeo torto: 0 chão, 1 teto, 2 meia pia, 3 a voz falando da vaga, 4 janela. */
export const Video: React.FC<{ q: 0 | 1 | 2 | 3 | 4; t: number; id: string; rot?: number; verde?: boolean }> = ({ q, t, id, rot = 0, verde = false }) => (
  <g stroke={INK} strokeWidth={9} strokeLinejoin="round"><clipPath id={id}><rect x={-150} y={-208} width={300} height={416} rx={14} /></clipPath><rect x={-172} y={-236} width={344} height={472} rx={42} fill={verde ? A.hex : "#22252C"} strokeWidth={12} />
    <g clipPath={`url(#${id})`}><rect x={-150} y={-208} width={300} height={416} fill={["#A49E92", "#D8D0C2", "#C4C8D0", "#3A4A60", "#D8D0C2"][q]} stroke="none" />
      <g transform={`rotate(${rot + 4 * Math.sin(t * 5)}) translate(${8 * Math.sin(t * 7)} 0)`}>
        {q === 0 ? <g>{[-2, -1, 0, 1, 2].map((i) => <path key={i} d={`M${i * 90} -340 V340 M-300 ${i * 100} H300`} stroke="#8F8A80" strokeWidth={6} />)}<path d="M-60 210 v-70 q0 -34 34 -34 q32 0 32 40 v64 Z M40 210 v-90 q0 -34 32 -34 q34 0 34 40 v84 Z" fill="#22252C" /></g> : null}
        {q === 1 ? <g><path d="M-300 -60 L0 20 L300 -60 M0 20 V400" stroke="#8F8A80" strokeWidth={8} fill="none" /><circle cx={40} cy={-90} r={58} fill="#F4F4F2" /><circle cx={40} cy={-90} r={24} fill="#C4C8D0" strokeWidth={6} /></g> : null}
        {q === 2 ? <g><rect x={20} y={-10} width={300} height={260} fill="#8FA7B8" /><path d="M10 -14 H320" stroke="#F4F4F2" strokeWidth={26} /><path d="M96 -26 V-116 Q96 -150 130 -150" fill="none" strokeWidth={18} /><path d="M-190 208 q-10 -150 60 -150 q70 0 56 150 Z" fill="#D9A27C" /></g> : null}
        {q === 4 ? <g><rect x={-104} y={-150} width={208} height={250} fill="#8FA7B8" strokeWidth={12} /><path d="M0 -150 V100 M-104 -25 H104" strokeWidth={10} /><path d="M-160 -170 q50 140 0 300 h-60 v-300 Z M160 -170 q-50 140 0 300 h60 v-300 Z" fill="#F4F4F2" strokeWidth={6} /></g> : null}
      </g>
      {q === 3 ? <g><Tx y={-60} s={50} cor="#F4F4F2">“…a vaga</Tx><Tx y={6} s={50} cor="#F4F4F2">é coberta”</Tx>{[0, 1, 2, 3, 4, 5, 6].map((i) => { const h = 20 + 50 * Math.abs(Math.sin(t * 9 + i * 1.3)); return <rect key={i} x={-106 + i * 32} y={110 - h / 2} width={16} height={h} rx={8} fill="#F4F4F2" stroke="none" />; })}</g> : null}
      <circle cx={-112} cy={-170} r={13} fill={DS.cor.alerta.fundo} stroke="none" opacity={Math.sin(t * 7) > -0.3 ? 1 : 0.2} /></g></g>
);
/** Sofá de casa. */
const Sofa: React.FC = () => <g stroke={INK} strokeWidth={10} strokeLinejoin="round"><path d="M-330 60 V-90 Q-330 -140 -280 -140 H280 Q330 -140 330 -90 V60 Z" fill="#3A4A60" /><rect x={-390} y={-50} width={100} height={210} rx={36} fill="#4A5C74" /><rect x={290} y={-50} width={100} height={210} rx={36} fill="#4A5C74" /><rect x={-296} y={20} width={592} height={130} rx={22} fill="#4A5C74" /></g>;
/** Cômodo solto, com o ícone e o nome. */
const Comodo: React.FC<{ k: string; on: number }> = ({ k, on }) => <g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-138} y={-70} width={276} height={140} rx={22} fill={on > 0.5 ? A.hex : "#E8E2D6"} /><Tx y={17} s={k.length > 7 ? 42 : 52} cor={on > 0.5 ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_casa - 0.55;
  const t3 = c.t_chao - 0.85;
  const t4 = c.p_sala - 1.35;
  const t5 = c.v_comodos - 0.9;
  const t6 = c.a_grave - 0.8;
  const t7 = c.a_porta - 0.95;
  const t8 = c.d_decide - 1.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 filmando", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.014, hits: [c.h_filmou], punch: [{ at: c.h_filmou, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={-0.4} x={540} y={630}><g transform={`rotate(${8 + 9 * Math.sin(t * 3)})`}><Video q={t < 1.25 ? 1 : 0} t={t} id="v1" rot={14} /></g></Pop>
          <Personagem t={t} x={360 + 40 * t} y={FLOOR} s={0.88} v={CLI} seed={2} acentos={ac} humor="feliz" olhar={0.4} braco={gesto(t, -0.4, 20, 150)} />
          <Personagem t={t} x={850} y={FLOOR} s={0.84} v={VIS.A} flip seed={3} humor="feliz" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="FILMOU TUDO" />,
    },
    {
      id: "2 em casa", a: t2, b: t3, clima: "tensao", vin: 0.82, push: 0.016, hits: [c.h_esposa, c.h_nada], punch: [{ at: c.h_nada, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t2 - 0.05} x={540} y={610}><Balao w={330} h={300} t={t} bico={0.8}><Tx y={82} s={240} cor={DS.cor.alerta.fundo}>?</Tx></Balao></Pop>
          <Personagem t={t} x={300} y={FLOOR} s={0.86} v={CLI} seed={2} humor="feliz" olhar={0.7} braco={gesto(t, t2, 30, 100)} />
          <Personagem t={t} x={785} y={FLOOR} s={0.9} v={ELA} flip seed={5} acentos={ac} humor="espanto" olhar={0.6 * Math.sin(t * 4)} braco={gesto(t, c.h_nada - 0.3, 10, 140)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.h_nada - 0.15} x={540} y={850} texto="NÃO ENTENDEU" cor="red" size={80} rot={-3} />,
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="EM CASA" cor="red" />,
    },
    {
      id: "3 o vídeo", a: t3, b: t4, clima: "dados", vin: 0.78, push: 0.012, hits: [c.t_chao, c.t_teto, c.t_pia, c.t_vaga], punch: [{ at: c.t_pia, s: 1.05 }, { at: c.t_vaga, s: 1.05 }],
      svg: (t) => { const q = t < c.t_teto - 0.1 ? 0 : t < c.t_pia - 0.45 ? 1 : t < c.t_vaga - 1.0 ? 2 : 3; return (
        <>
          <Pop t={t} at={t3 - 0.05} x={540} y={624}><g transform={`rotate(${[-7, 6, -5, 0][q]})`}><Video q={q as 0 | 1 | 2 | 3} t={t} id="v3" rot={[12, -10, 9, 0][q]} /></g></Pop>
          <Personagem t={t} x={250} y={FLOOR} s={0.84} v={CLI} seed={2} humor={q > 1 ? "triste" : "feliz"} olhar={0.6} />
          <Personagem t={t} x={830} y={FLOOR} s={0.84} v={ELA} flip seed={5} acentos={ac} humor="espanto" olhar={0.5} braco={gesto(t, c.t_pia, 10, 120)} />
        </>
      ); },
      html: (t) => t < c.t_teto - 0.1 ? <Carimbo t={t} at={c.t_chao - 0.15} x={540} y={856} texto="CHÃO" cor="white" size={76} rot={-3} /> : t < c.t_pia - 0.45 ? <Carimbo t={t} at={c.t_teto - 0.1} x={540} y={856} texto="TETO" cor="white" size={76} rot={3} /> : t < c.t_vaga - 1.0 ? <Carimbo t={t} at={c.t_pia - 0.35} x={540} y={856} texto="METADE DA PIA" cor="white" size={70} rot={-3} /> : <Carimbo t={t} at={c.t_vaga - 0.3} x={540} y={856} texto="E A SUA VOZ" cor="red" size={70} rot={2} />,
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O VÍDEO DELE" />,
    },
    {
      id: "4 para que lado", a: t4, b: t5, clima: "dilema", vin: 0.82, push: 0.014, hits: [c.p_sala, c.p_lembra, c.p_sofa], punch: [{ at: c.p_lembra, s: 1.06 }],
      svg: (t) => { const k = prog(t, c.p_lembra + 0.75, 0.3), f = prog(t, c.p_sofa - 1.2, 1.0); return (
        <>
          {k < 0.5 ? <Pop t={t} at={t4 - 0.05} x={540} y={600}><Balao w={640} h={280} t={t} bico={0.7}><Tx y={-34} s={64}>A sala fica</Tx><Tx y={38} s={64}>para que lado?</Tx><g stroke={DS.cor.alerta.fundo} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" fill="none"><path d={`M${-60 - 10 * Math.sin(t * 6)} 92 h-110 m34 -28 l-34 28 l34 28`} /><path d={`M${60 + 10 * Math.sin(t * 6)} 92 h110 m-34 -28 l34 28 l-34 28`} /></g></Balao></Pop>
            : <g transform={`translate(540 ${790 + 20 * f}) scale(${1 - 0.45 * f})`} opacity={1 - 0.55 * f}><Casa w={400} cor={f > 0.5 ? "#8C939F" : "#E8E2D6"} teto={f > 0.5 ? "#59606E" : "#B5483A"} /></g>}
          <g transform="translate(540 1420)"><Sofa /></g>
          <Personagem t={t} x={330} y={FLOOR} s={0.86} v={CLI} seed={2} acentos={ac} humor="triste" olhar={0.8 * Math.sin(t * 3)} braco={gesto(t, c.p_lembra - 0.3, 10, 150)} />
          <Personagem t={t} x={760} y={FLOOR} s={0.86} v={ELA} flip seed={5} humor="neutro" olhar={0.5} braco={gesto(t, c.p_sala - 0.4, 10, 90)} />
        </>
      ); },
      html: (t) => t < c.p_lembra + 0.8 ? <Carimbo t={t} at={c.p_lembra - 0.2} x={540} y={852} texto="NÃO LEMBRA" cor="red" size={80} rot={-3} /> : <Carimbo t={t} at={c.p_sofa - 0.3} x={540} y={856} texto="PERDEU A FORÇA" cor="red" size={70} rot={3} />,
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NO SOFÁ" cor="red" />,
    },
    {
      id: "5 faltou o caminho", a: t5, b: t6, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.v_comodos, c.v_caminho], punch: [{ at: c.v_caminho, s: 1.06 }],
      svg: (t) => { const k = prog(t, c.v_caminho - 0.45, 0.5); return (
        <>
          <path d="M250 500 C420 440 560 520 590 620 C620 740 720 760 820 720" fill="none" stroke={DS.cor.alerta.fundo} strokeWidth={16} strokeDasharray="6 34" strokeLinecap="round" opacity={k} />
          {([["SALA", 250, 500, -6], ["PIA", 590, 630, 5], ["QUARTO", 822, 480, -4]] as [string, number, number, number][]).map(([q, x, y, r], i) => <Pop key={q} t={t} at={c.v_comodos - 0.75 + i * 0.16} x={x} y={y + 8 * Math.sin(t * 2 + i)}><g transform={`rotate(${r})`}><Comodo k={q} on={0} /></g></Pop>)}
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor={k > 0.5 ? "espanto" : "neutro"} olhar={0.5 * Math.sin(t * 3)} braco={gesto(t, c.v_caminho - 0.2, 10, 140)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.v_caminho - 0.1} x={540} y={850} texto="FALTOU O CAMINHO" cor="red" size={72} rot={-3} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="A VIRADA" />,
    },
    {
      id: "6 grave você", a: t6, b: t7, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_grave, c.a_cortar], punch: [{ at: c.a_cortar, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t6 - 0.05} x={540} y={600}><g stroke={INK} strokeWidth={12} strokeLinejoin="round"><circle r={186} fill="#F4F4F2" /><path d={`M0 0 L0 -170 A170 170 0 ${prog(t, c.a_grave, 1.8) > 0.5 ? 1 : 0} 1 ${170 * Math.sin(prog(t, c.a_grave, 1.8) * 6.27)} ${-170 * Math.cos(prog(t, c.a_grave, 1.8) * 6.27)} Z`} fill={A.hex} stroke="none" /><circle r={112} fill="#F4F4F2" strokeWidth={8} /><Tx y={34} s={92}>1:00</Tx></g></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.3} braco={gesto(t, c.a_grave - 0.3, 10, 150)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.a_cortar - 0.2} x={540} y={852} texto="SEM CORTAR" cor="green" size={80} rot={-3} />,
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="GRAVE VOCÊ" cor="green" />,
    },
    {
      id: "7 da porta à janela", a: t7, b: t8, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_porta, c.a_corredor, c.a_quarto, c.a_janela], punch: [{ at: c.a_janela, s: 1.05 }],
      svg: (t) => { const p = [prog(t, c.a_porta - 0.25, 0.2), prog(t, c.a_corredor - 0.25, 0.2), prog(t, c.a_quarto - 0.25, 0.2), prog(t, c.a_janela - 0.2, 0.2)]; const xy: [number, number][] = [[300, 500], [780, 500], [780, 730], [300, 730]]; const linha = Math.min(1, 0.02 + (p[1] + p[2] + p[3]) / 3); return (
        <>
          <path d="M300 500 H780 V730 H300" fill="none" stroke={INK} strokeWidth={40} strokeLinejoin="round" /><path d="M300 500 H780 V730 H300" fill="none" stroke="#8C939F" strokeWidth={22} strokeLinejoin="round" /><path d="M300 500 H780 V730 H300" fill="none" stroke={A.hex} strokeWidth={22} strokeLinejoin="round" pathLength={1} strokeDasharray={`${linha} 1.01`} />
          {["PORTA", "CORREDOR", "QUARTO", "JANELA"].map((q, i) => <Pop key={q} t={t} at={t7 - 0.05 + i * 0.08} x={xy[i][0]} y={xy[i][1]}><g transform={`scale(${q === "CORREDOR" ? 1.12 : 1.05})`}><Comodo k={q} on={p[i]} /></g></Pop>)}
          <Holofote x={540} chao={FLOOR} w={760} p={0.8} />
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6 * Math.sin(t * 1.4)} braco={gesto(t, c.a_porta - 0.2, 10, 140)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.a_janela + 0.35} x={540} y={862} texto="EM SILÊNCIO" cor="green" size={64} rot={-3} />,
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="DIGA ONDE ESTÁ" cor="green" size={52} />,
    },
    {
      id: "8 a visita dela", a: t8, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_decide, c.d_visita], punch: [{ at: c.d_visita, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t8 - 0.05} x={540} y={632}><g transform="scale(0.84)"><Video q={4} t={t * 0.15} id="v8" verde /></g></Pop>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={290} y={FLOOR} s={0.86} v={ELA} seed={5} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.d_decide, 10, 140)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.86} v={CLI} flip seed={2} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.d_visita - 0.2, 10, 110)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.d_visita - 0.15} x={540} y={858} texto="A VISITA DELA" cor="green" size={80} rot={-3} />,
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ELA TAMBÉM DECIDE" cor="green" size={52} />,
      flash: c.d_visita,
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
