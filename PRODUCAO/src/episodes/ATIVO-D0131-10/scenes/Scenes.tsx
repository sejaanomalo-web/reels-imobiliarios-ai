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
 * ATIVO-D0131-10 — "O cliente achou um terreno baldio" (grade 31/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A foto da rua com mato, sofá velho e cachorro → é de 2012 → ele sumiu → a busca com endereço e data → dez segundos da calçada de hoje.
 * Interface ilustrativa, sem marca de aplicativo.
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
/** Cachorro bravo (patas em 0). */
const Cao: React.FC<{ t: number }> = ({ t }) => { const b = Math.max(0, Math.sin(t * 9)); return <g stroke={INK} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round"><path d="M-70 0 V-60 M-38 0 V-60 M34 0 V-60 M64 0 V-60" strokeWidth={24} /><path d="M-70 0 V-60 M-38 0 V-60 M34 0 V-60 M64 0 V-60" stroke="#3A4A60" strokeWidth={13} /><path d="M-84 -58 Q-90 -110 -40 -110 H40 L84 -150 Q120 -170 146 -140 L160 -112 Q150 -92 112 -88 L84 -54 Q0 -40 -84 -58 Z" fill="#3A4A60" /><path d="M-84 -90 Q-120 -120 -112 -150" fill="none" /><path d="M92 -154 L84 -186 L116 -160" fill="#3A4A60" /><path d={`M118 -104 L166 ${-108 + 14 * b} L122 ${-92 + 12 * b} Z`} fill="#F4F4F2" strokeWidth={6} /><circle cx={116} cy={-134} r={7} fill="#F4F4F2" strokeWidth={4} /></g>; };
/** Rua vista no mapa (700 × 400, centro em 0): 2012 com mato ou hoje com o prédio. */
export const RuaMapa: React.FC<{ t: number; hoje?: boolean; data?: string; destaque?: number; cao?: boolean; s?: number }> = ({ t, hoje = false, data = "2012", destaque = 0, cao = true, s = 1 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-210} width={740} height={430} rx={30} fill="#22252C" /><rect x={-344} y={-184} width={688} height={378} rx={14} fill="#8E9096" strokeWidth={8} /><path d="M-340 112 H340 V190 H-340 Z" fill="#59606E" strokeWidth={0} /><path d="M-300 152 H300" stroke="#F4F4F2" strokeWidth={8} strokeDasharray="46 34" />
  {hoje ? <g><rect x={-60} y={-160} width={250} height={272} fill="#3A4A60" />{[0, 1, 2, 3].map((r) => [0, 1, 2].map((k) => <rect key={`${r}${k}`} x={-34 + k * 74} y={-138 + r * 54} width={46} height={32} fill={A.hex} strokeWidth={5} />))}<rect x={34} y={76} width={62} height={36} fill="#22252C" strokeWidth={6} /><path d="M-240 112 V40" strokeWidth={16} /><circle cx={-240} cy={10} r={48} fill="#6E7480" /></g>
  : <g><path d="M-340 112 V20 H-190 M340 112 V20 H200" fill="none" stroke="#59606E" strokeWidth={10} />{Array.from({ length: 22 }, (_, i) => { const x = -324 + i * 31, h = 60 + ((i * 37) % 60); return <path key={i} d={`M${x} 114 Q${x + 4 * Math.sin(t * 2 + i)} ${114 - h * 0.6} ${x + (i % 2 ? 14 : -14)} ${114 - h}`} fill="none" stroke="#3A4A60" strokeWidth={11} />; })}<g transform="translate(-170 128) scale(0.9)"><rect x={-100} y={-110} width={200} height={76} rx={18} fill="#6E7480" /><rect x={-124} y={-74} width={248} height={62} rx={18} fill="#8E9096" /><path d="M-40 -96 L-10 -60 L-34 -40" fill="none" strokeWidth={8} /></g>{cao ? <g transform="translate(150 160) scale(1.05)"><Cao t={t} /></g> : null}</g>}
  <g transform={`translate(-250 -146) scale(${1 + 0.9 * destaque})`}><rect x={-82} y={-34} width={164} height={68} rx={16} fill={hoje || destaque > 0.5 ? A.hex : "#F4F4F2"} strokeWidth={9} /><Tx y={19} s={54} cor={hoje || destaque > 0.5 ? DS.cor.acento.ink : INK}>{data}</Tx></g></g>;
/** Campo de busca do mapa. */
const Busca: React.FC<{ k: number }> = ({ k }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-370} y={-74} width={740} height={148} rx={74} fill="#F4F4F2" /><circle cx={-296} cy={-6} r={24} fill="none" stroke="#59606E" strokeWidth={12} /><path d="M-279 12 L-256 36" stroke="#59606E" strokeWidth={14} strokeLinecap="round" /><Tx x={40} y={22} s={60} cor={INK}>{"Rua das Acácias, 40".slice(0, Math.max(1, Math.round(19 * k)))}</Tx></g>;
/** Alfinete do mapa. */
const Pin: React.FC = () => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><path d="M0 180 Q-130 20 -130 -60 A130 130 0 0 1 130 -60 Q130 20 0 180 Z" fill={A.hex} /><circle cx={0} cy={-60} r={48} fill="#F4F4F2" /></g>;
/** Celular de frente com a conversa; `pts` = pontinhos (0–1), `msg` = linhas do balão. */
const Cel: React.FC<{ t: number; pts?: number; msg?: string[]; fs?: number; verde?: boolean; st?: string }> = ({ t, pts = 0, msg, fs = 60, verde = false, st = "" }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-400} y={-225} width={800} height={450} rx={60} fill="#22252C" /><rect x={-366} y={-192} width={732} height={384} rx={34} fill="#3A4A60" strokeWidth={8} /><path d="M-366 -110 H366" strokeWidth={6} /><circle cx={-310} cy={-150} r={24} fill="#C9CDD4" strokeWidth={6} /><text x={-268} y={-136} fontFamily={F.sans} fontWeight={700} fontSize={42} fill="#F4F4F2" strokeWidth={0}>Cliente</text>{st ? <text x={340} y={-136} textAnchor="end" fontFamily={F.sans} fontWeight={700} fontSize={38} fill={pts > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={0}>{st}</text> : null}
  {pts > 0.02 ? <g opacity={pts} transform="translate(0 45)"><rect x={-200} y={-80} width={400} height={160} rx={70} fill="#F4F4F2" strokeWidth={10} />{[0, 1, 2].map((i) => <circle key={i} cx={-96 + i * 96} cy={-26 * Math.max(0, Math.sin(t * 7 - i * 0.9))} r={28} fill="#22252C" strokeWidth={0} />)}</g> : null}
  {msg ? <g transform="translate(0 45)"><rect x={-345} y={-122} width={690} height={244} rx={34} fill={verde ? A.hex : "#F4F4F2"} strokeWidth={10} />{msg.map((m, i) => <Tx key={i} y={(i - (msg.length - 1) / 2) * fs * 1.22 + fs * 0.35} s={fs} cor={verde ? DS.cor.acento.ink : INK}>{m}</Tx>)}</g> : null}
</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_terreno - 0.9;
  const t3 = c.t_predio - 0.75;
  const t4 = c.t_foto - 0.7;
  const t5 = c.t_mato - 0.15;
  const t6 = c.t_cachorro - 0.55;
  const t7 = c.p_doze - 1.7;
  const t8 = c.p_data - 0.6;
  const t9 = c.p_parou - 0.6;
  const t10 = c.v_sabendo - 1.15;
  const t11 = c.v_busca - 0.8;
  const t12 = c.a_mapa - 0.55;
  const t13 = c.a_endereco - 0.45;
  const t14 = c.a_data - 0.7;
  const t15 = c.a_velha - 0.3;
  const t16 = c.a_filme - 0.35;
  const t17 = c.a_antiga - 1.5;
  const t18 = c.a_hoje - 0.35;
  const t19 = c.d_visita - 0.7;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a busca", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_mapa], punch: [{ at: c.h_mapa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={0.1} x={540} y={600}><Busca k={prog(t, 0.2, 1.3, ease.linear)} /></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O CLIENTE PROCUROU" size={56} />,
    },
    {
      id: "2 terreno baldio", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_terreno], punch: [{ at: c.h_terreno, s: 1.08 }],
      svg: (t) => (<><g transform="translate(540 630)"><RuaMapa t={t}  /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="TERRENO BALDIO?!" cor="red" size={64} />,
      flash: c.h_terreno - 0.2,
    },
    {
      id: "3 o seu anúncio", a: t3, b: t4, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_predio], punch: [{ at: c.t_predio, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={630}><RuaMapa t={t} hoje data="hoje" /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VOCÊ ANUNCIOU ISTO" size={56} />,
    },
    {
      id: "4 a foto", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_foto], punch: [{ at: c.t_foto, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><RuaMapa t={t} cao={false} /></g><Personagem t={t} x={300} y={FLOOR} s={0.94} v={CLI} seed={2} humor="espanto" olhar={0.4} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ELE VIU ISTO" cor="red" size={60} />,
    },
    {
      id: "5 sofá velho", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_mato], punch: [{ at: c.t_mato, s: 1.05 }],
      svg: (t) => (<><g transform="translate(760 560)"><RuaMapa t={t} cao={false} s={1.6} /></g><Personagem t={t} x={540} y={FLOOR} s={0.9} v={CLI} seed={2} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="MATO E SOFÁ VELHO" cor="red" size={56} />,
    },
    {
      id: "6 cachorro", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_cachorro], punch: [{ at: c.t_cachorro, s: 1.08 }],
      svg: (t) => (<><g transform="translate(330 560)"><RuaMapa t={t} s={1.6} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} humor="espanto" olhar={0} braco={165} bracoE={165} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="E ESSE CACHORRO" cor="red" size={58} />,
      flash: c.t_cachorro,
    },
    {
      id: "7 é de 2012", a: t7, b: t8, clima: "evento", vin: 0.8, push: 0.015, hits: [c.p_doze], punch: [{ at: c.p_doze, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><RuaMapa t={t} destaque={prog(t, c.p_doze - 0.35, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="A FOTO É ANTIGA" size={60} />,
    },
    {
      id: "8 não olhou", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_data], punch: [{ at: c.p_data, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NEM VIU A DATA" on={false} s={82} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0.8} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="O CLIENTE" size={60} />,
    },
    {
      id: "9 sumiu", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_parou], punch: [{ at: c.p_parou, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={630}><Cel t={t} msg={["Oi! O que achou?"]} fs={76} verde /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="PAROU DE RESPONDER" cor="red" size={56} />,
    },
    {
      id: "10 nunca soube", a: t10, b: t11, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_sabendo], punch: [{ at: c.v_sabendo, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Será que foi</Tx><Tx y={80} s={100}>o preço?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.5} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="VOCÊ NEM SOUBE" cor="red" size={60} />,
    },
    {
      id: "11 nunca buscou", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_busca], punch: [{ at: c.v_busca, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><g transform="scale(0.98)"><Cartao k="VOCÊ NUNCA VIU" on={false} s={80} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.04} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="NEM FEZ A BUSCA" size={60} />,
    },
    {
      id: "12 abra o mapa", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_mapa], punch: [{ at: c.a_mapa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={630}><Pin /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t12, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ABRA O MAPA" cor="green" size={62} />,
    },
    {
      id: "13 o endereço", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_endereco], punch: [{ at: c.a_endereco, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={600}><Busca k={prog(t, t13 + 0.1, 0.7, ease.linear)} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={110} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="DIGITE O ENDEREÇO" cor="green" size={58} />,
    },
    {
      id: "14 olhe a data", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_data], punch: [{ at: c.a_data, s: 1.06 }],
      svg: (t) => (<><g transform="translate(540 630)"><RuaMapa t={t} destaque={prog(t, c.a_data - 0.3, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="OLHE A DATA" cor="green" size={62} />,
    },
    {
      id: "15 velha", a: t15, b: t16, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_velha], punch: [{ at: c.a_velha, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t15} x={540} y={610}><g transform="scale(0.98)"><Cartao k="ESTÁ VELHA?" on={false} s={100} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="E SE…" size={60} />,
    },
    {
      id: "16 dez segundos", a: t16, b: t17, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_filme], punch: [{ at: c.a_filme, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><RuaMapa t={t} hoje data={`${Math.min(10, Math.max(1, Math.ceil((t - t16) * 4)))} s`} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="FILME A CALÇADA" cor="green" size={60} />,
    },
    {
      id: "17 a foto é antiga", a: t17, b: t18, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_antiga], punch: [{ at: c.a_antiga, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t17} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>A foto do mapa</Tx><Tx y={80} s={96}>é antiga.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="MANDE JUNTO" cor="green" size={62} />,
    },
    {
      id: "18 hoje é assim", a: t18, b: t19, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_hoje], punch: [{ at: c.a_hoje, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t18} x={540} y={630}><RuaMapa t={t} hoje data="hoje" /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} humor="feliz" olhar={0} braco={165} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="A RUA HOJE É ASSIM" cor="green" size={56} />,
    },
    {
      id: "19 pelo mapa", a: t19, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_visita, c.d_mapa], punch: [{ at: c.d_visita, s: 1.02 }, { at: c.d_mapa, s: 1.02 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 630)"><RuaMapa t={t} hoje data="hoje" /></g><Personagem t={t} x={300} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="ELE VISITA ANTES" cor="green" size={60} />,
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
