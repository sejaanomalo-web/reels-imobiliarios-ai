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
 * ATIVO-D0216-10 — "O outro corretor do seu celular" (grade 16/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Outro corretor → chave vira chuva → pressa e a mesma resposta → ele também ajuda → três atalhos → ensine ou ele fala.
 * Mensagens e endereço ilustrativos; menus conforme suporte da Apple e guias do Gboard.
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
/** Teclado com cara e gravata, o outro corretor: `bom` 0 travesso, 1 ajudante. */
export const Orto: React.FC<{ bom?: number; t?: number }> = ({ bom = 0, t = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`rotate(${2.5 * Math.sin(t * 5)})`}><rect x={-290} y={-215} width={580} height={400} rx={46} fill={bom ? "#3A4A60" : "#59606E"} /><rect x={-250} y={-180} width={500} height={150} rx={26} fill="#F4F4F2" />{[-1, 1].map((d) => <g key={d}><circle cx={d * 92} cy={-112} r={34} fill="#FFFFFF" strokeWidth={10} /><circle cx={d * 92 + 8} cy={-108} r={13} fill={INK} stroke="none" />{bom ? null : <path d={`M${d * 140} -166 L${d * 54} -146`} strokeWidth={16} />}</g>)}<path d={bom ? "M-34 -66 Q0 -40 34 -66" : "M-40 -52 Q0 -78 40 -52"} fill="none" strokeWidth={13} />{[0, 1, 2].map((l) => Array.from({ length: 7 - l }, (_, i) => <rect key={`${l}${i}`} x={-238 + i * 70 + l * 34} y={-4 + l * 60} width={56} height={46} rx={10} fill={bom && l === 1 && i > 1 && i < 5 ? A.hex : "#C9CDD4"} strokeWidth={7} />))}</g><path d="M-26 196 H26 L14 224 L30 268 L0 292 L-30 268 L-14 224 Z" fill={bom ? A.hex : DS.cor.alerta.hex} strokeWidth={10} transform="translate(0 -16)" /></g>;
/** Celular com um ponto de interrogação dentro. */
export const Cel: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-150} y={-225} width={300} height={450} rx={44} fill="#1B2433" /><rect x={-120} y={-180} width={240} height={350} rx={16} fill="#F4F4F2" /><path d="M-34 -150 H34 L18 -112 L40 -30 L0 6 L-40 -30 L-18 -112 Z" fill="#8E9096" strokeWidth={10} opacity={1 - q} />{q > 0.02 ? <Tx y={74} s={240 * q} cor={DS.cor.alerta.hex}>?</Tx> : null}</g>;
/** Mensagem na tela (690 × 430): `q` 0 "a chave", 1 "a chuva". */
export const Msg: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill="#3A4A60" /><path d="M-300 -160 H300 Q318 -160 318 -142 V110 Q318 128 300 128 H-220 L-300 180 Z" fill="#F4F4F2" /><Tx y={-46} s={98} cor={q > 0.5 ? DS.cor.alerta.fundo : INK}>{q > 0.5 ? "a chuva" : "a chave"}</Tx><Tx y={74} s={84} cor={INK}>está comigo</Tx>{q > 0.5 ? <path d="M-172 -20 q18 -16 36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0 t36 0" fill="none" stroke={DS.cor.alerta.hex} strokeWidth={11} /> : null}</g>;
/** A mesma mensagem digitada várias vezes: `n` 0–3. */
export const Rep: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["ontem", "hoje", "agora"].map((x, i) => <g key={x} transform={`translate(0 ${-140 + i * 140})`} opacity={n > i ? 1 : 0.3}><rect x={-345} y={-58} width={690} height={116} rx={30} fill={n > i ? "#F4F4F2" : "#59606E"} />{n > i ? <g><path d="M-290 -16 H60 M-290 20 H-30" stroke="#8E9096" strokeWidth={16} /><Tx x={210} y={24} s={66} cor={INK}>{x}</Tx></g> : null}</g>)}</g>;
/** Ajustes do teclado: `n` 1 mostra a tela, 2 acende os dois nomes. */
export const Ajus: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill="#F4F4F2" /><path d="M-345 -118 V-191 Q-345 -215 -321 -215 H321 Q345 -215 345 -191 V-118 Z" fill="#59606E" /><Tx y={-144} s={62} cor="#F4F4F2">teclado</Tx>{["substituição de texto", "dicionário pessoal"].map((x, i) => <g key={x} transform={`translate(0 ${-34 + i * 142})`}><rect x={-312} y={-54} width={624} height={112} rx={22} fill={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={20} s={54} cor={n > 1 ? DS.cor.acento.ink : INK}>{x}</Tx></g>)}</g>;
/** Três atalhos: `n` 0–3. */
export const Ata: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[["end", "endereço"], ["hor", "horário"], ["doc", "documentos"]].map(([k, x], i) => <g key={k} transform={`translate(0 ${-140 + i * 140})`} opacity={n > i ? 1 : 0.35}><rect x={-345} y={-58} width={200} height={116} rx={24} fill={n > i ? "#C9CDD4" : "#59606E"} /><Tx x={-245} y={22} s={66} cor={INK}>{k}</Tx><rect x={-80} y={-58} width={425} height={116} rx={24} fill={n > i ? A.hex : "#59606E"} />{n > i ? <Tx x={132} y={22} s={64} cor={DS.cor.acento.ink}>{x}</Tx> : null}<path d="M-134 0 H-96 M-112 -16 L-94 0 L-112 16" fill="none" stroke="#F4F4F2" strokeWidth={11} /></g>)}</g>;
/** Três letras viram a frase inteira: `k` letras digitadas, `p` 0–1 expansão. */
export const Auto: React.FC<{ k: number; p: number }> = ({ k, p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill="#3A4A60" /><rect x={-305} y={-176} width={610} height={p > 0.02 ? 236 : 130} rx={24} fill="#F4F4F2" />{p > 0.02 ? <g opacity={p}><Tx y={-84} s={62} cor={INK}>Rua das Flores, 120</Tx><Tx y={14} s={62} cor={INK}>sala 3, Centro</Tx></g> : <Tx y={-84} s={84} cor={INK}>{"end".slice(0, k) + "|"}</Tx>}{["e", "n", "d"].map((x, i) => <g key={x} transform={`translate(${-150 + i * 150} 142)`}><rect x={-56} y={-50} width={112} height={100} rx={18} fill={k > i ? A.hex : "#C9CDD4"} /><Tx y={22} s={66} cor={k > i ? DS.cor.acento.ink : INK}>{x}</Tx></g>)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_estraga - 0.75;
  const t3 = c.t_ortografico - 0.85;
  const t4 = c.t_chave - 0.95;
  const t5 = c.t_chuva - 1.1;
  const t6 = c.p_pressa - 1.0;
  const t7 = c.p_cheio - 0.6;
  const t8 = c.v_trabalhar - 1.7;
  const t9 = c.a_ajustes - 0.55;
  const t10 = c.a_atalhos - 0.8;
  const t11 = c.a_letras - 1.0;
  const t12 = c.a_certa - 2.0;
  const t13 = c.d_ensina - 0.75;
  const t14 = c.d_fala - 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 outro corretor", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_outro, c.h_celular], punch: [{ at: c.h_outro, s: 1.02 }, { at: c.h_celular, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cel q={prog(t, c.h_outro - 0.1, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="TEM OUTRO CORRETOR" size={64} />,
      flash: c.h_outro - 0.05,
    },
    {
      id: "2 estraga", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_estraga], punch: [{ at: c.h_estraga, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Oi? Não</Tx><Tx y={80} s={92}>entendi nada.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="espanto" olhar={0} fala braco={30} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O CLIENTE RESPONDE" cor="red" size={62} />,
    },
    {
      id: "3 o ortográfico", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_ortografico], punch: [{ at: c.t_ortografico, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 632)"><Orto t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="É O ORTOGRÁFICO" size={66} />,
    },
    {
      id: "4 a chave", a: t4, b: t5, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_chave], punch: [{ at: c.t_chave, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Msg q={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="VOCÊ ESCREVE" size={70} />,
    },
    {
      id: "5 a chuva", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_chuva], punch: [{ at: c.t_chuva, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Msg q={t > c.t_chuva - 0.15 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="E ELE MANDA" cor="red" size={70} />,
    },
    {
      id: "6 com pressa", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_pressa, c.p_ontem], punch: [{ at: c.p_pressa, s: 1.02 }, { at: c.p_ontem, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rep n={Math.min(3, Math.floor((t - c.p_pressa + 0.3) / 0.7) + 1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="A MESMA RESPOSTA" size={64} />,
    },
    {
      id: "7 prato cheio", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_cheio], punch: [{ at: c.p_cheio, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 632)"><Orto t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PRATO CHEIO PARA ELE" cor="red" size={60} />,
    },
    {
      id: "8 também ajuda", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_trabalhar], punch: [{ at: c.v_trabalhar, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 632)"><Orto bom={1} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ELE TAMBÉM AJUDA" cor="green" size={64} />,
    },
    {
      id: "9 ajustes", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_ajustes, c.a_substituicao], punch: [{ at: c.a_ajustes, s: 1.02 }, { at: c.a_substituicao, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Ajus n={t > c.a_substituicao - 0.3 ? 2 : 1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ABRA OS AJUSTES" size={66} />,
    },
    {
      id: "10 três atalhos", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_endereco, c.a_horario, c.a_documentos], punch: [{ at: c.a_endereco, s: 1.02 }, { at: c.a_horario, s: 1.02 }, { at: c.a_documentos, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ata n={(t > c.a_endereco - 0.3 ? 1 : 0) + (t > c.a_horario - 0.3 ? 1 : 0) + (t > c.a_documentos - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="COMECE COM 3 ATALHOS" cor="green" size={58} />,
    },
    {
      id: "11 três letras", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_letras, c.a_inteira], punch: [{ at: c.a_letras, s: 1.02 }, { at: c.a_inteira, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Auto k={Math.max(0, Math.min(3, Math.floor((t - c.a_letras + 0.7) / 0.28)))} p={prog(t, c.a_inteira - 0.5, 0.25, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="3 LETRAS, FRASE INTEIRA" cor="green" size={56} />,
    },
    {
      id: "12 leu uma vez", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_certa], punch: [{ at: c.a_certa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><g transform="scale(0.98)"><Cartao k="LEU UMA VEZ" on={true} s={84} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="CERTA EM TODAS" cor="green" size={68} />,
    },
    {
      id: "13 ensine", a: t13, b: t14, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_ensina], punch: [{ at: c.d_ensina, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 632)"><Orto bom={1} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="OU VOCÊ ENSINA" cor="green" size={68} />,
    },
    {
      id: "14 ou ele fala", a: t14, b: tFim, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.d_fala], punch: [{ at: c.d_fala, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Msg q={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="OU ELE FALA POR VOCÊ" cor="red" size={60} />,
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
