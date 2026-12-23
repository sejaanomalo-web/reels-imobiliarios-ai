import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0101-21 — "O dado e o mês ruim" (grade 01/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * O dado cai em 1, a próxima jogada melhora sozinha → cinco faces acesas de seis → o mês péssimo, as três trocas e o crédito para
 * a foto → um mês mistura trabalho e sorte → TRÊS MESES com contatos, visitas e propostas → uma mudança de cada vez.
 * Conta de um dado comum; os números do quadro são exemplo.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
const PIPS: Record<number, [number, number][]> = {
  1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
};
export const Dado: React.FC<{ n: number; s?: number; cor?: "branco" | "verde" | "vermelho"; rot?: number }> = ({ n, s = 1, cor = "branco", rot = 0 }) => (
  <g transform={`scale(${s}) rotate(${rot})`}>
    <rect x={-100} y={-100} width={200} height={200} rx={36} fill={cor === "verde" ? A.hex : cor === "vermelho" ? DS.cor.alerta.fundo : "#F4F4F2"} stroke={INK} strokeWidth={11} />
    {PIPS[n].map(([x, y], i) => <circle key={i} cx={x * 52} cy={y * 52} r={19} fill={cor === "vermelho" ? "#fff" : INK} />)}
  </g>
);
/** Dado que rola a partir de `at` e para em `n` (faces trocam enquanto gira). */
const Rolando: React.FC<{ t: number; at: number; n: number; x: number; y: number; s?: number; de?: number; cor?: "branco" | "verde" | "vermelho" }> = ({ t, at, n, x, y, s = 1, de = -500, cor = "branco" }) => {
  const k = prog(t, at, 0.75);
  if (t < at) return null;
  const parado = k >= 1;
  const face = parado ? n : 1 + (Math.floor(t * 12) % 6);
  return <g transform={`translate(${x + de * (1 - k)} ${y - 170 * Math.abs(Math.sin(k * Math.PI * 2)) * (1 - k)})`}><Dado n={face} s={s} rot={parado ? 0 : -540 * (1 - k) * Math.sign(-de)} cor={parado ? cor : "branco"} /></g>;
};
/** Folha de calendário com o nome do mês e a barra de resultado. */
const Folha: React.FC<{ rot: string; alt: number; cor: "verde" | "vermelho" | "neutro" }> = ({ rot, alt, cor }) => (
  <g>
    <rect x={-150} y={-190} width={300} height={380} rx={22} fill="#F4F4F2" stroke={INK} strokeWidth={10} />
    <path d="M-150 -168 a22 22 0 0 1 22 -22 h256 a22 22 0 0 1 22 22 v62 h-300 Z" fill="#2C3E66" stroke={INK} strokeWidth={10} />
    <text y={-126} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={46} fill="#fff">{rot}</text>
    <line x1={-110} y1={150} x2={110} y2={150} stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <rect x={-56} y={146 - alt} width={112} height={alt} fill={cor === "verde" ? A.hex : cor === "vermelho" ? DS.cor.alerta.fundo : "#8FA7B8"} stroke={INK} strokeWidth={8} />
  </g>
);
const Anuncio: React.FC = () => <g><rect x={-90} y={-70} width={180} height={140} rx={12} fill="#F4F4F2" stroke={INK} strokeWidth={8} /><rect x={-72} y={-52} width={144} height={68} fill="#8FA7B8" stroke={INK} strokeWidth={5} /><path d="M-30 16 v-32 l30 -26 l30 26 v32 Z" fill="#D7883A" stroke={INK} strokeWidth={5} /><line x1={-66} y1={42} x2={46} y2={42} stroke="#7A8494" strokeWidth={11} strokeLinecap="round" /></g>;
const RelogioC: React.FC<{ t: number }> = ({ t }) => <g><circle r={74} fill="#F4F4F2" stroke={INK} strokeWidth={9} /><line x2={0} y2={-48} transform={`rotate(${t * 220})`} stroke={INK} strokeWidth={9} strokeLinecap="round" /><line x2={0} y2={-32} transform={`rotate(${t * 40 + 60})`} stroke={INK} strokeWidth={11} strokeLinecap="round" /></g>;
/** Foto de perfil: moldura redonda com o próprio corretor, sem rosto real. */
const Perfil: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`}><circle r={78} fill="#D9A27B" stroke={INK} strokeWidth={9} /><clipPath id="pf"><circle r={73} /></clipPath><g clipPath="url(#pf)"><rect x={-80} y={-80} width={160} height={160} fill="#8FA7B8" /><path d="M-58 90 q0 -62 58 -62 q58 0 58 62 Z" fill="#2C3E66" /><path d="M-9 30 h18 l-9 44 Z" fill={A.hex} /><circle cy={-12} r={34} fill="#E8B48C" /><path d="M-36 -18 q4 -40 38 -38 q34 0 34 36 q-18 -16 -38 -14 q-20 0 -34 16 Z" fill="#2A1C14" /></g></g>;
/** Quadro de três meses com três linhas (números de exemplo). */
const Quadro: React.FC<{ t: number; ats: number[] }> = ({ t, ats }) => (
  <g>
    <rect x={-400} y={-215} width={800} height={430} rx={22} fill="#F4F4F2" stroke={INK} strokeWidth={10} />
    <path d="M-400 -193 a22 22 0 0 1 22 -22 h756 a22 22 0 0 1 22 22 v64 h-800 Z" fill="#2C3E66" stroke={INK} strokeWidth={10} />
    {["OUT", "NOV", "DEZ"].map((m, i) => <text key={m} x={70 + i * 130} y={-152} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={42} fill="#fff">{m}</text>)}
    {([["CONTATOS", [31, 18, 27]], ["VISITAS", [9, 4, 8]], ["PROPOSTAS", [2, 0, 2]]] as const).map(([k, v], i) => {
      const p = pop(t, ats[i]);
      if (p <= 0.01) return null;
      const y = -52 + i * 104;
      return (
        <g key={k} opacity={Math.min(1, p * 3)}>
          {i > 0 ? <line x1={-370} y1={y - 66} x2={370} y2={y - 66} stroke="#B8BDC6" strokeWidth={4} /> : null}
          <text x={-366} y={y} fontFamily={F.sans} fontWeight={800} fontSize={44} fill={INK}>{k}</text>
          {v.map((n, j) => <text key={j} x={70 + j * 130} y={y} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={52} fill={INK}>{n}</text>)}
        </g>
      );
    })}
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_melhor - 1.35;
  const t3 = c.t_seis - 1.8;
  const t4 = c.p_pessimo - 1.0;
  const t5 = c.p_anuncio - 0.75;
  const t6 = c.p_melhora - 0.85;
  const t7 = c.v_mistura - 0.6;
  const t8 = c.a_tres - 1.3;
  const t9 = c.a_contatos - 0.75;
  const t10 = c.a_uma - 0.5;
  const t11 = c.d_separa - 0.55;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 saiu um", a: 0, b: t2, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.h_dado, c.h_um], punch: [{ at: c.h_um, s: 1.08 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Rolando t={t} at={c.h_um - 0.85} n={1} x={540} y={670} s={1.55} de={-420} cor="vermelho" />
          {t < c.h_um - 0.85 ? <g transform="translate(120 670)"><Dado n={5} s={1.2} rot={t * 40} /></g> : null}
          <Personagem t={t} x={540} y={FLOOR} s={0.78} v={VIS.A} acentos={ac} humor={t > c.h_um ? "triste" : "feliz"} braco={gesto(t, -0.1, 10, 140)} />
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.h_um} x={540} y={1470} texto="O PIOR RESULTADO" cor="red" size={50} />,
      selo: (t) => <Selo t={t} at={0.02} texto="JOGUE UM DADO" />,
    },
    {
      id: "2 sem fazer nada", a: t2, b: t3, clima: "evento", vin: 0.8, push: 0.014, hits: [c.h_melhor, c.h_nada], punch: [{ at: c.h_nada, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <g transform="translate(270 670)" opacity={0.6}><Dado n={1} s={0.95} cor="vermelho" /></g>
          <Rolando t={t} at={c.h_melhor - 0.95} n={4} x={640} y={670} s={1.5} de={-300} cor="verde" />
          <Personagem t={t} x={540} y={FLOOR} s={0.78} v={VIS.A} acentos={ac} humor={t > c.h_melhor - 0.2 ? "feliz" : "neutro"} braco={gesto(t, c.h_nada - 0.4, 10, 70)} bracoE={-gesto(t, c.h_nada - 0.4, 10, 70)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.h_nada - 0.1} x={540} y={1470} texto="SEM FAZER NADA" cor="green" size={58} rot={-3} />,
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="A PRÓXIMA JOGADA" cor="green" />,
    },
    {
      id: "3 cinco de seis", a: t3, b: t4, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.t_seis, c.t_cinco, c.t_melhorar], punch: [{ at: c.t_cinco, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          {[1, 2, 3, 4, 5, 6].map((n, i) => <Pop key={n} t={t} at={t3 + 0.1 + i * 0.09} x={290 + (i % 3) * 250} y={550 + Math.floor(i / 3) * 235}><Dado n={n} s={0.95} cor={n === 1 ? (t > c.t_seis - 0.1 ? "vermelho" : "branco") : t > c.t_cinco - 0.25 + i * 0.07 ? "verde" : "branco"} /></Pop>)}
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.A} acentos={ac} humor="neutro" braco={gesto(t, c.t_cinco - 0.3, 10, 150)} />
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.t_cinco - 0.05} x={540} y={1470} texto="5 DE 6 SÃO MAIORES" cor="green" size={50} />,
      selo: (t) => <Selo t={t} at={t3 + 0.05} texto="A CONTA" cor="green" />,
    },
    {
      id: "4 mês péssimo", a: t4, b: t5, clima: "tensao", vin: 0.84, push: 0.014, hits: [c.p_pessimo], punch: [{ at: c.p_pessimo, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={800} p={0.8} />
          <Pop t={t} at={t4} x={540} y={670}><g transform="scale(1.15)"><Folha rot="NOVEMBRO" alt={34 + 90 * (1 - prog(t, c.p_pessimo - 0.35, 0.35))} cor="vermelho" /></g></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.78} v={VIS.A} acentos={ac} humor="triste" />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.p_pessimo - 0.1} x={540} y={1470} texto="MÊS PÉSSIMO" cor="red" size={62} rot={-4} />,
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NAS VENDAS" cor="red" />,
    },
    {
      id: "5 troca tudo", a: t5, b: t6, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.p_anuncio, c.p_horario, c.p_foto], punch: [{ at: c.p_horario, s: 1.03 }, { at: c.p_foto, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Pop t={t} at={c.p_anuncio - 0.15} x={250} y={620} rot={-5}><Anuncio /></Pop>
          <Pop t={t} at={c.p_horario - 0.15} x={540} y={620}><RelogioC t={t} /></Pop>
          <Pop t={t} at={c.p_foto - 0.15} x={830} y={620} rot={5}><Perfil /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.8} v={VIS.A} acentos={ac} humor="espanto" braco={t > c.p_foto - 0.2 ? 120 : 60} bracoE={t > c.p_anuncio - 0.2 ? -120 : -10} />
        </>
      ),
      html: (t) => (<><Etiqueta t={t} at={c.p_anuncio - 0.05} x={250} y={770} texto="ANÚNCIO" cor="white" size={38} /><Etiqueta t={t} at={c.p_horario - 0.05} x={540} y={770} texto="HORÁRIO" cor="white" size={38} /><Etiqueta t={t} at={c.p_foto - 0.05} x={830} y={770} texto="FOTO" cor="white" size={38} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="VOCÊ TROCA TUDO" cor="red" />,
    },
    {
      id: "6 o crédito", a: t6, b: t7, clima: "evento", vin: 0.8, push: 0.014, hits: [c.p_melhora, c.p_credito], punch: [{ at: c.p_credito, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Pop t={t} at={t6} x={320} y={670}><g transform="scale(1.05)"><Folha rot="DEZEMBRO" alt={34 + 150 * prog(t, c.p_melhora - 0.3, 0.5)} cor="verde" /></g></Pop>
          <Pop t={t} at={c.p_credito - 0.2} x={760} y={660}><Perfil s={1.9} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.78} v={VIS.A} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.p_credito - 0.3, 10, 150)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.p_credito + 0.35} x={540} y={1470} texto="FOI A FOTO?" cor="red" size={64} rot={-4} />,
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="O MÊS SEGUINTE" cor="green" />,
    },
    {
      id: "7 trabalho e sorte", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.012, hits: [c.v_mistura, c.v_sorte, c.v_pouco], punch: [{ at: c.v_sorte, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Pop t={t} at={t7} x={540} y={690}><Folha rot="UM MÊS" alt={150} cor="neutro" /></Pop>
          <Pop t={t} at={c.v_sorte - 0.15} x={860} y={690}><Dado n={5} s={0.72} rot={8} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.A} acentos={ac} humor="neutro" braco={gesto(t, c.v_sorte - 0.3, 10, 100)} bracoE={-gesto(t, c.v_mistura - 0.2, 10, 100)} />
        </>
      ),
      html: (t) => (<><Etiqueta t={t} at={c.v_mistura} x={228} y={690} texto="TRABALHO" cor="green" size={40} /><Etiqueta t={t} at={c.v_sorte - 0.05} x={860} y={820} texto="SORTE" cor="white" size={40} /><Etiqueta t={t} at={c.v_pouco - 0.15} x={540} y={1470} texto="SOZINHO, ENSINA POUCO" cor="red" size={46} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="A VIRADA" cor="green" />,
    },
    {
      id: "8 três meses", a: t8, b: t9, clima: "explicacao", vin: 0.78, push: 0.012, hits: [c.a_tres], punch: [{ at: c.a_tres, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          {([["OUTUBRO", 130, "neutro"], ["NOVEMBRO", 34, "vermelho"], ["DEZEMBRO", 180, "verde"]] as const).map(([r, a, k], i) => <Pop key={r} t={t} at={t8 + 0.1 + i * 0.22} x={235 + i * 305} y={670}><g transform="scale(0.9)"><Folha rot={r} alt={a} cor={k} /></g></Pop>)}
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.A} acentos={ac} humor="neutro" braco={gesto(t, c.a_tres - 0.3, 10, 150)} />
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.a_tres - 0.1} x={540} y={1470} texto="OLHE 3 MESES" cor="green" size={52} />,
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "9 o quadro", a: t9, b: t10, clima: "explicacao", vin: 0.78, push: 0.008, hits: [c.a_contatos, c.a_visitas, c.a_propostas],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <Pop t={t} at={t9 + 0.02} x={540} y={680}><Quadro t={t} ats={[c.a_contatos - 0.1, c.a_visitas - 0.1, c.a_propostas - 0.1]} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, t9 + 0.1, 10, 150)} />
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.a_propostas - 0.1} x={540} y={1470} texto="NÚMEROS DE EXEMPLO" cor="dark" size={36} />,
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "10 uma por vez", a: t10, b: t11, clima: "explicacao", vin: 0.78, push: 0.012, hits: [c.a_uma], punch: [{ at: c.a_uma, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          <g opacity={0.35}><g transform="translate(540 620)"><RelogioC t={0.4} /></g><g transform="translate(830 620)"><Perfil /></g></g>
          <Pop t={t} at={t10} x={250} y={620}><g transform="scale(1.25)"><Anuncio /></g></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.76} v={VIS.A} acentos={ac} humor="feliz" bracoE={-gesto(t, t10 + 0.05, 10, 130)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.a_uma - 0.1} x={540} y={1470} texto="UMA DE CADA VEZ" cor="green" size={58} rot={-3} />,
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "11 separa", a: t11, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_funciona, c.d_dado], punch: [{ at: c.d_funciona, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.9} />
          <Pop t={t} at={c.d_funciona - 0.4} x={300} y={610}><g transform="scale(1.35)"><Anuncio /></g></Pop>
          <Pop t={t} at={c.d_dado - 0.2} x={780} y={610}><Dado n={6} s={0.95} rot={6} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.78} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.d_dado - 0.3, 10, 110)} bracoE={-gesto(t, c.d_funciona - 0.4, 10, 110)} />
        </>
      ),
      html: (t) => (<><Etiqueta t={t} at={c.d_funciona - 0.1} x={300} y={790} texto="FUNCIONA" cor="green" size={46} /><Etiqueta t={t} at={c.d_dado - 0.1} x={780} y={790} texto="SÓ O DADO" cor="dark" size={46} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="O RESULTADO" cor="green" />,
      flash: c.d_funciona,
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
