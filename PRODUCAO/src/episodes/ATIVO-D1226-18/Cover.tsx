import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa, Figura, FundoNoir, Halo, Holofote } from "../../estilos/pictograma";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa — ATIVO-D1226-18 (Segundo modelo): a caixa de Natal amarrada entre duas figuras. */
export const D1226_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={1} verde={0.3} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1180} x2={1080} y2={1180} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={540} chao={1180} w={620} p={0.7} />
      <Halo x={540} y={980} r={180} p={0.3} cor={A.hex} />
      <g transform="translate(540 980) scale(1.4)" fill="none" stroke={A.hex} strokeWidth={4} strokeLinejoin="round">
        <rect x={-60} y={-46} width={120} height={92} rx={6} fill={aa(0.1)} />
        <rect x={-68} y={-62} width={136} height={22} rx={4} />
        <line x1={0} y1={-62} x2={0} y2={46} />
        <path d="M0 -62 q-26 -30 -38 -8 q8 12 38 8 q26 -30 38 -8 q-8 12 -38 8" />
      </g>
      <Figura t={0.4} x={280} y={1180} s={0.58} pose="apontando" tom="luz" />
      <Figura t={0.4} x={800} y={1180} s={0.54} pose="pe" tom="luz" flip item="pasta" />
    </svg>
    <div style={{ position: "absolute", left: 80, right: 80, top: 290, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 72, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>A caixa do</div>
      <div style={{ fontWeight: 800, fontSize: 90, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>dia seguinte</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
