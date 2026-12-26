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
 * ATIVO-D0124-10 — "Tem outro corretor saindo do mesmo imóvel" (grade 24/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Quatro pessoas travadas na porta → o cochicho no elevador → a vontade de dizer que sim → a verdade, a calma e a ligação ao dono →
 * a pressa veio com o cliente, a verdade vem do corretor. Situação ilustrativa.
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
const PROP = { ...VIS.lider, terno: "#4F6A8C", sombraTerno: "#405878", gravata: undefined, cabeloTipo: "careca" as const };
const CLI = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
const ELA = { ...VIS.comprador, terno: "#8E9096", sombraTerno: "#6E7480", camisa: "#8E9096" };
const OUTRO = { ...VIS.lider, terno: "#3A4A60", sombraTerno: "#2C3A4C" };
const RED = DS.cor.alerta.fundo;
const X: React.FC<{ p: number; w?: number; h?: number }> = ({ p, w = 150, h = 130 }) => p < 0.02 ? null : <g fill="none" strokeLinecap="round">{[[INK, 46], [RED, 28]].map(([cor, e]) => <path key={String(cor)} d={`M${-w} ${-h} L${-w + 2 * w * p} ${-h + 2 * h * p} M${w} ${-h} L${w - 2 * w * p} ${-h + 2 * h * p}`} stroke={String(cor)} strokeWidth={Number(e)} />)}</g>;
/** Celular de frente com a conversa; `pts` = pontinhos (0–1), `msg` = linhas do balão. */
const Cel: React.FC<{ t: number; pts?: number; msg?: string[]; fs?: number; verde?: boolean; st?: string }> = ({ t, pts = 0, msg, fs = 60, verde = false, st = "" }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-400} y={-225} width={800} height={450} rx={60} fill="#22252C" /><rect x={-366} y={-192} width={732} height={384} rx={34} fill="#3A4A60" strokeWidth={8} /><path d="M-366 -110 H366" strokeWidth={6} /><circle cx={-310} cy={-150} r={24} fill="#C9CDD4" strokeWidth={6} /><text x={-268} y={-136} fontFamily={F.sans} fontWeight={700} fontSize={42} fill="#F4F4F2" strokeWidth={0}>Dono</text>{st ? <text x={340} y={-136} textAnchor="end" fontFamily={F.sans} fontWeight={700} fontSize={38} fill={pts > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={0}>{st}</text> : null}
  {pts > 0.02 ? <g opacity={pts} transform="translate(0 45)"><rect x={-200} y={-80} width={400} height={160} rx={70} fill="#F4F4F2" strokeWidth={10} />{[0, 1, 2].map((i) => <circle key={i} cx={-96 + i * 96} cy={-26 * Math.max(0, Math.sin(t * 7 - i * 0.9))} r={28} fill="#22252C" strokeWidth={0} />)}</g> : null}
  {msg ? <g transform="translate(0 45)"><rect x={-345} y={-122} width={690} height={244} rx={34} fill={verde ? A.hex : "#F4F4F2"} strokeWidth={10} />{msg.map((m, i) => <Tx key={i} y={(i - (msg.length - 1) / 2) * fs * 1.22 + fs * 0.35} s={fs} cor={verde ? DS.cor.acento.ink : INK}>{m}</Tx>)}</g> : null}
</g>;
/** Papel com três linhas; cada `p` acende a linha. */
const Lista: React.FC<{ it: [string, number][] }> = ({ it }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#F4F4F2" />{it.map(([k, p], i) => <g key={i} transform={`translate(0 ${-130 + i * 130})`}><rect x={-325} y={-42} width={84} height={84} rx={18} fill={p > 0.5 ? A.hex : "#F4F4F2"} strokeWidth={10} />{p > 0.5 ? <path d="M-306 0 L-288 20 L-258 -20" fill="none" stroke={DS.cor.acento.ink} strokeWidth={13} strokeLinecap="round" /> : null}<path d="M-205 46 H325" stroke="#C9CDD4" strokeWidth={8} />{p > 0.02 ? <text x={-205} y={26} fontFamily={F.sans} fontWeight={800} fontSize={66} fill={INK} strokeWidth={0} opacity={p}>{k}</text> : null}</g>)}</g>;
/** Porta do apartamento (base no chão, centro em 0); `ab` abre a folha. */
export const Porta: React.FC<{ ab: number; s?: number }> = ({ ab, s = 1 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-235} y={-1010} width={470} height={1010} rx={10} fill="#8E9096" /><rect x={-190} y={-965} width={380} height={965} fill="#22252C" /><g transform={`translate(-190 0) skewY(${-7 * ab}) scale(${1 - 0.78 * ab} 1)`}><rect x={0} y={-965} width={380} height={965} fill="#59606E" /><rect x={56} y={-890} width={268} height={330} rx={10} fill="none" strokeWidth={9} /><circle cx={330} cy={-470} r={22} fill={A.hex} /></g><rect x={-70} y={-1000} width={140} height={2} opacity={0} /></g>;
/** Elevador: as folhas fecham com `p`. */
const Elev: React.FC<{ p: number; children: React.ReactNode }> = ({ p, children }) => <g><g stroke={INK} strokeWidth={14}><rect x={150} y={420} width={780} height={1120} fill="#8E9096" /><rect x={200} y={480} width={680} height={1060} fill="#3A4A60" /></g>{children}<g stroke={INK} strokeWidth={12} fill="#C9CDD4"><rect x={200} y={480} width={Math.max(8, 340 * p)} height={1060} /><rect x={880 - Math.max(8, 340 * p)} y={480} width={Math.max(8, 340 * p)} height={1060} /></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_outro - 0.6;
  const t3 = c.h_imovel - 0.6;
  const t4 = c.t_quatro - 0.4;
  const t5 = c.t_porta + 0.75;
  const t6 = c.t_finge - 0.4;
  const t7 = c.p_elevador - 1.0;
  const t8 = c.p_cochicha - 0.35;
  const t9 = c.v_sim - 1.3;
  const t10 = c.v_sabe - 0.7;
  const t11 = c.v_percebe - 0.45;
  const t12 = c.a_verdade - 0.7;
  const t13 = c.a_gente - 0.45;
  const t14 = c.a_proposta - 1.4;
  const t15 = c.a_calma - 0.5;
  const t16 = c.a_hoje - 1.3;
  const t17 = c.a_ligue - 0.8;
  const t18 = c.a_proprietario + 0.5;
  const t19 = c.a_autorizar - 1.5;
  const t20 = c.d_pressa - 0.35;
  const t21 = c.d_verdade - 0.45;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 chegando", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_cliente], punch: [{ at: c.h_cliente, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(540 ${FLOOR})`}><Porta ab={0} /></g><Personagem t={t} x={-60 + 400 * prog(t, -0.6, 1.2, ease.out)} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} /><Personagem t={t} x={-300 + 390 * prog(t, -0.6, 1.2, ease.out)} y={FLOOR} s={0.84} v={CLI} seed={2} humor="feliz" olhar={0.6} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="HORA DA VISITA" size={60} />,
    },
    {
      id: "2 outro corretor", a: t2, b: t3, clima: "evento", vin: 0.8, push: 0.015, hits: [c.h_outro], punch: [{ at: c.h_outro, s: 1.07 }],
      svg: (t) => (<><g transform={`translate(540 ${FLOOR})`}><Porta ab={prog(t, t2 - 0.1, 0.4, ease.out)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.74} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.7} /><Personagem t={t} x={120} y={FLOOR} s={0.74} v={CLI} seed={2} humor="espanto" olhar={0.7} /><Personagem t={t} x={750} y={FLOOR} s={0.74} v={OUTRO} seed={5} humor="espanto" olhar={-0.7} /><Personagem t={t} x={960} y={FLOOR} s={0.74} v={ELA} seed={4} humor="espanto" olhar={-0.7} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="OUTRO CORRETOR?" cor="red" size={58} />,
    },
    {
      id: "3 mesmo imóvel", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_imovel], punch: [{ at: c.h_imovel, s: 1.08 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={620}><g transform="scale(0.95)"><Cartao k="MESMO IMÓVEL" on={false} s={80} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.02} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="SAINDO DALI" cor="red" size={60} />,
      flash: c.h_imovel,
    },
    {
      id: "4 os quatro", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_quatro, c.t_porta], punch: [{ at: c.t_quatro, s: 1.04 }, { at: c.t_porta, s: 1.04 }],
      svg: (t) => (<><g transform={`translate(540 ${FLOOR})`}><Porta ab={1} /></g><Personagem t={t} x={330} y={FLOOR} s={0.74} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.8 * Math.sign(Math.sin(t * 4))} /><Personagem t={t} x={120} y={FLOOR} s={0.74} v={CLI} seed={2} humor="espanto" olhar={0.8 * Math.sign(Math.sin(t * 4))} /><Personagem t={t} x={750} y={FLOOR} s={0.74} v={OUTRO} seed={5} humor="neutro" olhar={0.8 * Math.sign(Math.sin(t * 4 + 1.5))} /><Personagem t={t} x={960} y={FLOOR} s={0.74} v={ELA} seed={4} humor="neutro" olhar={0.8 * Math.sign(Math.sin(t * 4 + 1.5))} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NINGUÉM SE MEXE" size={58} />,
    },
    {
      id: "5 cumprimenta", a: t5, b: t6, clima: "dilema", vin: 0.8, push: 0.015, hits: [t5 + 0.3], punch: [{ at: t5 + 0.3, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={600}><Balao w={420} h={250} t={t} bico={0}><Tx y={34} s={120}>Oi…?</Tx></Balao></Pop><Personagem t={t} x={280} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.6} braco={gesto(t, t5, 10, 95)} /><Personagem t={t} x={800} y={FLOOR} s={0.92} v={OUTRO} seed={5} humor="neutro" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="CUMPRIMENTA?" size={56} />,
    },
    {
      id: "6 finge", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_finge], punch: [{ at: c.t_finge, s: 1.05 }],
      svg: (t) => (<><Personagem t={t} x={280} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={-1} /><Personagem t={t} x={800} y={FLOOR} s={0.92} v={OUTRO} seed={5} humor="neutro" olhar={1} /><Pop t={t} at={t6 + 0.1} x={540} y={600}><g transform="scale(0.9)"><Cartao k="NÃO VI NADA" on={false} s={88} /></g></Pop></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="OU FINGE?" size={56} />,
    },
    {
      id: "7 elevador", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_elevador], punch: [{ at: c.p_elevador, s: 1.05 }],
      svg: (t) => (<><Elev p={prog(t, c.p_elevador - 0.1, 0.8, ease.inOut)}><Personagem t={t} x={400} y={FLOOR} s={0.8} v={OUTRO} seed={5} humor="neutro" olhar={0} /><Personagem t={t} x={690} y={FLOOR} s={0.8} v={ELA} seed={4} humor="feliz" olhar={0} /></Elev></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ELES VÃO EMBORA" size={56} />,
    },
    {
      id: "8 cochicho", a: t8, b: t9, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_cochicha, c.p_comprar], punch: [{ at: c.p_cochicha, s: 1.05 }, { at: c.p_comprar, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={620}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Será que</Tx><Tx y={80} s={84}>vão comprar?</Tx></Balao></Pop><Personagem t={t} x={330} y={FLOOR} s={0.96} v={CLI} seed={2} humor="espanto" olhar={0.7} braco={150} /><Personagem t={t} x={800} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={-0.7} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="BAIXINHO" size={56} />,
    },
    {
      id: "9 vontade", a: t9, b: t10, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_sim], punch: [{ at: c.v_sim, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={620}><g transform="scale(0.95)"><Cartao k="VÃO, SIM!" on={false} s={110} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="A VONTADE" size={64} />,
    },
    {
      id: "10 não sabe", a: t10, b: t11, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_sabe], punch: [{ at: c.v_sabe, s: 1.07 }],
      svg: (t) => (<><g transform="translate(540 620)"><g transform="scale(0.95)"><Cartao k="VÃO, SIM!" on={false} s={110} /></g><X p={prog(t, c.v_sabe - 0.15, 0.25)} w={330} h={110} /></g><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="VOCÊ NÃO SABE" cor="red" size={60} />,
      flash: c.v_sabe,
    },
    {
      id: "11 percebe", a: t11, b: t12, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_percebe], punch: [{ at: c.v_percebe, s: 1.05 }],
      svg: (t) => (<><Personagem t={t} x={540} y={FLOOR} s={1.12} v={CLI} seed={2} humor="bravo" olhar={0} /><Pop t={t} at={t11} x={540} y={560}><g transform="scale(0.8)"><Cartao k="SEI…" on={false} s={110} /></g></Pop></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="E ELE PERCEBE" cor="red" size={60} />,
    },
    {
      id: "12 a verdade", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_verdade], punch: [{ at: c.a_verdade, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={c.a_verdade - 0.3} x={540} y={620}><g transform="scale(1.0)"><Cartao k="A VERDADE" on={true} s={112} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.a_verdade - 0.3, 10, 130)} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="RESPONDA" cor="green" size={64} />,
      flash: c.a_verdade - 0.1,
    },
    {
      id: "13 mais gente", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_gente], punch: [{ at: c.a_gente, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={620}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Tem mais</Tx><Tx y={80} s={84}>gente vendo.</Tx></Balao></Pop><Personagem t={t} x={330} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.6} fala /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={CLI} seed={2} humor="neutro" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="O FATO" cor="green" size={56} />,
    },
    {
      id: "14 não sei", a: t14, b: t15, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_proposta], punch: [{ at: c.a_proposta, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={620}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={80}>Não sei se vão</Tx><Tx y={80} s={80}>fazer proposta.</Tx></Balao></Pop><Personagem t={t} x={330} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.6} fala /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={CLI} seed={2} humor="espanto" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="O QUE VOCÊ NÃO SABE" cor="green" size={50} />,
    },
    {
      id: "15 calma", a: t15, b: t16, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_calma], punch: [{ at: c.a_calma, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t15} x={540} y={620}><g transform="scale(0.95)"><Cartao k="COM CALMA" on={true} s={98} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={CLI} seed={2} humor="feliz" olhar={0.9 * Math.sin(t * 1.8)} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="OLHE" cor="green" size={64} />,
    },
    {
      id: "16 hoje", a: t16, b: t17, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_hoje], punch: [{ at: c.a_hoje, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 665) scale(0.92)"><Lista it={[["Documento", prog(t, c.a_hoje - 0.1, 0.2)], ["Entrada", prog(t, c.a_hoje + 0.35, 0.2)], ["Prazo", prog(t, c.a_hoje + 0.8, 0.2)]]} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, t16 + 0.2, 10, 120)} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="O QUE FALTA, HOJE" cor="green" size={56} />,
    },
    {
      id: "17 ligue", a: t17, b: t18, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_ligue], punch: [{ at: c.a_ligue, s: 1.05 }],
      svg: (t) => (<><Personagem t={t} x={215} y={FLOOR} s={0.84} v={PROP} seed={5} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={865} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={20} bracoE={-150} /><Pop t={t} at={t17} x={540} y={620}><g transform="scale(0.85)"><Cartao k="DEPOIS, LIGUE" on={true} s={84} /></g></Pop></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="PARA O PROPRIETÁRIO" cor="green" size={54} />,
    },
    {
      id: "18 chegou proposta", a: t18, b: t19, clima: "explicacao", vin: 0.8, push: 0.015, hits: [t18 + 0.4], punch: [{ at: t18 + 0.4, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t18} x={540} y={650}><Cel t={t} msg={["Chegou alguma", "proposta?"]} fs={84} verde /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.2} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="PERGUNTE" cor="green" size={64} />,
    },
    {
      id: "19 autorizar", a: t19, b: t20, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_autorizar], punch: [{ at: c.a_autorizar, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t19} x={540} y={530}><g transform="scale(0.66)"><Cartao k="CONTE" on={false} s={96} /></g></Pop><Pop t={t} at={c.a_autorizar - 0.3} x={540} y={745}><g transform="scale(0.84)"><Cartao k="O QUE ELE AUTORIZAR" on={true} s={58} /></g></Pop><Personagem t={t} x={300} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={120} /><Personagem t={t} x={800} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="AO CLIENTE" cor="green" size={60} />,
    },
    {
      id: "20 a pressa", a: t20, b: t21, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.d_pressa], punch: [{ at: c.d_pressa, s: 1.05 }],
      svg: (t) => (<><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /><Pop t={t} at={t20} x={540} y={600}><g transform={`rotate(${3 * Math.sin(t * 18)})`}><g transform="scale(0.95)"><Cartao k="PRESSA" on={false} s={124} /></g></g></Pop></>),
      selo: (t) => <Selo t={t} at={t20 + 0.02} texto="VEIO COM ELE" size={60} />,
    },
    {
      id: "21 a verdade", a: t21, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_verdade], punch: [{ at: c.d_verdade, s: 1.05 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Pop t={t} at={t21} x={540} y={620}><g transform="scale(1.05)"><Cartao k="VERDADE" on={true} s={124} /></g></Pop><Personagem t={t} x={300} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={150} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={-0.5} /></>),
      selo: (t) => <Selo t={t} at={t21 + 0.02} texto="VEM DE VOCÊ" cor="green" size={64} />,
      flash: c.d_verdade,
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
