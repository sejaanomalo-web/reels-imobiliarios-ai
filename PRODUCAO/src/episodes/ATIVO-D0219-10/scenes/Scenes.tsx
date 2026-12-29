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
 * ATIVO-D0219-10 — "Me passa o endereço, que eu passo na frente" (grade 19/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O pedido → à noite ele só vê o muro → nem entrou → reprovou o muro → dono, foto de dentro, rua e ligação → quem compra mora atrás.
 * Cliente, casa e horários ilustrativos.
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
/** Casa atrás do muro. */
const Atr: React.FC = () => <g><rect x={-150} y={-60} width={300} height={230} fill="#F4F4F2" /><path d="M-190 -50 L0 -190 L190 -50 Z" fill="#59606E" /><rect x={-110} y={-20} width={76} height={66} fill={A.hex} strokeWidth={9} /><rect x={34} y={-20} width={76} height={66} fill={A.hex} strokeWidth={9} /><rect x={-30} y={62} width={60} height={108} fill="#3A4A60" /></g>;
/** Rua com muro e portão. `n` noite, `k` 0–1 carro passando, `h` 0–1 casa aparecendo, `z` 0–1 carimbo, `ab` 0–1 portão aberto, `tr` 0–1 muro transparente. */
export const Mur: React.FC<{ n?: boolean; k?: number; h?: number; z?: number; ab?: number; tr?: number }> = ({ n = false, k = -1, h = 0, z = 0, ab = 0, tr = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill={n ? "#1B2433" : "#3A4A60"} /><clipPath id="mur19"><rect x={-338} y={-208} width={676} height={416} rx={22} /></clipPath><g clipPath="url(#mur19)">{n ? <path d="M250 -190 A46 46 0 1 0 292 -124 A36 36 0 1 1 250 -190 Z" fill="#F4F4F2" strokeWidth={8} /> : <circle cx={262} cy={-150} r={40} fill="#F4F4F2" strokeWidth={9} />}{h > 0.01 ? <g transform={`translate(-70 ${190 * (1 - h) - 8})`}><Atr /></g> : null}<g opacity={1 - 0.82 * tr}><rect x={-360} y={-30} width={400} height={190} fill="#8E9096" /><rect x={210} y={-30} width={150} height={190} fill="#8E9096" /><path d="M-345 34 H40 M-345 98 H40 M210 34 H345 M210 98 H345 M-250 -30 V34 M-120 -30 V34 M-190 34 V98 M-50 34 V98 M-270 98 V160 M-130 98 V160 M280 34 V98" strokeWidth={8} /><g transform={`translate(${150 * ab} 0)`}><rect x={40} y={-20} width={170} height={180} fill="#59606E" /><path d="M74 -20 V160 M108 -20 V160 M142 -20 V160 M176 -20 V160" strokeWidth={9} /></g></g><rect x={-360} y={160} width={720} height={60} fill="#59606E" />{k >= 0 ? <g transform={`translate(${-480 + 960 * k} 150) scale(0.62)`}><path d="M-230 40 V-14 Q-230 -36 -206 -40 L-140 -48 L-82 -122 Q-72 -134 -52 -134 H76 Q96 -134 108 -120 L160 -48 L206 -38 Q230 -32 230 -8 V40 Z" fill="#F4F4F2" strokeWidth={16} /><path d="M-104 -52 L-60 -108 H-8 V-52 Z M18 -108 H72 L116 -52 H18 Z" fill="#3A4A60" /><circle cx={-130} cy={44} r={46} fill="#1B2433" /><circle cx={130} cy={44} r={46} fill="#1B2433" /></g> : null}</g>{z > 0.01 ? <g transform={`translate(-120 66) rotate(-7) scale(${1.5 - 0.5 * z})`} opacity={z}><rect x={-190} y={-56} width={380} height={112} rx={18} fill={DS.cor.alerta.hex} /><Tx y={22} s={64} cor={INK}>reprovado</Tx></g> : null}</g>;
/** Mensagem com o endereço e a foto de dentro: `p` 0–1. */
export const Env: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-215} width={600} height={430} rx={30} fill="#1B2433" /><rect x={-262} y={-186} width={524} height={92} rx={22} fill="#F4F4F2" /><Tx y={-120} s={58} cor={INK}>o endereço</Tx><g transform={`translate(0 ${50 + 60 * (1 - p)})`} opacity={p}><rect x={-262} y={-120} width={524} height={256} rx={22} fill={A.hex} /><rect x={-236} y={-96} width={472} height={142} rx={12} fill="#F4F4F2" strokeWidth={9} /><path d="M-236 20 H236" strokeWidth={9} /><rect x={-206} y={-78} width={110} height={76} fill="#C9CDD4" strokeWidth={8} /><path d="M-20 20 V-14 Q-20 -34 0 -34 H130 Q150 -34 150 -14 V20" fill="#59606E" strokeWidth={9} /><Tx y={112} s={56} cor={DS.cor.acento.ink}>foto de dentro</Tx></g></g>;
/** Relógio digital da ligação: `p` 0–1. */
export const Rel: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-270} y={-200} width={540} height={400} rx={36} fill="#F4F4F2" /><rect x={-230} y={-164} width={460} height={190} rx={22} fill="#1B2433" /><Tx y={-20} s={150} cor={A.hex}>18:00</Tx><g opacity={p} transform={`translate(0 ${20 * (1 - p)})`}><rect x={-210} y={56} width={420} height={112} rx={24} fill={A.hex} /><Tx y={134} s={66} cor={DS.cor.acento.ink}>eu te ligo</Tx></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_sabe - 1.15;
  const t3 = c.t_nove - 1.35;
  const t4 = c.p_seguinte - 0.9;
  const t5 = c.p_entrou - 0.75;
  const t6 = c.v_reprovou - 0.75;
  const t7 = c.a_mande - 0.9;
  const t8 = c.a_dono - 1.3;
  const t9 = c.a_dentro - 1.6;
  const t10 = c.a_dia - 1.5;
  const t11 = c.a_rua - 1.35;
  const t12 = c.a_ligo - 0.35;
  const t13 = c.a_entram - 1.75;
  const t14 = c.d_frente - 0.95;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o pedido", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_endereco], punch: [{ at: c.h_endereco, s: 1.02 }],
      svg: (t) => (<><Pop t={t} at={0} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Me passa o</Tx><Tx y={80} s={104}>endereço?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O CLIENTE PEDE" size={70} />,
      flash: c.h_endereco - 0.05,
    },
    {
      id: "2 e depois", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.h_sabe], punch: [{ at: c.h_sabe, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><g transform="scale(0.98)"><Cartao k="VOCÊ JÁ SABE" on={false} s={76} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="E DEPOIS?" size={72} />,
    },
    {
      id: "3 passou à noite", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_nove, c.t_muro, c.t_portao], punch: [{ at: c.t_nove, s: 1.02 }, { at: c.t_muro, s: 1.02 }, { at: c.t_portao, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Mur n k={(t - t3) / 3.4} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NOVE DA NOITE" cor="red" size={68} />,
    },
    {
      id: "4 no dia seguinte", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_seguinte], punch: [{ at: c.p_seguinte, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={82}>Não era bem</Tx><Tx y={80} s={82}>o que eu queria.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NO DIA SEGUINTE" size={68} />,
    },
    {
      id: "5 nem entrou", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_entrou], punch: [{ at: c.p_entrou, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NEM ENTROU!" on={false} s={84} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ELE NÃO VIU" cor="red" size={70} />,
    },
    {
      id: "6 reprovou o muro", a: t6, b: t7, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.v_reprovou, c.v_muro], punch: [{ at: c.v_reprovou, s: 1.02 }, { at: c.v_muro, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Mur h={prog(t, c.v_reprovou - 0.5, 0.45, ease.out)} z={prog(t, c.v_muro - 0.12, 0.2, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="FOI SÓ O MURO" cor="green" size={70} />,
    },
    {
      id: "7 endereço sozinho", a: t7, b: t8, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_mande], punch: [{ at: c.a_mande, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><g transform="scale(0.98)"><Cartao k="SÓ O ENDEREÇO?" on={false} s={68} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t7, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="NÃO MANDE SOZINHO" size={64} />,
    },
    {
      id: "8 o dono", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_dono], punch: [{ at: c.a_dono, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>O dono</Tx><Tx y={80} s={104}>autorizou?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PRIMEIRO" size={72} />,
    },
    {
      id: "9 foto de dentro", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_dentro, c.a_esconde], punch: [{ at: c.a_dentro, s: 1.02 }, { at: c.a_esconde, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Env p={prog(t, c.a_dentro - 0.35, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="MANDE JUNTO" cor="green" size={70} />,
    },
    {
      id: "10 de dia", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_dia], punch: [{ at: c.a_dia, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Mur k={0.5 * prog(t, t10, 0.9, ease.out)} h={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="PASSE DE DIA" cor="green" size={70} />,
    },
    {
      id: "11 a rua", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_rua], punch: [{ at: c.a_rua, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>O que achou</Tx><Tx y={80} s={104}>da rua?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="PEÇA UMA COISA SÓ" size={64} />,
    },
    {
      id: "12 a ligação", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_ligo], punch: [{ at: c.a_ligo, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Rel p={prog(t, c.a_ligo - 0.1, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="HORA MARCADA" cor="green" size={70} />,
    },
    {
      id: "13 entram", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_entram], punch: [{ at: c.a_entram, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Mur h={1} ab={prog(t, c.a_entram - 0.5, 0.45, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="GOSTOU DA RUA?" cor="green" size={70} />,
    },
    {
      id: "14 atrás do muro", a: t14, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_frente, c.d_atras], punch: [{ at: c.d_frente, s: 1.02 }, { at: c.d_atras, s: 1.02 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Mur h={1} tr={prog(t, c.d_atras - 0.6, 0.45, ease.inOut)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="É ATRÁS DO MURO" cor="green" size={66} />,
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
