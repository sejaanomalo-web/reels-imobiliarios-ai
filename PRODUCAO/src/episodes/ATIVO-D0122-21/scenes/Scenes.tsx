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
 * ATIVO-D0122-21 — "Quem te indicou ainda não sabe" (grade 22/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * A indicação → falou bem, passou o número, pôs o nome → o obrigado e o silêncio → a dúvida de quem indicou →
 * duas frases, com o que é da cliente guardado → o nome devolvido com notícia. Nome fictício.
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
const ELE = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
const ELA = { ...VIS.comprador, terno: "#4F6A8C", sombraTerno: "#405878", camisa: "#4F6A8C" };
/** Celular de frente com a conversa; `pts` = pontinhos (0–1), `msg` = linhas do balão. */
const Cel: React.FC<{ t: number; pts?: number; msg?: string[]; fs?: number; verde?: boolean; st?: string }> = ({ t, pts = 0, msg, fs = 60, verde = false, st = "" }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-400} y={-225} width={800} height={450} rx={60} fill="#22252C" /><rect x={-366} y={-192} width={732} height={384} rx={34} fill="#3A4A60" strokeWidth={8} /><path d="M-366 -110 H366" strokeWidth={6} /><circle cx={-310} cy={-150} r={24} fill="#C9CDD4" strokeWidth={6} /><text x={-268} y={-136} fontFamily={F.sans} fontWeight={700} fontSize={42} fill="#F4F4F2" strokeWidth={0}>Quem indicou</text>{st ? <text x={340} y={-136} textAnchor="end" fontFamily={F.sans} fontWeight={700} fontSize={38} fill={pts > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={0}>{st}</text> : null}
  {pts > 0.02 ? <g opacity={pts} transform="translate(0 45)"><rect x={-200} y={-80} width={400} height={160} rx={70} fill="#F4F4F2" strokeWidth={10} />{[0, 1, 2].map((i) => <circle key={i} cx={-96 + i * 96} cy={-26 * Math.max(0, Math.sin(t * 7 - i * 0.9))} r={28} fill="#22252C" strokeWidth={0} />)}</g> : null}
  {msg ? <g transform="translate(0 45)"><rect x={-345} y={-122} width={690} height={244} rx={34} fill={verde ? A.hex : "#F4F4F2"} strokeWidth={10} />{msg.map((m, i) => <Tx key={i} y={(i - (msg.length - 1) / 2) * fs * 1.22 + fs * 0.35} s={fs} cor={verde ? DS.cor.acento.ink : INK}>{m}</Tx>)}</g> : null}
</g>;
const Cadeado: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><path d="M-80 -40 V-110 A80 80 0 0 1 80 -110 V-40" fill="none" strokeWidth={56} transform={`translate(0 ${-50 * p}) rotate(${-24 * p} -80 -40)`} /><path d="M-80 -40 V-110 A80 80 0 0 1 80 -110 V-40" fill="none" stroke="#C9CDD4" strokeWidth={30} transform={`translate(0 ${-50 * p}) rotate(${-24 * p} -80 -40)`} /><rect x={-150} y={-50} width={300} height={240} rx={34} fill={p > 0.4 ? A.hex : "#8E9096"} /><Tx y={126} s={160} cor={p > 0.4 ? DS.cor.acento.ink : INK}>{""}</Tx></g>;
const Relog: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={14} strokeLinecap="round"><circle r={170} fill="#F4F4F2" /><circle r={12} fill={INK} />{[0, 90, 180, 270].map((g) => <path key={g} d="M0 -146 V-122" transform={`rotate(${g})`} />)}<path d="M0 0 V-100" transform={`rotate(${t * 110})`} stroke={A.hex} strokeWidth={18} /><path d="M0 0 H66" /></g>;
/** Crachá com o nome de quem indicou; `ok` = devolvido com notícia. */
export const Cracha: React.FC<{ ok?: number; s?: number }> = ({ ok = 0, s = 1 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={14} strokeLinejoin="round"><path d="M-20 -196 C-30 -246 -170 -236 -170 -290 C-170 -344 170 -344 170 -290 C170 -236 30 -246 20 -196" fill="none" stroke={INK} strokeWidth={42} /><path d="M-20 -196 C-30 -246 -170 -236 -170 -290 C-170 -344 170 -344 170 -290 C170 -236 30 -246 20 -196" fill="none" stroke={A.hex} strokeWidth={22} /><rect x={-44} y={-214} width={88} height={56} rx={12} fill="#C9CDD4" /><rect x={-280} y={-170} width={560} height={360} rx={34} fill="#F4F4F2" /><path d="M-280 -60 V-136 A34 34 0 0 1 -246 -170 H246 A34 34 0 0 1 280 -136 V-60 Z" fill="#59606E" /><Tx y={-86} s={64} cor="#F4F4F2">INDICADO POR</Tx><Tx y={90} s={110} cor={INK}>PAULA</Tx>{ok > 0.02 ? <g transform={`translate(260 170) scale(${ok})`}><circle r={84} fill={A.hex} /><path d="M-36 2 L-10 30 L40 -26" fill="none" stroke={DS.cor.acento.ink} strokeWidth={26} strokeLinecap="round" /></g> : null}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_sabe - 1.3;
  const t3 = c.t_bem - 0.95;
  const t4 = c.t_numero - 0.9;
  const t5 = c.t_nome - 0.55;
  const t6 = c.p_agradeceu - 0.55;
  const t7 = c.p_assunto - 1.35;
  const t8 = c.v_duvida - 1.3;
  const t9 = c.a_duas - 0.65;
  const t10 = c.a_ana - 1.0;
  const t11 = c.a_obrigado - 0.3;
  const t12 = c.a_certo - 1.1;
  const t13 = c.a_renda - 1.3;
  const t14 = c.d_empresta - 1.0;
  const t15 = c.d_noticia - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a indicação", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_indicou], punch: [{ at: c.h_indicou, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={-0.3} x={540} y={600}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={72}>Fala com ele,</Tx><Tx y={80} s={72}>é de confiança!</Tx></Balao></Pop><Personagem t={t} x={330} y={FLOOR} s={0.92} v={ELA} seed={4} humor="feliz" olhar={0.2} braco={100 + 8 * Math.sin(t * 8)} /><Personagem t={t} x={780} y={FLOOR} s={0.92} v={ELE} seed={2} humor="neutro" olhar={-0.5} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="TE INDICARAM" size={56} />,
    },
    {
      id: "2 e ela sabe?", a: t2, b: t3, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.h_sabe], punch: [{ at: c.h_sabe, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={650}><Cel t={t} msg={["Nenhuma", "novidade"]} fs={84} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={ELA} seed={4} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="E ELA, SABE?" cor="red" size={60} />,
    },
    {
      id: "3 falou bem", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_bem], punch: [{ at: c.t_bem, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={620}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={80}>Ele cuidou</Tx><Tx y={80} s={80}>bem de mim.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={ELA} seed={4} humor="feliz" olhar={0.2} braco={gesto(t, t3, 10, 110)} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="FALOU BEM DE VOCÊ" size={54} />,
    },
    {
      id: "4 passou o número", a: t4, b: t5, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_numero], punch: [{ at: c.t_numero, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={650}><Cel t={t} msg={["Anota aí o", "número dele"]} fs={80} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={ELA} seed={4} humor="feliz" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="PASSOU O CONTATO" size={54} />,
    },
    {
      id: "5 pôs o nome dela", a: t5, b: t6, clima: "evento", vin: 0.8, push: 0.015, hits: [c.t_nome], punch: [{ at: c.t_nome, s: 1.07 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={690}><Cracha s={0.9} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={ELA} seed={4} humor="neutro" olhar={0.2} /></>),
    },
    {
      id: "6 agradeceu", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_agradeceu], punch: [{ at: c.p_agradeceu, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={650}><Cel t={t} msg={["Muito", "obrigado!"]} fs={92} verde /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, t6, 10, 160)} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="VOCÊ, NA HORA" size={56} />,
    },
    {
      id: "7 nunca mais", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_assunto], punch: [{ at: c.p_assunto, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={620}><Relog t={t * 3} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={ELA} seed={4} humor="triste" olhar={0.5 * Math.sin(t * 2)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="E DEPOIS, SILÊNCIO" cor="red" size={54} />,
    },
    {
      id: "8 a dúvida", a: t8, b: t9, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_duvida, c.v_direito], punch: [{ at: c.v_duvida, s: 1.05 }, { at: c.v_direito, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={620}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={76}>Será que eu</Tx><Tx y={80} s={76}>indiquei direito?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={ELA} seed={4} humor="triste" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ELA PENSANDO" cor="red" size={60} />,
      flash: c.v_duvida,
    },
    {
      id: "9 duas frases", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_duas], punch: [{ at: c.a_duas, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={c.a_duas - 0.3} x={540} y={630}><Cartao k="2 FRASES" on={true} s={110} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, t9, 10, 120)} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="MANDE" cor="green" size={64} />,
    },
    {
      id: "10 frase um", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_ana, c.a_visita], punch: [{ at: c.a_ana, s: 1.04 }, { at: c.a_visita, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={650}><Cel t={t} msg={["Falei com a Ana e", "marcamos a visita."]} fs={66} verde /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={105 + 8 * Math.sin(t * 9)} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="FRASE 1" cor="green" size={64} />,
    },
    {
      id: "11 frase dois", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_obrigado], punch: [{ at: c.a_obrigado, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={650}><Cel t={t} msg={["Obrigado por", "confiar em mim."]} fs={76} verde /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={105 + 8 * Math.sin(t * 9)} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="FRASE 2" cor="green" size={64} />,
    },
    {
      id: "12 não deu certo", a: t12, b: t13, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_certo], punch: [{ at: c.a_certo, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={540}><g transform="scale(0.75)"><Cartao k="NÃO DEU CERTO?" on={false} s={76} /></g></Pop><Pop t={t} at={c.a_certo + 0.45} x={540} y={750}><g transform="scale(0.78)"><Cartao k="CONTE TAMBÉM" on={true} s={82} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="E SE NÃO DEU?" size={56} />,
    },
    {
      id: "13 o que é da Ana", a: t13, b: t14, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_renda, c.a_voce], punch: [{ at: c.a_renda, s: 1.04 }, { at: c.a_voce, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={c.a_renda + -0.25} x={300} y={500}><g transform="scale(0.52)"><Cartao k="RENDA" on={false} s={120} /></g></Pop><Pop t={t} at={c.a_renda + 0.35} x={300} y={660}><g transform="scale(0.52)"><Cartao k="PROPOSTA" on={false} s={110} /></g></Pop><Pop t={t} at={c.a_renda + 0.95} x={300} y={820}><g transform="scale(0.52)"><Cartao k="VALOR" on={false} s={120} /></g></Pop><Pop t={t} at={t13} x={800} y={640}><g transform="scale(0.95)"><Cadeado p={0} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.2} braco={90} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="ISSO É DA ANA" cor="red" size={60} />,
    },
    {
      id: "14 empresta o nome", a: t14, b: t15, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.d_empresta], punch: [{ at: c.d_empresta, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(${300 + 440 * prog(t, c.d_empresta - 0.2, 0.7, ease.inOut)} 700)`}><Cracha s={0.62} /></g><Personagem t={t} x={280} y={FLOOR} s={0.92} v={ELA} seed={4} humor="feliz" olhar={0.6} braco={110} /><Personagem t={t} x={800} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={20} bracoE={-110} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="ELA EMPRESTOU O NOME" size={50} />,
    },
    {
      id: "15 devolva com notícia", a: t15, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_noticia], punch: [{ at: c.d_noticia, s: 1.05 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Pop t={t} at={t15} x={540} y={700}><Cracha s={0.8} ok={prog(t, c.d_noticia - 0.15, 0.25)} /></Pop><Personagem t={t} x={280} y={FLOOR} s={0.88} v={ELA} seed={4} humor="feliz" olhar={0.5} braco={150} /><Personagem t={t} x={800} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.5} braco={20} bracoE={-140} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="DEVOLVA COM NOTÍCIA" cor="green" size={52} />,
      flash: c.d_noticia,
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
