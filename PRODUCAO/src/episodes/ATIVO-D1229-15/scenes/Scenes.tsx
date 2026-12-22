import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Chamada, Contorno, LINHA, Prancha, Rota, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D1229-15 — "A volta dos bombeiros" (grade 29/12/2026 · 15h · FORA DA BOLHA · Planta técnica v2).
 * Folha 1: planta de situação de um prédio; a rota tracejada dá a volta completa (360°) antes da porta; chamadas FUMAÇA NA
 * FRENTE, FOGO NOS FUNDOS, ALGUÉM PRESO, SAÍDA; selo dos manuais; virada: o prédio vira IMÓVEL À VENDA e o cartão QUARTEIRÃO
 * (alvo do mergulho). Folha 2: o quarteirão com a rota a pé e as chamadas OBRA AO LADO, BAR NA ESQUINA, PONTO DE ÔNIBUS,
 * JANELA DOS FUNDOS. Doutrina de 360° (Fire Engineering, Firehouse). Planta ilustrativa.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const TELA = { x: 90, y: 60, w: 900, h: 780 };
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 24, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.1em" opacity={fade(p)}>{texto}</text>
);
const Rua: React.FC<{ y: number; p: number; rotulo: string }> = ({ y, p, rotulo }) => (
  <g opacity={fade(p)}>
    <line x1={60} y1={y} x2={1020} y2={y} stroke={LINHA} strokeWidth={TRACO * 0.6} />
    <line x1={60} y1={y + 70} x2={1020} y2={y + 70} stroke={LINHA} strokeWidth={TRACO * 0.6} />
    <line x1={60} y1={y + 35} x2={1020} y2={y + 35} stroke={C.muted} strokeWidth={2} strokeDasharray="18 16" />
    <text x={980} y={y + 45} textAnchor="end" fill={C.muted} fontFamily={M} fontWeight={700} fontSize={24} letterSpacing="0.1em">{rotulo}</text>
  </g>
);

