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
 * ATIVO-D0117-21 — "Quanto você ganha nessa venda?" (grade 17/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * A pergunta que constrange → as três desculpas → parece que esconde → ele só quer saber como funciona →
 * quem paga, quanto é, o que está incluído → a calma com o próprio preço. Situação ilustrativa, sem percentual.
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
export const CLI = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
const RED = DS.cor.alerta.fundo;
const Nuvem: React.FC<{ k: string; s?: number }> = ({ k, s = 58 }) => <g><rect x={-330} y={-62} width={660} height={124} rx={62} fill="#F4F4F2" stroke={INK} strokeWidth={11} /><Tx y={s * 0.35} s={s}>{k}</Tx></g>;
const Risco: React.FC = () => <g strokeLinecap="round"><path d="M-300 74 L300 -74" stroke={INK} strokeWidth={50} /><path d="M-300 74 L300 -74" stroke={RED} strokeWidth={28} /></g>;
/** Linhas da resposta: rótulo à esquerda, resposta à direita quando acende. */
const Partes: React.FC<{ p: number[] }> = ({ p }) => { const L = [["QUEM PAGA", "quem vende*"], ["QUANTO É", "% em contrato"], ["O QUE INCLUI", "o serviço"]]; return <g stroke={INK} strokeWidth={10}><rect x={-410} y={-232} width={820} height={464} rx={34} fill="#22252C" strokeWidth={12} />{L.map(([a, b], i) => <g key={a} transform={`translate(0 ${-148 + i * 148})`}><rect x={-376} y={-62} width={752} height={124} rx={22} fill={p[i] > 0.5 ? A.hex : "#59606E"} strokeWidth={6} /><Tx x={p[i] > 0.5 ? -195 : 0} y={17} s={p[i] > 0.5 ? 46 : 58} cor={p[i] > 0.5 ? DS.cor.acento.ink : "#F4F4F2"}>{a}</Tx>{p[i] > 0.5 ? <Tx x={180} y={17} s={46} cor={DS.cor.acento.ink}>{b}</Tx> : null}</g>)}</g>; };
/** Placa de preço espetada no chão (origem na base). */
export const Preco: React.FC<{ on: number }> = ({ on }) => <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><path d="M0 0 V-160" strokeWidth={34} /><path d="M0 0 V-160" stroke="#8A6448" strokeWidth={14} /><rect x={-150} y={-300} width={300} height={150} rx={22} fill={on > 0.5 ? A.hex : "#F4F4F2"} /><Tx y={-198} s={78} cor={on > 0.5 ? DS.cor.acento.ink : INK}>PREÇO</Tx></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_ganha - 0.95;
  const t3 = c.t_seco - 0.95;
  const t4 = c.t_tabela - 0.75;
  const t5 = c.p_explica - 1.35;
  const t6 = c.p_escondendo - 1.35;
  const t7 = c.v_merece - 1.35;
  const t8 = c.v_funciona - 0.85;
  const t9 = c.a_tres - 1.3;
  const t10 = c.a_paga - 0.75;
  const t11 = c.a_incluido - 0.9;
  const t12 = c.a_visitas - 0.35;
  const t13 = c.d_calma - 1.85;
  const t14 = c.d_imovel - 1.65;
  const tFim = c.cta_quer - 0.05;
  const IN: [string, number][] = [["visitas", c.a_visitas], ["documentos", c.a_visitas + (c.a_chave - c.a_visitas) * 0.27], ["negociação", c.a_visitas + (c.a_chave - c.a_visitas) * 0.52], ["entrega da chave", c.a_chave - 0.4]];
  return [
    {
      id: "1 ele olha", a: 0, b: t2, clima: "tensao", vin: 0.8, push: 0.03, hits: [c.h_olha], punch: [{ at: c.h_olha, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} cor="#F4F4F2" p={0.45} />
          <Pop t={t} at={-0.4} x={540} y={640}><Balao w={420} h={240} t={t} bico={0} pontos /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} acentos={ac} humor="neutro" olhar={0} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="LÁ VEM A PERGUNTA" size={56} />,
    },
    {
      id: "2 quanto você ganha", a: t2, b: t3, clima: "evento", vin: 0.82, push: 0.016, hits: [c.h_ganha], punch: [{ at: c.h_ganha, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t2 + 0.03} x={490} y={620}><Balao w={780} h={290} t={t} bico={-0.3}><Tx y={34} s={68}>Quanto você ganha?</Tx></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="neutro" olhar={0.6} braco={gesto(t, c.h_ganha - 0.3, 10, 110)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} humor="espanto" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NESSA VENDA" />,
    },
    {
      id: "3 engole seco", a: t3, b: t4, clima: "conflito", vin: 0.78, push: 0.03, hits: [c.t_seco], punch: [{ at: c.t_seco, s: 1.1 }],
      svg: (t) => (
        <>
          <Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.6 * Math.sin(t * 7)} />
          <Suor t={t} x={790} y={1070} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.t_seco - 0.15} x={540} y={640} texto="GLUP" cor="white" size={190} rot={-6} />,
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VOCÊ ENGOLE SECO" cor="red" size={56} />,
    },
    {
      id: "4 as desculpas", a: t4, b: t5, clima: "dados", vin: 0.84, push: 0.012, hits: [c.t_tabela, c.t_imobiliaria, c.t_tanto], punch: [{ at: c.t_tanto, s: 1.05 }],
      svg: (t) => (
        <>
          {([["É a tabela…", c.t_tabela], ["Tem a imobiliária…", c.t_imobiliaria], ["Nem é tanto assim…", c.t_tanto]] as [string, number][]).map(([k, at], i) => <Pop key={k} t={t} at={at - 0.35} x={540 + (i - 1) * 44} y={500 + i * 146} rot={(i - 1) * 2}><Nuvem k={k} /></Pop>)}
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.9 * Math.sin(t * 2.4)} braco={gesto(t, c.t_tabela - 0.3, 10, 60)} />
          <Suor t={t} x={770} y={1100} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E SE JUSTIFICA" />,
    },
    {
      id: "5 quanto mais explica", a: t5, b: t6, clima: "dilema", vin: 0.84, push: 0.016, hits: [c.p_explica], punch: [{ at: c.p_explica, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t5} x={590} y={620}><Balao w={720} h={280} t={t} bico={0.4}><Tx y={36} s={80}>blá, blá, blá…</Tx></Balao></Pop>
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} acentos={ac} humor="espanto" olhar={0.4} braco={gesto(t, t5 + 0.1, 10, 120)} />
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={CLI} seed={2} humor="neutro" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="QUANTO MAIS EXPLICA" size={54} />,
    },
    {
      id: "6 parece que esconde", a: t6, b: t7, clima: "tensao", vin: 0.78, push: 0.022, hits: [c.p_escondendo], punch: [{ at: c.p_escondendo, s: 1.08 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t6 + 0.05} x={540} y={640}><Tx y={140} s={440} cor={RED}>?</Tx></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} acentos={ac} humor="bravo" olhar={0.5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="PARECE QUE ESCONDE" cor="red" size={56} />,
    },
    {
      id: "7 não perguntou isso", a: t7, b: t8, clima: "dilema", vin: 0.84, push: 0.014, hits: [c.v_merece], punch: [{ at: c.v_merece, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t7 - 0.05} x={540} y={630}><Balao w={700} h={270} t={t} bico={0}><Tx y={34} s={84}>Você merece?</Tx></Balao>{t > c.v_merece - 0.1 ? <Risco /> : null}</Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="neutro" olhar={0} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ELE NÃO PERGUNTOU" size={56} />,
    },
    {
      id: "8 como funciona", a: t8, b: t9, clima: "ganho", vin: 0.76, push: 0.016, hits: [c.v_funciona], punch: [{ at: c.v_funciona, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={820} cor={aa(1)} p={0.8} />
          <Pop t={t} at={t8} x={540} y={630}><Balao w={780} h={270} t={t} bico={0} cor={A.hex}><Tx y={34} s={84} cor={DS.cor.acento.ink}>Como funciona?</Tx></Balao></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.98} v={CLI} seed={2} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, t8 + 0.1, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ELE SÓ QUER SABER" cor="green" size={56} />,
      flash: c.v_funciona,
    },
    {
      id: "9 três partes", a: t9, b: t10, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_tres], punch: [{ at: c.a_tres, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t9 - 0.05} x={540} y={630}><Cartao k={t > c.a_tres - 0.2 ? "3 PARTES" : "Responda"} on={t > c.a_tres - 0.2} s={112} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.a_tres - 0.2, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="A RESPOSTA CURTA" cor="green" size={56} />,
    },
    {
      id: "10 quem paga, quanto é", a: t10, b: t12, clima: "explicacao", vin: 0.76, push: 0.008, hits: [c.a_paga, c.a_porcentagem, c.a_incluido], punch: [{ at: c.a_porcentagem, s: 1.04 }, { at: c.a_incluido, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t10 - 0.05} x={540} y={660}><Partes p={[prog(t, c.a_paga + 1.0, 0.15), prog(t, c.a_porcentagem - 0.1, 0.15), prog(t, c.a_incluido - 0.1, 0.15)]} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.3 * Math.sin(t * 2)} braco={gesto(t, c.a_paga - 0.3, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto={t > t11 ? "O QUE ESTÁ INCLUÍDO" : "*EM GERAL, NA VENDA"} cor="green" size={54} />,
    },
    {
      id: "11 o que inclui", a: t12, b: t13, clima: "explicacao", vin: 0.78, push: 0.012, hits: IN.map((x) => x[1]), punch: [{ at: c.a_chave, s: 1.05 }],
      svg: (t) => (
        <>
          {IN.map(([k, at], i) => <Pop key={k} t={t} at={at - 0.2} x={540} y={482 + i * 122}><rect x={-330} y={-52} width={660} height={104} rx={24} fill={A.hex} stroke={INK} strokeWidth={10} /><path d="M-282 2 l22 24 l40 -50" fill="none" stroke={DS.cor.acento.ink} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" /><Tx x={48} y={19} s={54} cor={DS.cor.acento.ink}>{k}</Tx></Pop>)}
          <Personagem t={t} x={540} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.a_visitas - 0.2, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ESTÁ INCLUÍDO" cor="green" />,
    },
    {
      id: "12 com calma", a: t13, b: t14, clima: "neutra", vin: 0.82, push: 0.014, hits: [c.d_calma], punch: [{ at: c.d_calma, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t13} x={590} y={620}><Balao w={720} h={280} t={t} bico={0.4} cor={A.hex}><Tx y={36} s={74} cor={DS.cor.acento.ink}>Funciona assim…</Tx></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={0.6} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, t13 + 0.1, 10, 110)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SEU PREÇO, COM CALMA" cor="green" size={54} />,
    },
    {
      id: "13 o preço do imóvel", a: t14, b: tFim, clima: "ganho", vin: 0.74, push: 0.014, hits: [c.d_imovel], punch: [{ at: c.d_imovel, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.8} />
          <Pop t={t} at={t14 - 0.05} x={390} y={850}><Casa w={400} /></Pop>
          <Pop t={t} at={t14 + 0.15} x={790} y={850}><Preco on={prog(t, c.d_imovel - 0.4, 0.15)} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, t14, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="E O PREÇO DO IMÓVEL" cor="green" size={54} />,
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
