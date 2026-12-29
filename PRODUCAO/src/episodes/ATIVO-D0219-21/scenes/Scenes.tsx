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
 * ATIVO-D0219-21 — "Escreva o anúncio antes de tirar a foto" (grade 19/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Lápis antes da câmera → quarenta fotos e página em branco → faltou o que importava → três frases, uma foto para provar cada → frase e prova.
 * Exercício autoral; imóvel ilustrativo.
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
/** Lápis (~220 de altura). */
const Lap: React.FC = () => <g transform="rotate(24)"><path d="M-30 -120 H30 V60 L0 120 L-30 60 Z" fill="#F4F4F2" /><path d="M-30 60 H30" strokeWidth={9} /><path d="M-12 96 L0 120 L12 96 Z" fill={INK} /><rect x={-30} y={-120} width={60} height={40} fill={DS.cor.alerta.hex} /></g>;
/** Câmera (~260 × 180). */
const Cma: React.FC<{ cor?: string }> = ({ cor = "#C9CDD4" }) => <g><rect x={-130} y={-70} width={260} height={170} rx={24} fill={cor} /><path d="M-60 -70 L-40 -108 H40 L60 -70 Z" fill="#59606E" /><circle cy={16} r={62} fill="#1B2433" /><circle cy={16} r={32} fill="#8E9096" strokeWidth={9} /><circle cx={96} cy={-38} r={12} fill={DS.cor.alerta.hex} strokeWidth={6} /></g>;
/** Ordem dos passos: `inv` 0 = frase antes, 1 = foto antes. */
export const Troca: React.FC<{ inv: number }> = ({ inv }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1].map((i) => { const x = (i === 0 ? -178 : 178) * (1 - 2 * inv), pr = i === 0 ? inv < 0.5 : inv >= 0.5; return <g key={i} transform={`translate(${x} 0)`}><rect x={-164} y={-200} width={328} height={400} rx={28} fill={pr ? (i === 0 ? A.hex : DS.cor.alerta.hex) : "#59606E"} /><g transform="translate(0 20) scale(0.86)">{i === 0 ? <Lap /> : <Cma />}</g><circle cx={-104} cy={-140} r={42} fill="#F4F4F2" strokeWidth={10} /><Tx x={-104} y={-120} s={58} cor={INK}>{pr ? "1" : "2"}</Tx><Tx y={176} s={56} cor={pr ? DS.cor.acento.ink : "#F4F4F2"}>{i === 0 ? "frase" : "foto"}</Tx></g>; })}</g>;
/** Disparos: contador até 40, `f` 0–1 clarão. */
export const Disp: React.FC<{ n: number; f: number }> = ({ n, f }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill="#3A4A60" />{Array.from({ length: 8 }, (_, i) => n > i * 5 ? <rect key={i} x={-316 + (i % 4) * 160} y={-186 + Math.floor(i / 4) * 116} width={146} height={100} rx={10} fill={i % 3 ? "#C9CDD4" : "#F4F4F2"} strokeWidth={9} /> : null)}<g transform="translate(-170 110) scale(0.8)"><Cma /></g>{f > 0.02 ? <circle cx={-170} cy={120} r={60 + 60 * f} fill="#F4F4F2" opacity={0.7 * f} stroke="none" /> : null}<rect x={0} y={62} width={310} height={124} rx={24} fill={DS.cor.alerta.hex} /><Tx x={155} y={146} s={62} cor={INK}>{`${n} fotos`}</Tx></g>;
/** Página em branco à noite: `c` cursor. */
export const Pag: React.FC<{ c: boolean }> = ({ c }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-215} width={600} height={430} rx={26} fill="#F4F4F2" /><Tx y={-136} s={56} cor={INK}>o anúncio</Tx><path d="M-240 -100 H240" strokeWidth={9} />{c ? <path d="M-230 -60 V10" stroke={DS.cor.alerta.hex} strokeWidth={16} /> : null}<path d="M-230 70 H230 M-230 130 H230" stroke="#C9CDD4" strokeWidth={12} /><Tx x={40} y={24} s={110} cor="#8E9096">???</Tx></g>;
/** Duas fotos que não existem: `n` 1–2. */
export const Falta: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["sol na sala", "armário"].map((x, i) => n > i ? <g key={x} transform={`translate(${-180 + 360 * i} 0)`}><rect x={-164} y={-200} width={328} height={400} rx={24} fill="#1B2433" /><rect x={-132} y={-168} width={264} height={236} rx={14} fill="none" stroke={DS.cor.alerta.hex} strokeWidth={12} strokeDasharray="26 22" /><path d="M-46 -96 L46 -4 M46 -96 L-46 -4" stroke={DS.cor.alerta.hex} strokeWidth={24} /><Tx y={152} s={54} cor="#F4F4F2">{x}</Tx></g> : null)}</g>;
/** Cinco fotos iguais do corredor: `n` 1–5. */
export const Corr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3, 4].map((i) => n > i ? <g key={i} transform={`translate(${-232 + i * 116} ${-24 + i * 12}) rotate(${-6 + i * 3})`}><rect x={-108} y={-160} width={216} height={320} rx={14} fill="#F4F4F2" /><rect x={-88} y={-140} width={176} height={250} fill="#8E9096" strokeWidth={9} /><path d="M-88 -140 L-34 -66 H34 L88 -140 M-88 110 L-34 40 H34 L88 110 M-34 -66 V40 M34 -66 V40" strokeWidth={8} fill="none" /><rect x={-20} y={-40} width={40} height={80} fill="#3A4A60" strokeWidth={7} /></g> : null)}</g>;
/** Câmera com pergunta: `q` 0–1. */
export const Duv: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(${-110 * q} 20) scale(1.7)`}><Cma /></g><g transform="translate(236 -30)" opacity={q}><circle r={92} fill={DS.cor.alerta.hex} /><Tx y={44} s={128} cor={INK}>?</Tx></g></g>;
/** Lista de frases: `n` frases escritas. */
export const Lst: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-205} width={690} height={410} rx={26} fill="#F4F4F2" />{["mesa na varanda", "sol no café", "armário até o teto"].map((x, i) => <g key={x} transform={`translate(0 ${-130 + i * 130})`}><circle cx={-284} cy={0} r={38} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx x={-284} y={20} s={56} cor={n > i ? DS.cor.acento.ink : INK}>{String(i + 1)}</Tx>{n > i ? <Tx x={46} y={18} s={52} cor={INK}>{x}</Tx> : <path d="M-200 0 H240" stroke="#C9CDD4" strokeWidth={16} />}</g>)}</g>;
/** Frase ligada à foto: `n` fotos já tiradas (0–3). */
export const Prv: React.FC<{ n: number; al?: boolean }> = ({ n, al = false }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["mesa", "café", "armário"].map((x, i) => { const ok = n > i; return <g key={x} transform={`translate(0 ${-144 + i * 144})`}><rect x={-345} y={-60} width={370} height={120} rx={22} fill="#F4F4F2" /><Tx x={-160} y={20} s={58} cor={INK}>{x}</Tx><path d="M36 0 H128" stroke={ok ? A.hex : "#8E9096"} strokeWidth={16} /><rect x={140} y={-60} width={205} height={120} rx={18} fill={ok ? A.hex : "#1B2433"} />{ok ? <path d="M196 2 L230 34 L292 -30" fill="none" stroke={DS.cor.acento.ink} strokeWidth={22} /> : <path d="M212 -30 L272 30 M272 -30 L212 30" stroke={al ? DS.cor.alerta.hex : "#59606E"} strokeWidth={20} />}</g>; })}</g>;
/** Frase e prova encaixadas: `p` 0–1. */
export const Enx: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(${-60 * (1 - p)} 0)`}><path d="M-330 -150 H0 V-50 Q70 -60 70 0 Q70 60 0 50 V150 H-330 Z" fill={A.hex} /><Tx x={-160} y={24} s={78} cor={DS.cor.acento.ink}>frase</Tx></g><g transform={`translate(${70 * (1 - p)} 0)`} opacity={0.35 + 0.65 * p}><path d="M330 -150 H8 V-58 Q86 -66 86 0 Q86 66 8 58 V150 H330 Z" fill="#F4F4F2" /><Tx x={206} y={24} s={74} cor={INK}>prova</Tx></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_contrario - 0.75;
  const t3 = c.t_quarenta - 1.0;
  const t4 = c.t_noite - 0.35;
  const t5 = c.p_sol - 0.95;
  const t6 = c.p_corredor - 1.35;
  const t7 = c.v_camera - 0.4;
  const t8 = c.a_bolso - 1.7;
  const t9 = c.a_frases - 1.35;
  const t10 = c.a_mesa - 1.0;
  const t11 = c.a_provar - 1.35;
  const t12 = c.a_alguma - 0.3;
  const t13 = c.a_voltar - 1.9;
  const t14 = c.d_frase - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 frase antes", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_anuncio, c.h_foto], punch: [{ at: c.h_anuncio, s: 1.02 }, { at: c.h_foto, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Troca inv={1 - prog(t, c.h_anuncio - 0.5, 0.45, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="DA PRÓXIMA VEZ" size={70} />,
      flash: c.h_anuncio - 0.05,
    },
    {
      id: "2 o contrário", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_contrario], punch: [{ at: c.t_contrario, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Troca inv={prog(t, c.t_contrario - 0.35, 0.35, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="HOJE É ASSIM" cor="red" size={70} />,
    },
    {
      id: "3 quarenta fotos", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_quarenta], punch: [{ at: c.t_quarenta, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Disp n={Math.min(40, 1 + Math.floor((t - t3) * 36))} f={Math.max(0, Math.sin((t - t3) * 22))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VOCÊ CHEGA E TIRA" cor="red" size={66} />,
    },
    {
      id: "4 de noite", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_noite], punch: [{ at: c.t_noite, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Pag c={Math.sin(t * 9) > 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="DE NOITE" size={72} />,
    },
    {
      id: "5 faltou", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_sol, c.p_armario], punch: [{ at: c.p_sol, s: 1.02 }, { at: c.p_armario, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Falta n={t > c.p_armario - 0.3 ? 2 : 1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="FALTOU A FOTO" cor="red" size={70} />,
    },
    {
      id: "6 cinco corredores", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_corredor], punch: [{ at: c.p_corredor, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Corr n={1 + Math.floor((t - t6) / 0.16)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="CINCO IGUAIS" size={70} />,
    },
    {
      id: "7 a câmera", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_camera, c.v_importa], punch: [{ at: c.v_camera, s: 1.02 }, { at: c.v_importa, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Duv q={prog(t, c.v_importa - 0.9, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t7, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ELA REGISTRA TUDO" size={64} />,
    },
    {
      id: "8 no bolso", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_bolso], punch: [{ at: c.a_bolso, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="CELULAR NO BOLSO" on={true} s={60} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="CHEGUE ASSIM" cor="green" size={70} />,
    },
    {
      id: "9 três frases", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_frases], punch: [{ at: c.a_frases, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Quem moraria</Tx><Tx y={80} s={98}>aqui?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ESCREVA 3 FRASES" size={66} />,
    },
    {
      id: "10 a lista", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_mesa, c.a_cafe, c.a_teto], punch: [{ at: c.a_mesa, s: 1.0 }, { at: c.a_cafe, s: 1.0 }, { at: c.a_teto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Lst n={(t > c.a_mesa - 0.4 ? 1 : 0) + (t > c.a_cafe - 0.6 ? 1 : 0) + (t > c.a_teto - 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="TRÊS FRASES" cor="green" size={70} />,
    },
    {
      id: "11 provar", a: t11, b: t12, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_provar], punch: [{ at: c.a_provar, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prv n={(t > c.a_provar - 0.35 ? 1 : 0) + (t > c.a_provar + 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="UMA FOTO PARA CADA" cor="green" size={62} />,
    },
    {
      id: "12 sem foto", a: t12, b: t13, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_alguma], punch: [{ at: c.a_alguma, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prv n={2} al /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="FICOU UMA SEM FOTO" cor="red" size={62} />,
    },
    {
      id: "13 ainda está lá", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_voltar], punch: [{ at: c.a_voltar, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={610}><g transform="scale(0.98)"><Cartao k="VOLTE AO QUARTO" on={true} s={62} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="VOCÊ AINDA ESTÁ LÁ" cor="green" size={62} />,
    },
    {
      id: "14 frase e prova", a: t14, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_frase, c.d_prova], punch: [{ at: c.d_frase, s: 1.02 }, { at: c.d_prova, s: 1.02 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Enx p={prog(t, c.d_prova - 0.35, 0.3, ease.out)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="NESSA ORDEM" cor="green" size={70} />,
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
