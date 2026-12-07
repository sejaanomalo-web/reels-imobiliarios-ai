import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A } from "../../NOV26/kit";
import {
  Chamada, Comodo, Contorno, Cota, CotaV, Elevacao, Porta, Prancha, Rota, SeloPlanta, TituloFolha,
  clamp01, ease, mergulho, prog,
} from "../../../estilos/planta";

/**
 * ATIVO-D1220-08 — "A parede da sala" (grade 20/12/2026 · 08h · E SE…? · Planta técnica v2).
 * Folha 1: o apartamento em planta; a parede entre a sala e a cozinha fica vermelha ("derrubar?") → em condomínio,
 * a marreta é riscada e nasce o PLANO DE REFORMA (mergulho) → Folha 2: o plano assinado (engenheiro ou arquiteto),
 * entregue ao síndico, antes da obra → virada: corte do prédio, a parede segura os andares de cima → Folha 3: antes da
 * proposta (profissional, aval, síndico) e a cota COMPRA → MUDANÇA sem surpresa. Apartamento ilustrativo.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const TELA = { x: 120, y: 120, w: 840, h: 640 };
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const W: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number }> = ({ x, y, texto, p, cor = C.muted, size = 26 }) => (
  <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.12em" opacity={fade(p)}>{texto}</text>
);

/* ------------------------------------------------ 1 · o apartamento e a parede ------------------------------------------------ */
export const Apto: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.n_norma - 0.8, 0.6, ease.linear);
  if (mg >= 1) return null;
  const PLANO = { x: 250, y: 600, w: 580, h: 110 };
  const m = mergulho(mg, PLANO, TELA);
  const casa = prog(t, -0.1, 0.9, ease.out);
  const der = prog(t, c.h_derrubar - 0.2, 0.4);
  const par = prog(t, c.h_parede - 0.25, 0.5);
  const pulso = der > 0.5 ? 0.6 + 0.4 * Math.sin(t * 7) : 0;
  const cond = prog(t, c.p_condominio - 0.25, 0.5);
  const marreta = prog(t, c.p_marreta - 0.2, 0.4);
  const risca = prog(t, c.p_marreta + 0.25, 0.3);
  const plano = prog(t, c.p_plano - 0.2, 0.5, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.06, y: -8 }, { t: c.h_derrubar, s: 1.0, e: ease.out }, { t: c.h_parede, s: 1.04, x: 10, y: -6, e: ease.inOut }, { t: c.p_condominio, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <Contorno {...TELA} p={casa} />
              <Rot x={540} y={168} texto="APARTAMENTO · PLANTA ILUSTRATIVA" p={prog(t, 0.2, 0.5)} size={24} />
              <Comodo x={170} y={200} w={410} h={330} p={casa} titulo="SALA" titleSize={34} />
              <Comodo x={620} y={200} w={290} h={150} p={prog(t, 0.1, 0.8, ease.out)} titulo="COZINHA" titleSize={26} />
              <Comodo x={620} y={380} w={290} h={150} p={prog(t, 0.2, 0.8, ease.out)} titulo="QUARTO" titleSize={26} />
              <Porta x={300} y={530} r={56} p={casa} />
              {/* a parede entre a sala e a cozinha */}
              <rect x={588} y={200} width={24} height={330} fill={der > 0.5 ? "rgba(255,107,94,0.25)" : "rgba(244,245,247,0.18)"} stroke={der > 0.5 ? C.warn : C.text} strokeWidth={3} opacity={casa} />
              {pulso > 0 ? <rect x={584} y={196} width={32} height={338} fill="none" stroke={C.warn} strokeWidth={10} opacity={0.35 * pulso} style={{ filter: "blur(8px)" }} /> : null}
              <g opacity={fade(der) * (1 - risca * 0.4)} stroke={C.warn} strokeWidth={4} strokeLinecap="round" strokeDasharray="12 10">
                <line x1={560} y1={240} x2={640} y2={320} /><line x1={640} y1={240} x2={560} y2={320} />
              </g>
              <Chamada x={600} y={430} bx={250} by={590} bw={580} texto="DERRUBAR A PAREDE?" p={par * (1 - cond)} tone="warn" />
              {/* em condomínio: a marreta não vem primeiro */}
              <Rot x={540} y={630} texto="MARRETA" p={marreta * (1 - plano)} cor={C.warn} size={40} />
              <line x1={400} y1={618} x2={400 + 280 * risca} y2={618} stroke={C.warn} strokeWidth={5} strokeLinecap="round" opacity={fade(marreta) * (1 - plano)} />
              <Rot x={540} y={790} texto="CONDOMÍNIO · REGRAS DO PRÉDIO" p={cond} size={22} />
            </g>
            <g opacity={plano}>
              <Comodo {...PLANO} p={plano} titulo="PLANO DE REFORMA" titleSize={34} acende={Math.max(plano * 0.55, mg * 0.6)} />
            </g>
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.3, 0.4) * (1 - prog(t, c.p_condominio - 0.4, 0.2))} size={58}>DERRUBAR A <W>PAREDE?</W></TituloFolha>
      <TituloFolha p={prog(t, c.p_condominio - 0.2, 0.35) * (1 - prog(t, c.p_plano - 0.4, 0.2))} size={56}>EM CONDOMÍNIO, <W>NÃO É A MARRETA</W></TituloFolha>
      <TituloFolha p={prog(t, c.p_plano - 0.2, 0.35) * (1 - prog(t, c.n_norma - 0.6, 0.2))} size={58}>PRIMEIRO, <G>O PLANO</G></TituloFolha>
      <SeloPlanta texto="APARTAMENTO ILUSTRATIVO" p={prog(t, 0.4, 0.4) * (1 - prog(t, c.n_norma - 0.8, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · o plano e a parede que segura ------------------------------------------------ */
export const Norma: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.n_norma - 0.25;
  if (t < ini - 0.05 || t > c.a_reforma + 0.3) return null;
  const sai = prog(t, c.a_reforma - 0.35, 0.5);
  const troca = prog(t, c.v_parede - 0.45, 0.5, ease.inOut);
  const ass = prog(t, c.n_assinado - 0.2, 0.5, ease.out);
  const eng = prog(t, c.n_engenheiro - 0.2, 0.5, ease.out);
  const arq = prog(t, c.n_arquiteto - 0.2, 0.5, ease.out);
  const sin = prog(t, c.n_sindico - 0.2, 0.5, ease.out);
  const obra = prog(t, c.n_obra - 0.2, 0.5);
  const pr = prog(t, c.v_parede - 0.2, 1.2, ease.out);
  const seg = prog(t, c.v_segurando - 0.2, 0.5);
  const inteiro = prog(t, c.v_inteiro - 0.25, 0.5);
  const pulso = seg > 0.5 ? 0.6 + 0.4 * Math.sin(t * 7) : 0;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.35), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.n_sindico, s: 1.02, y: -6, e: ease.out }, { t: c.v_parede, s: 1.0, e: ease.inOut }, { t: c.v_inteiro, s: 1.05, y: -10, e: ease.out }]}>
        <Prancha top={TOP} h={900}>
          <g opacity={1 - troca}>
            <Contorno {...TELA} p={prog(t, ini, 0.6, ease.out)} />
            <Rot x={540} y={168} texto="PLANO DE REFORMA · NORMA" p={prog(t, ini + 0.2, 0.5)} />
            <Comodo x={170} y={200} w={740} h={110} p={ass} titulo="ASSINADO POR" titleSize={30} acende={ass * 0.3} />
            <Rota id="n1" d="M350 310 L350 340" p={eng} tom="accent" tracejado />
            <Rota id="n2" d="M730 310 L730 340" p={arq} tom="accent" tracejado />
            <Comodo x={170} y={340} w={360} h={110} p={eng} titulo="ENGENHEIRO" titleSize={26} acende={eng * 0.4} />
            <Rot x={540} y={405} texto="OU" p={arq} size={24} />
            <Comodo x={550} y={340} w={360} h={110} p={arq} titulo="ARQUITETO" titleSize={26} acende={arq * 0.4} />
            <Rota id="n3" d="M540 450 L540 490" p={sin} tom="accent" tracejado />
            <Comodo x={250} y={490} w={580} h={110} p={sin} titulo="ENTREGUE AO SÍNDICO" titleSize={28} acende={sin * 0.5} />
            <Cota x1={170} x2={910} y={680} texto="PLANO  →  OBRA" p={obra} cor={A.hex} />
            <Rot x={540} y={735} texto="ANTES DE QUALQUER MARRETADA" p={obra} size={22} />
          </g>
          <g opacity={troca}>
            <Rot x={540} y={130} texto="CORTE DO PRÉDIO · ILUSTRATIVO" p={troca} size={22} />
            <Elevacao x={330} chao={760} w={420} andares={8} alt={74} p={pr} />
            <CotaV x={800} y1={760} y2={760 - 8 * 74} texto="" p={inteiro} cor={C.warn} />
            <Rot x={900} y={420} texto="8 ANDARES" p={inteiro} cor={C.warn} size={22} />
            {/* a parede do apartamento no corte, segurando o peso de cima */}
            <rect x={528} y={760 - 74 * 2} width={24} height={74} fill="rgba(255,107,94,0.35)" stroke={C.warn} strokeWidth={3} opacity={fade(pr * 3)} />
            {pulso > 0 ? <rect x={522} y={760 - 74 * 2 - 6} width={36} height={86} fill="none" stroke={C.warn} strokeWidth={10} opacity={0.4 * pulso} style={{ filter: "blur(8px)" }} /> : null}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const q = clamp01(seg * 7 - i);
              const y0 = 760 - 74 * (8 - i) + 20;
              return <line key={i} x1={540} y1={y0} x2={540} y2={y0 + 40 * q} stroke={C.warn} strokeWidth={4} strokeLinecap="round" opacity={fade(q) * 0.9} />;
            })}
            <Chamada x={540} y={650} bx={60} by={790} bw={480} texto="PAREDE ESTRUTURAL?" p={seg} tone="warn" />
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.n_sindico - 0.5, 0.2))} size={56}>UM PLANO <G>ASSINADO</G></TituloFolha>
      <TituloFolha p={prog(t, c.n_sindico - 0.3, 0.35) * (1 - prog(t, c.v_parede - 0.5, 0.2))} size={56}>ENTREGUE <G>ANTES DA OBRA</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_parede - 0.3, 0.35)} size={54}>ESSA PAREDE PODE <W>SEGURAR O PRÉDIO</W></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 3 · antes da proposta ------------------------------------------------ */
