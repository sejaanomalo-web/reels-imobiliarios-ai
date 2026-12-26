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
 * ATIVO-D0124-21 — "As duas palavras que baixam o seu preço" (grade 24/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * As duas palavras escondidas → a etiqueta murcha → o que a compradora lê → proposta cabe em qualquer imóvel → a borracha →
 * três motivos no lugar → preço com motivo fica em pé. Leitura de negociação, valores ilustrativos.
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
const ELA = { ...VIS.comprador, terno: "#8E9096", sombraTerno: "#6E7480", camisa: "#8E9096" };
const RED = DS.cor.alerta.fundo;
/** Etiqueta de preço; `nova` = verde; `rasga` separa as duas metades. */
export const Etq: React.FC<{ k: string; nova?: boolean; s?: number; rasga?: number }> = ({ k, nova = false, s = 1, rasga = 0 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={14} strokeLinejoin="round">{rasga < 0.02 ? <><path d="M-300 0 L-200 -120 H290 A20 20 0 0 1 310 -100 V100 A20 20 0 0 1 290 120 H-200 Z" fill={nova ? A.hex : "#F4F4F2"} /><circle cx={-200} r={26} fill={INK} /><Tx x={62} y={40} s={112} cor={nova ? DS.cor.acento.ink : INK}>{k}</Tx></> : <><g transform={`translate(${-90 * rasga} ${40 * rasga}) rotate(${-14 * rasga})`}><path d="M-300 0 L-200 -120 H40 L10 -60 L50 -10 L6 50 L36 120 H-200 Z" fill="#C9CDD4" /><circle cx={-200} r={26} fill={INK} /></g><g transform={`translate(${90 * rasga} ${40 * rasga}) rotate(${14 * rasga})`}><path d="M40 -120 H290 A20 20 0 0 1 310 -100 V100 A20 20 0 0 1 290 120 H36 L6 50 L50 -10 L10 -60 Z" fill="#C9CDD4" /></g></>}</g>;
/** Anúncio de imóvel (centro em 0, 720 × 470). `frase` na faixa de baixo; `apaga` limpa a faixa; `mot` acende os motivos. */
export const Anun: React.FC<{ frase?: string; apaga?: number; mot?: number[]; s?: number; cor?: string }> = ({ frase, apaga = 0, mot, s = 1, cor = RED }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-360} y={-235} width={720} height={470} rx={30} fill="#F4F4F2" />
  {mot ? <>{(["Vaga coberta", "Banheiro reformado", "Portaria"] as const).map((k, i) => <g key={k} transform={`translate(0 ${-140 + i * 140})`} opacity={0.18 + 0.82 * mot[i]}><circle cx={-290} r={38} fill={mot[i] > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={10} />{mot[i] > 0.5 ? <path d="M-307 0 L-294 14 L-272 -14" fill="none" stroke={DS.cor.acento.ink} strokeWidth={12} strokeLinecap="round" /> : null}{mot[i] > 0.02 ? <text x={-228} y={22} fontFamily={F.sans} fontWeight={800} fontSize={58} fill={INK} strokeWidth={0} opacity={mot[i]}>{k}</text> : <path d="M-228 0 H200" stroke="#C9CDD4" strokeWidth={14} strokeLinecap="round" />}</g>)}</>
   : <><rect x={-320} y={-195} width={330} height={220} rx={14} fill="#3A4A60" strokeWidth={9} /><path d="M-280 10 V-90 L-155 -165 L-30 -90 V10 Z" fill="#8E9096" strokeWidth={9} /><rect x={-185} y={-60} width={60} height={70} fill="#22252C" strokeWidth={7} /><Tx x={185} y={-110} s={74} cor={INK}>500 mil</Tx><path d="M60 -50 H310 M60 -5 H250" stroke="#C9CDD4" strokeWidth={16} strokeLinecap="round" />
    <rect x={-320} y={70} width={640} height={124} rx={18} fill={apaga > 0.9 ? "#F4F4F2" : cor} strokeDasharray={apaga > 0.9 ? "26 18" : undefined} strokeWidth={10} />{frase && apaga < 0.98 ? <g clipPath={undefined} opacity={1 - apaga}><Tx y={154} s={62} cor="#F4F4F2">{frase}</Tx></g> : null}</>}
</g>;
const Borracha: React.FC = () => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" transform="rotate(-24)"><rect x={-120} y={-60} width={240} height={120} rx={26} fill="#F4F4F2" /><path d="M-120 -34 Q-120 -60 -94 -60 H10 V60 H-94 Q-120 60 -120 34 Z" fill={A.hex} /></g>;
const Lente: React.FC = () => <g stroke={INK} strokeLinecap="round"><path d="M84 84 L190 190" strokeWidth={54} /><path d="M84 84 L190 190" stroke="#8E9096" strokeWidth={28} /><circle r={122} fill="#F4F4F2" fillOpacity={0.16} strokeWidth={40} /><circle r={122} fill="none" stroke="#C9CDD4" strokeWidth={16} /></g>;
const Prop: React.FC = () => <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={-105} y={-66} width={210} height={132} rx={14} fill={A.hex} /><path d="M-100 -56 L0 24 L100 -56" fill="none" /></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_preco - 0.7;
  const t3 = c.t_aceita - 0.3;
  const t4 = c.t_flexivel - 1.1;
  const t5 = c.p_outra - 0.95;
  const t6 = c.p_dono - 0.9;
  const t7 = c.p_embaixo - 1.1;
  const t8 = c.v_proposta - 0.25;
  const t9 = c.v_desconto - 1.2;
  const t10 = c.a_apague - 0.9;
  const t11 = c.a_explica - 1.0;
  const t12 = c.a_visitou - 1.9;
  const t13 = c.d_motivo - 0.55;
  const t14 = c.d_desculpa - 0.55;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 duas palavras", a: 0, b: t2, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.h_palavras], punch: [{ at: c.h_palavras, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={-0.3} x={540} y={655}><Anun s={0.92} frase={t < 1.6 || Math.sin(t * 12) > 0 ? "?????? ????????" : ""} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="DUAS PALAVRAS" size={62} />,
    },
    {
      id: "2 o preço murcha", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_preco], punch: [{ at: c.h_preco, s: 1.07 }],
      svg: (t) => (<><g transform={`translate(540 ${590 + 70 * prog(t, c.h_preco - 0.2, 0.5, ease.in)}) rotate(${13 * prog(t, c.h_preco - 0.2, 0.5)}) scale(${1.15 - 0.4 * prog(t, c.h_preco - 0.1, 1.2)})`}><Etq k="500 mil" /></g><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ANTES DA VISITA" cor="red" size={58} />,
      flash: c.h_preco,
    },
    {
      id: "3 aceita proposta", a: t3, b: t4, clima: "evento", vin: 0.8, push: 0.015, hits: [c.t_aceita], punch: [{ at: c.t_aceita, s: 1.07 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={660}><Anun frase="ACEITA PROPOSTA" s={0.95} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ESTAS AQUI" cor="red" size={62} />,
    },
    {
      id: "4 flexível", a: t4, b: t5, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_flexivel], punch: [{ at: c.t_flexivel, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={620}><g transform="scale(0.98)"><Cartao k="FLEXÍVEL" on={true} s={118} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t4, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="O QUE VOCÊ QUIS DIZER" size={48} />,
    },
    {
      id: "5 quem lê", a: t5, b: t6, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_outra], punch: [{ at: c.p_outra, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 655)"><Anun frase="ACEITA PROPOSTA" s={0.92} /></g><g transform={`translate(${330 + 380 * prog(t, t5 + 0.1, 1.6, ease.inOut)} 775)`}><Lente /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={ELA} seed={4} humor="espanto" olhar={0.6 * Math.sin(t * 2)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="QUEM LÊ" size={64} />,
    },
    {
      id: "6 nem o dono acredita", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_dono], punch: [{ at: c.p_dono, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={620}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Nem o dono</Tx><Tx y={80} s={84}>acredita nisso.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={ELA} seed={4} humor="neutro" olhar={0} braco={110} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ENTENDE OUTRA COISA" cor="red" size={50} />,
    },
    {
      id: "7 começa lá embaixo", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_embaixo], punch: [{ at: c.p_embaixo, s: 1.05 }],
      svg: (t) => (<><path d="M540 440 V840" stroke="#F4F4F2" strokeWidth={12} strokeDasharray="30 22" /><g transform={`translate(540 ${480 + 320 * prog(t, t7 + 0.3, 0.7, ease.in)})`}><Etq k={t < t7 + 0.75 ? "500 mil" : "440 mil"} s={0.8} /></g><Personagem t={t} x={190} y={FLOOR} s={0.8} v={ELA} seed={4} humor="feliz" olhar={0.6} /><Personagem t={t} x={890} y={FLOOR} s={0.8} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="A CONVERSA COMEÇA" cor="red" size={54} />,
    },
    {
      id: "8 qualquer imóvel", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_proposta, c.v_qualquer], punch: [{ at: c.v_proposta, s: 1.04 }, { at: c.v_qualquer, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={t8} x={200} y={530}><Anun s={0.4} cor="#C9CDD4" /></Pop><Pop t={t} at={c.v_proposta - 0.05} x={200} y={720}><Prop /></Pop><Pop t={t} at={t8 + 0.1} x={540} y={530}><Anun s={0.4} cor="#C9CDD4" /></Pop><Pop t={t} at={c.v_qualquer} x={540} y={720}><Prop /></Pop><Pop t={t} at={t8 + 0.2} x={880} y={530}><Anun s={0.4} cor="#C9CDD4" /></Pop><Pop t={t} at={c.v_qualquer + 0.45} x={880} y={720}><Prop /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.7 * Math.sin(t * 2.4)} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="EM QUALQUER IMÓVEL" size={54} />,
    },
    {
      id: "9 entrega o desconto", a: t9, b: t10, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_desconto], punch: [{ at: c.v_desconto, s: 1.06 }],
      svg: (t) => (<><g transform={`translate(${760 - 440 * prog(t, c.v_desconto - 0.6, 0.6, ease.inOut)} 620)`}><g transform="scale(0.68)"><Cartao k="DESCONTO" on={false} s={96} /></g></g><Personagem t={t} x={260} y={FLOOR} s={0.92} v={ELA} seed={4} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={820} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={-0.6} braco={20} bracoE={-110} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ANTES DA HORA" cor="red" size={60} />,
    },
    {
      id: "10 apague", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_apague], punch: [{ at: c.a_apague, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 655)"><Anun s={0.92} frase="ACEITA PROPOSTA" apaga={prog(t, c.a_apague - 0.1, 1.1)} /></g><g transform={`translate(${290 + 480 * prog(t, c.a_apague - 0.1, 1.1, ease.inOut) + 26 * Math.sin(t * 22)} 750)`}><Borracha /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="APAGUE AS DUAS" cor="green" size={60} />,
      flash: c.a_apague - 0.1,
    },
    {
      id: "11 os motivos", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_vaga, c.a_banheiro, c.a_portaria], punch: [{ at: c.a_vaga, s: 1.04 }, { at: c.a_banheiro, s: 1.04 }, { at: c.a_portaria, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 665)"><Anun s={0.88} mot={[prog(t, c.a_vaga - 0.15, 0.2), prog(t, c.a_banheiro - 0.15, 0.2), prog(t, c.a_portaria - 0.15, 0.2)]} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={105 + 8 * Math.sin(t * 9)} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="O QUE EXPLICA O PREÇO" cor="green" size={48} />,
    },
    {
      id: "12 quem já visitou", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_visitou, c.a_gostou], punch: [{ at: c.a_visitou, s: 1.05 }, { at: c.a_gostou, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={c.a_visitou - 0.25} x={540} y={540}><g transform="scale(0.68)"><Cartao k="JÁ VISITOU" on={true} s={96} /></g></Pop><Pop t={t} at={c.a_gostou - 0.2} x={540} y={750}><g transform="scale(0.68)"><Cartao k="E GOSTOU" on={true} s={96} /></g></Pop><Personagem t={t} x={290} y={FLOOR} s={0.92} v={ELA} seed={4} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={810} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="FALE DE VALOR COM QUEM" cor="green" size={46} />,
    },
    {
      id: "13 com motivo", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_motivo], punch: [{ at: c.d_motivo, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={560}><Etq k="500 mil" nova s={1.05} /></Pop><g stroke={INK} strokeWidth={13}>{[-180, 0, 180].map((x, i) => { const p = prog(t, t13 + 0.1 * i, 0.25, ease.out); return <rect key={x} x={540 + x - 62} y={860 - 160 * p} width={124} height={160 * p} rx={12} fill="#F4F4F2" />; })}</g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t13, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="COM MOTIVO, FICA EM PÉ" cor="green" size={46} />,
    },
    {
      id: "14 com desculpa", a: t14, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_desculpa], punch: [{ at: c.d_desculpa, s: 1.05 }],
      svg: (t) => (<><Holofote x={300} chao={FLOOR} w={620} cor={aa(1)} p={0.75} /><g transform="translate(300 620)"><Etq k="500 mil" nova s={0.7} /></g><g transform={`translate(790 ${560 + 230 * prog(t, c.d_desculpa + 0.1, 0.4, ease.in)}) rotate(${38 * prog(t, c.d_desculpa + 0.1, 0.4, ease.in)})`}><Etq k="440 mil" s={0.62} /></g><Personagem t={t} x={300} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={150} /><Personagem t={t} x={800} y={FLOOR} s={0.88} v={ELA} seed={4} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="COM DESCULPA, CAI" size={54} />,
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
