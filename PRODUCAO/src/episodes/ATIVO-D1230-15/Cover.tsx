import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, LINHA, Prancha, SOMBRA, TRACO } from "../../estilos/planta";

const M = "JetBrains Mono";

/** Capa — ATIVO-D1230-15 (Terceiro modelo): o corte da montanha e a linha das 14h. */
export const D1230_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={440} h={900}>
      <path d="M 60 720 L 190 610 L 260 640 L 400 470 L 470 500 L 640 200 L 720 330 L 780 310 L 900 520 L 1020 640 V 720 Z" fill="rgba(244,244,242,0.06)" stroke={LINHA} strokeWidth={TRACO + 2} strokeLinejoin="round" />
      <line x1={60} y1={370} x2={1020} y2={370} stroke={A.hex} strokeWidth={TRACO + 2} />
      <text x={80} y={340} fill={A.hex} fontFamily={M} fontWeight={700} fontSize={64}>14H</text>
      <path d="M 130 690 L 270 610 L 410 450 L 520 370" fill="none" stroke={LINHA} strokeWidth={TRACO + 3} strokeDasharray="16 12" />
      <path d="M 520 370 L 580 285 L 632 212" fill="none" stroke={C.warn} strokeWidth={TRACO + 5} strokeDasharray="16 12" />
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 290, textAlign: "center", fontWeight: 800, fontSize: 88, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      A hora <span style={{ color: A.hex }}>de voltar</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1240, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      DECIDA ANTES DE SUBIR
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
