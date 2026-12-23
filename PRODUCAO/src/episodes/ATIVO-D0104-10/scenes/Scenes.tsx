import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0104-10 — "A geladeira no corredor" (grade 04/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A geladeira bate na porta → de lado, sem a porta, com o vizinho: faltam 2 cm → ela dorme no corredor e a foto vai para o corretor → na visita
 * todos olharam a vista → a trena e quatro medidas → ficha e fotos → trena no bolso. Situação e medidas ilustrativas.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
export const Fone: React.FC = () => <g><rect x={-20} y={-36} width={40} height={70} rx={8} fill="#22252C" stroke={INK} strokeWidth={5} /><rect x={-13} y={-26} width={26} height={48} rx={3} fill="#8FA7B8" /></g>;
/** Geladeira de duas portas (232×440), origem na base. */
export const Geladeira: React.FC<{ manta?: boolean }> = ({ manta = false }) => (
  <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
    <rect x={-116} y={-440} width={232} height={430} rx={22} fill="#C9CDD4" /><path d="M58 -440 h36 a22 22 0 0 1 22 22 v386 a22 22 0 0 1 -22 22 h-36 Z" fill="#A9AFB9" stroke="none" /><rect x={-116} y={-440} width={232} height={430} rx={22} fill="none" /><line x1={-116} x2={116} y1={-296} y2={-296} />
    <path d="M-84 -400 v62 M-84 -254 v104" stroke="#59606E" strokeWidth={15} strokeLinecap="round" /><path d="M-86 -10 v10 M86 -10 v10" strokeWidth={18} />
    {manta ? <g><path d="M-134 -300 Q-60 -336 0 -308 T134 -310 L146 -60 Q80 -34 20 -58 T-146 -54 Z" fill="#2C3E66" /><path d="M-140 -210 Q-50 -240 10 -214 T140 -216 M-143 -132 Q-50 -160 10 -136 T143 -138" fill="none" stroke="#8FA7B8" strokeWidth={11} /></g> : null}
  </g>
);
/** Parede com vão de porta; `folha` = a porta aberta ainda no lugar. */
export const Vao: React.FC<{ folha?: number; w?: number }> = ({ folha = 1, w = 212 }) => (
  <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
    <path d={`M${-w / 2 - 120} 0 V-470 H${w / 2 + 120} V0 H${w / 2} V-410 H${-w / 2} V0 Z`} fill="#7D7567" /><rect x={-w / 2} y={-410} width={w} height={410} fill="#17191F" />
    <path d={`M${-w / 2 - 22} 0 V-432 H${w / 2 + 22} V0 H${w / 2} V-410 H${-w / 2} V0 Z`} fill="#9A6444" />
    {folha > 0.02 ? <g opacity={folha}><path d={`M${w / 2} -410 L${w / 2 + 92} -440 V24 L${w / 2} 0 Z`} fill="#B9712C" /><circle cx={w / 2 + 70} cy={-200} r={9} fill="#F4F4F2" /></g> : null}
  </g>
);
/** Trena: caixa e fita com graduação, `w` = fita puxada. */
export const Trena: React.FC<{ w: number; s?: number }> = ({ w, s = 1 }) => (
  <g transform={`scale(${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
    {w > 4 ? <g><rect x={60} y={28} width={w} height={42} fill="#F4F4F2" />{Array.from({ length: Math.floor(w / 26) }, (_, i) => <line key={i} x1={76 + i * 26} x2={76 + i * 26} y1={30} y2={i % 5 === 0 ? 58 : 46} strokeWidth={5} />)}<rect x={56 + w} y={20} width={14} height={62} fill="#8A93A3" /></g> : null}
    <path d="M-78 78 V-30 a48 48 0 0 1 48 -48 h48 a48 48 0 0 1 48 48 V78 Z" fill="#D7883A" /><circle cx={-6} cy={-4} r={36} fill="#22252C" /><circle cx={-6} cy={-4} r={13} fill="#F4F4F2" />
  </g>
);
/** Cota horizontal com valor. */
const Cota: React.FC<{ w: number; k: number; cor?: string }> = ({ w, k, cor = "#F4F4F2" }) => k < 0.04 ? null : <g stroke={cor} strokeWidth={9} strokeLinecap="round" fill="none"><path d={`M${(-w / 2) * k} 0 H${(w / 2) * k} M${(-w / 2) * k} -24 V24 M${(w / 2) * k} -24 V24`} /></g>;
/** Cartão de medida: desenho + cota verde. */
const Medida: React.FC<{ tipo: number; k: number }> = ({ tipo, k }) => (
  <g strokeLinejoin="round"><rect x={-108} y={-150} width={216} height={270} rx={20} fill="#1B1E25" stroke={INK} strokeWidth={9} />
    <g stroke={INK} strokeWidth={7}>
      {tipo === 0 ? <g><rect x={-52} y={-128} width={104} height={178} fill="#9A6444" /><rect x={-36} y={-112} width={72} height={64} fill="#B9712C" /><circle cx={32} cy={-20} r={7} fill="#F4F4F2" /></g> : tipo === 1 ? <g><rect x={-52} y={-128} width={104} height={178} fill="#7D7567" /><rect x={-34} y={-108} width={68} height={84} fill="#8FA7B8" /><circle cx={32} cy={6} r={7} fill="#F4F4F2" /></g> : tipo === 2 ? <g><rect x={-66} y={-128} width={132} height={178} fill="#59606E" /><rect x={-48} y={-108} width={47} height={158} fill="#8A93A3" /><rect x={1} y={-108} width={47} height={158} fill="#8A93A3" /></g> : <g transform="translate(0 52) scale(0.4)"><Geladeira /></g>}
    </g><g transform="translate(0 84)"><Cota w={tipo === 2 ? 132 : 104} k={k} cor={A.hex} /></g></g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_lado - 0.75;
  const t3 = c.t_centimetros - 1.15;
  const t4 = c.p_dormiu - 0.75;
  const t5 = c.p_foto - 1.35;
  const t6 = c.v_vista - 1.35;
  const t7 = c.a_trena - 1.0;
  const t8 = c.a_entrada - 0.85;
  const t9 = c.a_ficha - 0.55;
  const t10 = c.d_trena - 0.6;
  const tFim = c.cta_quer - 0.05;
  const bate = (t: number, at: number) => (t > at ? 9 * Math.exp(-(t - at) * 7) * Math.sin((t - at) * 60) : 0);
  return [
    {
      id: "1 a geladeira não passa", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.014, hits: [c.h_lindo, c.h_chave, c.h_geladeira], punch: [{ at: c.h_geladeira, s: 1.06 }],
      svg: (t) => { const k = prog(t, c.h_geladeira - 0.55, 0.45); return (
        <>
          <Pop t={t} at={-0.5} x={330} y={660}><g stroke={INK} strokeWidth={9} strokeLinejoin="round"><path d="M-170 130 V-30 L0 -160 L170 -30 V130 Z" fill="#9C9384" /><path d="M-205 -8 L0 -168 L205 -8" fill="none" stroke="#6E3A2C" strokeWidth={34} strokeLinecap="round" /><rect x={-46} y={26} width={92} height={104} fill="#2C3E66" /><rect x={-132} y={0} width={56} height={56} fill="#8FA7B8" /><rect x={76} y={0} width={56} height={56} fill="#8FA7B8" /></g></Pop>
          <Pop t={t} at={c.h_chave - 0.25} x={770} y={650} rot={-14}><g stroke={INK} strokeWidth={10} strokeLinejoin="round"><path d="M40 -20 H190 V46 H154 V20 H120 V46 H86 V20 H40 Z" fill="#8A93A3" /><circle r={74} fill="#8A93A3" /><circle r={30} fill="#1B1E25" /></g></Pop>
          <g transform={`translate(${800 + bate(t, c.h_geladeira)} 1540)`}><Vao /></g>
          <g transform={`translate(${430 + 190 * k + bate(t, c.h_geladeira)} 1540) rotate(${3 * k})`}><Geladeira /></g>
          <Personagem t={t} x={225 + 150 * k} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} acentos={ac} humor={t > c.h_geladeira ? "espanto" : "feliz"} olhar={0.8} braco={95} />
        </>
      ); },
      html: (t) => (<><Etiqueta t={t} at={c.h_lindo - 0.1} x={330} y={870} texto="LINDO" cor="white" size={50} /><Etiqueta t={t} at={c.h_chave - 0.1} x={770} y={870} texto="CHAVE NA MÃO" cor="white" size={44} /><Carimbo t={t} at={c.h_geladeira + 0.1} x={540} y={690} texto="NÃO PASSA" cor="red" size={110} rot={-5} /></>),
      selo: (t) => <Selo t={t} at={0.02} texto="DIA DA MUDANÇA" />,
    },
    {
      id: "2 as tentativas", a: t2, b: t3, clima: "conflito", vin: 0.84, push: 0.012, hits: [c.t_lado, c.t_tiraram, c.t_vizinho], punch: [{ at: c.t_vizinho, s: 1.04 }],
      svg: (t) => { const viz = t > c.t_vizinho - 0.2; const em = 14 * Math.max(0, Math.sin((t - t2) * 6)); return (
        <>
          <g transform="translate(720 1540)"><Vao folha={1 - prog(t, c.t_tiraram - 0.2, 0.2)} /></g>
          {t > c.t_tiraram - 0.2 ? <g transform={`translate(${940} ${1548 - 700 * (1 - prog(t, c.t_tiraram - 0.2, 0.3))}) rotate(9)`} stroke={INK} strokeWidth={9}><rect x={-60} y={-400} width={104} height={400} fill="#B9712C" /></g> : null}
          <g transform={`translate(${520 + em} 1534) rotate(${-11 * prog(t, c.t_lado - 0.3, 0.3)}) scale(${1 - 0.18 * prog(t, c.t_lado - 0.3, 0.3)} 1)`}><Geladeira /></g>
          <Personagem t={t} x={315 + em} y={FLOOR} s={0.74} v={VIS.comprador} seed={2} acentos={ac} humor="bravo" olhar={0.8} braco={98} />
          {viz ? <Personagem t={t} x={130 + em + 40 * prog(t, c.t_vizinho - 0.2, 0.3)} y={FLOOR} s={0.7} v={VIS.B} seed={7} humor="espanto" olhar={0.8} braco={98} /> : null}
        </>
      ); },
      html: (t) => (<><Etiqueta t={t} at={c.t_lado - 0.1} x={540} y={540} texto="DE LADO" cor="white" size={60} /><Etiqueta t={t} at={c.t_tiraram - 0.1} x={540} y={670} texto="SEM A PORTA" cor="white" size={60} /><Etiqueta t={t} at={c.t_vizinho - 0.1} x={540} y={800} texto="COM O VIZINHO" cor="white" size={60} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="TENTARAM TUDO" cor="red" />,
    },
    {
      id: "3 dois centímetros", a: t3, b: t4, clima: "tensao", vin: 0.82, push: 0.014, hits: [c.t_centimetros], punch: [{ at: c.t_centimetros, s: 1.05 }],
      svg: (t) => (
        <>
          <g transform="translate(540 530)"><Cota w={620} k={prog(t, t3, 0.4)} /></g><g transform="translate(540 700)"><Cota w={690} k={prog(t, t3 + 0.35, 0.4)} cor={DS.cor.alerta.fundo} /></g>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <g transform="translate(720 1540)"><Geladeira /></g><Personagem t={t} x={360} y={FLOOR} s={0.84} v={VIS.comprador} seed={2} acentos={ac} humor="triste" olhar={0.6} />
        </>
      ),
      html: (t) => (<><Etiqueta t={t} at={t3 + 0.1} x={540} y={470} texto="PORTA: 68 CM" cor="white" size={50} /><Etiqueta t={t} at={t3 + 0.45} x={540} y={640} texto="GELADEIRA: 70 CM" cor="white" size={50} /><Carimbo t={t} at={c.t_centimetros - 0.3} x={540} y={805} texto="FALTARAM 2 CM" cor="red" size={74} rot={-3} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="EXEMPLO" cor="red" />,
    },
    {
      id: "4 dormiu no corredor", a: t4, b: t5, clima: "dilema", vin: 0.86, push: 0.014, hits: [c.p_dormiu], punch: [{ at: c.p_dormiu, s: 1.05 }],
      svg: (t) => (
        <>
          <g stroke={INK} strokeWidth={9}><rect x={90} y={1075} width={900} height={466} fill="#20263A" /><rect x={90} y={1510} width={900} height={32} fill="#3A3F4A" />{[190, 740].map((x) => <g key={x}><rect x={x} y={1180} width={160} height={330} fill="#59412F" /><circle cx={x + 136} cy={1350} r={9} fill="#F4F4F2" /></g>)}</g>
          <g transform={`translate(545 1530) scale(${1 + 0.012 * Math.sin(t * 3)} ${1 + 0.02 * Math.sin(t * 3)})`}><Geladeira manta /></g>
          <Pop t={t} at={t4 - 0.1} x={540} y={650}><g><circle r={150} fill="#0C1430" stroke={INK} strokeWidth={10} /><path d="M40 -92 A96 96 0 1 0 92 40 A76 76 0 0 1 40 -92 Z" fill="#E8E2D6" /></g></Pop>
          {[0, 1, 2].map((i) => { const k = ((t - t4) * 0.55 + i / 3) % 1; return <text key={i} x={720 + 90 * k + i * 12} y={740 - 190 * k} fontFamily={F.sans} fontWeight={800} fontSize={56 + 30 * k} fill="#F4F4F2" stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={1 - k}>Z</text>; })}
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.p_dormiu - 0.1} x={540} y={870} texto="DORMIU NO CORREDOR" cor="white" size={52} />,
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NAQUELA NOITE" />,
    },
    {
      id: "5 a foto chega", a: t5, b: t6, clima: "conflito", vin: 0.84, push: 0.014, hits: [c.p_foto, c.p_corretor], punch: [{ at: c.p_corretor, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.p_foto - 0.5} x={540} y={635} rot={-3}><g transform="scale(0.88)" stroke={INK} strokeWidth={10}><rect x={-190} y={-225} width={380} height={450} rx={26} fill="#F4F4F2" /><rect x={-160} y={-195} width={320} height={340} fill="#20263A" /><rect x={-160} y={125} width={320} height={20} fill="#3A3F4A" /><g transform="translate(0 135) scale(0.68)"><Geladeira manta /></g></g></Pop>
          <Holofote x={540} chao={FLOOR} w={700} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor={t > c.p_corretor - 0.2 ? "espanto" : "neutro"} olhar={0} braco={gesto(t, c.p_foto - 0.4, 10, 60)} item={<Fone />} />
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.p_corretor - 0.1} x={540} y={842} texto="“E AGORA?”" cor="red" size={56} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="QUEM RECEBEU?" cor="red" />,
    },
    {
      id: "6 olharam a vista", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.012, hits: [c.v_vista, c.v_mediu], punch: [{ at: c.v_mediu, s: 1.05 }],
      svg: (t) => { const k = prog(t, c.v_mediu - 0.45, 0.3); return (
        <>
          <g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={190} y={440} width={700} height={430} fill="#5F7384" /><path d="M190 760 h90 v-150 h110 v80 h90 v-190 h120 v240 h110 v-110 h180 v240 h-700 Z" fill="#2C3E66" /><circle cx={760} cy={540} r={48} fill="#D7883A" /><path d="M540 440 V870 M190 655 H890" stroke="#F4F4F2" strokeWidth={13} /><rect x={190} y={440} width={700} height={430} fill="none" stroke="#F4F4F2" strokeWidth={18} /></g>
          <g transform="translate(870 1540) scale(0.9)" opacity={0.55 + 0.45 * k}><Vao w={150} folha={0} /></g>
          <Personagem t={t} x={260} y={FLOOR} s={0.76} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.v_vista - 0.5, 10, 150)} />
          <Personagem t={t} x={520} y={FLOOR} s={0.74} v={VIS.comprador} seed={2} humor={k > 0.5 ? "espanto" : "feliz"} olhar={k > 0.5 ? 0.9 : 0} />
        </>
      ); },
      html: (t) => (<><Etiqueta t={t} at={c.v_vista - 0.1} x={540} y={520} texto="“QUE VISTA!”" cor="white" size={60} /><Carimbo t={t} at={c.v_mediu - 0.1} x={540} y={760} texto="NINGUÉM MEDIU" cor="red" size={82} rot={-4} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NA VISITA" cor="green" />,
    },
    {
      id: "7 a trena", a: t7, b: t8, clima: "explicacao", vin: 0.78, push: 0.012, hits: [c.a_trena], punch: [{ at: c.a_trena, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.a_trena - 0.4} x={300} y={650}><Trena w={420 * prog(t, c.a_trena - 0.15, 0.55)} s={1.25} /></Pop>
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="feliz" braco={gesto(t, c.a_trena - 0.35, 10, 140)} />
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.a_trena - 0.05} x={540} y={860} texto="UMA TRENA" cor="green" size={62} />,
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="LEVE COM VOCÊ" cor="green" />,
    },
    {
      id: "8 quatro medidas", a: t8, b: t9, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_entrada, c.a_cozinha, c.a_elevador, c.a_espaco], punch: [{ at: c.a_espaco, s: 1.03 }],
      svg: (t) => (
        <>
          {[c.a_entrada, c.a_cozinha, c.a_elevador, c.a_espaco].map((at, i) => <Pop key={i} t={t} at={at - 0.3} x={189 + i * 234} y={650}><Medida tipo={i} k={prog(t, at, 0.35)} /></Pop>)}
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={500} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} braco={100} item={<g transform="translate(14 0)"><Trena w={0} s={0.42} /></g>} />
        </>
      ),
      html: (t) => (<>{([[c.a_entrada, "ENTRADA"], [c.a_cozinha, "COZINHA"], [c.a_elevador, "ELEVADOR"], [c.a_espaco, "GELADEIRA"]] as [number, string][]).map(([at, k], i) => <Etiqueta key={k} t={t} at={at - 0.1} x={189 + i * 234} y={842} texto={k} cor="green" size={32} />)}</>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="4 MEDIDAS" cor="green" />,
    },
    {
      id: "9 na ficha com as fotos", a: t9, b: t10, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_ficha, c.a_fotos], punch: [{ at: c.a_fotos, s: 1.04 }],
      svg: (t) => (
        <>
          <g transform={`translate(${540 - 170 * prog(t, c.a_fotos - 0.6, 0.35)} 650) scale(0.8)`}><Pop t={t} at={c.a_ficha - 0.4} x={0} y={0}><Checklist t={t} w={620} titulo="FICHA DO IMÓVEL" itens={[{ k: "PORTAS", at: c.a_ficha - 0.05 }, { k: "ELEVADOR", at: c.a_ficha + 0.2 }, { k: "COZINHA", at: c.a_ficha + 0.45 }]} /></Pop></g>
          {[0, 1].map((i) => <Pop key={i} t={t} at={c.a_fotos - 0.35 + i * 0.12} x={800 + i * 50} y={590 + i * 110} rot={-6 + i * 11}><g stroke={INK} strokeWidth={9}><rect x={-125} y={-95} width={250} height={190} rx={12} fill="#F4F4F2" /><rect x={-105} y={-76} width={210} height={128} fill="#5F7384" /><path d="M-80 52 V-10 L-20 -56 L40 -10 V52 Z" fill="#9C9384" /></g></Pop>)}
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Personagem t={t} x={360} y={FLOOR} s={0.8} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.a_ficha - 0.3, 10, 105)} item={<Fone />} />
          <Personagem t={t} x={730} y={FLOOR} s={0.78} v={VIS.comprador} flip seed={2} humor="feliz" olhar={0.5} braco={gesto(t, c.a_fotos - 0.3, 10, 80)} item={<Fone />} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="MANDE JUNTO" cor="green" />,
    },
    {
      id: "10 trena no bolso", a: t10, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_trena, c.d_corredor], punch: [{ at: c.d_corredor, s: 1.04 }],
      svg: (t) => { const k = prog(t, c.d_corredor - 0.9, 0.7); return (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <g transform="translate(790 1540)"><Vao w={272} folha={0} /></g><g transform={`translate(${560 + 230 * k} 1532) scale(${0.96 - 0.04 * k})`}><Geladeira /></g>
          <Personagem t={t} x={300} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.7} braco={gesto(t, c.d_corredor - 0.4, 10, 140)} />
          <g transform="translate(338 1430)"><Trena w={0} s={0.42} /></g>
        </>
      ); },
      html: (t) => (<><Carimbo t={t} at={c.d_trena - 0.1} x={540} y={600} texto="TRENA NO BOLSO" cor="green" size={84} rot={-3} /><Etiqueta t={t} at={c.d_corredor - 0.2} x={540} y={790} texto="GELADEIRA NA COZINHA" cor="white" size={54} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="O RESULTADO" cor="green" />,
      flash: c.d_trena,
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
