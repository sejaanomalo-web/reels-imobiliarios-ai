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
 * ATIVO-D0215-10 — "Ele achou que era golpe" (grade 15/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Contrato por link → o e-mail pelos olhos do cliente → não clicou → você achou que desistiu → três avisos → link sem aviso.
 * Cena de rotina e e-mail ilustrativos, sem marca real.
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
/** Envelope (600 × 400): `al` aviso vermelho; `ok` selo verde. */
export const Env: React.FC<{ al?: number; ok?: number }> = ({ al = 0, ok = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-190} width={580} height={380} rx={26} fill="#F4F4F2" /><path d="M-280 -176 L0 34 L280 -176 M-280 180 L-80 -26 M280 180 L80 -26" fill="none" strokeWidth={13} />{al > 0.02 ? <g transform={`translate(212 116) scale(${al})`}><path d="M0 -104 L112 84 H-112 Z" fill={DS.cor.alerta.hex} strokeWidth={14} /><path d="M0 -42 V22 M0 52 V54" strokeWidth={22} /></g> : null}{ok > 0.02 ? <g transform={`translate(212 116) scale(${ok})`}><circle r={86} fill={A.hex} strokeWidth={14} /><path d="M-38 2 L-10 34 L42 -30" fill="none" stroke={DS.cor.acento.ink} strokeWidth={22} /></g> : null}</g>;
/** E-mail aberto (680 × 430): `n` 0–2 mostra remetente e botão; `d` dedo a um palmo. */
export const Mail: React.FC<{ n: number; d?: number }> = ({ n, d = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={-215} width={680} height={430} rx={24} fill="#F4F4F2" /><path d="M-340 -130 V-191 Q-340 -215 -316 -215 H316 Q340 -215 340 -191 V-130 Z" fill="#59606E" /><circle cx={-286} cy={-60} r={34} fill="#8E9096" />{n > 0 ? <Tx x={-40} y={-42} s={54} cor={INK}>quem é essa?</Tx> : <path d="M-220 -60 H120" stroke="#C9CDD4" strokeWidth={22} />}<path d="M-310 24 H290 M-310 62 H140" stroke="#C9CDD4" strokeWidth={16} />{n > 1 ? <g><rect x={-190} y={98} width={380} height={92} rx={24} fill="#3A4A60" /><Tx y={163} s={56} cor="#F4F4F2">assine aqui</Tx></g> : null}{d > 0.02 ? <g transform={`translate(${250 - 16 * d} ${252 - 60 * d})`}><path d="M-60 70 V-34 Q-60 -62 -34 -62 Q-8 -62 -8 -34 V16 L62 34 Q84 42 78 70 Z" fill={DS.apoio.pele[0]} /></g> : null}</g>;
/** Conversa muda: a mensagem enviada e nenhuma resposta. */
export const Mudo: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-215} width={660} height={430} rx={26} fill="#3A4A60" /><rect x={-60} y={-176} width={350} height={104} rx={26} fill="#F4F4F2" /><path d="M-20 -140 H240 M-20 -106 H150" stroke="#8E9096" strokeWidth={14} /><rect x={-290} y={-30} width={230} height={96} rx={26} fill="#59606E" opacity={0.5} />{[0, 1, 2].map((i) => <circle key={i} cx={-232 + i * 56} cy={18} r={15} fill="#C9CDD4" opacity={0.35 + 0.5 * Math.max(0, Math.sin(t * 5 - i))} />)}<path d="M-290 140 H290" stroke="#59606E" strokeWidth={14} strokeDasharray="30 26" /></g>;
/** Telefone tocando. */
export const Fone: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`rotate(${7 * Math.sin(t * 26) * (Math.sin(t * 4) > -0.3 ? 1 : 0)})`}><rect x={-118} y={-215} width={236} height={430} rx={38} fill="#1B2433" /><rect x={-92} y={-176} width={184} height={330} rx={12} fill="#F4F4F2" /><circle cy={-70} r={48} fill="#8E9096" /><path d="M-64 58 Q-60 0 0 -4 Q60 0 64 58 Z" fill="#8E9096" /><circle cy={108} r={34} fill={A.hex} /></g>{[-1, 1].map((d) => <path key={d} d={`M${d * 176} -90 Q${d * 226} 0 ${d * 176} 90 M${d * 236} -140 Q${d * 306} 0 ${d * 236} 140`} fill="none" stroke={A.hex} strokeWidth={18} />)}</g>;
/** Três avisos antes do link. */
export const Avis: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["quem envia", "o que chega", "o que não pede"].map((x, i) => <g key={x} transform={`translate(0 ${-140 + i * 140})`} opacity={n > i ? 1 : 0.35}><rect x={-345} y={-58} width={690} height={116} rx={30} fill={n > i ? "#F4F4F2" : "#59606E"} /><circle cx={-274} r={38} fill={n > i ? A.hex : "#8E9096"} /><Tx x={-274} y={20} s={56} cor={DS.cor.acento.ink}>{String(i + 1)}</Tx>{n > i ? <Tx x={42} y={24} s={68} cor={INK}>{x}</Tx> : null}</g>)}</g>;
/** Senha do banco riscada. */
export const Senha: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-130} width={660} height={260} rx={30} fill="#F4F4F2" /><Tx y={-34} s={62} cor={INK}>senha do banco</Tx>{[0, 1, 2, 3].map((i) => <circle key={i} cx={-135 + i * 90} cy={56} r={24} fill="#8E9096" />)}<path d={`M-290 100 L${-290 + 580 * q} ${100 - 200 * q}`} stroke={DS.cor.alerta.hex} strokeWidth={26} /></g>;
/** Contrato: `as` 0–1 assinatura. */
export const Contr: React.FC<{ as: number }> = ({ as }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-190} y={-215} width={380} height={430} rx={18} fill="#F4F4F2" /><path d="M-130 -150 H130 M-130 -104 H130 M-130 -58 H130 M-130 -12 H60" stroke="#8E9096" strokeWidth={16} /><path d="M-130 140 H60" stroke="#59606E" strokeWidth={8} /><path d="M-120 124 Q-90 50 -70 110 Q-50 150 -30 92 Q-10 60 0 116 Q20 134 48 96" fill="none" stroke="#3A4A60" strokeWidth={12} strokeDasharray={420} strokeDashoffset={420 * (1 - as)} />{as > 0.95 ? <g transform="translate(168 150)"><circle r={74} fill={A.hex} /><path d="M-32 2 L-8 28 L36 -26" fill="none" stroke={DS.cor.acento.ink} strokeWidth={20} /></g> : null}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_abriu - 0.75;
  const t3 = c.t_lado - 0.75;
  const t4 = c.p_vida - 1.0;
  const t5 = c.p_clicou - 0.95;
  const t6 = c.p_quieto - 0.4;
  const t7 = c.v_desistido - 2.3;
  const t8 = c.a_ligue - 1.4;
  const t9 = c.a_tres - 0.5;
  const t10 = c.a_nunca - 0.9;
  const t11 = c.a_linha - 1.35;
  const t12 = c.d_aviso - 0.65;
  const t13 = c.d_seu - 0.95;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 contrato enviado", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_contrato], punch: [{ at: c.h_contrato, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><Contr as={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="VOCÊ MANDOU" size={70} />,
      flash: c.h_contrato - 0.05,
    },
    {
      id: "2 achou que era golpe", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_golpe], punch: [{ at: c.h_golpe, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Env al={prog(t, c.h_golpe - 0.35, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ELE NÃO ABRIU" cor="red" size={70} />,
    },
    {
      id: "3 o e-mail dele", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_empresa, c.t_botao], punch: [{ at: c.t_empresa, s: 1.02 }, { at: c.t_botao, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Mail n={(t > c.t_empresa - 0.3 ? 1 : 0) + (t > c.t_botao - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={gesto(t, t3, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="PELOS OLHOS DELE" size={62} />,
    },
    {
      id: "4 não clique", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_vida], punch: [{ at: c.p_vida, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Não clique em</Tx><Tx y={80} s={92}>link estranho!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="A VIDA INTEIRA OUVINDO" cor="red" size={58} />,
    },
    {
      id: "5 não clicou", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_clicou], punch: [{ at: c.p_clicou, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Mail n={2} d={prog(t, t5, 0.4, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NÃO CLICOU" cor="red" size={70} />,
    },
    {
      id: "6 ficou quieto", a: t6, b: t7, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.p_quieto], punch: [{ at: c.p_quieto, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Mudo t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="E FICOU QUIETO" size={66} />,
    },
    {
      id: "7 você achou", a: t7, b: t8, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_desistido], punch: [{ at: c.v_desistido, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><g transform="scale(0.98)"><Cartao k="ELE DESISTIU?" on={false} s={74} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="E VOCÊ ACHANDO" cor="red" size={68} />,
    },
    {
      id: "8 ligue antes", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_ligue], punch: [{ at: c.a_ligue, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Fone t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="LIGUE ANTES DE MANDAR" cor="green" size={58} />,
    },
    {
      id: "9 três avisos", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_envia, c.a_chega], punch: [{ at: c.a_envia, s: 1.02 }, { at: c.a_chega, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 664)"><Avis n={(t > c.a_envia - 0.45 ? 1 : 0) + (t > c.a_chega - 0.45 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="DIGA 3 COISAS" size={68} />,
    },
    {
      id: "10 nunca pede", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_senha], punch: [{ at: c.a_senha, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Senha q={prog(t, c.a_senha - 0.2, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NUNCA VAI PEDIR" cor="green" size={66} />,
    },
    {
      id: "11 na linha", a: t11, b: t12, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_linha], punch: [{ at: c.a_linha, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Contr as={prog(t, c.a_linha - 0.5, 0.9, ease.linear)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} fala braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="FIQUE NA LINHA" cor="green" size={68} />,
    },
    {
      id: "12 sem aviso", a: t12, b: t13, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.d_aviso], punch: [{ at: c.d_aviso, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Env al={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="LINK SEM AVISO" cor="red" size={68} />,
    },
    {
      id: "13 até o seu", a: t13, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_seu], punch: [{ at: c.d_seu, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Env ok={prog(t, c.d_seu - 0.4, 0.3, ease.out)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="AVISE ANTES" cor="green" size={70} />,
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
