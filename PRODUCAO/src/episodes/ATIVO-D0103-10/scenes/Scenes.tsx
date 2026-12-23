import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0103-10 — "A visita pela tela" (grade 03/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Ela no apartamento, ele em outra cidade → a tela mostra teto, chão e um dedo → sala correndo, corredor escuro, travou → ela amou, ele não
 * sabe → dois clientes, só um viu → o corretor filma: fachada, canto parado, janela aberta, gravar → os dois veem juntos. Situação ilustrativa.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
export const Fone: React.FC = () => <g><rect x={-20} y={-36} width={40} height={70} rx={8} fill="#22252C" stroke={INK} strokeWidth={5} /><rect x={-13} y={-26} width={26} height={48} rx={3} fill="#8FA7B8" /></g>;
export type Modo = "sala" | "teto" | "chao" | "dedo" | "corre" | "escuro" | "travou" | "fachada" | "canto" | "janela";
/** Cômodo visto do canto: três planos, sofá, janela e luminária. */
const Comodo: React.FC<{ dx?: number }> = ({ dx = 0 }) => (
  <g transform={`translate(${dx} 0)`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
    <path d="M-520 -260 L-110 -130 V80 L-520 260 Z" fill="#857C6D" /><path d="M-110 -130 H520 V80 H-110 Z" fill="#9C9384" /><path d="M-520 260 L-110 80 H520 V260 Z" fill="#75492F" /><path d="M-520 -260 L-110 -130 H520 V-260 Z" fill="#ACA598" />
    <rect x={120} y={-95} width={190} height={118} fill="#8FA7B8" /><line x1={215} y1={-95} x2={215} y2={23} /><path d="M-60 60 h230 v70 h-230 Z M-60 60 v-46 h230 v46" fill="#2C3E66" /><path d="M-330 -78 l110 34 v70 l-110 24 Z" fill="#F4F4F2" />
  </g>
);
/** O que aparece na chamada de vídeo. */
const Imagem: React.FC<{ modo: Modo; t: number }> = ({ modo, t }) => {
  switch (modo) {
    case "teto": return <g transform={`rotate(${9 + 3 * Math.sin(t * 9)})`}><rect x={-600} y={-500} width={1200} height={1000} fill="#A8A398" /><path d="M-600 170 L600 90 V500 H-600 Z" fill="#7F776A" stroke={INK} strokeWidth={7} /><circle cx={40} cy={-20} r={74} fill="#F4F4F2" stroke={INK} strokeWidth={9} /><circle cx={40} cy={-20} r={34} fill="#FFFFFF" stroke={INK} strokeWidth={6} /></g>;
    case "chao": return <g transform={`rotate(${-14 + 3 * Math.sin(t * 10)})`}><rect x={-700} y={-600} width={1400} height={1200} fill="#9A6444" />{Array.from({ length: 15 }, (_, i) => <line key={i} x1={-700} x2={700} y1={-420 + i * 62} y2={-420 + i * 62} stroke="#6E4630" strokeWidth={8} />)}<path d="M-60 90 q0 -96 58 -96 q58 0 58 96 v110 h-116 Z M96 60 q0 -96 58 -96 q58 0 58 96 v110 h-116 Z" fill="#22252C" stroke={INK} strokeWidth={8} /></g>;
    case "dedo": return <g><Comodo /><g transform={`translate(${70 + 8 * Math.sin(t * 5)} 40) rotate(-24)`}><path d="M-150 420 V-70 q0 -160 150 -160 q150 0 150 160 V420 Z" fill="#C98C64" stroke={INK} strokeWidth={12} /><path d="M-84 -60 q0 -118 84 -118 q84 0 84 118 q-84 44 -168 0 Z" fill="#E9C6A8" stroke={INK} strokeWidth={8} /></g></g>;
    case "corre": { const k = (t * 1500) % 1300; return <g><g style={{ filter: "blur(9px)" }}><Comodo dx={520 - k} /><Comodo dx={1660 - k} /></g>{Array.from({ length: 9 }, (_, i) => <line key={i} x1={-420} x2={420} y1={-190 + i * 47} y2={-190 + i * 47} stroke="#F4F4F2" strokeWidth={5 + (i % 3) * 3} strokeDasharray={`${130 + (i % 4) * 60} 190`} strokeDashoffset={-t * 1900 - i * 90} opacity={0.65} />)}</g>; }
    case "escuro": return <g><rect x={-600} y={-400} width={1200} height={800} fill="#0C0D10" /><path d="M-430 -250 L-90 -70 V80 L-430 250 Z M430 -250 L90 -70 V80 L430 250 Z" fill="#17191F" stroke="#262A33" strokeWidth={6} /><rect x={-34} y={-46} width={68} height={122} fill="#23262E" stroke="#343946" strokeWidth={6} /></g>;
    case "travou": return <g><g opacity={0.5}><Comodo dx={-80} /></g>{Array.from({ length: 40 }, (_, i) => <rect key={i} x={-400 + (i % 10) * 80} y={-200 + Math.floor(i / 10) * 100} width={80} height={100} fill={["#59606E", "#8FA7B8", "#3A3F4A", "#B9AE9C", "#22252C"][(i * 7 + Math.floor(i / 10) * 3) % 5]} opacity={0.72} />)}<circle r={66} fill="rgba(17,19,24,0.85)" /><circle r={42} fill="none" stroke="#fff" strokeWidth={13} strokeDasharray="170 94" transform={`rotate(${t * 260})`} /></g>;
    case "fachada": return <g stroke={INK} strokeWidth={8} strokeLinejoin="round"><rect x={-500} y={-300} width={1000} height={600} fill="#5F7384" /><rect x={-500} y={140} width={1000} height={200} fill="#59606E" /><rect x={-150} y={-180} width={300} height={326} fill="#A39A8A" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-112 + (i % 3) * 82} y={-146 + Math.floor(i / 3) * 96} width={58} height={62} fill="#2C3E66" />)}<rect x={-38} y={52} width={76} height={94} fill="#6E3A2C" /><path d="M-330 146 v-70 M330 146 v-70" strokeWidth={14} /><circle cx={-330} cy={40} r={58} fill="#5B6B78" /><circle cx={330} cy={40} r={58} fill="#5B6B78" /></g>;
    case "janela": return <g stroke={INK} strokeWidth={8} strokeLinejoin="round"><rect x={-500} y={-300} width={1000} height={600} fill="#8F8677" /><rect x={-190} y={-170} width={380} height={300} fill="#8FA7B8" /><path d="M-190 60 h70 v-90 h80 v50 h90 v-120 h90 v160 h50 v70 h-380 Z" fill="#59606E" /><path d="M-190 -170 L-330 -206 V166 L-190 130 Z M190 -170 L330 -206 V166 L190 130 Z" fill="#F4F4F2" /></g>;
    default: return <Comodo />;
  }
};
/** Celular deitado em chamada de vídeo, centrado na origem (820×440). */
export const Chamada: React.FC<{ modo: Modo; t: number; treme?: number; rec?: number; cid: string }> = ({ modo, t, treme = 0, rec = 0, cid }) => (
  <g>
    <rect x={-410} y={-220} width={820} height={440} rx={44} fill="#16181D" stroke={INK} strokeWidth={10} />
    <defs><clipPath id={cid}><rect x={-368} y={-196} width={736} height={392} rx={20} /></clipPath></defs>
    <g clipPath={`url(#${cid})`}><g transform={`translate(${treme * 12 * Math.sin(t * 23)} ${treme * 9 * Math.cos(t * 29)}) scale(1.06)`}><Imagem modo={modo} t={t} /></g></g>
    {rec > 0.01 ? <g opacity={rec} transform="translate(-318 -148)"><rect x={-34} y={-34} width={252} height={68} rx={34} fill="#111318" /><circle r={17} fill={DS.cor.alerta.fundo} opacity={0.55 + 0.45 * Math.sin(t * 7)} /><text x={32} y={15} fontFamily={F.sans} fontWeight={800} fontSize={40} fill="#fff">GRAVANDO</text></g> : null}
  </g>
);
/** Os dois lugares: o apartamento e o quarto de hotel em outra cidade. */
const Dois: React.FC<{ apagaDir?: number }> = ({ apagaDir = 0 }) => (
  <g stroke={INK} strokeWidth={10} strokeLinejoin="round">
    <rect x={60} y={1085} width={470} height={480} fill="#7D7567" /><rect x={110} y={1130} width={130} height={150} fill="#8FA7B8" /><line x1={175} y1={1130} x2={175} y2={1280} /><rect x={60} y={1540} width={470} height={26} fill="#9A6444" />
    <rect x={550} y={1085} width={470} height={480} fill="#2C3E66" /><rect x={850} y={1130} width={120} height={150} fill="#0C1430" /><circle cx={912} cy={1180} r={20} fill="#E8E2D6" strokeWidth={0} /><rect x={550} y={1540} width={470} height={26} fill="#3A3F4A" />
    {apagaDir > 0.01 ? <rect x={545} y={1080} width={480} height={490} fill="#050608" opacity={0.55 * apagaDir} strokeWidth={0} /> : null}
  </g>
);
export const MARIDO = { ...VIS.B, terno: "#4C5566", sombraTerno: "#3B4250" };

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const chao = (c.h_teto + c.h_dedo) / 2 - 0.12;
  const t2 = c.h_teto - 0.5;
  const t3 = c.t_sala - 0.4;
  const t4 = c.p_apaixonada - 0.6;
  const t5 = c.p_nao - 0.75;
  const t6 = c.v_dois - 0.5;
  const t7 = c.a_celular - 0.95;
  const t8 = c.a_fachada - 0.55;
  const t9 = c.a_canto - 1.35;
  const t10 = c.a_janela - 0.65;
  const t11 = c.a_grave - 0.35;
  const t12 = c.d_decide - 0.4;
  const tFim = c.cta_quer - 0.05;
  const feio = (t: number): Modo => (t < chao ? "teto" : t < c.h_dedo - 0.2 ? "chao" : "dedo");
  const ruim = (t: number): Modo => (t < c.t_corredor - 0.25 ? "corre" : t < c.t_travou - 0.15 ? "escuro" : "travou");
  const filma = (t: number, modo: Modo, cid: string, rec = 0) => (
    <>
      <g transform="translate(540 620)"><Chamada modo={modo} t={t} cid={cid} rec={rec} /></g>
      <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
      <Personagem t={t} x={340} y={FLOOR} s={0.76} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={95} item={<Fone />} />
      <Personagem t={t} x={760} y={FLOOR} s={0.76} v={MARIDO} flip seed={7} humor="feliz" olhar={0.5} braco={60} item={<Fone />} />
    </>
  );
  return [
    {
      id: "1 a visita por vídeo", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.014, hits: [c.h_marido, c.h_celular], punch: [{ at: c.h_celular, s: 1.04 }],
      svg: (t) => (
        <>
          <Dois />
          <Pop t={t} at={-0.5} x={540} y={650}><Chamada modo="sala" t={t} cid="d0103a" treme={0.6} /></Pop>
          <Personagem t={t} x={330} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} acentos={ac} humor="feliz" olhar={0.4} braco={gesto(t, 0.1, 10, 95)} item={<Fone />} />
          <Personagem t={t} x={740} y={FLOOR} s={0.76} v={MARIDO} flip seed={7} humor={t > c.h_celular ? "feliz" : "neutro"} olhar={0.4} braco={gesto(t, c.h_marido - 0.3, 10, 70)} item={<Fone />} />
        </>
      ),
      html: (t) => (<><Etiqueta t={t} at={0.15} x={295} y={1470} texto="NO IMÓVEL" cor="white" size={40} /><Etiqueta t={t} at={c.h_marido - 0.1} x={785} y={1470} texto="EM OUTRA CIDADE" cor="white" size={40} /></>),
      selo: (t) => <Selo t={t} at={0.02} texto="VISITA POR VÍDEO" />,
    },
    {
      id: "2 teto chão dedo", a: t2, b: t3, clima: "conflito", vin: 0.84, push: 0.014, hits: [c.h_teto, chao, c.h_dedo], punch: [{ at: c.h_dedo, s: 1.06 }],
      svg: (t) => (
        <>
          <g transform="translate(540 640)"><Chamada modo={feio(t)} t={t} cid="d0103b" treme={1} /></g>
          <Holofote x={540} chao={FLOOR} w={700} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.84} v={MARIDO} seed={7} acentos={ac} humor={t > c.h_dedo - 0.1 ? "bravo" : "espanto"} olhar={0.3 * Math.sin(t * 4)} braco={60} item={<Fone />} />
        </>
      ),
      html: (t) => (<>{t < chao ? <Etiqueta t={t} at={c.h_teto - 0.1} x={540} y={905} texto="O TETO" cor="white" size={50} /> : t < c.h_dedo - 0.2 ? <Etiqueta t={t} at={chao} x={540} y={905} texto="O CHÃO" cor="white" size={50} /> : <Etiqueta t={t} at={c.h_dedo - 0.2} x={540} y={905} texto="UM DEDO" cor="red" size={54} />}</>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O QUE ELE VIU" cor="red" />,
    },
    {
      id: "3 correu escureceu travou", a: t3, b: t4, clima: "conflito", vin: 0.84, push: 0.012, hits: [c.t_sala, c.t_corredor, c.t_travou], punch: [{ at: c.t_travou, s: 1.06 }],
      svg: (t) => (
        <>
          <g transform="translate(540 640)"><Chamada modo={ruim(t)} t={t} cid="d0103c" treme={t < c.t_corredor ? 1 : 0.3} /></g>
          <Holofote x={540} chao={FLOOR} w={700} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.84} v={MARIDO} flip seed={7} acentos={ac} humor={t > c.t_travou ? "bravo" : "triste"} braco={60 + (t > c.t_travou ? 14 * Math.sin(t * 16) : 0)} item={<Fone />} />
        </>
      ),
      html: (t) => (<>{t < c.t_corredor - 0.25 ? <Etiqueta t={t} at={c.t_sala - 0.1} x={540} y={905} texto="SALA" cor="white" size={50} /> : t < c.t_travou - 0.15 ? <Etiqueta t={t} at={c.t_corredor - 0.15} x={540} y={905} texto="CORREDOR" cor="white" size={50} /> : <Etiqueta t={t} at={c.t_travou - 0.12} x={540} y={905} texto="TRAVOU NA COZINHA" cor="red" size={50} />}</>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="E PIOROU" cor="red" />,
    },
    {
      id: "4 ela amou", a: t4, b: t5, clima: "ganho", vin: 0.76, push: 0.014, hits: [c.p_apaixonada], punch: [{ at: c.p_apaixonada, s: 1.06 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={760} p={0.85} /><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={2} acentos={ac} humor="feliz" braco={gesto(t, c.p_apaixonada - 0.3, 10, 150)} bracoE={-gesto(t, c.p_apaixonada - 0.3, 10, 150)} /></>),
      html: (t) => <Etiqueta t={t} at={c.p_apaixonada - 0.1} x={540} y={680} texto="“É ESSE!”" cor="green" size={96} />,
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ELA" cor="green" />,
    },
    {
      id: "5 ele não sabe", a: t5, b: t6, clima: "tensao", vin: 0.84, push: 0.016, hits: [c.p_nao], punch: [{ at: c.p_nao, s: 1.06 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={760} p={0.85} /><Personagem t={t} x={540} y={FLOOR} s={0.92} v={MARIDO} flip seed={7} acentos={ac} humor="triste" braco={gesto(t, c.p_nao - 0.3, 10, 70)} bracoE={-gesto(t, c.p_nao - 0.3, 10, 70)} /></>),
      html: (t) => <Etiqueta t={t} at={c.p_nao - 0.12} x={540} y={680} texto="“NÃO SEI…”" cor="red" size={96} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ELE" cor="red" />,
    },
    {
      id: "6 dois clientes", a: t6, b: t7, clima: "dilema", vin: 0.82, push: 0.012, hits: [c.v_dois, c.v_um], punch: [{ at: c.v_um, s: 1.05 }],
      svg: (t) => (
        <>
          <Dois apagaDir={prog(t, c.v_um - 0.2, 0.3)} />
          <Personagem t={t} x={330} y={FLOOR} s={0.76} v={VIS.comprador} seed={2} acentos={ac} humor="feliz" olhar={0.4} />
          <g opacity={1 - 0.6 * prog(t, c.v_um - 0.2, 0.3)}><Personagem t={t} x={740} y={FLOOR} s={0.76} v={MARIDO} flip seed={7} humor="triste" olhar={0.4} /></g>
        </>
      ),
      html: (t) => (<><Etiqueta t={t} at={c.v_dois - 0.1} x={540} y={540} texto="2 CLIENTES" cor="white" size={76} /><Carimbo t={t} at={c.v_um - 0.1} x={540} y={760} texto="SÓ 1 VIU A CASA" cor="red" size={74} rot={-4} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="A VIRADA" cor="green" />,
    },
    {
      id: "7 você filma", a: t7, b: t8, clima: "explicacao", vin: 0.78, push: 0.014, hits: [c.a_celular], punch: [{ at: c.a_celular, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.a_celular - 0.3} x={540} y={660}><Chamada modo="sala" t={t} cid="d0103d" /></Pop>
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={400} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" braco={gesto(t, c.a_celular - 0.35, 10, 110)} item={<Fone />} />
          <Personagem t={t} x={760} y={FLOOR} s={0.76} v={VIS.comprador} flip seed={2} humor="feliz" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="VOCÊ FILMA" cor="green" />,
    },
    {
      id: "8 fachada", a: t8, b: t9, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_fachada], svg: (t) => filma(t, "fachada", "d0103e"),
      html: (t) => <Etiqueta t={t} at={c.a_fachada - 0.1} x={540} y={905} texto="FACHADA" cor="green" size={54} />,
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="1 · PRIMEIRO" cor="green" />,
    },
    {
      id: "9 do canto, parada", a: t9, b: t10, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_canto, c.a_parada], svg: (t) => filma(t, "canto", "d0103f"),
      html: (t) => <Etiqueta t={t} at={c.a_canto - 0.1} x={540} y={905} texto={t > c.a_parada - 0.2 ? "DO CANTO E PARADA" : "DO CANTO"} cor="green" size={50} />,
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="2 · CADA CÔMODO" cor="green" />,
    },
    {
      id: "10 janela aberta", a: t10, b: t11, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_janela],
      svg: (t) => (<>{filma(t, "janela", "d0103g")}<g stroke={A.hex} strokeWidth={14} strokeLinecap="round" fill="none">{[0, 1, 2].map((i) => { const k = ((t - t10) * 0.9 + i / 3) % 1; const r = 50 + 95 * k; return <path key={i} d={`M${540 - r * 0.8} ${640 + r * 0.6} A${r} ${r} 0 0 1 ${540 + r * 0.8} ${640 + r * 0.6}`} transform="rotate(180 540 640)" opacity={1 - k} />; })}</g></>),
      html: (t) => <Etiqueta t={t} at={c.a_janela - 0.1} x={540} y={905} texto="JANELA ABERTA: O SOM DA RUA" cor="green" size={44} />,
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="3 · A RUA" cor="green" />,
    },
    {
      id: "11 grave", a: t11, b: t12, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_grave], punch: [{ at: c.a_grave, s: 1.04 }], svg: (t) => filma(t, "canto", "d0103h", prog(t, c.a_grave - 0.1, 0.2)),
      html: (t) => <Etiqueta t={t} at={c.a_grave + 0.5} x={540} y={905} texto="PARA REVER JUNTOS" cor="green" size={50} />,
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="4 · GRAVE TUDO" cor="green" />,
    },
    {
      id: "12 ver junto", a: t12, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_decide, c.d_ver], punch: [{ at: c.d_ver, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <g transform="translate(540 620)"><Chamada modo="canto" t={t} cid="d0103i" /></g>
          <Personagem t={t} x={360} y={FLOOR} s={0.8} v={VIS.comprador} seed={2} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.d_ver - 0.2, 10, 130)} />
          <Personagem t={t} x={720} y={FLOOR} s={0.8} v={MARIDO} flip seed={7} humor="feliz" olhar={0.5} braco={gesto(t, c.d_ver - 0.1, 10, 130)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.d_ver - 0.1} x={540} y={905} texto="OS DOIS VIRAM" cor="green" size={64} rot={-3} />,
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="O RESULTADO" cor="green" />,
      flash: c.d_ver,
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
