import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { ease, prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0121-21 — "O dia em que você não vendeu" (grade 21/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * O placar no zero → cliente, dono e banco puxando a venda → a régua errada → três linhas do que dependia só de você →
 * os dias que vêm antes do dia da venda. Método de rotina, sem dado estatístico.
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
const DONO = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
const CLI2 = { ...VIS.B, terno: "#8E9096", sombraTerno: "#6E7480" };
const RED = DS.cor.alerta.fundo;
const X: React.FC<{ p: number; w?: number; h?: number }> = ({ p, w = 150, h = 130 }) => p < 0.02 ? null : <g fill="none" strokeLinecap="round">{[[INK, 46], [RED, 28]].map(([cor, e]) => <path key={String(cor)} d={`M${-w} ${-h} L${-w + 2 * w * p} ${-h + 2 * h * p} M${w} ${-h} L${w - 2 * w * p} ${-h + 2 * h * p}`} stroke={String(cor)} strokeWidth={Number(e)} />)}</g>;
const Lua: React.FC = () => <path d="M60 -150 A160 160 0 1 0 150 60 A130 130 0 0 1 60 -150 Z" fill="#F4F4F2" stroke={INK} strokeWidth={14} strokeLinejoin="round" />;
const Relog: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={14} strokeLinecap="round"><circle r={170} fill="#F4F4F2" /><circle r={12} fill={INK} />{[0, 90, 180, 270].map((g) => <path key={g} d="M0 -146 V-122" transform={`rotate(${g})`} />)}<path d="M0 0 V-100" transform={`rotate(${t * 110})`} stroke={A.hex} strokeWidth={18} /><path d="M0 0 H66" /></g>;
/** Placar de jogo com um número grande. */
export const Placar: React.FC<{ n: string; cor?: string; k?: string }> = ({ n, cor = "#F4F4F2", k = "VENDAS HOJE" }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-330} y={-215} width={660} height={430} rx={40} fill="#22252C" /><rect x={-296} y={-182} width={592} height={364} rx={22} fill="none" stroke="#59606E" strokeWidth={8} /><Tx y={-98} s={66} cor="#C9CDD4">{k}</Tx><Tx y={146} s={270} cor={cor}>{n}</Tx></g>;
/** Papel com três linhas; cada `p` acende a linha. */
export const Lista: React.FC<{ it: [string, number][] }> = ({ it }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#F4F4F2" />{it.map(([k, p], i) => <g key={i} transform={`translate(0 ${-130 + i * 130})`}><rect x={-325} y={-42} width={84} height={84} rx={18} fill={p > 0.5 ? A.hex : "#F4F4F2"} strokeWidth={10} />{p > 0.5 ? <path d="M-306 0 L-288 20 L-258 -20" fill="none" stroke={DS.cor.acento.ink} strokeWidth={13} strokeLinecap="round" /> : null}<path d="M-205 46 H325" stroke="#C9CDD4" strokeWidth={8} />{p > 0.02 ? <text x={-205} y={26} fontFamily={F.sans} fontWeight={800} fontSize={66} fill={INK} strokeWidth={0} opacity={p}>{k}</text> : null}</g>)}</g>;
/** Quadro de quinze dias; `n` dias marcados e o último com a venda. */
export const Dias: React.FC<{ n: number; v?: number }> = ({ n, v = 0 }) => <g stroke={INK} strokeWidth={10} strokeLinejoin="round">{Array.from({ length: 15 }, (_, i) => { const x = -320 + (i % 5) * 160, y = -140 + Math.floor(i / 5) * 140, u = i === 14; const f = u && v > 0.5; return <g key={i} transform={`translate(${x} ${y}) scale(${u ? 1 + 0.35 * v : 1})`}><rect x={-64} y={-56} width={128} height={112} rx={18} fill={f ? A.hex : i < n ? "#F4F4F2" : "#3A4A60"} />{f ? <path d="M-34 4 L0 -28 L34 4 V34 H-34 Z" fill={DS.cor.acento.ink} strokeWidth={0} /> : i < n ? <path d="M-26 0 L-6 20 L28 -20" fill="none" strokeWidth={14} strokeLinecap="round" /> : null}</g>; })}</g>;
const Trena: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-330} y={-44} width={60 + 600 * p} height={88} rx={10} fill="#F4F4F2" />{Array.from({ length: 11 }, (_, i) => -290 + i * 56).filter((x) => x < -290 + 600 * p).map((x, i) => <path key={i} d={`M${x} -40 V${i % 2 ? -14 : 6}`} strokeWidth={8} />)}<rect x={-440} y={-90} width={170} height={180} rx={36} fill={RED} /></g>;
/** Mão aberta de frente, vazia. */
const Mao: React.FC = () => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round" fill={DS.apoio.pele}>{[-88, -30, 28, 84].map((x, i) => <rect key={x} x={x - 26} y={[-150, -190, -180, -130][i]} width={52} height={210} rx={26} />)}<rect x={-190} y={-10} width={130} height={56} rx={28} transform="rotate(28 -120 20)" /><path d="M-116 0 H112 V90 A90 90 0 0 1 22 180 H-26 A90 90 0 0 1 -116 90 Z" /><path d="M-106 4 H104" stroke={DS.apoio.pele} strokeWidth={26} /></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_vendeu - 0.7;
  const t3 = c.h_nada - 1.15;
  const t4 = c.t_cliente - 1.75;
  const t5 = c.p_demorou - 0.55;
  const t6 = c.p_zero - 1.05;
  const t7 = c.p_trabalho - 1.55;
  const t8 = c.v_medindo - 0.5;
  const t9 = c.v_mao - 1.15;
  const t10 = c.a_papel - 0.8;
  const t11 = c.a_ligacao - 0.8;
  const t12 = c.a_deu - 0.25;
  const t13 = c.a_amanha - 2.25;
  const t14 = c.d_nenhuma - 0.35;
  const t15 = c.d_aparece - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 nove da noite", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_noite], punch: [{ at: c.h_noite, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={-0.3} x={400} y={600}><Lua /></Pop><Pop t={t} at={-0.1} x={760} y={640}><Tx y={40} s={150} cor="#F4F4F2">21h</Tx></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="FIM DO DIA" size={56} />,
    },
    {
      id: "2 placar zero", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_vendeu], punch: [{ at: c.h_vendeu, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={630}><Placar n="0" cor={DS.cor.alerta.texto} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
    },
    {
      id: "3 não fez nada", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_nada], punch: [{ at: c.h_nada, s: 1.08 }],
      svg: (t) => (<><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      html: (t) => <Carimbo t={t} at={c.h_nada - 0.12} x={540} y={640} texto="NADA" cor="white" size={200} rot={-6} />,
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="PARECE QUE FOI" cor="red" size={56} />,
    },
    {
      id: "4 quem segura a venda", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_cliente, c.t_dono, c.t_banco], punch: [{ at: c.t_cliente, s: 1.03 }, { at: c.t_dono, s: 1.03 }, { at: c.t_banco, s: 1.03 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={760}><Cartao k="VENDA" on={false} s={104} /></Pop><path d="M200 500 L421 690" stroke="#F4F4F2" strokeWidth={11} strokeLinecap="round" opacity={prog(t, c.t_cliente - 0.2, 0.2)} /><path d="M540 500 L540 690" stroke="#F4F4F2" strokeWidth={11} strokeLinecap="round" opacity={prog(t, c.t_dono - 0.2, 0.2)} /><path d="M880 500 L659 690" stroke="#F4F4F2" strokeWidth={11} strokeLinecap="round" opacity={prog(t, c.t_banco - 0.2, 0.2)} /><Pop t={t} at={c.t_cliente - 0.25} x={215} y={460}><g transform="scale(0.62)"><Cartao k="CLIENTE" on={false} s={76} /></g></Pop><Pop t={t} at={c.t_dono - 0.25} x={540} y={460}><g transform="scale(0.62)"><Cartao k="DONO" on={false} s={76} /></g></Pop><Pop t={t} at={c.t_banco - 0.25} x={865} y={460}><g transform="scale(0.62)"><Cartao k="BANCO" on={false} s={76} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.4 * Math.sin(t * 3)} /></>),
    },
    {
      id: "5 um deles demorou", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_demorou], punch: [{ at: c.p_demorou, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={620}><Relog t={t * 2} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI2} seed={2} humor="neutro" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="UM DELES DEMOROU" size={54} />,
    },
    {
      id: "6 seu placar", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_zero], punch: [{ at: c.p_zero, s: 1.07 }],
      svg: (t) => (<><g transform="translate(540 630)"><Placar n="0" cor={DS.cor.alerta.texto} k="SEU PLACAR" /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
    },
    {
      id: "7 o dia inteiro", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_trabalho], punch: [{ at: c.p_trabalho, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={620}><Lista it={[["Atendi", 1], ["Visitei", 1], ["Respondi", 1]]} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="E O TRABALHO?" size={56} />,
    },
    {
      id: "8 medindo", a: t8, b: t9, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_medindo], punch: [{ at: c.v_medindo, s: 1.05 }],
      svg: (t) => (<><g transform="translate(590 640)"><Trena p={prog(t, c.v_medindo - 0.35, 0.6)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="A RÉGUA ERRADA" cor="red" size={60} />,
      flash: c.v_medindo - 0.1,
    },
    {
      id: "9 não estava na sua mão", a: t9, b: t10, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_mao], punch: [{ at: c.v_mao, s: 1.07 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={640}><Mao /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NÃO ESTAVA AQUI" cor="red" size={58} />,
    },
    {
      id: "10 um papel", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_papel, c.a_tres], punch: [{ at: c.a_papel, s: 1.04 }, { at: c.a_tres, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={630}><Lista it={[["", 0], ["", 0], ["", 0]]} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.2} braco={gesto(t, c.a_papel, 10, 110)} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="SÓ DEPENDIA DE VOCÊ" cor="green" size={54} />,
    },
    {
      id: "11 as três linhas", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_ligacao, c.a_retorno, c.a_imovel], punch: [{ at: c.a_ligacao, s: 1.04 }, { at: c.a_retorno, s: 1.04 }, { at: c.a_imovel, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 630)"><Lista it={[["Liguei", prog(t, c.a_ligacao - 0.2, 0.2)], ["Dei retorno", prog(t, c.a_retorno - 0.2, 0.2)], ["Fui conhecer", prog(t, c.a_imovel - 0.2, 0.2)]]} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={105 + 8 * Math.sin(t * 9)} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="SÓ DEPENDIA DE VOCÊ" cor="green" size={54} />,
    },
    {
      id: "12 deu três", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_deu + 0.9], punch: [{ at: c.a_deu + 0.9, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={620}><Placar n="3" cor={A.hex} k="DEPENDEU DE MIM" /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, t12 + 0.3, 10, 160)} /></>),
    },
    {
      id: "13 não deu", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_amanha], punch: [{ at: c.a_amanha, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 620)"><Lista it={[["Ligar", prog(t, c.a_amanha - 0.9, 0.25)], ["", 0], ["", 0]]} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.2} braco={gesto(t, c.a_amanha - 0.8, 10, 120)} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="COMECE POR AQUI" cor="green" size={56} />,
    },
    {
      id: "14 vários dias", a: t14, b: t15, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.d_nenhuma], punch: [{ at: c.d_nenhuma, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Dias n={Math.floor(14 * prog(t, t14, Math.max(0.8, t15 - t14 - 0.2), ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="UM DIA DE CADA VEZ" size={54} />,
    },
    {
      id: "15 aparece num dia", a: t15, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_aparece], punch: [{ at: c.d_aparece, s: 1.06 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.75} /><g transform="translate(540 630)"><Dias n={14} v={prog(t, c.d_aparece - 0.2, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, c.d_aparece - 0.1, 10, 165)} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="O DIA DA VENDA" cor="green" size={58} />,
      flash: c.d_aparece,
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