export const Antes: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_reforma - 0.25;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const ref = prog(t, c.a_reforma - 0.2, 0.5, ease.out);
  const prop = prog(t, c.a_proposta - 0.2, 0.5, ease.out);
  const prof = prog(t, c.a_profissional - 0.2, 0.5, ease.out);
  const aval = prog(t, c.a_aval - 0.2, 0.5, ease.out);
  const sin = prog(t, c.a_sindico - 0.2, 0.5, ease.out);
  const exige = prog(t, c.a_exige - 0.2, 0.4);
  const comb = prog(t, c.d_combinada - 0.2, 0.6);
  const surp = prog(t, c.d_surpresa - 0.2, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.35), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_profissional, s: 1.02, y: -6, e: ease.out }, { t: c.d_combinada, s: 1.05, y: -14, e: ease.out }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={prog(t, ini, 0.6, ease.out)} />
          <Rot x={540} y={168} texto="ANTES DA PROPOSTA · CHECKLIST" p={prog(t, ini + 0.2, 0.5)} />
          <Comodo x={170} y={195} w={740} h={100} p={ref} titulo="CLIENTE FALA EM REFORMA" titleSize={26} />
          <Rota id="a1" d="M540 295 L540 325" p={prop} tom="accent" tracejado />
          <Comodo x={170} y={325} w={740} h={100} p={prop} titulo="AVISE ANTES DA PROPOSTA" titleSize={28} acende={prop * 0.55} />
          <Rota id="a2" d="M350 425 L350 455" p={prof} tom="accent" tracejado />
          <Rota id="a3" d="M730 425 L730 455" p={aval} tom="accent" tracejado />
          <Comodo x={170} y={455} w={360} h={110} p={prof} titulo="PROFISSIONAL" titleSize={26} acende={prof * 0.4} />
          <Comodo x={550} y={455} w={360} h={110} p={aval} titulo="AVAL DO PRÉDIO" titleSize={26} acende={aval * 0.4} />
          <Rota id="a4" d="M540 565 L540 595" p={sin} tom="accent" tracejado />
          <Comodo x={170} y={595} w={740} h={100} p={sin} titulo="SÍNDICO: O QUE O PRÉDIO EXIGE?" titleSize={26} acende={exige * 0.5} />
          <Cota x1={170} x2={910} y={760} texto="COMPRA  →  MUDANÇA" p={comb} cor={A.hex} />
          <Rot x={540} y={815} texto="SEM SURPRESA" p={surp} cor={A.hex} size={30} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.a_sindico - 0.5, 0.2))} size={56}>AVISE <G>ANTES DA PROPOSTA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_sindico - 0.3, 0.35) * (1 - prog(t, c.d_combinada - 0.5, 0.2))} size={56}>PERGUNTE AO <G>SÍNDICO</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_combinada - 0.3, 0.35)} size={54}>COMBINADO ANTES, <G>SEM SURPRESA</G></TituloFolha>
    </div>
  );
};
