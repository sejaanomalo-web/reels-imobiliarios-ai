import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0106-21 — "Agora vai ponto PDF" (grade 06/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * O arquivo "documento final, agora vai" → a mesa da família e trinta arquivos → não acha, mostra o do outro → faltava nome →
 * três etiquetas (o que é, qual imóvel, quem mandou) → planta, rua das Flores, Marina corretora → o arquivo trabalha sozinho. Nomes fictícios.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
export const Fone: React.FC = () => <g><rect x={-20} y={-36} width={40} height={70} rx={8} fill="#22252C" stroke={INK} strokeWidth={5} /><rect x={-13} y={-26} width={26} height={48} rx={3} fill="#8FA7B8" /></g>;
const Tx: React.FC<{ y: number; s?: number; x?: number; cor?: string; children: React.ReactNode }> = ({ y, s = 60, x = 0, cor = INK, children }) => <text x={x} y={y} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={s} fill={cor} stroke="none">{children}</text>;
/** Cartão de arquivo: folha com dobra e duas linhas de nome. `verde` = nomeado. */
export const Arquivo: React.FC<{ l1?: string; l2?: string; w?: number; verde?: boolean; s?: number; size?: number }> = ({ l1, l2, w = 700, verde = false, s = 1, size = 56 }) => (
  <g transform={`scale(${s})`} stroke={INK} strokeWidth={9} strokeLinejoin="round"><rect x={-w / 2} y={-100} width={w} height={200} rx={26} fill={verde ? A.hex : "#E8E2D6"} />
    <g transform={`translate(${-w / 2 + 92} 0)`}><path d="M-50 -66 H18 L50 -34 V66 H-50 Z" fill="#F4F4F2" /><path d="M18 -66 V-34 H50" fill="none" /><path d="M-28 0 H28 M-28 24 H28" strokeWidth={8} /></g>
    {l1 ? <text x={-w / 2 + 168} y={l2 ? -14 : 20} fontFamily={F.sans} fontWeight={800} fontSize={size} fill={verde ? DS.cor.acento.ink : INK} stroke="none">{l1}</text> : null}
    {l2 ? <text x={-w / 2 + 168} y={56} fontFamily={F.sans} fontWeight={800} fontSize={size} fill={verde ? DS.cor.acento.ink : INK} stroke="none">{l2}</text> : null}</g>
);
/** Celular grande deitado sobre o palco: recorta o que rola dentro. */
const Tela: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
  <g transform="translate(0 14) scale(0.9)"><defs><clipPath id={id}><rect x={-372} y={-222} width={744} height={444} rx={26} /></clipPath></defs><rect x={-400} y={-250} width={800} height={500} rx={48} fill="#22252C" stroke={INK} strokeWidth={12} /><rect x={-372} y={-222} width={744} height={444} rx={26} fill="#3A4A60" /><g clipPath={`url(#${id})`}>{children}</g></g>
);
const Mesa: React.FC = () => <g stroke={INK} strokeWidth={10}><path d="M130 1400 V1560 M950 1400 V1560" strokeWidth={30} /><rect x={70} y={1352} width={940} height={56} rx={14} fill="#9A6444" /><ellipse cx={300} cy={1346} rx={74} ry={16} fill="#C9CDD4" strokeWidth={7} /><ellipse cx={800} cy={1346} rx={74} ry={16} fill="#C9CDD4" strokeWidth={7} /></g>;
/** Etiqueta colada no arquivo. */
const Tag: React.FC<{ t: number; at: number; y: number; n: number; k: string }> = ({ t, at, y, n, k }) => <Pop t={t} at={at} x={0} y={y}><g stroke={INK} strokeWidth={9} strokeLinejoin="round"><rect x={-330} y={-52} width={660} height={104} rx={22} fill={A.hex} /><circle cx={-266} r={34} fill="#F4F4F2" strokeWidth={7} /><Tx x={-266} y={18} s={50}>{n}</Tx><Tx x={40} y={22} s={62} cor={DS.cor.acento.ink}>{k}</Tx></g></Pop>;
const NOMES = ["doc_final2", "scan_0047", "arquivo (3)", "planta_nova", "documento1", "final_ok", "scan_0048", "sem nome", "doc_final3", "arquivo (7)"];

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = (tl.scenes.find((k) => k.id === "mesa")?.start ?? c.t_familia - 0.9) + 0.05;
  const t3 = c.t_celular - 0.55;
  const t4 = c.p_procura - 0.5;
  const t5 = c.p_outro - 1.9;
  const t6 = c.v_trabalho - 0.5;
  const t7 = c.a_enviar - 0.7;
  const t8 = c.a_planta - 0.3;
  const t9 = c.d_arquivo - 0.3;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 agora vai", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.014, hits: [c.h_arquivo, c.h_documento, c.h_vai], punch: [{ at: c.h_vai, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={-0.4} x={540} y={620}><Tela id="t1">
            <Tx y={-150} s={44} cor="#F4F4F2">1 arquivo enviado</Tx><g transform="translate(0 30)"><Arquivo l1={t > c.h_documento - 0.2 ? "documento final" : "…"} l2={t > c.h_vai - 0.35 ? "AGORA VAI.pdf" : undefined} size={58} /></g>
          </Tela></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, 0.1, 40, 140)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.84} v={VIS.comprador} flip seed={2} humor={t > c.h_vai - 0.1 ? "espanto" : "feliz"} olhar={0.4} braco={110} item={<Fone />} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="VOCÊ MANDOU A PLANTA" size={50} />,
    },
    {
      id: "2 a mesa", a: t2, b: t3, clima: "memoria" as Clima, vin: 0.8, push: 0.012, hits: [c.t_familia, c.t_mostrar], punch: [{ at: c.t_mostrar, s: 1.04 }],
      svg: (t) => (
        <>
          <g stroke={INK} strokeWidth={9}><path d="M540 300 V500" strokeWidth={8} /><path d="M430 600 L480 500 H600 L650 600 Z" fill="#6E3A2C" /></g><path d="M430 604 L250 1340 H830 L650 604 Z" fill="#F4F4F2" opacity={0.09} />
          <Personagem t={t} x={230} y={FLOOR} s={0.8} v={VIS.lider} seed={6} humor="feliz" olhar={0.6} />
          <Personagem t={t} x={850} y={FLOOR} s={0.8} v={VIS.B} flip seed={1} humor="feliz" olhar={0.6} />
          <Personagem t={t} x={540} y={FLOOR} s={0.86} v={VIS.comprador} seed={2} acentos={ac} humor="feliz" braco={gesto(t, c.t_mostrar - 0.4, 10, 140)} item={<Fone />} />
          <Mesa />
        </>
      ),
      html: (t) => (<>{t < c.t_familia - 0.5 ? null : <Etiqueta t={t} at={c.t_mostrar - 0.1} x={540} y={750} texto="“VOU MOSTRAR!”" cor="white" size={60} />}</>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="DUAS SEMANAS DEPOIS" size={52} />,
    },
    {
      id: "3 trinta arquivos", a: t3, b: t4, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.t_celular, c.t_trinta], punch: [{ at: c.t_trinta, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t3 - 0.1} x={540} y={620}><Tela id="t3">{Array.from({ length: 12 }, (_, i) => { const at = c.t_trinta - 0.5 + i * 0.06; const p = i < 2 ? 1 : prog(t, at, 0.14); return p > 0.01 ? <g key={i} transform={`translate(${-245 + (i % 3) * 245} ${-150 + Math.floor(i / 3) * 104}) scale(${0.7 + 0.3 * p})`} opacity={p}><rect x={-112} y={-42} width={224} height={84} rx={14} fill="#E8E2D6" stroke={INK} strokeWidth={6} /><Tx y={12} s={34}>{NOMES[i % NOMES.length]}</Tx></g> : null; })}</Tela></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.86} v={VIS.comprador} seed={2} acentos={ac} humor={t > c.t_trinta - 0.2 ? "espanto" : "feliz"} braco={130} item={<Fone />} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.t_trinta - 0.05} x={540} y={885} texto="30 ARQUIVOS" cor="red" size={80} rot={-3} />,
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NO CELULAR DELE" cor="red" />,
    },
    {
      id: "4 não acha", a: t4, b: t5, clima: "tensao", vin: 0.82, push: 0.012, hits: [c.p_procura, c.p_acha], punch: [{ at: c.p_acha, s: 1.06 }],
      svg: (t) => { const r = (t - t4) * 330; return (
        <>
          <g transform="translate(540 620)"><Tela id="t4">{Array.from({ length: 12 }, (_, i) => { const y = ((i * 118 - r) % 1416 + 1416) % 1416 - 330; return <g key={i} transform={`translate(0 ${y})`}><rect x={-330} y={-48} width={660} height={96} rx={16} fill="#E8E2D6" stroke={INK} strokeWidth={7} /><Tx y={18} s={52}>{NOMES[i % NOMES.length]}</Tx></g>; })}</Tela></g>
          <Personagem t={t} x={540} y={FLOOR} s={0.86} v={VIS.comprador} seed={2} acentos={ac} humor={t > c.p_acha - 0.1 ? "triste" : "bravo"} olhar={0.7 * Math.sin(t * 7)} braco={130} item={<Fone />} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.p_acha - 0.1} x={540} y={620} texto="NÃO ACHOU" cor="red" size={110} rot={-5} />,
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="PROCURA, PROCURA…" cor="red" size={52} />,
    },
    {
      id: "5 o do outro", a: t5, b: t6, clima: "conflito", vin: 0.82, push: 0.014, hits: [t5 + 0.3, c.p_outro], punch: [{ at: c.p_outro, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t5 - 0.05} x={540} y={620}><Tela id="t5"><g transform="translate(0 -110)"><Arquivo l1="Apto Rua Azul" l2="Paulo Corretor" size={58} s={0.94} /></g><g transform="translate(0 120)" opacity={0.55}><Arquivo l1="doc_final2" size={58} s={0.94} /></g></Tela></Pop>
          <Personagem t={t} x={230} y={FLOOR} s={0.8} v={VIS.lider} seed={6} humor="feliz" olhar={0.6} />
          <Personagem t={t} x={850} y={FLOOR} s={0.8} v={VIS.B} flip seed={1} humor="feliz" olhar={0.6} />
          <Personagem t={t} x={540} y={FLOOR} s={0.86} v={VIS.comprador} seed={2} acentos={ac} humor="feliz" braco={gesto(t, t5 + 0.1, 10, 140)} item={<Fone />} />
          <Mesa />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.p_outro - 0.15} x={540} y={885} texto="O DO OUTRO" cor="red" size={84} rot={-3} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="O MAIS FÁCIL DE ACHAR" cor="red" size={48} />,
    },
    {
      id: "6 sem nome", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.014, hits: [c.v_trabalho, c.v_nome], punch: [{ at: c.v_nome, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t6 - 0.1} x={540} y={600}><Arquivo l1={t > c.v_nome - 0.2 ? "?" : "…"} size={90} w={640} s={1.15} /></Pop>
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor={t > c.v_nome - 0.2 ? "espanto" : "triste"} braco={gesto(t, c.v_nome - 0.3, 10, 130)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.v_nome - 0.1} x={540} y={850} texto="SEM NOME" cor="red" size={100} rot={-4} />,
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="SEU TRABALHO ESTAVA LÁ" cor="green" size={48} />,
    },
    {
      id: "7 três partes", a: t7, b: t8, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_tres, c.a_e, c.a_imovel, c.a_mandou], punch: [{ at: c.a_mandou, s: 1.04 }],
      svg: (t) => (
        <>
          {t < c.a_e - 0.45 ? <Pop t={t} at={t7 - 0.05} x={540} y={620}><Arquivo l1="doc_final2" size={76} w={700} s={1.1} /></Pop> : null}
          <g transform="translate(540 620)"><Tag t={t} at={c.a_e - 0.3} y={-130} n={1} k="O QUE É" /><Tag t={t} at={c.a_imovel - 0.3} y={0} n={2} k="QUAL IMÓVEL" /><Tag t={t} at={c.a_mandou - 0.3} y={130} n={3} k="QUEM MANDOU" /></g>
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="feliz" braco={gesto(t, c.a_e - 0.4, 10, 150)} />
        </>
      ),
      html: (t) => (<>{t < c.a_e - 0.45 ? <Etiqueta t={t} at={c.a_tres - 0.15} x={540} y={820} texto="TROQUE O NOME" cor="green" size={60} /> : null}</>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ANTES DE ENVIAR" cor="green" />,
    },
    {
      id: "8 o exemplo", a: t8, b: t9, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_planta, c.a_flores, c.a_marina, c.a_dez], punch: [{ at: c.a_dez, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t8 - 0.05} x={540} y={620}><g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-400} y={-190} width={800} height={380} rx={30} fill="#E8E2D6" /><g transform="translate(-290 0) scale(1.5)"><path d="M-50 -66 H18 L50 -34 V66 H-50 Z" fill="#F4F4F2" strokeWidth={7} /><path d="M18 -66 V-34 H50" fill="none" strokeWidth={7} /><path d="M-26 20 V-20 H26 V20 Z M0 -20 V4" fill="none" strokeWidth={6} /></g>
            {([["Planta", c.a_planta], ["Rua das Flores", c.a_flores], ["Marina Corretora", c.a_marina]] as [string, number][]).map(([k, at], i) => <g key={k} opacity={prog(t, at - 0.3, 0.18)}><rect x={-180} y={-158 + i * 110} width={550} height={94} rx={16} fill={A.hex} strokeWidth={6} /><Tx x={95} y={-92 + i * 110} s={60} cor={DS.cor.acento.ink}>{k}</Tx></g>)}</g></Pop>
          <Personagem t={t} x={310} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} braco={130} />
          <Personagem t={t} x={775} y={FLOOR} s={0.84} v={VIS.comprador} flip seed={2} humor="feliz" olhar={0.3} braco={110} item={<Fone />} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.a_dez - 0.1} x={540} y={875} texto="10 SEGUNDOS" cor="green" size={84} rot={-3} />,
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ASSIM ELE ACHA" cor="green" />,
    },
    {
      id: "9 continua trabalhando", a: t9, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_arquivo, c.d_trabalhando], punch: [{ at: c.d_trabalhando, s: 1.05 }],
      svg: (t) => { const p = Math.sin(t * 7); return (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <g transform={`translate(540 ${545 - 14 * Math.abs(p)})`}><g stroke={INK} strokeWidth={24} strokeLinecap="round" fill="none"><path d={`M-120 150 L${-130 + 34 * p} 246 h-34 M120 150 L${130 + 34 * p} 246 h34`} /><path d={`M-352 0 Q-430 ${-20 + 30 * p} -440 ${-110 - 30 * p} M352 0 Q430 20 440 ${90 + 20 * p}`} /></g><Arquivo l1="Planta, Rua das" l2="Flores, Marina" verde size={56} w={720} s={0.98} /></g>
          <Personagem t={t} x={230} y={FLOOR} s={0.8} v={VIS.lider} seed={6} humor="feliz" olhar={0.6} braco={130} />
          <Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.comprador} seed={2} acentos={ac} humor="feliz" braco={140} bracoE={-140} />
          <Personagem t={t} x={850} y={FLOOR} s={0.8} v={VIS.B} flip seed={1} humor="feliz" olhar={0.6} braco={130} />
          <Mesa />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.d_trabalhando - 0.1} x={540} y={838} texto="AINDA TRABALHANDO" cor="green" size={60} rot={-3} />,
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NA MESA DA FAMÍLIA" cor="green" />,
      flash: c.d_trabalhando,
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
