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
 * ATIVO-D0120-21 — "A ligação que você está adiando" (grade 20/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * O telefone com pernas → as tarefas de fuga → quem espera do outro lado → cinco minutos × o dia inteiro → um nome num papel,
 * na mesa, e a ligação antes das mensagens. Situação ilustrativa.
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
/** Telefone com pernas e olhos (origem no chão). `tom` = alerta ou calmo. */
export const FoneVivo: React.FC<{ t: number; s?: number; anda?: number; verde?: boolean }> = ({ t, s = 1, anda = 0, verde = false }) => { const k = Math.sin(t * 9) * anda; const cor = verde ? A.hex : RED; return <g transform={`scale(${s}) translate(0 ${-14 * Math.abs(k)})`} stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d={`M-60 -110 L${-60 - 46 * k} 0 h-38 M60 -110 L${60 + 46 * k} 0 h38`} fill="none" strokeWidth={30} /><path d={`M-60 -110 L${-60 - 46 * k} 0 h-38 M60 -110 L${60 + 46 * k} 0 h38`} fill="none" stroke="#8E9096" strokeWidth={13} /><path d="M-140 -330 L-180 -250 M140 -330 L180 -250" fill="none" strokeWidth={28} /><path d="M-140 -330 L-180 -250 M140 -330 L180 -250" fill="none" stroke="#8E9096" strokeWidth={12} /><rect x={-140} y={-500} width={280} height={400} rx={44} fill="#22252C" /><rect x={-112} y={-460} width={224} height={310} rx={24} fill={cor} strokeWidth={8} /><circle cx={-46} cy={-360} r={32} fill="#F4F4F2" strokeWidth={8} /><circle cx={46} cy={-360} r={32} fill="#F4F4F2" strokeWidth={8} /><circle cx={-38} cy={-356} r={12} fill={INK} strokeWidth={0} /><circle cx={54} cy={-356} r={12} fill={INK} strokeWidth={0} /><path d={verde ? "M-46 -250 Q0 -200 46 -250" : "M-46 -230 Q0 -270 46 -230"} fill="none" strokeWidth={14} />{[1, -1].map((l) => <path key={l} d={`M${l * 200} -470 q${l * 34} 50 0 100`} fill="none" stroke={cor} strokeWidth={14} opacity={0.5 + 0.5 * Math.sin(t * 16)} />)}</g>; };
const Xic: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round"><path d="M70 -90 h30 a40 40 0 0 1 0 80 h-34" fill="none" strokeWidth={20} /><path d="M-90 -120 H80 L60 40 H-70 Z" fill="#F4F4F2" /><ellipse cx={-5} cy={-118} rx={84} ry={20} fill="#6B4632" /><path d={`M-30 -160 q${16 * Math.sin(t * 5)} -30 0 -60 M24 -160 q${-16 * Math.sin(t * 5)} -30 0 -60`} fill="none" stroke="#C9CDD4" strokeWidth={10} /></g>;
const Tampo: React.FC = () => <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><path d="M-330 40 V300 M330 40 V300" strokeWidth={34} /><rect x={-400} y={0} width={800} height={60} rx={18} fill="#6B4632" /></g>;
/** Papel com um nome só; `p` = escrita. */
export const Papel1: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-300} y={-150} width={600} height={300} rx={22} fill="#F4F4F2" /><path d="M-230 86 H230" stroke="#C9CDD4" strokeWidth={8} /><g strokeWidth={0} style={{ clipPath: `inset(0 ${100 - 100 * p}% 0 0)` }}><Tx y={46} s={112}>Seu João</Tx></g></g>;
const Bar2: React.FC<{ a: number; b: number }> = ({ a, b }) => <g stroke={INK} strokeWidth={11}><text x={-430} y={-104} fontFamily={F.sans} fontWeight={800} fontSize={62} fill="#F4F4F2" strokeWidth={0}>LIGAR</text><rect x={-430} y={-80} width={20 + 70 * a} height={84} rx={18} fill={A.hex} /><text x={-310} y={-18} fontFamily={F.sans} fontWeight={800} fontSize={62} fill={A.hex} strokeWidth={0} opacity={a}>5 minutos</text><text x={-430} y={96} fontFamily={F.sans} fontWeight={800} fontSize={62} fill="#F4F4F2" strokeWidth={0}>ADIAR</text><rect x={-430} y={120} width={20 + 840 * b} height={104} rx={18} fill={RED} />{b > 0.75 ? <Tx y={194} s={62} cor="#F4F4F2">o dia inteiro</Tx> : null}</g>;
const Lua: React.FC = () => <path d="M60 -150 A160 160 0 1 0 150 60 A130 130 0 0 1 60 -150 Z" fill="#F4F4F2" stroke={INK} strokeWidth={14} strokeLinejoin="round" />;
const Env: React.FC<{ n: string }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-250} y={-150} width={500} height={300} rx={26} fill="#8E9096" /><path d="M-240 -130 L0 40 L240 -130" fill="none" /><circle cx={240} cy={-150} r={76} fill={RED} /><Tx x={240} y={-126} s={68} cor="#F4F4F2">{n}</Tx></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_adiando - 0.5;
  const t3 = c.t_mensagem - 0.95;
  const t4 = c.t_mesa - 0.6;
  const t5 = c.t_cafes - 0.7;
  const t6 = c.t_la - 1.0;
  const t7 = c.p_dono - 0.35;
  const t8 = c.p_cliente - 0.4;
  const t9 = c.v_cinco - 1.1;
  const t10 = c.a_noite - 1.5;
  const t11 = c.a_nome - 0.7;
  const t12 = c.a_mesa - 0.9;
  const t13 = c.a_amanha - 0.25;
  const t14 = c.a_mensagens - 1.0;
  const t15 = c.a_fato - 0.8;
  const t16 = c.a_escute - 0.7;
  const t17 = c.d_leve - 1.45;
  const t18 = c.d_esperando - 1.1;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a ligação", a: 0, b: t2, clima: "tensao", vin: 0.8, push: 0.02, hits: [c.h_ligacao], punch: [{ at: c.h_ligacao, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={-0.3} x={540} y={620}><Cartao k="TRIM! TRIM!" on={false} s={104} /></Pop>
          <g transform={`translate(270 ${FLOOR})`}><FoneVivo t={t} s={0.96} anda={0.4} /></g>
          <Personagem t={t} x={780} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.7} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="VOCÊ SABE QUAL É" size={56} />,
    },
    {
      id: "2 adiando", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.02, hits: [c.h_adiando], punch: [{ at: c.h_adiando, s: 1.07 }],
      svg: (t) => { const p = prog(t, t2, 1.6); return (
        <>
          <Pop t={t} at={t2} x={540} y={620}><Cartao k="DEPOIS EU LIGO" on={false} s={80} /></Pop>
          <g transform={`translate(${200 + 200 * p} ${FLOOR})`}><FoneVivo t={t} s={0.9} anda={1} /></g>
          <Personagem t={t} x={640 + 200 * p} y={FLOOR - 12 * Math.abs(Math.sin(t * 10))} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.7} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="DESDE CEDO" cor="red" size={60} />,
    },
    {
      id: "3 respondeu mensagem", a: t3, b: t4, clima: "neutra", vin: 0.82, push: 0.012, hits: [c.t_mensagem], punch: [{ at: c.t_mensagem, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t3} x={540} y={620}><Balao w={620} h={270} t={t} bico={0.1} cor={A.hex}><Tx y={36} s={92} cor={DS.cor.acento.ink}>Bom dia!</Tx></Balao></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t3, 10, 110)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="MENSAGEM: FEITO" size={56} />,
    },
    {
      id: "4 arrumou a mesa", a: t4, b: t5, clima: "neutra", vin: 0.82, push: 0.012, hits: [c.t_mesa], punch: [{ at: c.t_mesa, s: 1.04 }],
      svg: (t) => (
        <>
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} />
          <g transform="translate(540 1290)"><Tampo /><g stroke={INK} strokeWidth={10}><rect x={-300} y={-90} width={200} height={34} rx={6} fill="#C9CDD4" /><rect x={-290} y={-56} width={190} height={28} rx={6} fill="#8FB6D6" /><rect x={-300} y={-28} width={210} height={28} rx={6} fill="#6E7480" /></g></g>
          <Pop t={t} at={t4} x={540} y={620}><Cartao k="TUDO ALINHADO" on={false} s={74} /></Pop>
        </>
      ),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="MESA: FEITO" size={56} />,
    },
    {
      id: "5 três cafés", a: t5, b: t6, clima: "neutra", vin: 0.82, push: 0.014, hits: [c.t_cafes], punch: [{ at: c.t_cafes, s: 1.05 }],
      svg: (t) => (
        <>
          {[0, 1, 2].map((i) => <Pop key={i} t={t} at={t5 + i * 0.18} x={280 + i * 270} y={680}><Xic t={t + i} /></Pop>)}
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.5 * Math.sin(t * 12)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="TRÊS CAFÉS: FEITO" size={56} />,
    },
    {
      id: "6 continua lá", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.022, hits: [c.t_la], punch: [{ at: c.t_la, s: 1.08 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t6} x={540} y={620}><Cartao k="LIGAR: NADA" on={false} s={96} /></Pop>
          <g transform={`translate(540 ${FLOOR})`}><FoneVivo t={t} s={1.06} /></g>
        </>
      ),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ELA CONTINUA LÁ" cor="red" size={56} />,
    },
    {
      id: "7 o dono espera", a: t7, b: t8, clima: "memoria", vin: 0.82, push: 0.014, hits: [c.p_dono, c.p_caiu], punch: [{ at: c.p_caiu, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t7 + 0.03} x={540} y={620}>{t > c.p_caiu - 0.1 ? <Cartao k="PROPOSTA CAIU" on={false} s={74} /> : <Balao w={620} h={270} t={t} bico={0}><Tx y={34} s={82}>E a proposta?</Tx></Balao>}</Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={DONO} seed={2} acentos={ac} humor={t > c.p_caiu ? "triste" : "neutro"} olhar={0.3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="O DONO, ESPERANDO" size={56} />,
    },
    {
      id: "8 o cliente espera", a: t8, b: t9, clima: "memoria", vin: 0.82, push: 0.014, hits: [c.p_cliente, c.p_nao], punch: [{ at: c.p_nao, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t8 + 0.03} x={540} y={620}><Balao w={500} h={260} t={t} bico={0} pontos={t < c.p_nao - 0.1}>{t < c.p_nao - 0.1 ? null : <Tx y={50} s={140}>Não.</Tx>}</Balao></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI2} seed={5} acentos={ac} humor="neutro" olhar={0.3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="OU O CLIENTE" size={56} />,
    },
    {
      id: "9 cinco minutos × o dia", a: t9, b: t10, clima: "evento", vin: 0.8, push: 0.014, hits: [c.v_cinco, c.v_dia], punch: [{ at: c.v_cinco, s: 1.03 }, { at: c.v_dia, s: 1.07 }],
      svg: (t) => (
        <>
          <g transform="translate(540 640)"><Bar2 a={prog(t, c.v_cinco - 0.2, 0.25)} b={prog(t, c.v_dia - 0.9, 1.1)} /></g>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor={t > c.v_dia - 0.5 ? "triste" : "neutro"} olhar={0.2} />
        </>
      ),
      flash: c.v_dia,
    },
    {
      id: "10 hoje à noite", a: t10, b: t11, clima: "dilema", vin: 0.82, push: 0.012, hits: [c.a_noite], punch: [{ at: c.a_noite, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t10} x={540} y={640}><Lua /></Pop>
          {[[230, 540], [330, 760], [800, 520], [860, 740]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={9} fill="#F4F4F2" opacity={0.5 + 0.5 * Math.sin(t * 4 + i)} />)}
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="HOJE À NOITE" cor="green" size={60} />,
    },
    {
      id: "11 um nome", a: t11, b: t12, clima: "explicacao", vin: 0.76, push: 0.014, hits: [c.a_nome], punch: [{ at: c.a_nome, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t11} x={540} y={640}><Papel1 p={prog(t, c.a_nome - 0.1, 0.6)} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t11, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="UM NOME SÓ" cor="green" size={60} />,
    },
    {
      id: "12 em cima da mesa", a: t12, b: t13, clima: "explicacao", vin: 0.78, push: 0.014, hits: [c.a_mesa], punch: [{ at: c.a_mesa, s: 1.05 }],
      svg: (t) => { const p = prog(t, t12, 0.6, ease.out); return (
        <>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} />
          <g transform="translate(540 1310)"><Tampo /></g>
          <g transform={`translate(540 ${640 + 610 * p}) scale(${1 - 0.55 * p})`}><Papel1 p={1} /></g>
        </>
      ); },
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="EM CIMA DA MESA" cor="green" size={56} />,
    },
    {
      id: "13 amanhã, ligue", a: t13, b: t14, clima: "evento", vin: 0.78, push: 0.014, hits: [c.a_amanha], punch: [{ at: c.a_amanha, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t13} x={540} y={620}><Cartao k="1º: SEU JOÃO" on s={92} /></Pop>
          <g transform={`translate(270 ${FLOOR})`}><FoneVivo t={t} s={0.9} verde /></g>
          <Personagem t={t} x={760} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, t13 + 0.1, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="AMANHÃ, LIGUE" cor="green" size={60} />,
    },
    {
      id: "14 antes das mensagens", a: t14, b: t15, clima: "explicacao", vin: 0.78, push: 0.012, hits: [c.a_mensagens], punch: [{ at: c.a_mensagens, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t14} x={540} y={640}><Env n="47" /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="ISSO, SÓ DEPOIS" size={56} />,
    },
    {
      id: "15 comece pelo fato", a: t15, b: t16, clima: "explicacao", vin: 0.78, push: 0.012, hits: [c.a_fato], punch: [{ at: c.a_fato, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t15} x={590} y={620}><Balao w={760} h={290} t={t} bico={0.3} cor={A.hex}><Tx y={-14} s={78} cor={DS.cor.acento.ink}>Seu João, a</Tx><Tx y={74} s={78} cor={DS.cor.acento.ink}>proposta caiu.</Tx></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={DONO} seed={2} humor="espanto" olhar={0.6} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} acentos={ac} humor="neutro" olhar={0.6} braco={gesto(t, t15, 10, 110)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="COMECE PELO FATO" cor="green" size={56} />,
    },
    {
      id: "16 escute", a: t16, b: t17, clima: "explicacao", vin: 0.78, push: 0.012, hits: [c.a_escute], punch: [{ at: c.a_escute, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t16} x={490} y={620}><Balao w={620} h={270} t={t} bico={-0.3} pontos>{null}</Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={DONO} seed={2} humor="neutro" olhar={0.6} braco={gesto(t, t16, 10, 110)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} humor="neutro" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="E ESCUTE" cor="green" size={60} />,
    },
    {
      id: "17 mais leve", a: t17, b: t18, clima: "ganho", vin: 0.76, push: 0.016, hits: [c.d_leve], punch: [{ at: c.d_leve, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={800} cor={aa(1)} p={0.7} />
          <Pop t={t} at={t17} x={540} y={620}><Cartao k="MAIS LEVE" on s={104} /></Pop>
          <Personagem t={t} x={540} y={FLOOR - 40 * Math.abs(Math.sin((t - t17) * 4))} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t17, 10, 165)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="O RESTO DO DIA" cor="green" size={56} />,
    },
    {
      id: "18 ela também esperava", a: t18, b: tFim, clima: "ganho", vin: 0.74, push: 0.02, hits: [c.d_esperando], punch: [{ at: c.d_esperando, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.75} />
          <Pop t={t} at={t18 + 0.03} x={490} y={620}><Balao w={760} h={290} t={t} bico={-0.3}><Tx y={-14} s={76}>Obrigado por</Tx><Tx y={74} s={76}>me avisar.</Tx></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.92} v={DONO} seed={2} acentos={ac} humor="feliz" olhar={0.6} />
          <Personagem t={t} x={790} y={FLOOR} s={0.92} v={VIS.A} flip seed={3} humor="feliz" olhar={0.6} braco={gesto(t, c.d_esperando - 0.2, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="ELE TAMBÉM ESPERAVA" cor="green" size={54} />,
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
