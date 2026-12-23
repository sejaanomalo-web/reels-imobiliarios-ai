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
 * ATIVO-D0109-21 — "Me manda uma foto da sua cozinha" (grade 09/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Três cozinhas recusadas → BOA quer dizer o quê → o pedido da foto → a geladeira que bate na mesa e a louça no fogão → a foto explicou →
 * dois critérios de busca → repetir em outro cômodo, só o canto → a pista está na casa antiga. Exemplo ilustrativo.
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
/** Celular grande deitado sobre o palco: recorta o que rola dentro. */
const Tela: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
  <g transform="translate(0 14) scale(0.9)"><defs><clipPath id={id}><rect x={-372} y={-222} width={744} height={444} rx={26} /></clipPath></defs><rect x={-400} y={-250} width={800} height={500} rx={48} fill="#22252C" stroke={INK} strokeWidth={12} /><rect x={-372} y={-222} width={744} height={444} rx={26} fill="#3A4A60" /><g clipPath={`url(#${id})`}>{children}</g></g>
);
/** Cozinha de anúncio (410×300): três variações. */
export const Coz: React.FC<{ n: 0 | 1 | 2 }> = ({ n }) => { const cor = ["#8FA7B8", "#C9B79C", "#6E7480"][n], bal = ["#F4F4F2", "#5D4636", "#C4C8D0"][n]; return <g stroke={INK} strokeWidth={8} strokeLinejoin="round"><rect x={-140} y={-130} width={280} height={260} rx={16} fill="#E8E2D6" /><rect x={-118} y={-108} width={104} height={62} fill={cor} /><rect x={14} y={-108} width={104} height={62} fill={cor} /><rect x={-118} y={18} width={236} height={92} fill={cor} /><path d="M-40 18 V110 M40 18 V110" /><rect x={-128} y={-2} width={256} height={24} fill={bal} />{n === 1 ? <circle cx={0} cy={-26} r={20} fill="#8C939F" /> : n === 2 ? <path d="M-30 -4 V-34 Q-30 -48 -12 -48" fill="none" strokeWidth={10} /> : <rect x={-26} y={-36} width={52} height={32} fill="#8C939F" />}</g>; };
/** A cozinha apertada da cliente: `k` abre a geladeira até bater na mesa; `l` empilha a louça no fogão. */
export const Aperto: React.FC<{ k: number; l: number; t: number }> = ({ k, l, t }) => <g stroke={INK} strokeWidth={9} strokeLinejoin="round"><rect x={-372} y={-222} width={744} height={444} fill="#D8D0C2" stroke="none" /><path d="M-372 150 H372 V222 H-372 Z" fill="#8F8A80" stroke="none" />
  <rect x={-330} y={-170} width={190} height={340} rx={12} fill="#59606E" /><path d="M-320 -60 H-150 M-320 50 H-150" stroke="#C4C8D0" strokeWidth={7} /><rect x={-306} y={-120} width={50} height={56} fill="#F4F4F2" strokeWidth={6} /><circle cx={-190} cy={20} r={22} fill="#C98B5C" strokeWidth={6} />
  <path d={`M-140 -170 L${-140 + 150 * k} ${-170 + 34 * k} V${170 + 30 * k} L-140 170 Z`} fill="#C4C8D0" />
  <g transform={`translate(${6 * Math.sin(t * 34) * (k > 0.9 && k < 0.999 ? 1 : 0)} 0)`}><path d="M30 40 H190 M52 40 V190 M168 40 V190" strokeWidth={22} stroke="#5D4636" /><path d="M24 40 H196" strokeWidth={26} stroke="#6E3A2C" /></g>
  {k > 0.85 ? <path d="M18 -34 l22 22 M4 -52 l-4 -30 M36 -46 l24 -20" stroke={DS.cor.alerta.fundo} strokeWidth={13} strokeLinecap="round" /> : null}
  <rect x={226} y={10} width={140} height={160} fill="#F4F4F2" /><rect x={248} y={62} width={96} height={76} rx={8} fill="#3A4A60" /><path d="M222 10 H370" strokeWidth={14} />
  {l > 0.01 ? <g opacity={Math.min(1, l * 2)} transform={`translate(296 ${-60 + 50 * l})`}>{[0, 1, 2, 3].map((i) => <ellipse key={i} cx={(i % 2 ? 7 : -5)} cy={-12 - i * 22} rx={58 - i * 5} ry={13} fill={i % 2 ? "#8FA7B8" : "#F4F4F2"} strokeWidth={6} />)}<path d="M-16 -92 h36 v-34 h-36 Z" fill="#C98B5C" strokeWidth={6} /></g> : null}</g>;
