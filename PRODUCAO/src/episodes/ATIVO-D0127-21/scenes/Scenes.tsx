import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0127-21 — "O boneco cinza no WhatsApp do cliente" (grade 27/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * O que aparece para o cliente novo → foto que não diz nada e nome solto → parece golpe → o boneco cinza da privacidade → o teste no
 * celular de outra pessoa e os quatro acertos. Interface ilustrativa, sem logotipo; Carlos é fictício.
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
/** Celular de frente com a conversa; `pts` = pontinhos (0–1), `msg` = linhas do balão. */
const Cel: React.FC<{ t: number; pts?: number; msg?: string[]; fs?: number; verde?: boolean; st?: string }> = ({ t, pts = 0, msg, fs = 60, verde = false, st = "" }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-400} y={-225} width={800} height={450} rx={60} fill="#22252C" /><rect x={-366} y={-192} width={732} height={384} rx={34} fill="#3A4A60" strokeWidth={8} /><path d="M-366 -110 H366" strokeWidth={6} /><circle cx={-310} cy={-150} r={24} fill="#C9CDD4" strokeWidth={6} /><text x={-268} y={-136} fontFamily={F.sans} fontWeight={700} fontSize={42} fill="#F4F4F2" strokeWidth={0}>Cliente</text>{st ? <text x={340} y={-136} textAnchor="end" fontFamily={F.sans} fontWeight={700} fontSize={38} fill={pts > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={0}>{st}</text> : null}
  {pts > 0.02 ? <g opacity={pts} transform="translate(0 45)"><rect x={-200} y={-80} width={400} height={160} rx={70} fill="#F4F4F2" strokeWidth={10} />{[0, 1, 2].map((i) => <circle key={i} cx={-96 + i * 96} cy={-26 * Math.max(0, Math.sin(t * 7 - i * 0.9))} r={28} fill="#22252C" strokeWidth={0} />)}</g> : null}
  {msg ? <g transform="translate(0 45)"><rect x={-345} y={-122} width={690} height={244} rx={34} fill={verde ? A.hex : "#F4F4F2"} strokeWidth={10} />{msg.map((m, i) => <Tx key={i} y={(i - (msg.length - 1) / 2) * fs * 1.22 + fs * 0.35} s={fs} cor={verde ? DS.cor.acento.ink : INK}>{m}</Tx>)}</g> : null}
</g>;
/** Cartão de perfil (760 × 330): círculo da foto + nome + linha de baixo. `foto`: "paisagem" | "time" | "cinza" | "rosto" | "vazio". */
export const Perfil: React.FC<{ foto: "paisagem" | "time" | "cinza" | "rosto" | "vazio"; nome: string; sub?: string; on?: number; fs?: number; s?: number }> = ({ foto, nome, sub, on = 0, fs = 78, s = 1 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-400} y={-175} width={800} height={350} rx={44} fill="#F4F4F2" stroke={on > 0.5 ? A.hex : INK} /><clipPath id={`pf-${foto}`}><circle cx={-235} cy={0} r={120} /></clipPath><circle cx={-235} cy={0} r={120} fill={foto === "rosto" ? DS.cor.acento.deep : foto === "paisagem" ? "#C9CDD4" : foto === "time" ? "#3A4A60" : "#8E9096"} /><g clipPath={`url(#pf-${foto})`} strokeWidth={9}>{foto === "paisagem" ? <><circle cx={-190} cy={-50} r={28} fill="#F4F4F2" /><path d="M-370 90 L-280 -40 L-220 40 L-180 -10 L-90 100 V140 H-370 Z" fill="#59606E" /></> : null}{foto === "time" ? <path d="M-300 -66 H-170 V10 Q-170 70 -235 92 Q-300 70 -300 10 Z M-235 -66 V92" fill="#C9CDD4" /> : null}{foto === "cinza" ? <><circle cx={-235} cy={-24} r={44} fill="#C9CDD4" /><path d="M-330 130 Q-330 38 -235 38 Q-140 38 -140 130 Z" fill="#C9CDD4" /></> : null}{foto === "rosto" ? <g stroke="none"><Personagem t={0.5} x={-235} y={360} s={0.86} v={VIS.A} humor="feliz" olhar={0} sombra={false} /></g> : null}</g><circle cx={-235} cy={0} r={120} fill="none" stroke={on > 0.5 ? A.hex : INK} strokeWidth={on > 0.5 ? 18 : 13} />{foto === "vazio" ? <Tx x={-235} y={46} s={130} cor={INK}>?</Tx> : null}<text x={-84} y={sub ? -8 : 28} fontFamily={F.sans} fontWeight={800} fontSize={fs} fill={INK} stroke="none">{nome}</text>{sub ? <text x={-84} y={74} fontFamily={F.sans} fontWeight={700} fontSize={50} fill="#59606E" stroke="none">{sub}</text> : null}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_aparece - 0.75;
  const t3 = c.t_numero - 0.35;
  const t4 = c.t_paisagem - 0.55;
  const t5 = c.t_carlos - 1.2;
  const t6 = c.t_carlos + 0.55;
  const t7 = c.p_anuncio - 1.1;
  const t8 = c.p_golpe - 0.6;
  const t9 = c.p_golpe + 0.8;
  const t10 = c.v_contatos - 2.0;
  const t11 = c.v_cinza - 0.9;
  const t12 = c.a_teste - 0.6;
  const t13 = c.a_celular - 0.4;
  const t14 = c.a_rosto - 1.0;
  const t15 = c.a_corretor - 0.8;
  const t16 = c.a_privacidade - 0.6;
  const t17 = c.a_imovel - 1.7;
  const t18 = c.d_olha - 1.0;
  const t19 = c.d_veja - 0.5;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a mensagem", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_mensagem], punch: [{ at: c.h_mensagem, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={-0.3} x={540} y={650}><Cel t={t} msg={["Oi! Tudo", "bem?"]} fs={88} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="CHEGOU PARA ELE" size={58} />,
    },
    {
      id: "2 o que aparece", a: t2, b: t3, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.h_aparece], punch: [{ at: c.h_aparece, s: 1.07 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={630}><Perfil foto="vazio" nome="Você?" fs={104} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O QUE ELE VÊ?" cor="green" size={62} />,
      flash: c.h_aparece,
    },
    {
      id: "3 número", a: t3, b: t4, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_numero], punch: [{ at: c.t_numero, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={630}><Perfil foto="vazio" nome="+55 (00)" sub="0000-0000" fs={84} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="UM NÚMERO" size={62} />,
    },
    {
      id: "4 paisagem ou time", a: t4, b: t5, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_paisagem], punch: [{ at: c.t_paisagem, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)">{t < c.t_paisagem + 0.75 ? <Perfil foto="paisagem" nome="?" fs={130} /> : <Perfil foto="time" nome="?" fs={130} />}</g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="A SUA FOTO" size={62} />,
      flash: c.t_paisagem + 0.75,
    },
    {
      id: "5 carlos", a: t5, b: t6, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_carlos], punch: [{ at: c.t_carlos, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Perfil foto="time" nome="Carlos" fs={112} /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="UM NOME SOLTO" size={60} />,
    },
    {
      id: "6 carlos de onde", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.015, hits: [t6 + 0.2], punch: [{ at: t6 + 0.2, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Carlos</Tx><Tx y={80} s={100}>de onde?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.02} v={CLI} seed={2} humor="espanto" olhar={0} fala /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="QUEM É ESSE?" cor="red" size={60} />,
    },
    {
      id: "7 qual anúncio", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_anuncio], punch: [{ at: c.p_anuncio, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 640)" stroke={INK} strokeWidth={12}>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${-250 + (i % 3) * 250} ${-105 + Math.floor(i / 3) * 210})`}><rect x={-105} y={-88} width={210} height={176} rx={20} fill="#F4F4F2" /><path d="M-62 48 V-14 L0 -58 L62 -14 V48 Z" fill="#8E9096" strokeWidth={9} /></g>)}</g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} humor="espanto" olhar={Math.sin(t * 6)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="QUAL ANÚNCIO ERA?" size={56} />,
    },
    {
      id: "8 golpe", a: t8, b: t9, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_golpe], punch: [{ at: c.p_golpe, s: 1.08 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={620}><g transform="scale(0.98)"><Cartao k="É GOLPE?" on={false} s={130} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.02} v={CLI} seed={2} humor="bravo" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="NA DÚVIDA…" cor="red" size={62} />,
      flash: c.p_golpe,
    },
    {
      id: "9 deixa pra lá", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [t9 + 0.3], punch: [{ at: t9 + 0.3, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(540 ${640 + 60 * prog(t, t9 + 0.2, 0.5)}) rotate(${-6 * prog(t, t9 + 0.2, 0.5)})`} opacity={1 - 0.6 * prog(t, t9 + 0.3, 0.5)}><Cel t={t} msg={["Oi! Tudo", "bem?"]} fs={88} /></g><Personagem t={t} x={780} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0.7} /><Personagem t={t} x={250} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.4} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="SEM RESPOSTA" size={60} />,
    },
    {
      id: "10 só contatos", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_contatos], punch: [{ at: c.v_contatos, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={630}><g stroke={INK} strokeWidth={13}><rect x={-400} y={-190} width={800} height={380} rx={40} fill="#F4F4F2" /><Tx y={-96} s={60} cor={INK}>Quem vê sua foto</Tx><path d="M-360 -58 H360" strokeWidth={8} /><circle cx={-300} cy={20} r={30} fill="#F4F4F2" strokeWidth={10} /><circle cx={-300} cy={120} r={30} fill="#59606E" strokeWidth={10} /></g><text x={-240} y={42} fontFamily={F.sans} fontWeight={800} fontSize={64} fill="#8E9096">Todos</text><text x={-240} y={142} fontFamily={F.sans} fontWeight={800} fontSize={64} fill={INK}>Meus contatos</text></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="CONFIRA ISTO" size={60} />,
    },
    {
      id: "11 boneco cinza", a: t11, b: t12, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_cinza], punch: [{ at: c.v_cinza, s: 1.08 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={630}><Perfil foto="cinza" nome="Carlos" fs={112} /></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="BONECO CINZA" cor="red" size={62} />,
      flash: c.v_cinza,
    },
    {
      id: "12 teste", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_teste], punch: [{ at: c.a_teste, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={620}><g transform="scale(0.98)"><Cartao k="FAÇA O TESTE" on={true} s={92} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t12, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="2 MINUTOS" cor="green" size={60} />,
    },
    {
      id: "13 celular emprestado", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_celular], punch: [{ at: c.a_celular, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Perfil foto="cinza" nome="Carlos" fs={112} /></g><Personagem t={t} x={300} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.5} braco={110} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={-0.5} braco={20} bracoE={100} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="NO CELULAR DE OUTRO" cor="green" size={54} />,
    },
    {
      id: "14 rosto", a: t14, b: t15, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_rosto], punch: [{ at: c.a_rosto, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={630}><Perfil foto="rosto" nome="Carlos" fs={112} on={1} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={140} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="FOTO: O SEU ROSTO" cor="green" size={56} />,
      flash: c.a_rosto - 0.1,
    },
    {
      id: "15 nome", a: t15, b: t16, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_corretor], punch: [{ at: c.a_corretor, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Perfil foto="rosto" nome="Carlos" sub="corretor · Recife" fs={96} on={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={140} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="NOME + CIDADE" cor="green" size={60} />,
    },
    {
      id: "16 para todos", a: t16, b: t17, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_privacidade], punch: [{ at: c.a_privacidade, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><g stroke={INK} strokeWidth={13}><rect x={-400} y={-190} width={800} height={380} rx={40} fill="#F4F4F2" /><path d="M-360 -58 H360" strokeWidth={8} /><circle cx={-300} cy={20} r={30} fill={A.hex} strokeWidth={10} /><circle cx={-300} cy={120} r={30} fill="#F4F4F2" strokeWidth={10} /></g><Tx y={-96} s={60} cor={INK}>Quem vê sua foto</Tx><text x={-240} y={42} fontFamily={F.sans} fontWeight={800} fontSize={64} fill={INK}>Todos</text><text x={-240} y={142} fontFamily={F.sans} fontWeight={800} fontSize={64} fill="#8E9096">Meus contatos</text></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={120} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="FOTO PARA TODOS" cor="green" size={58} />,
      flash: c.a_privacidade,
    },
    {
      id: "17 qual imóvel", a: t17, b: t18, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_imovel], punch: [{ at: c.a_imovel, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t17} x={540} y={650}><Cel t={t} msg={["É sobre o apê", "de 2 quartos"]} fs={78} verde /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="DIGA QUAL IMÓVEL" cor="green" size={56} />,
    },
    {
      id: "18 olha quem é", a: t18, b: t19, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.d_olha], punch: [{ at: c.d_olha, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Perfil foto="rosto" nome="Carlos" sub="corretor · Recife" fs={96} on={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.98} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="ELE OLHA PRIMEIRO" size={56} />,
    },
    {
      id: "19 veja você", a: t19, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_veja], punch: [{ at: c.d_veja, s: 1.05 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 630)"><Perfil foto="rosto" nome="Carlos" sub="corretor · Recife" fs={96} on={1} /></g><Personagem t={t} x={280} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, t19, 10, 150)} /><Personagem t={t} x={810} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.5} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="AÍ SIM: VOCÊ" cor="green" size={60} />,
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
