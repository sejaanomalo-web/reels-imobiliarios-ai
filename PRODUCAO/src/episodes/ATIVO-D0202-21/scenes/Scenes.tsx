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
 * ATIVO-D0202-21 — "Três pessoas, a mesma pergunta" (grade 02/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * "Aceita cachorro?" três vezes → o anúncio sem a resposta → quem não perguntou foi embora → o caderno dos risquinhos → o anúncio corrigido.
 * Valores ilustrativos.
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
const SEG = { ...VIS.comprador, terno: "#59606E", sombraTerno: "#3A4A60", camisa: "#59606E" };
const VIZ = { ...VIS.lider, terno: "#8E9096", sombraTerno: "#6E7480" };
/** Anúncio do imóvel: três linhas; `n` = quantas respostas preenchidas; `vazio` destaca a lacuna. */
export const Anun: React.FC<{ n: number; vazio?: number }> = ({ n, vazio = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-370} y={-215} width={740} height={430} rx={26} fill="#F4F4F2" /><rect x={-334} y={-180} width={250} height={360} rx={14} fill="#3A4A60" /><path d="M-280 110 V-20 L-209 -84 L-138 -20 V110 Z M-232 110 V44 H-186 V110" fill="#C9CDD4" strokeWidth={9} />{["aceita cachorro", "condomínio 600", "1 vaga coberta"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(145 ${-128 + i * 128})`}><rect x={-205} y={-50} width={410} height={100} rx={18} fill={on ? A.hex : vazio > 0.5 && i === 0 ? DS.cor.alerta.fundo : "#C9CDD4"} strokeWidth={8} />{on ? <Tx y={16} s={45} cor={DS.cor.acento.ink}>{x}</Tx> : vazio > 0.5 && i === 0 ? <Tx y={18} s={50} cor="#F4F4F2">não informado</Tx> : null}</g>; })}</g>;
/** Caderno com risquinhos: linha 1 com `a` riscos, linha 2 com um. */
export const Cad: React.FC<{ a: number; seta?: number }> = ({ a, seta = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-360} y={-205} width={720} height={410} rx={24} fill="#F4F4F2" />{[-150, -50, 50, 150].map((x) => <path key={x} d={`M${x * 2} -232 V-180`} strokeWidth={15} />)}<path d="M-320 -20 H320 M-320 130 H320" stroke="#C9CDD4" strokeWidth={8} /><Tx x={-150} y={-44} s={58} cor={INK}>cachorro?</Tx><Tx x={-190} y={106} s={58} cor={INK}>vaga?</Tx>{[0, 1, 2].map((i) => <path key={i} d={`M${100 + i * 78} -44 L${122 + i * 78} ${-44 - 78 * Math.max(0, Math.min(1, a - i))}`} stroke={a >= 2.9 ? A.hex : DS.cor.alerta.fundo} strokeWidth={22} opacity={a > i + 0.02 ? 1 : 0} />)}<path d="M100 106 L122 28" stroke={DS.cor.alerta.fundo} strokeWidth={22} />{seta > 0.02 ? <path d="M330 -80 H420 M392 -112 L424 -80 L392 -48" stroke={A.hex} fill="none" strokeWidth={20} opacity={seta} /> : null}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_pergunta - 0.9;
  const t3 = c.h_errado - 0.6;
  const t4 = c.t_cachorro - 0.45;
  const t5 = c.t_oi - 0.15;
  const t6 = c.t_boa - 0.15;
  const t7 = c.t_gente - 0.9;
  const t8 = c.p_leia - 1.6;
  const t9 = c.p_abre - 0.5;
  const t10 = c.p_la - 0.9;
  const t11 = c.v_perguntou - 1.6;
  const t12 = c.v_proximo - 1.5;
  const t13 = c.v_sabendo - 1.1;
  const t14 = c.a_caderno - 1.0;
  const t15 = c.a_risquinho - 1.1;
  const t16 = c.a_repetiu - 0.1;
  const t17 = c.a_terceiro - 0.3;
  const t18 = c.a_comeco - 1.4;
  const t19 = c.a_condominio - 0.4;
  const t20 = c.d_preguica - 1.6;
  const t21 = c.d_corrigido - 1.7;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 três pessoas", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_tres], punch: [{ at: c.h_tres, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={0.02} x={540} y={610}><g transform="scale(0.98)"><Cartao k="3 PESSOAS" on={false} s={106} /></g></Pop><Personagem t={t} x={230} y={FLOOR} s={0.86} v={CLI} seed={2} humor="feliz" olhar={0.6} /><Personagem t={t} x={540} y={FLOOR} s={0.86} v={SEG} seed={4} humor="feliz" olhar={0} /><Personagem t={t} x={850} y={FLOOR} s={0.86} v={VIZ} seed={6} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NO MESMO DIA" size={60} />,
    },
    {
      id: "2 a mesma", a: t2, b: t3, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.h_pergunta], punch: [{ at: c.h_pergunta, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><g transform="scale(0.98)"><Cartao k="1 PERGUNTA" on={false} s={100} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="A MESMA" cor="red" size={64} />,
    },
    {
      id: "3 algo errado", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_errado], punch: [{ at: c.h_errado, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><g transform="scale(0.98)"><Cartao k="ALGO ERRADO" on={false} s={96} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.02} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="HMM…" cor="red" size={64} />,
    },
    {
      id: "4 aceita", a: t4, b: t5, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_cachorro], punch: [{ at: c.t_cachorro, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={112}>Aceita</Tx><Tx y={80} s={112}>cachorro?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0.4} fala /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="PESSOA 1" size={60} />,
    },
    {
      id: "5 oi, aceita", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_oi], punch: [{ at: c.t_oi, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={108}>Oi, aceita</Tx><Tx y={80} s={108}>cachorro?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={SEG} seed={4} humor="feliz" olhar={0.4} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="PESSOA 2" size={60} />,
    },
    {
      id: "6 boa tarde", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_boa], punch: [{ at: c.t_boa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Boa tarde! Ele</Tx><Tx y={80} s={84}>aceita cachorro?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIZ} seed={6} humor="feliz" olhar={0.4} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="PESSOA 3" cor="red" size={60} />,
    },
    {
      id: "7 aceita, gente", a: t7, b: t8, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_gente], punch: [{ at: c.t_gente, s: 1.08 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={32} s={96}>Aceita, gente!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.04} v={VIS.A} seed={3} acentos={ac} humor="bravo" olhar={0} fala braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="VOCÊ" cor="red" size={62} />,
      flash: c.t_gente,
    },
    {
      id: "8 leia", a: t8, b: t9, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_leia], punch: [{ at: c.p_leia, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={112}>Leia o</Tx><Tx y={80} s={112}>anúncio…</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="bravo" olhar={0.4} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="DÁ VONTADE DE FALAR" size={54} />,
    },
    {
      id: "9 abre", a: t9, b: t10, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.p_abre], punch: [{ at: c.p_abre, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Anun n={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="AÍ VOCÊ ABRE" size={60} />,
    },
    {
      id: "10 não está lá", a: t10, b: t11, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_la], punch: [{ at: c.p_la, s: 1.07 }],
      svg: (t) => (<><g transform="translate(540 630)"><Anun n={0} vazio={prog(t, c.p_la - 0.4, 0.15)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NÃO ESTÁ LÁ" cor="red" size={64} />,
      flash: c.p_la - 0.2,
    },
    {
      id: "11 três perguntaram", a: t11, b: t12, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_perguntou], punch: [{ at: c.v_perguntou, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><g transform="scale(0.98)"><Cartao k="E OS OUTROS?" on={false} s={92} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="3 PERGUNTARAM" size={60} />,
    },
    {
      id: "12 próximo imóvel", a: t12, b: t13, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_proximo], punch: [{ at: c.v_proximo, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><g transform="scale(0.98)"><Cartao k="PRÓXIMO IMÓVEL" on={false} s={72} /></g></Pop><g transform={`translate(${260 * prog(t, c.v_proximo - 0.8, 1.6, ease.in)} 0)`}><Personagem t={t} x={330} y={FLOOR} s={0.9} v={CLI} seed={2} humor="neutro" olhar={0.9} /><Personagem t={t} x={640} y={FLOOR} s={0.9} v={SEG} seed={4} humor="neutro" olhar={0.9} /></g></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="PASSARAM DIRETO" cor="red" size={60} />,
    },
    {
      id: "13 nem soube", a: t13, b: t14, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_sabendo], punch: [{ at: c.v_sabendo, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={610}><g transform="scale(0.98)"><Cartao k="VOCÊ NEM SOUBE" on={false} s={76} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.02} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SEM AVISAR" size={60} />,
    },
    {
      id: "14 caderno", a: t14, b: t15, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_caderno], punch: [{ at: c.a_caderno, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 640)"><Cad a={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t14, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="UM CADERNO" cor="green" size={64} />,
    },
    {
      id: "15 um risquinho", a: t15, b: t16, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_risquinho], punch: [{ at: c.a_risquinho, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 640)"><Cad a={prog(t, c.a_risquinho - 0.2, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="PERGUNTOU? RISQUE" cor="green" size={58} />,
    },
    {
      id: "16 outro", a: t16, b: t17, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_repetiu], punch: [{ at: c.a_repetiu, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 640)"><Cad a={1 + prog(t, c.a_repetiu + 0.3, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="REPETIU? OUTRO" cor="green" size={60} />,
    },
    {
      id: "17 no terceiro", a: t17, b: t18, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_terceiro], punch: [{ at: c.a_terceiro, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 640)"><Cad a={2 + prog(t, c.a_terceiro - 0.2, 0.2)} seta={prog(t, c.a_terceiro + 0.3, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="NO TERCEIRO…" cor="green" size={62} />,
    },
    {
      id: "18 vai para o anúncio", a: t18, b: t19, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_comeco], punch: [{ at: c.a_comeco, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Anun n={prog(t, c.a_comeco - 0.6, 0.1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="VAI PARA O ANÚNCIO" cor="green" size={58} />,
    },
    {
      id: "19 mais duas", a: t19, b: t20, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_condominio, c.a_vaga], punch: [{ at: c.a_condominio, s: 1.02 }, { at: c.a_vaga, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 630)"><Anun n={1 + prog(t, c.a_condominio - 0.2, 0.1) + prog(t, c.a_vaga - 0.2, 0.1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="LOGO NO COMEÇO" cor="green" size={60} />,
    },
    {
      id: "20 não é preguiça", a: t20, b: t21, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.d_preguica], punch: [{ at: c.d_preguica, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t20} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NÃO É PREGUIÇA" on={false} s={76} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t20 + 0.02} texto="QUEM PERGUNTA" size={60} />,
    },
    {
      id: "21 corrigido", a: t21, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_corrigido], punch: [{ at: c.d_corrigido, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 630)"><Anun n={3} /></g><Personagem t={t} x={300} y={FLOOR} s={0.9} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={790} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t21 + 0.02} texto="ANÚNCIO CORRIGIDO" cor="green" size={58} />,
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