const X: React.FC<{ p: number; r?: number }> = ({ p, r = 96 }) => p < 0.01 ? null : <g opacity={p} transform={`scale(${1.5 - 0.5 * p})`}><path d={`M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}`} stroke={INK} strokeWidth={46} strokeLinecap="round" /><path d={`M${-r} ${-r} L${r} ${r} M${r} ${-r} L${-r} ${r}`} stroke={DS.cor.alerta.fundo} strokeWidth={26} strokeLinecap="round" /></g>;
const Cartao: React.FC<{ p: number; topo: string; k: string; cor?: string }> = ({ p, topo, k, cor = "#E8E2D6" }) => p < 0.01 ? null : <g opacity={p} transform={`scale(${0.7 + 0.3 * p})`} stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-128} y={-140} width={256} height={280} rx={26} fill={cor} /><Tx y={18} s={topo.length > 2 ? 78 : 104} cor={cor === A.hex ? DS.cor.acento.ink : INK}>{topo}</Tx><rect x={-128} y={58} width={256} height={82} fill="#F4F4F2" /><Tx y={117} s={k.length > 8 ? 36 : 46}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_boa - 0.4;
  const t3 = c.t_grande - 1.15;
  const t4 = c.p_foto - 1.75;
  const t5 = c.p_porta - 1.1;
  const t6 = c.v_explicar - 0.95;
  const t7 = c.a_geladeira - 2.0;
  const t8 = c.a_repita - 0.35;
  const t9 = c.d_pista - 0.5;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 três recusas", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.014, hits: [c.h_tres, c.h_nenhuma], punch: [{ at: c.h_nenhuma, s: 1.06 }],
      svg: (t) => (
        <>
          {([0, 1, 2] as const).map((n) => <Pop key={n} t={t} at={n === 0 ? -0.4 : c.h_tres - 0.5 + n * 0.14} x={222 + n * 318} y={600}><g transform="scale(1.04)"><Coz n={n} /><X p={prog(t, c.h_nenhuma - 0.75 + n * 0.2, 0.15)} /></g></Pop>)}
          <Personagem t={t} x={290} y={FLOOR} s={0.86} v={VIS.A} seed={3} humor={t > c.h_nenhuma - 0.4 ? "triste" : "feliz"} olhar={0.6} braco={gesto(t, c.h_tres - 0.5, 10, 130)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.86} v={VIS.comprador} flip seed={2} acentos={ac} humor="neutro" olhar={0.7 * Math.sin(t * 3)} braco={gesto(t, c.h_nenhuma - 0.4, 10, 90)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.h_nenhuma - 0.1} x={540} y={846} texto="NENHUMA" cor="red" size={96} rot={-4} />,
      selo: (t) => <Selo t={t} at={0.02} texto="UMA COZINHA BOA" size={52} />,
    },
    {
      id: "2 boa quer dizer o quê", a: t2, b: t3, clima: "dilema", vin: 0.82, push: 0.018, hits: [c.t_boa], punch: [{ at: c.t_boa + 0.7, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t2 - 0.05} x={540} y={600}><Balao w={600} h={290} t={t} bico={1}><Tx y={64} s={190}>BOA?</Tx></Balao></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.5 * Math.sin(t * 3)} braco={gesto(t, c.t_boa, 10, 140)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="A PALAVRA" cor="red" />,
    },
    {
      id: "3 duas ideias de boa", a: t3, b: t4, clima: "dados", vin: 0.78, push: 0.012, hits: [c.t_grande, c.t_longe], punch: [{ at: c.t_longe, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.t_grande - 0.75} x={300} y={620}><g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-210} y={-170} width={420} height={340} rx={24} fill="#E8E2D6" /><g transform="translate(0 -26) scale(1.32 0.82)"><Coz n={0} /></g><path d="M-170 118 H170 M-150 100 L-172 118 L-150 136 M150 100 L172 118 L150 136" fill="none" strokeWidth={9} strokeLinecap="round" /></g></Pop>
          <Pop t={t} at={c.t_longe - 0.95} x={780} y={620}><g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-210} y={-170} width={420} height={340} rx={24} fill="#E8E2D6" /><g transform="translate(-118 -20) scale(0.58)"><Coz n={1} /></g><g transform="translate(112 -4) scale(0.9)"><path d="M-66 40 V-8 Q-66 -28 -46 -28 H46 Q66 -28 66 -8 V40 Z" fill="#59606E" /><rect x={-80} y={4} width={160} height={52} rx={14} fill="#6E7480" /></g><path d={`M-24 -10 H${-24 + 46 * prog(t, c.t_longe - 0.4, 0.4)}`} opacity={t > c.t_longe - 0.4 ? 1 : 0} stroke={DS.cor.alerta.fundo} strokeDasharray="16 14" strokeLinecap="round" /></g></Pop>
          <Personagem t={t} x={300} y={FLOOR} s={0.86} v={{ ...VIS.comprador, cabeloTipo: "curto", terno: "#6E7480", sombraTerno: "#59606E" }} seed={5} humor="feliz" olhar={0.3} braco={gesto(t, c.t_grande - 0.2, 10, 130)} />
          <Personagem t={t} x={780} y={FLOOR} s={0.86} v={VIS.comprador} flip seed={2} acentos={ac} humor="feliz" olhar={0.3} braco={gesto(t, c.t_longe - 0.2, 10, 130)} />
        </>
      ),
      html: (t) => (<><Carimbo t={t} at={c.t_grande - 0.1} x={300} y={846} texto="GRANDE" cor="white" size={62} rot={-3} /><Carimbo t={t} at={c.t_longe - 0.1} x={780} y={846} texto="LONGE DA SALA" cor="white" size={50} rot={3} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="BOA PARA QUEM?" />,
    },
    {
      id: "4 o pedido", a: t4, b: t5, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.p_foto], punch: [{ at: c.p_foto, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t4 - 0.05} x={540} y={620}><Tela id="c1"><g opacity={prog(t, c.p_foto - 0.7, 0.2)}><rect x={-330} y={-150} width={660} height={232} rx={30} fill={A.hex} stroke={INK} strokeWidth={8} /><Tx y={-62} s={58} cor={DS.cor.acento.ink}>Me manda uma foto</Tx><Tx y={18} s={58} cor={DS.cor.acento.ink}>da sua cozinha?</Tx></g>{[0, 1, 2].map((i) => <circle key={i} cx={-60 + i * 60} cy={150} r={14 + 5 * Math.sin(t * 6 - i)} fill="#F4F4F2" opacity={prog(t, c.p_foto + 0.5, 0.3)} />)}</Tela></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.p_foto - 0.5, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="PEÇA OUTRA COISA" cor="green" size={52} />,
    },
    {
      id: "5 a foto", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.02, hits: [c.p_porta + 0.55, c.p_louca], punch: [{ at: c.p_porta + 0.6, s: 1.05 }],
      svg: (t) => (
        <>
          <g transform="translate(540 620)"><Tela id="c2"><Aperto t={t} k={prog(t, c.p_porta - 0.2, 0.9)} l={prog(t, c.p_louca - 0.3, 0.3)} /></Tela></g>
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.4} braco={gesto(t, c.p_louca - 0.2, 10, 120)} />
        </>
      ),
      html: (t) => t < c.p_louca - 0.5 ? <Carimbo t={t} at={c.p_porta + 0.75} x={540} y={836} texto="BATE NA MESA" cor="red" size={68} rot={-3} /> : <Carimbo t={t} at={c.p_louca} x={540} y={836} texto="LOUÇA NO FOGÃO" cor="red" size={68} rot={3} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="A COZINHA DE HOJE" cor="red" size={52} />,
    },
    {
      id: "6 a foto explicou", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.016, hits: [c.v_explicou], punch: [{ at: c.v_explicou, s: 1.07 }],
      svg: (t) => { const k = prog(t, c.v_explicou - 0.45, 0.3); return (
        <>
          {k < 0.5 ? <Pop t={t} at={t6 - 0.05} x={680} y={620}><Balao w={360} h={200} t={t} pontos bico={0.4} /></Pop> : <g transform={`translate(540 600) rotate(-3) scale(${0.62 + 0.06 * k})`}><rect x={-392} y={-242} width={784} height={484} rx={20} fill={A.hex} stroke={INK} strokeWidth={14} /><Aperto t={0} k={1} l={1} /></g>}
          <Holofote x={540} chao={FLOOR} w={620} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={2} acentos={ac} humor={k > 0.5 ? "feliz" : "triste"} olhar={0.3} braco={gesto(t, c.v_explicou - 0.3, 10, 140)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.v_explicou - 0.1} x={540} y={856} texto="A FOTO EXPLICOU" cor="green" size={76} rot={-3} />,
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="A VIRADA" cor="green" />,
    },
    {
      id: "7 os critérios", a: t7, b: t8, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_geladeira, c.a_bancada], punch: [{ at: c.a_bancada, s: 1.04 }],
      svg: (t) => { const g = prog(t, c.a_geladeira - 0.3, 0.25), n = prog(t, c.a_bancada - 0.3, 0.25), ab = prog(t, c.a_geladeira, 0.6); return (
        <>
          <Pop t={t} at={t7 - 0.05} x={300} y={630}><g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-215} y={-195} width={430} height={390} rx={26} fill={g > 0.5 ? A.hex : "#C4C0B6"} />{g > 0.3 ? <g><rect x={-120} y={-160} width={120} height={230} rx={10} fill="#59606E" /><path d="M-114 -84 H-6 M-114 -8 H-6" stroke="#C4C8D0" strokeWidth={6} /><path d={`M0 -160 L${130 * ab} ${-160 + 26 * ab} V${70 + 24 * ab} L0 70 Z`} fill="#F4F4F2" /><Tx y={160} s={48} cor={DS.cor.acento.ink}>ABRE INTEIRA</Tx></g> : <Tx y={50} s={150}>?</Tx>}</g></Pop>
          <Pop t={t} at={t7 + 0.1} x={780} y={630}><g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-215} y={-195} width={430} height={390} rx={26} fill={n > 0.5 ? A.hex : "#C4C0B6"} />{n > 0.3 ? <g><rect x={-170} y={-40} width={340} height={110} fill="#C9B79C" /><path d="M-184 -44 H184" strokeWidth={24} stroke="#F4F4F2" /><path d="M-184 -58 H184 M-184 -30 H184" strokeWidth={7} /><path d="M-130 -30 v36 h110 v-36" fill="#8C939F" /><path d="M-76 -60 V-126 Q-76 -146 -52 -146 Q-34 -146 -34 -122" fill="none" strokeWidth={14} />{[0, 1, 2].map((i) => <ellipse key={i} cx={100} cy={-72 - i * 20} rx={50 - i * 6} ry={12} fill="#F4F4F2" strokeWidth={6} />)}<Tx y={160} s={48} cor={DS.cor.acento.ink}>BANCADA</Tx></g> : <Tx y={50} s={150}>?</Tx>}</g></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6 * Math.sin(t * 2)} braco={gesto(t, c.a_geladeira - 0.2, 10, 130)} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="AGORA VOCÊ SABE" cor="green" size={52} />,
    },
    {
      id: "8 repita, só o canto", a: t8, b: t9, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_repita, c.a_canto], punch: [{ at: c.a_canto, s: 1.05 }],
      svg: (t) => { const k = prog(t, c.a_canto - 0.35, 0.3); return (
        <>
          {(["BANHEIRO", "QUARTO", "VARANDA"]).map((q, i) => <g key={q} transform={`translate(${262 + i * 278} 630)`} opacity={k > 0.5 && i !== 1 ? 0.35 : 1}><Cartao p={prog(t, t8 + 0.05 + i * 0.4, 0.2)} topo="?" k={q} cor={k > 0.5 && i === 1 ? A.hex : "#E8E2D6"} /></g>)}
          {k > 0.02 ? <g transform="translate(540 630)" fill="none" stroke={A.hex} strokeWidth={16} strokeLinecap="round" opacity={k}>{[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, d], i) => <path key={i} d={`M${a * (172 - 60)} ${d * 190} H${a * 172} V${d * 130}`} />)}</g> : null}
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.3} braco={gesto(t, c.a_canto - 0.3, 10, 120)} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto={t > c.a_canto - 0.4 ? "SÓ O CANTO" : "REPITA"} cor="green" />,
    },
    {
      id: "9 a pista", a: t9, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_pista, c.d_sair], punch: [{ at: c.d_sair, s: 1.06 }],
      svg: (t) => { const k = prog(t, c.d_pista - 0.1, 1.2); return (
        <>
          <Pop t={t} at={t9 - 0.05} x={270} y={740}><Casa w={270} cor="#A49E92" teto="#59606E" /></Pop><Pop t={t} at={c.d_pista - 0.2} x={800} y={740}><Casa w={320} cor="#E8E2D6" teto={A.hex} /></Pop>
          <path d="M420 600 C500 500 590 500 640 570" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1.01`} /><path d="M420 600 C500 500 590 500 640 570" fill="none" stroke={A.hex} strokeWidth={18} strokeLinecap="round" pathLength={1} strokeDasharray={`${k} 1.01`} />
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={300} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.d_pista, 10, 140)} />
          <Personagem t={t} x={785} y={FLOOR} s={0.86} v={VIS.comprador} flip seed={2} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.d_sair - 0.2, 10, 150)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.d_sair - 0.2} x={540} y={852} texto="A PISTA ESTÁ LÁ" cor="green" size={80} rot={-3} />,
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="DE ONDE ELA SAI" cor="green" size={52} />,
      flash: c.d_sair,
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
