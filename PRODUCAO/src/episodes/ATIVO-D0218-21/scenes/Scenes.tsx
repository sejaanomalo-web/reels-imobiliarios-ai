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
 * ATIVO-D0218-21 — "Não entre pela porta da frente" (grade 18/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Porta com xis → hall que quase não usa → sete da noite, chuva e sacolas → o caminho real → garagem, vaga, passos, elevador → todo dia.
 * Exercício autoral; prédio e cliente ilustrativos.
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
/** Porta de vidro do prédio: `x` 0–1 riscada. */
export const Prt: React.FC<{ x: number }> = ({ x }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-215} width={600} height={430} rx={22} fill="#59606E" /><rect x={-240} y={-130} width={480} height={330} fill="#C9CDD4" /><path d="M0 -130 V200" strokeWidth={14} /><path d="M-30 20 V90 M30 20 V90" strokeWidth={16} /><path d="M-200 -90 L-120 -90 M-200 -56 L-150 -56" stroke="#F4F4F2" strokeWidth={12} /><Tx y={-156} s={50} cor="#F4F4F2">entrada</Tx>{x > 0.02 ? <path d={`M-210 -170 L${-210 + 420 * x} ${-170 + 350 * x} ${x > 0.5 ? `M210 -170 L${210 - 840 * (x - 0.5)} ${-170 + 700 * (x - 0.5)}` : ""}`} stroke={DS.cor.alerta.hex} strokeWidth={34} fill="none" /> : null}</g>;
/** Hall do prédio: espelho, poltrona e vaso; `o` 0–1 cor. */
export const Hall: React.FC<{ o: number }> = ({ o }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill={o > 0.5 ? "#3A4A60" : "#1B2433"} /><g opacity={0.35 + 0.65 * o}><path d="M-345 150 H345" strokeWidth={14} /><rect x={-270} y={-170} width={200} height={270} rx={100} fill="#C9CDD4" /><path d="M-220 -100 L-150 -40" stroke="#F4F4F2" strokeWidth={14} /><path d="M-10 60 Q-10 -60 60 -60 H140 Q210 -60 210 60 V130 H-10 Z" fill="#8E9096" /><rect x={-34} y={20} width={56} height={120} rx={22} fill="#8E9096" /><rect x={178} y={20} width={56} height={120} rx={22} fill="#8E9096" /><path d="M280 140 V60" strokeWidth={12} /><path d="M280 60 Q226 10 244 -60 Q290 -30 280 60 Q300 -50 330 -50 Q336 20 280 60 Z" fill={o > 0.5 ? A.hex : "#59606E"} strokeWidth={9} /></g>{o < 0.5 ? <g><rect x={-230} y={-62} width={460} height={124} rx={24} fill={DS.cor.alerta.hex} /><Tx y={24} s={70} cor={INK}>quase nunca</Tx></g> : null}</g>;
const Auto: React.FC<{ cor?: string }> = ({ cor = "#C9CDD4" }) => <g><path d="M-230 40 V-14 Q-230 -36 -206 -40 L-140 -48 L-82 -122 Q-72 -134 -52 -134 H76 Q96 -134 108 -120 L160 -48 L206 -38 Q230 -32 230 -8 V40 Z" fill={cor} /><path d="M-104 -52 L-60 -108 H-8 V-52 Z M18 -108 H72 L116 -52 H18 Z" fill="#3A4A60" strokeWidth={9} /><circle cx={-130} cy={44} r={46} fill="#1B2433" /><circle cx={130} cy={44} r={46} fill="#1B2433" /><circle cx={-130} cy={44} r={16} fill="#C9CDD4" strokeWidth={6} /><circle cx={130} cy={44} r={16} fill="#C9CDD4" strokeWidth={6} /></g>;
/** Carro às sete da noite: `ch` 0–1 chuva. */
export const Chuva: React.FC<{ t: number; ch: number }> = ({ t, ch }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill="#1B2433" /><clipPath id="chv18"><rect x={-338} y={-208} width={676} height={416} rx={22} /></clipPath><rect x={-310} y={-186} width={240} height={96} rx={16} fill="#F4F4F2" strokeWidth={10} /><Tx x={-190} y={-116} s={68} cor={INK}>19:00</Tx><path d="M-345 160 H345" strokeWidth={14} /><g transform="translate(30 70)"><Auto /></g><g clipPath="url(#chv18)" opacity={ch}>{Array.from({ length: 22 }, (_, i) => { const x = ((i * 149) % 660) - 320, y = ((i * 187 + t * 620) % 460) - 230; return <path key={i} d={`M${x} ${y} l-14 46`} stroke="#C9CDD4" strokeWidth={8} />; })}</g></g>;
/** Sacolas de mercado: `n` 0–6. */
export const Sac: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3, 4, 5].map((i) => n > i ? <g key={i} transform={`translate(${-230 + (i % 3) * 230} ${-90 + Math.floor(i / 3) * 214})`}><path d="M-38 -50 Q-38 -104 0 -104 Q38 -104 38 -50" fill="none" strokeWidth={20} /><path d="M-86 -56 H86 L74 92 H-74 Z" fill={i % 2 ? "#C9CDD4" : "#F4F4F2"} /><path d="M-30 6 H30 M-30 40 H14" stroke="#8E9096" strokeWidth={12} /></g> : null)}</g>;
/** Caminho de todo dia: garagem (ou portão) → elevador → porta; `p` 0–1. */
export const Cam: React.FC<{ p: number; pe?: boolean }> = ({ p, pe = false }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill="#1B2433" /><path d="M-230 30 H230" stroke="#59606E" strokeWidth={18} strokeDasharray="4 34" /><path d={`M-230 30 H${-230 + 460 * p}`} stroke={A.hex} strokeWidth={20} />{(pe ? ["portão", "elevador", "porta"] : ["garagem", "elevador", "porta"]).map((x, i) => { const on = p > i * 0.5 - 0.06; return <g key={x} transform={`translate(${-230 + i * 230} 30)`}><circle r={74} fill={on ? A.hex : "#59606E"} />{i === 0 ? (pe ? <path d="M-34 38 V-26 H34 V38 M-12 -26 V38 M12 -26 V38" fill="none" stroke={INK} strokeWidth={11} /> : <g transform="scale(0.24) translate(0 20)"><Auto cor="#F4F4F2" /></g>) : i === 1 ? <g><rect x={-32} y={-40} width={64} height={80} rx={6} fill="#F4F4F2" strokeWidth={9} /><path d="M0 -40 V40" strokeWidth={8} /></g> : <g><path d="M-26 40 V-40 H26 V40 Z" fill="#F4F4F2" strokeWidth={9} /><circle cx={12} r={6} fill={INK} stroke="none" /></g>}<Tx y={-100} s={46} cor={on ? A.hex : "#8E9096"}>{x}</Tx></g>; })}</g>;
/** Portão da garagem aberto com seta: `p` 0–1. */
export const Gar: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill="#59606E" /><rect x={-260} y={-130} width={520} height={345} fill="#1B2433" />{[0, 1, 2, 3].map((i) => <rect key={i} x={-260} y={-130 + i * 40 * (1 - 0.8 * p)} width={520} height={34} fill="#C9CDD4" strokeWidth={8} />)}<Tx y={-152} s={52} cor="#F4F4F2">garagem</Tx><g transform={`translate(0 ${110 - 30 * p})`} opacity={p}><path d="M-46 80 V0 H-92 L0 -96 L92 0 H46 V80 Z" fill={A.hex} /></g></g>;
/** Vaga vista de cima: `p` 0–1 carro entrando. */
export const Vag: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill="#3A4A60" />{[-240, -82, 82, 240].map((x) => <path key={x} d={`M${x} -190 V120`} stroke="#F4F4F2" strokeWidth={14} />)}<rect x={-222} y={-176} width={122} height={260} rx={34} fill="#8E9096" /><rect x={98} y={-176} width={122} height={260} rx={34} fill="#8E9096" /><g transform={`translate(0 ${260 * (1 - p)})`}><rect x={-60} y={-176} width={120} height={260} rx={34} fill={A.hex} /><path d="M-40 -104 H40 L32 -62 H-32 Z M-34 24 H34 L40 54 H-40 Z" fill="#1B2433" strokeWidth={8} /></g></g>;
/** Passos até o elevador: `n` 0–7. */
export const Pass: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill="#1B2433" />{Array.from({ length: 7 }, (_, i) => <g key={i} transform={`translate(${-286 + i * 66} ${i % 2 ? 90 : 34}) rotate(90)`} opacity={n > i ? 1 : 0.2}><ellipse rx={18} ry={28} fill={A.hex} strokeWidth={8} /><circle cy={42} r={13} fill={A.hex} strokeWidth={8} /></g>)}<g transform="translate(250 20)"><rect x={-74} y={-140} width={148} height={290} rx={10} fill="#C9CDD4" /><path d="M0 -140 V150" strokeWidth={10} /></g><rect x={-320} y={-190} width={330} height={110} rx={20} fill="#F4F4F2" /><Tx x={-155} y={-116} s={56} cor={INK}>{`${Math.min(42, n * 6)} passos`}</Tx></g>;
/** Botões do elevador: `on` garagem acesa. */
export const Bot: React.FC<{ on: boolean }> = ({ on }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill="#59606E" /><g transform="translate(-170 0)"><rect x={-130} y={-180} width={260} height={360} rx={14} fill="#C9CDD4" /><path d="M0 -180 V180" strokeWidth={12} /></g><g transform="translate(180 0)"><rect x={-118} y={-190} width={236} height={380} rx={26} fill="#1B2433" />{["2", "1", "T", "G"].map((x, i) => <g key={x} transform={`translate(0 ${-138 + i * 92})`}><circle r={38} fill={on && x === "G" ? A.hex : "#F4F4F2"} strokeWidth={9} /><Tx y={18} s={50} cor={on && x === "G" ? DS.cor.acento.ink : INK}>{x}</Tx></g>)}</g></g>;
/** Hall pequeno × garagem grande: `p` 0–1. */
export const Comp: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-218 30)"><rect x={-120} y={-110} width={240} height={220} rx={22} fill="#59606E" /><Tx y={-20} s={62} cor="#F4F4F2">hall</Tx><Tx y={56} s={50} cor="#C9CDD4">uma vez</Tx></g><g transform={`translate(128 0) scale(${0.72 + 0.28 * p})`} opacity={0.4 + 0.6 * p}><rect x={-212} y={-200} width={424} height={400} rx={28} fill={A.hex} /><g transform="translate(0 -70) scale(0.62)"><Auto cor="#F4F4F2" /></g><Tx y={78} s={76} cor={DS.cor.acento.ink}>garagem</Tx><Tx y={154} s={66} cor={DS.cor.acento.ink}>todo dia</Tx></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_hall - 0.7;
  const t3 = c.t_mudanca - 0.95;
  const t4 = c.p_sete - 1.7;
  const t5 = c.p_sacolas - 0.75;
  const t6 = c.v_caminho - 0.6;
  const t7 = c.v_ninguem - 0.9;
  const t8 = c.a_garagem - 1.0;
  const t9 = c.a_vaga - 1.3;
  const t10 = c.a_passos - 0.6;
  const t11 = c.a_desce - 0.6;
  const t12 = c.a_cheia - 1.75;
  const t13 = c.a_portao - 1.9;
  const t14 = c.a_problema - 0.9;
  const t15 = c.d_hall - 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 não entre", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_frente], punch: [{ at: c.h_frente, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Prt x={prog(t, c.h_frente - 0.3, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NA PRÓXIMA VISITA" size={66} />,
      flash: c.h_visita - 0.05,
    },
    {
      id: "2 o hall", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_hall], punch: [{ at: c.t_hall, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Hall o={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="VOCÊ MOSTRA O HALL" size={62} />,
    },
    {
      id: "3 quase nunca", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_mudanca], punch: [{ at: c.t_mudanca, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Hall o={t > c.t_mudanca - 0.1 ? 0 : 1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="DEPOIS DA MUDANÇA" cor="red" size={64} />,
    },
    {
      id: "4 sete da noite", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_sete, c.p_chuva], punch: [{ at: c.p_sete, s: 1.02 }, { at: c.p_chuva, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Chuva t={t} ch={prog(t, c.p_chuva - 0.35, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="SETE DA NOITE" cor="red" size={70} />,
    },
    {
      id: "5 sacolas", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_sacolas], punch: [{ at: c.p_sacolas, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sac n={1 + Math.floor((t - t5) / 0.12)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="SEIS SACOLAS" size={70} />,
    },
    {
      id: "6 o caminho", a: t6, b: t7, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.v_caminho], punch: [{ at: c.v_caminho, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cam p={prog(t, c.v_caminho - 0.35, 1.0, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t6, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ISTO ELE COMPRA" cor="green" size={68} />,
    },
    {
      id: "7 ninguém mostra", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_ninguem], punch: [{ at: c.v_ninguem, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NINGUÉM MOSTRA" on={false} s={66} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="E ESSE CAMINHO" cor="red" size={68} />,
    },
    {
      id: "8 pela garagem", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_garagem], punch: [{ at: c.a_garagem, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Gar p={prog(t, c.a_garagem - 0.35, 0.4, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ENTRE POR AQUI" cor="green" size={68} />,
    },
    {
      id: "9 a vaga", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_vaga], punch: [{ at: c.a_vaga, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Vag p={prog(t, c.a_vaga - 0.8, 0.8, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NA VAGA DE VERDADE" cor="green" size={62} />,
    },
    {
      id: "10 passos", a: t10, b: t11, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_passos], punch: [{ at: c.a_passos, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Pass n={Math.min(7, Math.max(0, Math.floor((t - t10) / 0.17)))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="CONTE OS PASSOS" size={68} />,
    },
    {
      id: "11 elevador", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_desce], punch: [{ at: c.a_desce, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Bot on={t > c.a_desce} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ELE DESCE ATÉ ALI?" size={64} />,
    },
    {
      id: "12 mão cheia", a: t12, b: t13, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_cheia], punch: [{ at: c.a_cheia, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Dá para abrir</Tx><Tx y={80} s={92}>de mão cheia?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="E A PORTA?" size={72} />,
    },
    {
      id: "13 a pé", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_portao], punch: [{ at: c.a_portao, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cam pe p={prog(t, c.a_portao - 0.3, 1.4, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SE ELE VEM A PÉ" cor="green" size={68} />,
    },
    {
      id: "14 melhor hoje", a: t14, b: t15, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_problema], punch: [{ at: c.a_problema, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={610}><g transform="scale(0.98)"><Cartao k="MELHOR HOJE" on={true} s={86} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="ACHOU PROBLEMA?" cor="green" size={68} />,
    },
    {
      id: "15 todo dia", a: t15, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_hall, c.d_garagem], punch: [{ at: c.d_hall, s: 1.02 }, { at: c.d_garagem, s: 1.02 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Comp p={prog(t, c.d_garagem - 0.4, 0.35, ease.out)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="A GARAGEM É SEMPRE" cor="green" size={62} />,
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
