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
 * ATIVO-D1216-18 — "A ópera que atrasou" (grade 16/12/2026 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: as conchas da Ópera de Sydney se desenham na prancha; as cotas PRAZO e CUSTO nascem curtas (1963, A$ 7 mi) e
 * se esticam até 1973 e A$ 102 mi → SÍMBOLO / PROMESSA OTIMISTA → mergulho no palco → Folha 2: as etapas da venda
 * (documentação, financiamento) com a cota DATA DITA = PRAZO + FOLGA e a entrega antes do prometido acendendo.
 * Apuração: National Museum of Australia, Guinness, PMI.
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

/* ------------------------------------------------ 1 · a ópera ------------------------------------------------ */
export const Opera: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_documentacao - 0.8, 0.6, ease.linear);
  if (mg >= 1) return null;
  const PALCO = { x: 330, y: 300, w: 420, h: 220 };
  const m = mergulho(mg, PALCO, TELA);
  const real = prog(t, c.r_1973 - 0.2, 1.0, ease.inOut);
  const custo = prog(t, c.r_cento - 0.2, 1.0, ease.inOut);
  const otim = prog(t, c.s_otimista - 0.2, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.05, y: -8 }, { t: c.h_1963, s: 1.0, e: ease.out }, { t: c.r_cento, s: 1.03, y: -8, e: ease.inOut }, { t: c.s_otimista, s: 1.05, y: -12, e: ease.out }]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <Contorno {...TELA} p={prog(t, -0.1, 0.9, ease.out)} />
              <Rot x={540} y={168} texto="ÓPERA DE SYDNEY · 1957" p={prog(t, 0.2, 0.5)} />
              <Rota id="c1" d="M200 560 Q280 260 420 560" p={prog(t, c.h_opera, 0.8, ease.out)} tom="linha" tracejado={false} />
              <Rota id="c2" d="M330 560 Q450 200 600 560" p={prog(t, c.h_opera + 0.3, 0.8, ease.out)} tom="linha" tracejado={false} />
              <Rota id="c3" d="M500 560 Q640 240 780 560" p={prog(t, c.h_opera + 0.6, 0.8, ease.out)} tom="linha" tracejado={false} />
              <Rota id="c4" d="M680 560 Q790 330 880 560" p={prog(t, c.h_opera + 0.9, 0.8, ease.out)} tom="linha" tracejado={false} />
              <Rota id="base" d="M170 560 L910 560" p={prog(t, c.h_opera + 0.4, 0.6)} tom="linha" tracejado={false} />
              <Cota x1={170} x2={mix(330, 910, real)} y={640} texto={real > 0.5 ? "ENTREGUE: 1973" : "PREVISTO: 1963"} p={prog(t, c.h_1963 - 0.2, 0.4)} cor={real > 0.5 ? C.warn : C.text} />
              <Cota x1={170} x2={mix(240, 910, custo)} y={710} texto={custo > 0.5 ? "CUSTO REAL: A$ 102 MI" : "A$ 7 MI"} p={prog(t, c.h_sete - 0.2, 0.4)} cor={custo > 0.5 ? C.warn : C.text} />
              <Chamada x={540} y={300} bx={170} by={190} bw={740} texto="SÍMBOLO DO PAÍS" p={prog(t, c.s_simbolo - 0.2, 0.4) * (1 - otim)} tone="accent" />
              <Chamada x={540} y={300} bx={170} by={190} bw={740} texto="E PROMESSA OTIMISTA" p={otim} tone="warn" />
            </g>
            <Comodo {...PALCO} p={prog(t, c.v_folga - 0.4, 0.4, ease.out)} titulo="FOLGA" titleSize={34} acende={Math.max(prog(t, c.v_cobranca, 0.4) * 0.3, mg * 0.6)} />
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.3, 0.4) * (1 - prog(t, c.r_1973 - 0.5, 0.2))} size={56}>PREVISTO: <G>1963</G></TituloFolha>
      <TituloFolha p={prog(t, c.r_1973 - 0.3, 0.35) * (1 - prog(t, c.s_simbolo - 0.5, 0.2))} size={56}>DEZ ANOS <W>DEPOIS</W></TituloFolha>
      <TituloFolha p={prog(t, c.s_simbolo - 0.3, 0.35) * (1 - prog(t, c.v_folga - 0.5, 0.2))} size={56}>UM CLÁSSICO <G>DE ATRASO</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_folga - 0.3, 0.35) * (1 - prog(t, c.a_documentacao - 0.8, 0.2))} size={56}>SEM FOLGA, <W>COBRANÇA</W></TituloFolha>
      <SeloPlanta texto="VALORES EM DÓLAR AUSTRALIANO (A$)" p={prog(t, c.h_1963 - 0.1, 0.4) * (1 - prog(t, c.a_documentacao - 0.8, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · o prazo com folga ------------------------------------------------ */
export const Prazo: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_documentacao - 0.25;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const fim = prog(t, c.d_antes - 0.2, 0.4);
  const ROWS: [number, string][] = [[c.a_documentacao, "DOCUMENTAÇÃO"], [c.a_financiamento, "FINANCIAMENTO"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.35), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_data, s: 1.03, y: -8, e: ease.out }, { t: c.d_confianca, s: 1.06, y: -14, e: ease.out }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={prog(t, ini, 0.6, ease.out)} />
          <Rot x={540} y={168} texto="OS PRAZOS DA VENDA" p={prog(t, ini + 0.2, 0.5)} />
          {ROWS.map(([at, s], i) => (
            <g key={s}>
              <Comodo x={170} y={210 + i * 150} w={500} h={120} p={prog(t, at - 0.3, 0.4, ease.out)} titulo={s} titleSize={30} acende={prog(t, at - 0.1, 0.4) * (fim > 0.5 ? 0.55 : 0.35)} />
              <Comodo x={670} y={210 + i * 150} w={240} h={120} p={prog(t, c.a_folga - 0.3 + i * 0.15, 0.4, ease.out)} titulo="+ FOLGA" titleSize={28} acende={prog(t, c.a_folga + i * 0.15, 0.4) * 0.5} />
            </g>
          ))}
          <Cota x1={170} x2={910} y={560} texto="DATA DITA = PRAZO + FOLGA" p={prog(t, c.a_data - 0.2, 0.4)} cor={A.hex} />
          <Cota x1={170} x2={670} y={660} texto="ENTREGA ANTES DO PROMETIDO" p={prog(t, c.d_antes - 0.2, 0.4)} cor={A.hex} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.d_antes - 0.5, 0.2))} size={56}>PROMETA <G>COM FOLGA</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_antes - 0.3, 0.35)} size={56}>ENTREGAR ANTES <G>GERA CONFIANÇA</G></TituloFolha>
    </div>
  );
};
