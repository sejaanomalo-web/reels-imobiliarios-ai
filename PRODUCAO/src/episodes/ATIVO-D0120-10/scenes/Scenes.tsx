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
 * ATIVO-D0120-10 — "Digitando…" (grade 20/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Os três pontinhos → a espera na tela → a pergunta escrita e apagada → a vergonha → a mensagem que se responde com sim.
 * Situação ilustrativa.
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
export const CLI = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
const RED = DS.cor.alerta.fundo;
const X: React.FC<{ p: number; w?: number; h?: number }> = ({ p, w = 150, h = 130 }) => p < 0.02 ? null : <g fill="none" strokeLinecap="round">{[[INK, 46], [RED, 28]].map(([cor, e]) => <path key={String(cor)} d={`M${-w} ${-h} L${-w + 2 * w * p} ${-h + 2 * h * p} M${w} ${-h} L${w - 2 * w * p} ${-h + 2 * h * p}`} stroke={String(cor)} strokeWidth={Number(e)} />)}</g>;
/** Celular de frente com a conversa; `pts` = pontinhos (0–1), `msg` = linhas do balão. */
export const Cel: React.FC<{ t: number; pts?: number; msg?: string[]; fs?: number; verde?: boolean; st?: string }> = ({ t, pts = 0, msg, fs = 60, verde = false, st = "" }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-400} y={-225} width={800} height={450} rx={60} fill="#22252C" /><rect x={-366} y={-192} width={732} height={384} rx={34} fill="#3A4A60" strokeWidth={8} /><path d="M-366 -110 H366" strokeWidth={6} /><circle cx={-310} cy={-150} r={24} fill="#C9CDD4" strokeWidth={6} /><text x={-268} y={-136} fontFamily={F.sans} fontWeight={700} fontSize={42} fill="#F4F4F2" strokeWidth={0}>Cliente</text>{st ? <text x={340} y={-136} textAnchor="end" fontFamily={F.sans} fontWeight={700} fontSize={38} fill={pts > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={0}>{st}</text> : null}
  {pts > 0.02 ? <g opacity={pts} transform="translate(0 45)"><rect x={-200} y={-80} width={400} height={160} rx={70} fill="#F4F4F2" strokeWidth={10} />{[0, 1, 2].map((i) => <circle key={i} cx={-96 + i * 96} cy={-26 * Math.max(0, Math.sin(t * 7 - i * 0.9))} r={28} fill="#22252C" strokeWidth={0} />)}</g> : null}
  {msg ? <g transform="translate(0 45)"><rect x={-345} y={-122} width={690} height={244} rx={34} fill={verde ? A.hex : "#F4F4F2"} strokeWidth={10} />{msg.map((m, i) => <Tx key={i} y={(i - (msg.length - 1) / 2) * fs * 1.22 + fs * 0.35} s={fs} cor={verde ? DS.cor.acento.ink : INK}>{m}</Tx>)}</g> : null}
</g>;
const Relog: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={14} strokeLinecap="round"><circle r={170} fill="#F4F4F2" /><circle r={12} fill={INK} />{[0, 90, 180, 270].map((g) => <path key={g} d="M0 -146 V-122" transform={`rotate(${g})`} />)}<path d="M0 0 V-100" transform={`rotate(${t * 110})`} stroke={A.hex} strokeWidth={18} /><path d="M0 0 H66" /></g>;
/** Cadeado; `p` = abertura. */
const Cadeado: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><path d="M-80 -40 V-110 A80 80 0 0 1 80 -110 V-40" fill="none" strokeWidth={56} transform={`translate(0 ${-14 * p}) rotate(${-24 * p} -80 -40)`} /><path d="M-80 -40 V-110 A80 80 0 0 1 80 -110 V-40" fill="none" stroke="#C9CDD4" strokeWidth={30} transform={`translate(0 ${-14 * p}) rotate(${-24 * p} -80 -40)`} /><rect x={-150} y={-50} width={300} height={240} rx={34} fill={p > 0.4 ? A.hex : "#8E9096"} /><Tx y={126} s={160} cor={p > 0.4 ? DS.cor.acento.ink : INK}>?</Tx></g>;
/** Bochechas vermelhas sobre o rosto do personagem central (s 0.96). */
const Bochecha: React.FC<{ p: number }> = ({ p }) => <g fill={RED} opacity={0.6 * p}><ellipse cx={478} cy={1172} rx={26} ry={16} /><ellipse cx={602} cy={1172} rx={26} ry={16} /></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_nada - 0.95;
  const t3 = c.t_tela - 1.1;
  const t4 = c.t_some - 0.35;
  const t5 = c.t_perdi - 0.75;
  const t6 = c.t_perdi + 0.55;
  const t7 = c.p_pergunta - 0.95;
  const t8 = c.p_apagou - 0.4;
  const t9 = c.v_vergonha - 1.3;
  const t10 = c.v_boba - 1.4;
  const t11 = c.a_interrogacao - 1.3;
  const t12 = c.a_espere - 0.25;
  const t13 = c.a_condominio - 1.7;
  const t14 = c.a_explique - 0.75;
  const t15 = c.a_sim - 1.35;
  const t16 = c.a_sim + 0.6;
  const t17 = c.d_travando - 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 digitando", a: 0, b: t2, clima: "evento", vin: 0.82, push: 0.02, hits: [c.h_digitando], punch: [{ at: c.h_digitando, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={-0.3} x={540} y={650}><Cel t={t} pts={1} st="digitando…" /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="LÁ VEM A RESPOSTA" cor="green" size={56} />,
    },
    {
      id: "2 não manda nada", a: t2, b: t3, clima: "tensao", vin: 0.82, push: 0.014, hits: [c.h_nada], punch: [{ at: c.h_nada, s: 1.07 }],
      svg: (t) => (
        <>
          <g transform="translate(540 650)"><Cel t={t} pts={1 - prog(t, c.h_nada - 0.35, 0.2)} st={t > c.h_nada - 0.2 ? "" : "digitando…"} /></g>
          <Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor={t > c.h_nada - 0.1 ? "triste" : "espanto"} olhar={0} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="E NADA" cor="red" size={64} />,
    },
    {
      id: "3 olhando a tela", a: t3, b: t4, clima: "neutra", vin: 0.86, push: 0.02, hits: [c.t_tela], punch: [{ at: c.t_tela, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t3} x={540} y={620}><Relog t={t} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.4 * Math.sin(t * 3)} braco={110} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VOCÊ, ESPERANDO" size={56} />,
    },
    {
      id: "4 ele some", a: t4, b: t5, clima: "tensao", vin: 0.82, push: 0.014, hits: [c.t_some], punch: [{ at: c.t_some, s: 1.05 }],
      svg: (t) => (
        <>
          <g transform="translate(540 650)"><Cel t={t} st="saiu" /></g>
          <Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ELE SUMIU" cor="red" size={60} />,
    },
    {
      id: "5 perdi", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.02, hits: [c.t_perdi], punch: [{ at: c.t_perdi, s: 1.08 }],
      svg: (t) => <Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} />,
      html: (t) => <Carimbo t={t} at={c.t_perdi - 0.12} x={540} y={640} texto="PERDI!" cor="white" size={190} rot={-6} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="VOCÊ JÁ PENSA" cor="red" size={56} />,
    },
    {
      id: "6 do outro lado", a: t6, b: t7, clima: "dilema", vin: 0.82, push: 0.014, hits: [t6 + 1.0], punch: [{ at: t6 + 1.0, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t6 + 0.02} x={540} y={620}><Cartao k="3 MINUTOS" on={false} s={104} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} humor="neutro" olhar={0.3 * Math.sin(t * 3)} braco={105 + 8 * Math.sin(t * 11)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="DO OUTRO LADO" size={56} />,
    },
    {
      id: "7 escreveu a pergunta", a: t7, b: t8, clima: "dilema", vin: 0.82, push: 0.014, hits: [c.p_pergunta], punch: [{ at: c.p_pergunta, s: 1.05 }],
      svg: (t) => { const f = "Quanto preciso de entrada?"; const n = Math.round(f.length * prog(t, t7 + 0.1, 1.0)); const s = f.slice(0, n); return (
        <>
          <Pop t={t} at={t7} x={540} y={620}><Balao w={760} h={300} t={t} bico={0}><Tx y={-14} s={74}>{s.slice(0, 14)}</Tx><Tx y={76} s={74}>{s.slice(15)}</Tx></Balao></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} acentos={ac} humor="neutro" olhar={0} braco={105 + 8 * Math.sin(t * 11)} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ELE ESCREVEU" cor="green" size={56} />,
    },
    {
      id: "8 e apagou", a: t8, b: t9, clima: "tensao", vin: 0.82, push: 0.016, hits: [c.p_apagou], punch: [{ at: c.p_apagou, s: 1.07 }],
      svg: (t) => { const f = "Quanto preciso de entrada?"; const n = Math.round(f.length * (1 - prog(t, c.p_apagou - 0.1, 0.6))); const s = f.slice(0, n); return (
        <>
          <g transform="translate(540 620)"><Balao w={760} h={300} t={t} bico={0}><Tx y={-14} s={74}>{s.slice(0, 14)}</Tx><Tx y={76} s={74}>{s.slice(15)}</Tx></Balao></g>
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} acentos={ac} humor="triste" olhar={0} braco={105} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="E APAGOU" cor="red" size={60} />,
      flash: c.p_apagou,
    },
    {
      id: "9 vergonha", a: t9, b: t10, clima: "conflito", vin: 0.8, push: 0.02, hits: [c.v_vergonha], punch: [{ at: c.v_vergonha, s: 1.08 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.v_vergonha - 0.25} x={540} y={620}><Cartao k="VERGONHA" on={false} s={104} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} acentos={ac} humor="triste" olhar={0.2} />
          <Bochecha p={prog(t, c.v_vergonha - 0.2, 0.3)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="O MOTIVO PROVÁVEL" size={54} />,
    },
    {
      id: "10 pergunta boba", a: t10, b: t11, clima: "dilema", vin: 0.82, push: 0.014, hits: [c.v_boba], punch: [{ at: c.v_boba, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t10} x={540} y={620}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={74}>“Que pergunta</Tx><Tx y={74} s={74}>boba a minha.”</Tx></Balao></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} acentos={ac} humor="triste" olhar={-0.4} />
          <Bochecha p={1} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ELE PENSOU" size={56} />,
    },
    {
      id: "11 sem interrogação", a: t11, b: t12, clima: "explicacao", vin: 0.78, push: 0.014, hits: [c.a_interrogacao], punch: [{ at: c.a_interrogacao + 0.2, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t11} x={540} y={620}><Balao w={420} h={300} t={t} bico={0.2}><Tx y={82} s={230}>?</Tx></Balao><X p={prog(t, c.a_interrogacao + 0.1, 0.3)} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.2} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ISSO, NÃO MANDE" cor="red" size={56} />,
    },
    {
      id: "12 espere", a: t12, b: t13, clima: "explicacao", vin: 0.78, push: 0.012, hits: [c.a_espere], punch: [{ at: c.a_espere, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t12} x={540} y={620}><Relog t={t * 2} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ESPERE E FACILITE" cor="green" size={56} />,
    },
    {
      id: "13 a mensagem", a: t13, b: t14, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_condominio, c.a_entrada], punch: [{ at: c.a_condominio, s: 1.03 }, { at: c.a_entrada, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t13} x={540} y={650}><Cel t={t} msg={["Muita gente me", "pergunta do condomínio", "e da entrada."]} fs={51} verde /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t13, 10, 120)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="MANDE ASSIM" cor="green" size={58} />,
    },
    {
      id: "14 quer que eu explique", a: t14, b: t15, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_explique], punch: [{ at: c.a_explique, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t14} x={540} y={650}><Cel t={t} msg={["Quer que eu", "explique?"]} fs={84} verde /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t14, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="E PERGUNTE" cor="green" size={58} />,
    },
    {
      id: "15 ele responde sim", a: t15, b: t16, clima: "explicacao", vin: 0.78, push: 0.014, hits: [c.a_sim], punch: [{ at: c.a_sim, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.a_sim - 0.25} x={540} y={620}><Balao w={520} h={290} t={t} bico={0} cor={A.hex}><Tx y={56} s={160} cor={DS.cor.acento.ink}>Sim!</Tx></Balao></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} humor="feliz" olhar={0} braco={gesto(t, c.a_sim - 0.3, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="FÁCIL DE RESPONDER" cor="green" size={54} />,
    },
    {
      id: "16 a que ele apagou", a: t16, b: t17, clima: "dilema", vin: 0.82, push: 0.014, hits: [c.d_apagou], punch: [{ at: c.d_apagou, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t16} x={540} y={630}><Cadeado p={0} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="neutro" olhar={0} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="A PERGUNTA APAGADA" size={54} />,
    },
    {
      id: "17 destrava", a: t17, b: tFim, clima: "ganho", vin: 0.74, push: 0.02, hits: [c.d_travando], punch: [{ at: c.d_travando + 0.3, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.75} />
          <g transform="translate(540 650)"><Cadeado p={prog(t, c.d_travando + 0.1, 0.35)} /></g>
          <Personagem t={t} x={290} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={gesto(t, c.d_travando + 0.2, 10, 150)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.92} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.d_travando + 0.2, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="PODE DESTRAVAR TUDO" cor="green" size={54} />,
      flash: c.d_travando + 0.1,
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
