import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A } from "../../NOV26/kit";
import {
  Chamada, Comodo, Contorno, Cota, Prancha, Rota, SeloPlanta, TituloFolha,
  clamp01, ease, mergulho, mix, prog,
} from "../../../estilos/planta";

/**
 * ATIVO-D1217-15 — "O sofá cabe?" (grade 17/12/2026 · 15h · IDEIA QUE MUDA O JOGO · Planta técnica v2).
 * Folha 1: a sala em planta; o sofá do cliente entra em linha branca com a pergunta CABE?; a cota da parede é "?" e
 * ninguém sabe → o sofá some (a dúvida foi embora) → sala vazia × a sala com as coisas dele (sofá, mesa, estante) →
 * a cota do sofá acende: uma medida responde mais que um elogio → mergulho no sofá → Folha 2: as medidas pedidas antes
 * da visita (sofá, mesa, cama) e a trena na visita → o sofá cabe: o cliente já se vê morando ali. Medidas ilustrativas.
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

/* ------------------------------------------------ 1 · a sala ------------------------------------------------ */
export const Sala: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_medidas - 0.8, 0.6, ease.linear);
  if (mg >= 1) return null;
  const SOFA2 = { x: 230, y: 430, w: 420, h: 110 };
  const m = mergulho(mg, SOFA2, TELA);
  const entra = prog(t, c.h_sofa - 0.4, 0.8, ease.out);
  const foi = prog(t, c.u_duvida - 0.2, 0.6, ease.inOut);
  const coisas = (k: number) => prog(t, c.c_coisas - 0.3 + k * 0.25, 0.4, ease.out);
  const medida = prog(t, c.v_medida - 0.2, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.05, y: -8 }, { t: c.h_cabe, s: 1.0, e: ease.out }, { t: c.c_coisas, s: 1.03, y: -8, e: ease.inOut }, { t: c.v_elogio, s: 1.05, y: -12, e: ease.out }]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <Contorno {...TELA} p={prog(t, -0.1, 0.9, ease.out)} />
              <Rot x={540} y={168} texto="SALA · PLANTA ILUSTRATIVA" p={prog(t, 0.2, 0.5)} />
              <Contorno x={170} y={200} w={740} h={420} p={prog(t, 0.1, 0.8, ease.out)} />
              <Rota id="porta" d="M760 620 A90 90 0 0 0 850 530" p={prog(t, 0.5, 0.6)} tom="linha" tracejado />
              {/* o sofá do cliente, com a pergunta */}
              <g opacity={(1 - foi) * entra}>
                <Comodo x={mix(900, 330, entra)} y={250} w={460} h={120} p={entra} titulo="SOFÁ DO CLIENTE" titleSize={28} tone="linha" />
              </g>
              <Cota x1={170} x2={910} y={670} texto={medida > 0.5 ? "PAREDE: 3,20 M" : "PAREDE: ? M"} p={prog(t, c.h_cabe - 0.2, 0.4)} cor={medida > 0.5 ? A.hex : C.text} />
              <Chamada x={560} y={260} bx={330} by={420} bw={420} texto="CABE?" p={prog(t, c.h_cabe - 0.1, 0.35) * (1 - prog(t, c.u_sabia - 0.2, 0.3))} tone="linha" />
              <Chamada x={560} y={260} bx={300} by={420} bw={480} texto="NINGUÉM SABIA" p={prog(t, c.u_sabia - 0.1, 0.35) * (1 - prog(t, c.c_vazia - 0.4, 0.3))} tone="warn" />
              <Chamada x={540} y={400} bx={330} by={250} bw={420} texto="SALA VAZIA" p={prog(t, c.c_vazia - 0.2, 0.35) * (1 - coisas(0))} tone="linha" />
              {/* a sala com as coisas dele */}
              <Comodo x={230} y={230} w={300} h={90} p={coisas(0)} titulo="ESTANTE" titleSize={26} acende={coisas(0) * 0.25} />
              <Comodo x={700} y={230} w={170} h={170} p={coisas(1)} titulo="MESA" titleSize={26} acende={coisas(1) * 0.25} />
              <Cota x1={230} x2={650} y={580} texto="SOFÁ: 2,60 M" p={medida} cor={A.hex} />
            </g>
            <Comodo {...SOFA2} p={coisas(2)} titulo="SOFÁ" titleSize={30} acende={Math.max(medida * 0.45, mg * 0.6)} />
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.3, 0.4) * (1 - prog(t, c.u_sabia - 0.5, 0.2))} size={56}>O SOFÁ <G>CABE?</G></TituloFolha>
      <TituloFolha p={prog(t, c.u_sabia - 0.3, 0.35) * (1 - prog(t, c.c_vazia - 0.5, 0.2))} size={56}>A DÚVIDA <W>FOI EMBORA</W></TituloFolha>
      <TituloFolha p={prog(t, c.c_vazia - 0.3, 0.35) * (1 - prog(t, c.v_medida - 0.5, 0.2))} size={56}>A SALA <G>COM AS COISAS DELE</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_medida - 0.3, 0.35) * (1 - prog(t, c.a_medidas - 0.8, 0.2))} size={56}>A MEDIDA <G>RESPONDE</G></TituloFolha>
      <SeloPlanta texto="MEDIDAS ILUSTRATIVAS" p={prog(t, c.h_cabe - 0.1, 0.4) * (1 - prog(t, c.a_medidas - 0.8, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · as medidas antes da visita ------------------------------------------------ */
export const Medidas: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_medidas - 0.25;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const fim = prog(t, c.d_cabe - 0.2, 0.4);
  const ROWS: [number, string, string][] = [[c.a_medidas, "SOFÁ", "2,60 M"], [c.a_moveis, "MESA", "1,60 M"], [c.a_moveis + 0.5, "CAMA", "1,58 M"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.35), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_trena, s: 1.03, y: -8, e: ease.out }, { t: c.d_morando, s: 1.06, y: -14, e: ease.out }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={prog(t, ini, 0.6, ease.out)} />
          <Rot x={540} y={168} texto="ANTES DA VISITA · MEDIDAS DO CLIENTE" p={prog(t, ini + 0.2, 0.5)} />
          {ROWS.map(([at, s, med], i) => (
            <g key={s}>
              <Comodo x={170} y={210 + i * 130} w={420} h={100} p={prog(t, at - 0.3, 0.4, ease.out)} titulo={s} titleSize={30} acende={prog(t, at - 0.1, 0.4) * (fim > 0.5 ? 0.55 : 0.3)} />
              <Cota x1={630} x2={910} y={262 + i * 130} texto={med} p={prog(t, at - 0.1, 0.4)} cor={fim > 0.5 ? A.hex : C.text} />
            </g>
          ))}
          <Rota id="trena" d="M170 640 L910 640" p={prog(t, c.a_trena - 0.3, 0.6, ease.out)} tom="accent" tracejado={false} />
          <Cota x1={170} x2={910} y={700} texto="TRENA NA VISITA" p={prog(t, c.a_trena - 0.1, 0.4)} cor={A.hex} />
          <Chamada x={380} y={262} bx={560} by={552} bw={330} texto="CABE" p={fim} tone="accent" />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.d_cabe - 0.5, 0.2))} size={56}>PEÇA <G>AS MEDIDAS</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_cabe - 0.3, 0.35)} size={56}>JÁ SE VÊ <G>MORANDO ALI</G></TituloFolha>
    </div>
  );
};
