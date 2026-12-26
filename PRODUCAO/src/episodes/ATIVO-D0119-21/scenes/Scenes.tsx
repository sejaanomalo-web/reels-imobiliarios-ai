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
 * ATIVO-D0119-21 — "O que quase fez você desistir?" (grade 19/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * A pergunta → o elogio de sempre → o buraco no caminho da compra → quem parou ali não contou → perguntar, escutar, anotar →
 * tapar o buraco antes do próximo cliente. Situação ilustrativa.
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
const CLI2 = { ...VIS.B, terno: "#8E9096", sombraTerno: "#6E7480" };
const RED = DS.cor.alerta.fundo;
/** Buraco no chão; `b` = ponte verde por cima (0–1). */
export const Buraco: React.FC<{ x?: number; w?: number; b?: number }> = ({ x = 540, w = 190, b = 0 }) => <g transform={`translate(${x} ${FLOOR + 10})`}><ellipse rx={w + 16} ry={46} fill={b > 0.5 ? "#59606E" : RED} stroke={INK} strokeWidth={12} /><ellipse rx={w - 6} ry={32} fill="#07080A" />{b > 0.02 ? <rect x={-(w + 50) * b} y={-34} width={2 * (w + 50) * b} height={40} rx={10} fill={A.hex} stroke={INK} strokeWidth={12} /> : null}</g>;
const Chav: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinecap="round" strokeLinejoin="round">{[[INK, 56], [A.hex, 32]].map(([cor, w]) => <g key={String(cor)} fill="none" stroke={String(cor)} strokeWidth={Number(w)}><circle cx={-90} r={48} /><path d="M-40 0 H130 M84 0 V42 M128 0 V50" /></g>)}</g>;
const Papelada: React.FC = () => <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={-170} y={-210} width={340} height={420} rx={18} fill="#C9CDD4" transform="rotate(6)" /><rect x={-170} y={-210} width={340} height={420} rx={18} fill="#F4F4F2" /><path d="M-110 -140 H110 M-110 -90 H110 M-110 130 H40" stroke="#59606E" strokeLinecap="round" /><text x={0} y={96} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={190} fill={RED} strokeWidth={0}>?</text></g>;
const Caderno: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={-330} y={-190} width={660} height={380} rx={24} fill="#F4F4F2" /><path d="M-250 -190 V190" stroke="#59606E" strokeWidth={8} />{[-110, -40, 30, 100].map((y) => <circle key={y} cx={-290} cy={y} r={13} fill="#22252C" strokeWidth={0} />)}<Tx x={40} y={-70} s={56}>“Demorou.</Tx><Tx x={40} y={10} s={56}>Ninguém explicou</Tx><Tx x={40} y={90} s={56}>o papel.”</Tx><path d="M-190 135 H270" stroke={A.hex} strokeWidth={18} strokeLinecap="round" strokeDasharray={460} strokeDashoffset={460 * (1 - p)} /></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_desistir - 1.35;
  const t3 = c.t_elogio - 1.1;
  const t4 = c.t_otimo - 0.75;
  const t5 = c.p_parou - 1.7;
  const t6 = c.p_demorou - 0.9;
  const t7 = c.p_papel - 0.3;
  const t8 = c.v_passou - 0.35;
  const t9 = c.v_outros - 0.08;
  const t10 = c.a_semana - 0.9;
  const t11 = c.a_pergunte - 0.3;
  const t12 = c.a_escute - 0.1;
  const t13 = c.a_anote - 0.3;
  const t14 = c.a_conserte - 0.35;
  const t15 = c.d_elogio - 0.3;
  const t16 = c.d_proxima - 1.0;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 quem comprou", a: 0, b: t2, clima: "evento", vin: 0.82, push: 0.016, hits: [c.h_comprou], punch: [{ at: c.h_comprou, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={-0.3} x={540} y={620} rot={-10}><Chav s={1.5} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.98} v={CLI} seed={2} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, 0.05, 10, 165)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="ELE COMPROU COM VOCÊ" size={54} />,
    },
    {
      id: "2 a pergunta", a: t2, b: t3, clima: "evento", vin: 0.82, push: 0.016, hits: [c.h_desistir], punch: [{ at: c.h_desistir, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t2 + 0.03} x={590} y={630}><Balao w={760} h={300} t={t} bico={0.3} cor={A.hex}><Tx y={-18} s={72} cor={DS.cor.acento.ink}>O que quase fez</Tx><Tx y={72} s={72} cor={DS.cor.acento.ink}>você desistir?</Tx></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={CLI} seed={2} humor="espanto" olhar={0.6} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} acentos={ac} humor="neutro" olhar={0.6} braco={gesto(t, t2, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="PERGUNTE ISTO" cor="green" size={60} />,
    },
    {
      id: "3 pede elogio", a: t3, b: t4, clima: "neutra", vin: 0.82, push: 0.014, hits: [c.t_elogio], punch: [{ at: c.t_elogio, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t3 + 0.03} x={590} y={620}><Balao w={740} h={270} t={t} bico={0.3}><Tx y={34} s={74}>Gostou? Elogia aí!</Tx></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={CLI} seed={2} humor="neutro" olhar={0.6} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, t3, 10, 110)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O PEDIDO DE SEMPRE" size={56} />,
    },
    {
      id: "4 foi tudo ótimo", a: t4, b: t5, clima: "neutra", vin: 0.82, push: 0.014, hits: [c.t_otimo], punch: [{ at: c.t_otimo, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t4 + 0.03} x={490} y={620}><Balao w={740} h={270} t={t} bico={-0.3}><Tx y={36} s={80}>Foi tudo ótimo!</Tx></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, t4, 10, 130)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} humor="feliz" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="A RESPOSTA DE SEMPRE" size={54} />,
    },
    {
      id: "5 quase parou", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.018, hits: [c.p_parou], punch: [{ at: c.p_parou, s: 1.08 }],
      svg: (t) => (
        <>
          <Buraco x={690} />
          <Personagem t={t} x={130 + 230 * prog(t, t5 + 0.1, 1.3)} y={FLOOR - 8 * Math.abs(Math.sin(t * 8)) * (t < t5 + 1.4 ? 1 : 0)} s={0.94} v={CLI} seed={2} acentos={ac} humor={t > c.p_parou - 0.3 ? "espanto" : "neutro"} olhar={0.6} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.p_parou - 0.15} x={540} y={640} texto="QUASE PAROU" cor="white" size={110} rot={-5} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NO MEIO DO CAMINHO" cor="red" size={56} />,
    },
    {
      id: "6 a resposta que demorou", a: t6, b: t7, clima: "tensao", vin: 0.82, push: 0.014, hits: [c.p_demorou], punch: [{ at: c.p_demorou, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t6 + 0.03} x={540} y={620}><Balao w={560} h={260} t={t} bico={0} pontos>{null}</Balao></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="triste" olhar={0.3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="A RESPOSTA DEMOROU" cor="red" size={56} />,
    },
    {
      id: "7 o papel sem explicação", a: t7, b: t8, clima: "tensao", vin: 0.82, push: 0.014, hits: [c.p_papel], punch: [{ at: c.p_papel + 0.4, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t7 + 0.03} x={540} y={640}><Papelada /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="espanto" olhar={0} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="NINGUÉM EXPLICOU" cor="red" size={56} />,
    },
    {
      id: "8 ele passou", a: t8, b: t9, clima: "neutra", vin: 0.82, push: 0.014, hits: [c.v_passou], punch: [{ at: c.v_passou, s: 1.04 }],
      svg: (t) => { const p = prog(t, t8 + 0.05, 0.7); return (
        <>
          <Buraco x={540} />
          <Pop t={t} at={t8 + 0.02} x={540} y={620}><Cartao k="ELE PASSOU" on s={90} /></Pop>
          <Personagem t={t} x={230 + 620 * p} y={FLOOR - 190 * Math.sin(Math.PI * p)} s={0.92} v={CLI} seed={2} acentos={ac} humor="feliz" olhar={0.5} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="POR POUCO" size={60} />,
    },
    {
      id: "9 outros pararam", a: t9, b: t10, clima: "conflito", vin: 0.78, push: 0.022, hits: [c.v_outros, c.v_contaram], punch: [{ at: c.v_outros + 0.3, s: 1.08 }, { at: c.v_contaram, s: 1.05 }],
      svg: (t) => (
        <>
          <Buraco x={830} w={135} />
          <Pop t={t} at={t9 + 0.02} x={540} y={620}><Cartao k={t > c.v_contaram - 0.4 ? "E NÃO CONTARAM" : "OUTROS PARARAM"} on={false} s={64} /></Pop>
          {[CLI2, CLI, { ...CLI2, terno: "#3E4C66", sombraTerno: "#32405A" }].map((v, i) => <Personagem key={i} t={t} x={215 + i * 175} y={FLOOR} s={0.78} v={v} seed={i + 4} humor="triste" olhar={0.6} />)}
        </>
      ),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="EXATAMENTE ALI" cor="red" size={56} />,
      flash: c.v_outros,
    },
    {
      id: "10 uma semana", a: t10, b: t11, clima: "explicacao", vin: 0.78, push: 0.012, hits: [c.a_semana], punch: [{ at: c.a_semana, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t10} x={540} y={630}><Cartao k="CHAVE + 7 DIAS" on s={80} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, t10, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ESPERE UMA SEMANA" cor="green" size={56} />,
    },
    {
      id: "11 pergunte", a: t11, b: t12, clima: "explicacao", vin: 0.78, push: 0.012, hits: [c.a_pergunte], punch: [{ at: c.a_pergunte, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t11} x={590} y={620}><Balao w={760} h={270} t={t} bico={0.3} cor={A.hex}><Tx y={34} s={66} cor={DS.cor.acento.ink}>O que quase te parou?</Tx></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={CLI} seed={2} humor="neutro" olhar={0.6} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, t11, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="PERGUNTE" cor="green" size={60} />,
    },
    {
      id: "12 escute", a: t12, b: t13, clima: "explicacao", vin: 0.78, push: 0.012, hits: [c.a_escute], punch: [{ at: c.a_escute + 0.4, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t12} x={490} y={620}><Balao w={760} h={270} t={t} bico={-0.3}><Tx y={34} s={74}>Teve um dia que…</Tx></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="neutro" olhar={0.6} braco={gesto(t, t12, 10, 120)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} humor="neutro" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="SEM SE DEFENDER" cor="green" size={56} />,
    },
    {
      id: "13 anote", a: t13, b: t14, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_anote], punch: [{ at: c.a_anote, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t13} x={540} y={650}><Caderno p={prog(t, c.a_anote + 0.3, 0.7)} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t13, 10, 110)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="COM AS PALAVRAS DELE" cor="green" size={54} />,
    },
    {
      id: "14 conserte", a: t14, b: t15, clima: "explicacao", vin: 0.78, push: 0.014, hits: [c.a_conserte], punch: [{ at: c.a_conserte + 0.3, s: 1.06 }],
      svg: (t) => (
        <>
          <Buraco x={620} b={prog(t, c.a_conserte - 0.05, 0.4)} />
          <Pop t={t} at={t14} x={540} y={620}><Cartao k="CONSERTADO" on={t > c.a_conserte} s={82} /></Pop>
          <Personagem t={t} x={240} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, t14, 10, 95)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="ESSE PONTO, HOJE" cor="green" size={56} />,
    },
    {
      id: "15 elogio guarda", a: t15, b: t16, clima: "neutra", vin: 0.82, push: 0.012, hits: [c.d_elogio], punch: [{ at: c.d_elogio, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t15} x={540} y={620}><Balao w={640} h={260} t={t} bico={0}><Tx y={34} s={74}>Foi tudo ótimo!</Tx></Balao></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="ESSE, VOCÊ GUARDA" size={56} />,
    },
    {
      id: "16 o próximo passa", a: t16, b: tFim, clima: "ganho", vin: 0.74, push: 0.02, hits: [c.d_proxima], punch: [{ at: c.d_proxima, s: 1.07 }],
      svg: (t) => { const p = prog(t, t16 + 0.1, 1.5); return (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.75} />
          <Buraco x={540} b={1} />
          <Pop t={t} at={t16 + 0.02} x={540} y={620}><Cartao k="PRÓXIMA VENDA" on s={70} /></Pop>
          <Personagem t={t} x={190 + 420 * p} y={FLOOR - 24 - 8 * Math.abs(Math.sin(t * 8)) * (p < 1 ? 1 : 0)} s={0.92} v={CLI2} seed={6} humor="feliz" olhar={0.5} braco={gesto(t, c.d_proxima, 10, 160)} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="AGORA ELE PASSA" cor="green" size={56} />,
      flash: c.d_proxima,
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
