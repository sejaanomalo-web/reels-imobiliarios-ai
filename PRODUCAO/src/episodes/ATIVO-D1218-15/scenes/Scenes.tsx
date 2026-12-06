import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A } from "../../NOV26/kit";
import {
  Chamada, Comodo, Contorno, Cota, Porta, Prancha, Rota, SeloPlanta, TituloFolha,
  clamp01, ease, mergulho, prog,
} from "../../../estilos/planta";

/**
 * ATIVO-D1218-15 — "Do que você vai sentir falta?" (grade 18/12/2026 · 15h · IDEIA QUE MUDA O JOGO · Planta técnica v2).
 * Folha 1: a casa em planta; a pergunta ao proprietário → a metragem apaga; o sol entra na cozinha de manhã e a rua
 * silenciosa à noite acendem → nada disso aparece na foto, só quem morou sabe → o que a planta não mostra (mergulho na
 * cozinha) → Folha 2: o anúncio com a resposta dele na primeira linha e a rota da visita até a cozinha → o cliente quer
 * o que o dono não queria deixar. Planta e respostas ilustrativas.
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
/** Sol: círculo + raios em linha fina. */
const Sol: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => (
  <g opacity={fade(p)} transform={`translate(${x} ${y}) scale(${0.7 + 0.3 * clamp01(p)})`}>
    <circle r={26} fill="none" stroke={A.hex} strokeWidth={3} />
    {Array.from({ length: 8 }).map((_, i) => { const a = (i * Math.PI) / 4; return <line key={i} x1={Math.cos(a) * 36} y1={Math.sin(a) * 36} x2={Math.cos(a) * 50} y2={Math.sin(a) * 50} stroke={A.hex} strokeWidth={3} strokeLinecap="round" />; })}
  </g>
);
/** Lua em linha fina. */
const Lua: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => (
  <g opacity={fade(p)} transform={`translate(${x} ${y})`}>
    <path d="M10 -28 A30 30 0 1 0 10 28 A22 22 0 1 1 10 -28 Z" fill="none" stroke={A.hex} strokeWidth={3} />
  </g>
);

