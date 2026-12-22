import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { FundoPlanta, LINHA, Prancha, SOMBRA, TRACO } from "../../estilos/planta";

const M = "JetBrains Mono";

/** Capa — ATIVO-D1229-08 (Terceiro modelo): as barras 26% → 16% em cota. */
export const D1229_08Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="tensao" />
    <Prancha top={380} h={900}>
      <line x1={180} y1={680} x2={900} y2={680} stroke={LINHA} strokeWidth={TRACO} />
      <rect x={260} y={680 - 26 * 16} width={180} height={26 * 16} fill="rgba(7,8,10,0.6)" stroke={LINHA} strokeWidth={TRACO} />
      <rect x={620} y={680 - 16 * 16} width={180} height={16 * 16} fill="rgba(7,8,10,0.6)" stroke={C.warn} strokeWidth={TRACO} />
      <text x={350} y={680 - 26 * 16 - 24} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={60}>26%</text>
      <text x={710} y={680 - 16 * 16 - 24} textAnchor="middle" fill={C.warn} fontFamily={M} fontWeight={700} fontSize={60}>16%</text>
      <text x={350} y={730} textAnchor="middle" fill={C.muted} fontFamily={M} fontWeight={700} fontSize={30}>SET</text>
      <text x={710} y={730} textAnchor="middle" fill={C.muted} fontFamily={M} fontWeight={700} fontSize={30}>DEZ</text>
    </Prancha>
    <div style={{ position: "absolute", left: 90, right: 90, top: 270, textAlign: "center", fontWeight: 800, fontSize: 72, lineHeight: 1.02, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      O cliente <span style={{ color: C.warn }}>sumiu</span> ou <span style={{ color: C.warn }}>adiou?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 30, letterSpacing: "0.12em", color: C.muted, textShadow: SOMBRA }}>
      INTENÇÃO DE ALUGAR · PESQUISA BRAIN
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
