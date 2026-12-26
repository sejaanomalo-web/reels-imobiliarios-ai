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
 * ATIVO-D0118-21 — "Ouça a sua ligação" (grade 18/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * O atleta vê o próprio jogo → a vergonha → a memória de herói → o que a gravação mostra → o cliente ouviu, você não →
 * ensaiar com um colega, gravar, contar três coisas → mudar uma. Situação ilustrativa.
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
const Suor: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => <g>{[0, 1, 2].map((i) => { const k = (t * 1.3 + i / 3) % 1; return <path key={i} transform={`translate(${x + (i - 1) * 96} ${y + 90 * k}) scale(${1 - 0.4 * k})`} d="M0 -26 Q22 6 0 20 Q-22 6 0 -26 Z" fill="#8FA7B8" stroke={INK} strokeWidth={5} opacity={1 - k} />; })}</g>;
const Tx: React.FC<{ y: number; s?: number; x?: number; cor?: string; children: React.ReactNode }> = ({ y, s = 60, x = 0, cor = INK, children }) => <text x={x} y={y} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={s} fill={cor} stroke="none">{children}</text>;
/** Celular grande deitado sobre o palco: recorta o que rola dentro. */
export const CLI = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
const ATL = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#8E2A24", sombraTerno: "#74211C", gravata: undefined };
const COLEGA = { ...VIS.B, terno: "#6E7480", sombraTerno: "#59606E" };
const RED = DS.cor.alerta.fundo;
/** Tela com o próprio jogo (origem no centro). */
export const Telao: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={-360} y={-215} width={720} height={420} rx={26} fill="#22252C" /><rect x={-330} y={-185} width={660} height={360} rx={12} fill={DS.cor.acento.deep} /><path d="M0 -185 V175" stroke="#F4F4F2" strokeWidth={7} /><circle r={74} fill="none" stroke="#F4F4F2" strokeWidth={7} /><g transform={`translate(${-150 + 60 * Math.sin(t * 2)} 20)`} stroke="#F4F4F2" strokeWidth={20} strokeLinecap="round"><circle cy={-86} r={20} fill="#F4F4F2" strokeWidth={0} /><path d={`M0 -56 V0 L${-30 * Math.sin(t * 9)} 60 M0 0 L${30 * Math.sin(t * 9)} 60 M-34 -34 L34 -30`} fill="none" /></g><circle cx={70 + 90 * Math.sin(t * 2)} cy={64} r={18} fill="#F4F4F2" strokeWidth={6} /></g>;
/** Onda de áudio de ligação: barras do corretor (escuras) e do cliente (claras). */
const Onda: React.FC<{ t: number; at: number; w?: number }> = ({ t, at, w = 720 }) => <g><rect x={-w / 2 - 40} y={-90} width={w + 80} height={180} rx={40} fill="#22252C" stroke={INK} strokeWidth={12} />{Array.from({ length: 28 }, (_, i) => { const on = t > at + i * 0.045; const h = 26 + 88 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)); return <rect key={i} x={-w / 2 + i * (w / 28)} y={-h / 2} width={13} height={h} rx={6} fill={on ? (i > 21 ? A.hex : RED) : "#59606E"} />; })}</g>;
const Nuvem: React.FC<{ k: string; s?: number; w?: number }> = ({ k, s = 60, w = 560 }) => <g><rect x={-w / 2} y={-62} width={w} height={124} rx={62} fill="#F4F4F2" stroke={INK} strokeWidth={11} /><Tx y={s * 0.35} s={s}>{k}</Tx></g>;
const Conta: React.FC<{ p: number[] }> = ({ p }) => { const L = ["PERGUNTAS", "INTERRUPÇÕES", "QUEM FALOU MAIS"]; return <g stroke={INK} strokeWidth={10}><rect x={-410} y={-226} width={820} height={452} rx={34} fill="#22252C" strokeWidth={12} />{L.map((a, i) => <g key={a} transform={`translate(0 ${-142 + i * 142})`}><rect x={-378} y={-60} width={756} height={120} rx={22} fill={p[i] > 0.5 ? A.hex : "#59606E"} strokeWidth={6} /><Tx x={i === 2 ? 0 : -110} y={20} s={56} cor={p[i] > 0.5 ? DS.cor.acento.ink : "#F4F4F2"}>{a}</Tx>{i < 2 && p[i] > 0.5 ? <path d={i ? "M190 -34 V34 M232 -34 V34" : "M170 -34 V34 M212 -34 V34 M254 -34 V34 M296 -34 V34 M152 20 L316 -20"} stroke={DS.cor.acento.ink} strokeWidth={13} strokeLinecap="round" /> : null}</g>)}</g>; };
/** Orelha simples. */
const Orelha: React.FC<{ on: boolean }> = ({ on }) => <g strokeLinecap="round" strokeLinejoin="round"><path d="M-60 -110 C40 -150 110 -70 84 10 C66 62 26 70 16 118 C4 164 -66 158 -62 104" fill={on ? A.hex : "#59606E"} stroke={INK} strokeWidth={14} /><path d="M-26 -56 C24 -78 52 -34 34 8 C22 34 -6 38 -10 66" fill="none" stroke={INK} strokeWidth={12} />{on ? null : <path d="M-130 130 L130 -130" stroke={RED} strokeWidth={28} />}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_ligacao - 1.75;
  const t3 = c.t_vergonha - 0.5;
  const t4 = c.t_bem - 1.5;
  const t5 = c.p_gravacao - 0.75;
  const t6 = c.p_tres - 0.45;
  const t7 = c.p_cortado - 0.85;
  const t8 = c.v_cliente - 0.45;
  const t9 = c.v_voce - 0.45;
  const t10 = c.a_ensaie - 0.6;
  const t11 = c.a_grave - 0.4;
  const t12 = c.a_tres - 0.75;
  const t13 = c.d_proxima - 0.45;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 atleta vê o jogo", a: 0, b: t2, clima: "evento", vin: 0.82, push: 0.016, hits: [c.h_atleta], punch: [{ at: c.h_atleta + 0.4, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={-0.4} x={540} y={640}><Telao t={t} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={ATL} seed={2} acentos={ac} humor="neutro" olhar={0.2} braco={gesto(t, 0.1, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="ELE VÊ O PRÓPRIO JOGO" size={54} />,
    },
    {
      id: "2 e você", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.02, hits: [c.h_ligacao], punch: [{ at: c.h_ligacao, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t2} x={540} y={640}><Onda t={t} at={t2 + 0.2} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} humor="espanto" olhar={0} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="E A SUA LIGAÇÃO?" cor="red" size={56} />,
    },
    {
      id: "3 dá vergonha", a: t3, b: t4, clima: "conflito", vin: 0.78, push: 0.024, hits: [c.t_vergonha], punch: [{ at: c.t_vergonha, s: 1.08 }],
      svg: (t) => (
        <>
          <Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={-0.6} braco={gesto(t, t3, 10, 60)} />
          <Suor t={t} x={790} y={1070} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.t_vergonha - 0.15} x={540} y={640} texto="QUE VERGONHA" cor="white" size={104} rot={-5} />,
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="SÓ DE PENSAR" cor="red" size={56} />,
    },
    {
      id: "4 lembra que foi bem", a: t4, b: t5, clima: "ganho", vin: 0.8, push: 0.014, hits: [c.t_bem], punch: [{ at: c.t_bem, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} cor="#F4F4F2" p={0.5} />
          <Pop t={t} at={t4} x={540} y={620}><Balao w={700} h={280} t={t} bico={0}><Tx y={38} s={104}>Fui ótimo!</Tx></Balao></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, t4 + 0.1, 10, 165)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NA MEMÓRIA" size={60} />,
    },
    {
      id: "5 vem a gravação", a: t5, b: t6, clima: "tensao", vin: 0.82, push: 0.014, hits: [c.p_gravacao], punch: [{ at: c.p_gravacao, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t5} x={540} y={640}><Onda t={t} at={t5 + 0.1} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NA GRAVAÇÃO" cor="red" size={60} />,
    },
    {
      id: "6 três perguntas seguidas", a: t6, b: t7, clima: "dados", vin: 0.84, push: 0.012, hits: [c.p_tres], punch: [{ at: c.p_tres + 0.7, s: 1.05 }],
      svg: (t) => (
        <>
          {["Quantos quartos?", "Qual bairro?", "Até quanto?"].map((k, i) => <Pop key={k} t={t} at={c.p_tres - 0.25 + i * 0.32} x={620 - i * 30} y={500 + i * 146} rot={(i - 1) * 2}><Nuvem k={k} s={58} w={580} /></Pop>)}
          <Personagem t={t} x={790} y={FLOOR} s={0.92} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, t6, 10, 130)} />
          <Personagem t={t} x={290} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="3 PERGUNTAS SEGUIDAS" cor="red" size={54} />,
    },
    {
      id: "7 cliente cortado", a: t7, b: t8, clima: "conflito", vin: 0.82, push: 0.016, hits: [c.p_cortado], punch: [{ at: c.p_cortado, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t7} x={490} y={620}><Balao w={760} h={270} t={t} bico={-0.3}><Tx y={34} s={70}>É que a minha mãe…</Tx></Balao></Pop>
          {t > c.p_cortado + 0.1 ? <Pop t={t} at={c.p_cortado + 0.1} x={660} y={760} rot={-4}><Nuvem k="Então, olha só!" s={62} w={600} /></Pop> : null}
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={CLI} seed={2} humor="triste" olhar={0.6} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.p_cortado, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="CORTOU O CLIENTE" cor="red" size={56} />,
    },
    {
      id: "8 o cliente ouviu", a: t8, b: t9, clima: "dilema", vin: 0.82, push: 0.014, hits: [c.v_cliente], punch: [{ at: c.v_cliente, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t8} x={540} y={640}><Orelha on /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} acentos={ac} humor="neutro" olhar={0} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ELE OUVIU TUDO" cor="green" size={56} />,
    },
    {
      id: "9 só você não", a: t9, b: t10, clima: "tensao", vin: 0.78, push: 0.022, hits: [c.v_voce], punch: [{ at: c.v_voce, s: 1.08 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t9} x={540} y={640}><Orelha on={false} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="SÓ VOCÊ NÃO" cor="red" />,
      flash: c.v_voce,
    },
    {
      id: "10 ensaie", a: t10, b: t11, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_ensaie], punch: [{ at: c.a_ensaie, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t10} x={490} y={620}><Balao w={760} h={270} t={t} bico={-0.3} cor={A.hex}><Tx y={34} s={74} cor={DS.cor.acento.ink}>Finja ser o cliente</Tx></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, t10, 10, 130)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={COLEGA} flip seed={5} humor="feliz" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ENSAIE COM UM COLEGA" cor="green" size={54} />,
    },
    {
      id: "11 e grave", a: t11, b: t12, clima: "explicacao", vin: 0.78, push: 0.014, hits: [c.a_grave], punch: [{ at: c.a_grave, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t11} x={540} y={640}><circle r={150} fill="#F4F4F2" stroke={INK} strokeWidth={16} /><circle r={92 + 6 * Math.sin(t * 7)} fill={RED} stroke={INK} strokeWidth={12} /></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} />
          <Personagem t={t} x={790} y={FLOOR} s={0.92} v={COLEGA} flip seed={5} humor="feliz" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="E GRAVE" cor="green" />,
    },
    {
      id: "12 conte três coisas", a: t12, b: t13, clima: "explicacao", vin: 0.76, push: 0.008, hits: [c.a_perguntas, c.a_interrompeu, c.a_falou], punch: [{ at: c.a_interrompeu, s: 1.04 }, { at: c.a_falou, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t12 - 0.05} x={540} y={660}><Conta p={[c.a_perguntas, c.a_interrompeu, c.a_falou].map((q) => prog(t, q - 0.1, 0.15))} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.3 * Math.sin(t * 2)} braco={gesto(t, c.a_perguntas - 0.3, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="OUÇA E CONTE" cor="green" size={56} />,
    },
    {
      id: "13 mude uma", a: t13, b: tFim, clima: "ganho", vin: 0.74, push: 0.02, hits: [c.d_uma], punch: [{ at: c.d_uma, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.75} />
          <Pop t={t} at={t13 + 0.02} x={540} y={630}><Cartao k={t > c.d_uma - 0.25 ? "MUDE UMA" : "Na próxima"} on={t > c.d_uma - 0.25} s={108} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.d_uma, 10, 165)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SÓ UMA" cor="green" />,
      flash: c.d_uma,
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
