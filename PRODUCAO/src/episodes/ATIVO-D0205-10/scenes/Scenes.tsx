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
 * ATIVO-D0205-10 — "Ele abriu o chuveiro" (grade 05/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O fiozinho → varanda × banheiro → o primeiro banho imaginado → todo dia → dez segundos de vídeo → o motivo → todo mundo toma banho.
 * Cena ilustrativa.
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
/** Box do banheiro com o chuveiro (740 × 430, centro em 0); `f` = força da água (0 = fiozinho, 1 = forte), `mao` mostra a mão esperando. */
export const Ducha: React.FC<{ t: number; f?: number; mao?: number; liga?: number }> = ({ t, f = 0, mao = 0, liga = 1 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={22} fill="#59606E" />{[-120, -30, 60, 150].map((y) => <path key={y} d={`M-362 ${y} H362`} stroke="#6E7480" strokeWidth={6} />)}{[-240, -120, 0, 120, 240].map((x) => <path key={x} d={`M${x} -207 V207`} stroke="#6E7480" strokeWidth={6} />)}<path d="M-300 -207 V-160 Q-300 -140 -280 -140 H-20 Q0 -140 0 -122 V-104" fill="none" stroke={INK} strokeWidth={34} /><path d="M-300 -207 V-160 Q-300 -140 -280 -140 H-20 Q0 -140 0 -122 V-104" fill="none" stroke="#C9CDD4" strokeWidth={14} /><path d="M-104 -62 Q-96 -106 -40 -106 H40 Q96 -106 104 -62 Z" fill="#F4F4F2" />
  {liga > 0.5 ? (f > 0.5 ? [-80, -48, -16, 16, 48, 80].map((x, i) => <path key={x} d={`M${x} -40 L${x * 1.75} 196`} stroke="#F4F4F2" strokeWidth={13} strokeDasharray="46 22" strokeDashoffset={-((t * 420 + i * 23) % 68)} />) : <path d={`M${3 * Math.sin(t * 7)} -44 Q${7 * Math.sin(t * 5)} 60 ${3 * Math.sin(t * 6 + 1)} ${mao > 0.5 ? 86 : 196}`} fill="none" stroke="#F4F4F2" strokeWidth={9} strokeDasharray="34 13" strokeDashoffset={-((t * 150) % 47)} />) : null}
  {mao > 0.02 ? <g transform={`translate(${120 * (1 - mao)} 0)`}><path d="M364 190 L160 150 L160 62 L364 84 Z" fill="#6E7480" /><path d="M40 88 Q26 40 52 30 Q74 26 80 56 L96 84" fill={DS.apoio.pele[1]} /><path d="M172 74 Q90 70 40 84 H-86 Q-108 86 -108 101 Q-108 116 -86 117 H-96 Q-112 120 -108 134 Q-104 146 -86 146 H-40 Q60 156 172 142 Z" fill={DS.apoio.pele[1]} /><path d="M-86 117 H30" strokeWidth={9} /></g> : null}</g>;
/** Vista da varanda (740 × 430). */
export const Var: React.FC = () => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-370} y={-215} width={740} height={430} rx={22} fill="#3A4A60" /><circle cx={190} cy={-110} r={50} fill="#F4F4F2" /><path d="M-362 70 V-20 H-280 V-90 H-190 V10 H-120 V-60 H-30 V30 H60 V-30 H150 V20 H240 V-50 H320 V70 Z" fill="#59606E" /><path d="M-362 80 H362" />{[-300, -200, -100, 0, 100, 200, 300].map((x) => <path key={x} d={`M${x} 84 V200`} strokeWidth={11} stroke="#C9CDD4" />)}<path d="M-364 78 H364" stroke="#F4F4F2" strokeWidth={20} /></g>;
/** A semana (740 × 430): só o domingo aceso ou os sete dias. */
export const Sete: React.FC<{ n: number; soDom?: boolean }> = ({ n, soDom = false }) => <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={-370} y={-190} width={740} height={380} rx={24} fill="#F4F4F2" /><path d="M-364 -100 H364 V-166 Q364 -184 346 -184 H-346 Q-364 -184 -364 -166 Z" fill="#59606E" strokeWidth={0} /><Tx y={-120} s={62} cor="#F4F4F2">{soDom ? "vista" : "chuveiro"}</Tx>{["D", "S", "T", "Q", "Q", "S", "S"].map((d, i) => { const on = soDom ? i === 0 && n > 0.5 : n > i; return <g key={i} transform={`translate(${-306 + i * 102} 42)`}><circle r={44} fill={on ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={19} s={54} cor={on ? DS.cor.acento.ink : INK}>{d}</Tx></g>; })}</g>;
/** Celular deitado gravando o chuveiro; `s` = segundos. */
export const Grava: React.FC<{ t: number; s: number; f?: number }> = ({ t, s, f = 1 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-370} y={-215} width={740} height={430} rx={52} fill="#22252C" /><svg x={-322} y={-180} width={644} height={360} viewBox="-322 -196 644 360"><Ducha t={t} f={f} /></svg><rect x={-322} y={-180} width={644} height={360} rx={14} fill="none" /><rect x={92} y={96} width={210} height={70} rx={16} fill="#22252C" strokeWidth={7} /><circle cx={126} cy={131} r={13} fill={DS.cor.alerta.fundo} strokeWidth={0} opacity={Math.sin(t * 7) > -0.2 ? 1 : 0.2} /><Tx x={216} y={151} s={54} cor="#F4F4F2">{`0:${String(Math.min(10, Math.floor(s))).padStart(2, "0")}`}</Tx></g>;
/** Registro no cano; `a` = abertura (0 = meio fechado, 1 = aberto). */
export const Reg: React.FC<{ a: number; bomba?: boolean }> = ({ a, bomba = false }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-190} width={740} height={380} rx={24} fill="#3A4A60" /><rect x={-364} y={24} width={728} height={78} fill="#C9CDD4" />{bomba ? <g><rect x={-150} y={-44} width={300} height={196} rx={40} fill="#8E9096" /><circle cx={0} cy={54} r={66} fill="#F4F4F2" /><path d="M0 54 L44 22" stroke={A.hex} strokeWidth={18} /><path d="M-90 -44 V-96 H90 V-44" fill="#59606E" /></g> : <g><rect x={-74} y={2} width={148} height={122} rx={16} fill="#8E9096" /><rect x={-20} y={-60} width={40} height={66} fill="#8E9096" /><g transform={`translate(0 -84) rotate(${-90 * a})`}><circle r={82} fill={a > 0.6 ? A.hex : DS.cor.alerta.fundo} />{[0, 60, 120].map((r) => <path key={r} d="M-82 0 H82" transform={`rotate(${r})`} strokeWidth={11} />)}<circle r={22} fill="#F4F4F2" strokeWidth={9} /></g></g>}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_fiozinho - 0.9;
  const t3 = c.t_vista - 1.2;
  const t4 = c.t_banheiro - 0.7;
  const t5 = c.t_mao - 0.35;
  const t6 = c.p_anuncio - 0.65;
  const t7 = c.p_fraco - 0.95;
  const t8 = c.p_banho - 1.6;
  const t9 = c.v_domingo - 1.2;
  const t10 = c.v_todo - 0.75;
  const t11 = c.a_abra - 0.6;
  const t12 = c.a_ligue - 0.55;
  const t13 = c.a_forte - 0.6;
  const t14 = c.a_video - 0.55;
  const t15 = c.a_motivo - 1.5;
  const t16 = c.a_registro - 1.0;
  const t17 = c.a_pressurizado - 1.2;
  const t18 = c.a_conte - 0.35;
  const t19 = c.d_ninguem - 0.45;
  const t20 = c.d_banho - 1.5;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 abriu", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_chuveiro], punch: [{ at: c.h_chuveiro, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Ducha t={t} liga={prog(t, 0.5, 0.05)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={160} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ELE ABRIU" size={64} />,
    },
    {
      id: "2 fiozinho", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_fiozinho], punch: [{ at: c.h_fiozinho, s: 1.07 }],
      svg: (t) => (<><g transform="translate(540 630)"><Ducha t={t} mao={prog(t, t2, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="SAIU UM FIOZINHO" cor="red" size={60} />,
      flash: c.h_fiozinho - 0.1,
    },
    {
      id: "3 a vista", a: t3, b: t4, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_vista, c.t_varanda], punch: [{ at: c.t_vista, s: 1.02 }, { at: c.t_varanda, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 630)"><Var /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} fala braco={gesto(t, t3, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VOCÊ, NA VARANDA" cor="green" size={60} />,
    },
    {
      id: "4 no banheiro", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_banheiro], punch: [{ at: c.t_banheiro, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Ducha t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ELE, NO BANHEIRO" size={60} />,
    },
    {
      id: "5 a mão", a: t5, b: t6, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_mao, c.t_esperando], punch: [{ at: c.t_mao, s: 1.03 }, { at: c.t_esperando, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 630)"><Ducha t={t} mao={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ESPERANDO…" size={66} />,
    },
    {
      id: "6 no anúncio", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_anuncio], punch: [{ at: c.p_anuncio, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><g transform="scale(0.98)"><Cartao k="LINDA VISTA!" on={true} s={96} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NO ANÚNCIO" size={62} />,
    },
    {
      id: "7 chuveiro fraco", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_fraco], punch: [{ at: c.p_fraco, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><g transform="scale(0.98)"><Cartao k="CHUVEIRO FRACO" on={false} s={76} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ISSO NINGUÉM ESCREVE" cor="red" size={54} />,
    },
    {
      id: "8 primeiro banho", a: t8, b: t9, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.p_banho], punch: [{ at: c.p_banho, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Ducha t={t} f={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={160} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ELE JÁ IMAGINOU" size={62} />,
    },
    {
      id: "9 domingo", a: t9, b: t10, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_domingo], punch: [{ at: c.v_domingo, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Sete n={prog(t, c.v_domingo - 0.2, 0.05)} soDom /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="A VISTA" size={64} />,
    },
    {
      id: "10 todo dia", a: t10, b: t11, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_todo], punch: [{ at: c.v_todo, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Sete n={7 * prog(t, c.v_todo - 0.5, 0.6, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="TODO DIA" cor="green" size={66} />,
    },
    {
      id: "11 abra antes", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_abra], punch: [{ at: c.a_abra, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><g transform="scale(0.98)"><Cartao k="ABRA ANTES" on={true} s={106} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ANTES DELE" cor="green" size={62} />,
    },
    {
      id: "12 grave", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_ligue, c.a_grave], punch: [{ at: c.a_ligue, s: 1.02 }, { at: c.a_grave, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 630)"><Grava t={t} s={10 * prog(t, c.a_grave - 0.4, 1.1, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="10 SEGUNDOS" cor="green" size={64} />,
    },
    {
      id: "13 forte", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_forte], punch: [{ at: c.a_forte, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Ducha t={t} f={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={160} bracoE={160} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SAIU FORTE?" cor="green" size={62} />,
    },
    {
      id: "14 mande", a: t14, b: t15, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_video], punch: [{ at: c.a_video, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={610}><g transform="scale(0.98)"><Cartao k="MANDE O VÍDEO" on={true} s={82} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="PARA ELE VER" cor="green" size={62} />,
    },
    {
      id: "15 motivo", a: t15, b: t16, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_motivo], punch: [{ at: c.a_motivo, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Ducha t={t} mao={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={120} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="FRACO? POR QUÊ?" size={60} />,
    },
    {
      id: "16 registro", a: t16, b: t17, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_registro], punch: [{ at: c.a_registro, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Reg a={prog(t, c.a_registro + 0.35, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="MEIO FECHADO" size={62} />,
    },
    {
      id: "17 pressurizador", a: t17, b: t18, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_pressurizado], punch: [{ at: c.a_pressurizado, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Reg a={1} bomba /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="OU PRESSURIZADOR" size={58} />,
    },
    {
      id: "18 conte", a: t18, b: t19, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_conte], punch: [{ at: c.a_conte, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t18} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={74}>O chuveiro é fraco.</Tx><Tx y={80} s={74}>Já sei o porquê.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="CONTE ANTES" cor="green" size={62} />,
    },
    {
      id: "19 ninguém mora na vista", a: t19, b: t20, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.d_ninguem], punch: [{ at: c.d_ninguem, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Var /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="NINGUÉM MORA AQUI" size={56} />,
    },
    {
      id: "20 todo mundo", a: t20, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_banho], punch: [{ at: c.d_banho, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 630)"><Ducha t={t} f={1} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={160} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t20 + 0.02} texto="MAS TODO DIA TEM BANHO" cor="green" size={52} />,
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