/* ------------------------------------------------ 1 · a volta de 360° ------------------------------------------------ */
const PR = { x: 390, y: 300, w: 300, h: 320 };
const CARD = { x: 620, y: 780, w: 320, h: 100 };
export const Volta: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_captar - 0.9, 0.8, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA);
  const desenho = prog(t, 0.1, 1.0, ease.inOut);
  const volta = prog(t, c.h_volta - 0.3, c.t_trezentos - c.h_volta + 0.4, ease.inOut);
  const vir = prog(t, c.v_imovel - 0.2, 0.5);
  const dim = 1 - 0.7 * vir;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[
        { t: 0, s: 1.06, y: -10 },
        { t: c.h_volta, s: 1.0, e: ease.inOut },
        { t: c.t_fundos, s: 1.04, y: 0, e: ease.inOut },
        { t: c.p_manuais, s: 1.0, y: 0, e: ease.inOut },
      ]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <Rot x={110} y={50} anchor="start" texto="PLANTA DE SITUAÇÃO · ILUSTRATIVA" p={desenho} />
              <Rua y={650} p={desenho} rotulo="FRENTE" />
              <Contorno {...PR} p={desenho} tom={vir > 0.5 ? "accent" : "linha"} />
              <Rot x={PR.x + PR.w / 2} y={PR.y + PR.h / 2 + 10} texto={vir > 0.5 ? "IMÓVEL À VENDA" : "PRÉDIO"} p={desenho} cor={vir > 0.5 ? A.hex : C.text} size={vir > 0.5 ? 26 : 30} />
              <rect x={PR.x + PR.w / 2 - 40} y={PR.y + PR.h - 6} width={80} height={12} fill={C.bg0} opacity={desenho} />
              <g opacity={dim}>
                <Rota id="d1229-15-360" d={`M ${PR.x + PR.w / 2} ${PR.y + PR.h + 20} L ${PR.x - 60} ${PR.y + PR.h + 20} L ${PR.x - 60} ${PR.y - 60} L ${PR.x + PR.w + 60} ${PR.y - 60} L ${PR.x + PR.w + 60} ${PR.y + PR.h + 20} L ${PR.x + PR.w / 2} ${PR.y + PR.h + 20}`} p={volta} />
                <Chamada x={PR.x + 150} y={PR.y + PR.h - 10} bx={60} by={440} bw={320} texto="FUMAÇA NA FRENTE" p={prog(t, c.t_fumaca - 0.3, 0.6)} tone="linha" />
                <Chamada x={PR.x + 200} y={PR.y + 30} bx={600} by={110} bw={380} texto="FOGO NOS FUNDOS" p={prog(t, c.t_fogo - 0.3, 0.6)} tone="warn" />
                <Chamada x={PR.x + 80} y={PR.y + 60} bx={90} by={110} bw={330} texto="ALGUÉM PRESO" p={prog(t, c.t_preso - 0.3, 0.6)} tone="warn" />
                <Chamada x={PR.x + PR.w} y={PR.y + 200} bx={760} by={420} bw={220} texto="SAÍDA" p={prog(t, c.t_sair - 0.3, 0.6)} tone="accent" />
              </g>
            </g>
            {/* o cartão do quarteirão (alvo do mergulho) */}
            <g opacity={fade(prog(t, c.v_descobrir - 0.1, 0.4))}>
              <rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={12} fill="rgba(7,8,10,0.92)" stroke={A.hex} strokeWidth={TRACO} />
              <text x={CARD.x + CARD.w / 2} y={CARD.y + 62} textAnchor="middle" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={30}>O QUARTEIRÃO</text>
            </g>
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, 0, 0.4) * (1 - prog(t, c.t_trezentos - 0.45, 0.2))} size={54}>ANTES DE ENTRAR, <G>A VOLTA</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_trezentos - 0.25, 0.35) * (1 - prog(t, c.p_manuais - 0.45, 0.2))} size={52}>OS FUNDOS <G>MOSTRAM MAIS</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_manuais - 0.25, 0.35) * (1 - prog(t, c.v_imovel - 0.45, 0.2))} size={52}>PULAR A VOLTA <R>CUSTA CARO</R></TituloFolha>
      <TituloFolha p={prog(t, c.v_imovel - 0.25, 0.35) * (1 - prog(t, c.a_captar - 0.7, 0.2))} size={52}>O IMÓVEL <G>TEM FUNDOS</G></TituloFolha>
      <SeloPlanta texto="AVALIAÇÃO DE 360° · MANUAIS DE BOMBEIROS" p={prog(t, c.t_trezentos - 0.2, 0.4) * (1 - prog(t, c.v_imovel - 0.4, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · a volta no quarteirão ------------------------------------------------ */
const QD = { x: 200, y: 160, w: 680, h: 500 };
const LOTE = { x: 440, y: 400, w: 200, h: 260 };
export const Quarteirao: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_captar - 0.15;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const planta = prog(t, ini, 0.8, ease.out);
  const rota = prog(t, c.a_quarteirao - 0.3, c.a_janela - c.a_quarteirao + 0.5, ease.inOut);
  const fim = prog(t, c.d_conhece - 0.3, 0.6);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_bar, s: 1.03, y: -20, e: ease.inOut }, { t: c.d_conhece, s: 1.0, y: 0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...QD} p={planta} tom="linha" />
          {planta > 0.5 ? (
            <g stroke={LINHA} strokeWidth={TRACO * 0.5} opacity={0.6}>
              <line x1={QD.x + 240} y1={QD.y + 240} x2={QD.x + 240} y2={QD.y + QD.h} />
              <line x1={QD.x + 440} y1={QD.y + 240} x2={QD.x + 440} y2={QD.y + QD.h} />
              <line x1={QD.x} y1={QD.y + 240} x2={QD.x + QD.w} y2={QD.y + 240} />
              <line x1={QD.x + 340} y1={QD.y} x2={QD.x + 340} y2={QD.y + 240} />
            </g>
          ) : null}
          <Contorno {...LOTE} p={planta} tom={fim > 0.5 || planta > 0.9 ? "accent" : "linha"} />
          <Rot x={LOTE.x + LOTE.w / 2} y={LOTE.y + 150} texto="O IMÓVEL" p={planta} cor={A.hex} size={26} />
          <Rota id="d1229-15-quad" d={`M 540 700 L ${QD.x - 40} 700 L ${QD.x - 40} ${QD.y - 40} L ${QD.x + QD.w + 40} ${QD.y - 40} L ${QD.x + QD.w + 40} 700 L 540 700`} p={rota} />
          <Chamada x={LOTE.x + LOTE.w / 2} y={LOTE.y + 20} bx={110} by={10} bw={410} texto="JANELA DOS FUNDOS" p={prog(t, c.a_janela - 0.3, 0.6)} tone="linha" />
          <Chamada x={LOTE.x + LOTE.w + 90} y={LOTE.y + 120} bx={580} by={10} bw={360} texto="OBRA AO LADO" p={prog(t, c.a_obra - 0.3, 0.6)} tone="warn" />
          <Chamada x={QD.x + QD.w} y={QD.y + QD.h} bx={600} by={725} bw={340} texto="BAR NA ESQUINA" p={prog(t, c.a_bar - 0.3, 0.6)} tone="warn" />
          <Chamada x={QD.x + 80} y={700} bx={110} by={725} bw={400} texto="PONTO DE ÔNIBUS" p={prog(t, c.a_onibus - 0.3, 0.6)} tone="linha" />
          {fim > 0.02 ? <rect x={LOTE.x} y={LOTE.y} width={LOTE.w} height={LOTE.h} fill={aa(0.12 * fim)} stroke={aa(0.4 * fim)} strokeWidth={14} style={{ filter: "blur(8px)" }} /> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.d_conhece - 0.45, 0.2))} size={52}>DÊ A VOLTA <G>NO QUARTEIRÃO</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_conhece - 0.25, 0.35)} size={52}>QUEM CONHECE <G>RESPONDE ANTES</G></TituloFolha>
      <SeloPlanta texto="ANTES DE CAPTAR E ANTES DA PRIMEIRA VISITA" p={prog(t, ini + 0.3, 0.4) * (1 - prog(t, c.d_conhece - 0.4, 0.3))} />
    </div>
  );
};