/* ------------------------------------------------ 1 · a casa vivida ------------------------------------------------ */
export const Casa: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_resposta - 0.8, 0.6, ease.linear);
  if (mg >= 1) return null;
  const COZ = { x: 170, y: 200, w: 340, h: 220 };
  const m = mergulho(mg, COZ, TELA);
  const casa = prog(t, c.h_proprietario - 0.3, 0.9, ease.out);
  const met = prog(t, c.m_metragem - 0.2, 0.4);
  const metApaga = prog(t, c.m_sol - 0.4, 0.5);
  const sol = prog(t, c.m_sol - 0.2, 0.5, ease.out);
  const rua = prog(t, c.m_silenciosa - 0.2, 0.5, ease.out);
  const foto = prog(t, c.f_foto - 0.2, 0.4) * (1 - prog(t, c.f_morou - 0.2, 0.3));
  const morou = prog(t, c.f_morou - 0.1, 0.4);
  const virada = prog(t, c.v_conhece - 0.2, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.05, y: -8 }, { t: c.h_casa, s: 1.0, e: ease.out }, { t: c.m_sol, s: 1.03, y: -6, e: ease.inOut }, { t: c.v_planta, s: 1.05, y: -10, e: ease.out }]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <Contorno {...TELA} p={prog(t, -0.1, 0.9, ease.out)} />
              <Rot x={540} y={168} texto="CASA · PLANTA ILUSTRATIVA" p={prog(t, 0.2, 0.5) * (1 - sol)} />
              <Comodo x={530} y={200} w={380} h={220} p={casa} titulo="SALA" titleSize={28} />
              <Comodo x={170} y={440} w={340} h={180} p={prog(t, c.h_proprietario, 0.8, ease.out)} titulo="QUARTO" titleSize={28} />
              <Comodo x={530} y={440} w={380} h={180} p={prog(t, c.h_proprietario + 0.15, 0.8, ease.out)} titulo="VARANDA" titleSize={28} acende={rua * 0.35} />
              <Porta x={600} y={620} r={60} p={casa} />
              {/* a rua, embaixo da casa */}
              <line x1={150} x2={930} y1={690} y2={690} stroke={rua > 0.5 ? A.hex : "rgba(244,244,242,0.45)"} strokeWidth={3} strokeDasharray="14 12" opacity={fade(casa)} />
              <Rot x={540} y={728} texto={rua > 0.5 ? "RUA SILENCIOSA À NOITE" : "RUA"} p={casa} cor={rua > 0.5 ? A.hex : C.muted} size={24} />
              <Lua x={860} y={700} p={rua} />
              {/* a metragem que ele não vai citar */}
              <Cota x1={170} x2={910} y={660} texto="120 M²" p={met * (1 - metApaga * 0.75)} cor={C.muted} />
              {met > 0.5 && metApaga > 0 ? <line x1={480} x2={600} y1={652} y2={652} stroke={C.warn} strokeWidth={4} opacity={metApaga * (1 - morou)} /> : null}
              {/* o sol na cozinha */}
              <Rota id="sol" d="M130 170 L300 320" p={sol} tom="accent" tracejado />
              <Rota id="sol2" d="M130 230 L260 380" p={sol} tom="accent" tracejado />
              <Sol x={110} y={150} p={sol} />
              <Chamada x={340} y={310} bx={560} by={120} bw={330} texto="SOL DE MANHÃ" p={sol * (1 - prog(t, c.f_foto - 0.3, 0.3))} tone="accent" />
              {/* a foto: só o que se mede */}
              <rect x={540} y={210} width={360} height={200} fill="none" stroke={C.warn} strokeWidth={4} strokeDasharray="10 8" opacity={foto} />
              <Rot x={720} y={318} texto="NA FOTO: NÃO APARECE" p={foto} cor={C.warn} size={24} />
              <Chamada x={340} y={310} bx={560} by={120} bw={330} texto="SÓ QUEM MOROU" p={morou * (1 - virada)} tone="accent" />
            </g>
            <Comodo {...COZ} p={prog(t, c.h_proprietario - 0.2, 0.8, ease.out)} titulo="COZINHA" titleSize={30} acende={Math.max(sol * 0.45, mg * 0.6)} />
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.3, 0.4) * (1 - prog(t, c.m_metragem - 0.5, 0.2))} size={54}>DO QUE VAI <G>SENTIR FALTA?</G></TituloFolha>
      <TituloFolha p={prog(t, c.m_metragem - 0.3, 0.35) * (1 - prog(t, c.f_foto - 0.5, 0.2))} size={56}>NÃO É <W>A METRAGEM</W></TituloFolha>
      <TituloFolha p={prog(t, c.f_foto - 0.3, 0.35) * (1 - prog(t, c.v_conhece - 0.5, 0.2))} size={56}>NÃO SAI <W>NA FOTO</W></TituloFolha>
      <TituloFolha p={prog(t, c.v_conhece - 0.3, 0.35) * (1 - prog(t, c.a_resposta - 0.8, 0.2))} size={52}>O QUE A PLANTA <G>NÃO MOSTRA</G></TituloFolha>
      <SeloPlanta texto="PLANTA ILUSTRATIVA" p={prog(t, c.h_casa - 0.1, 0.4) * (1 - prog(t, c.a_resposta - 0.8, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · o anúncio e a visita ------------------------------------------------ */
export const Anuncio: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_resposta - 0.25;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const l1 = prog(t, c.a_primeira - 0.2, 0.5, ease.out);
  const vis = prog(t, c.a_visita - 0.2, 1.0, ease.inOut);
  const lugar = prog(t, c.a_lugar - 0.1, 0.4);
  const fim = prog(t, c.d_querer - 0.2, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.35), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_visita, s: 1.03, y: -8, e: ease.out }, { t: c.d_deixar, s: 1.06, y: -14, e: ease.out }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={prog(t, ini, 0.6, ease.out)} />
          <Rot x={540} y={168} texto="O ANÚNCIO · A VISITA" p={prog(t, ini + 0.2, 0.5)} />
          {/* o anúncio */}
          <Comodo x={170} y={210} w={340} h={440} p={prog(t, ini + 0.1, 0.5, ease.out)} titulo="ANÚNCIO" titleSize={28} acende={fim * 0.3} />
          <rect x={196} y={236} width={288} height={70} rx={6} fill={A.hex} opacity={0.16 * l1} />
          <line x1={200} x2={200 + 280 * l1} y1={271} y2={271} stroke={A.hex} strokeWidth={6} strokeLinecap="round" />
          <Rot x={340} y={342} texto="1ª LINHA: A RESPOSTA" p={l1} cor={A.hex} size={22} />
          {[0, 1, 2].map((i) => <line key={i} x1={200} x2={470 - (i === 2 ? 90 : 0)} y1={460 + i * 50} y2={460 + i * 50} stroke="rgba(244,244,242,0.35)" strokeWidth={4} opacity={fade(prog(t, ini + 0.3, 0.4))} />)}
          {/* a casa em miniatura e a rota da visita */}
          <Comodo x={560} y={210} w={170} h={160} p={prog(t, ini + 0.2, 0.5, ease.out)} titulo="COZINHA" titleSize={22} acende={lugar * 0.6} />
          <Comodo x={740} y={210} w={170} h={160} p={prog(t, ini + 0.25, 0.5, ease.out)} titulo="SALA" titleSize={22} />
          <Comodo x={560} y={380} w={350} h={160} p={prog(t, ini + 0.3, 0.5, ease.out)} titulo="ENTRADA" titleSize={22} />
          <Rota id="visita" d="M735 520 L735 440 L825 440 L825 300 L650 300" p={vis} tom="accent" tracejado />
          <Chamada x={645} y={290} bx={580} by={560} bw={320} texto="ESSE LUGAR" p={lugar} tone="accent" />
          <Cota x1={560} x2={910} y={735} texto="NA VISITA" p={prog(t, c.a_visita - 0.1, 0.4)} cor={A.hex} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.d_querer - 0.5, 0.2))} size={56}>USE <G>A RESPOSTA</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_querer - 0.3, 0.35)} size={50}>O CLIENTE <G>COMEÇA A QUERER</G></TituloFolha>
    </div>
  );
};
