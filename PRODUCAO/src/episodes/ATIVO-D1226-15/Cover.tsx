import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, LINHA, Prancha, SOMBRA, TRACO } from "../../estilos/planta";

const M = "JetBrains Mono";

/** Capa — ATIVO-D1226-15 (Terceiro modelo): o relógio da estação e a cota de −20 s. */
export const D1226_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="tensao" />
    <Prancha top={380} h={900}>
      <line x1={90} y1={450} x2={990} y2={450} stroke={LINHA} strokeWidth={TRACO} />
      <line x1={90} y1={490} x2={990} y2={490} stroke={LINHA} strokeWidth={TRACO} />
      <rect x={620} y={436} width={260} height={68} rx={18} fill="rgba(7,8,10,0.9)" stroke={C.warn} strokeWidth={TRACO * 1.2} />
      <rect x={290} y={90} width={500} height={190} rx={14} fill="rgba(7,8,10,0.9)" stroke={A.hex} strokeWidth={TRACO} />
      <text x={540} y={150} textAnchor="middle" fill={C.muted} fontFamily={M} fontWeight={700} fontSize={26}>PREVISTO 9:44:40</text>
      <text x={540} y={240} textAnchor="middle" fill={C.warn} fontFamily={M} fontWeight={700} fontSize={80}>9:44:20</text>
      <text x={540} y={620} textAnchor="middle" fill={C.warn} fontFamily={M} fontWeight={700} fontSize={56}>−20 s</text>
    </Prancha>
    <div style={{ position: "absolute", left: 90, right: 90, top: 270, textAlign: "center", fontWeight: 800, fontSize: 64, lineHeight: 1.02, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      Desculpas por <span style={{ color: A.hex }}>20 segundos</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 30, letterSpacing: "0.12em", color: C.muted, textShadow: SOMBRA }}>
      E O SEU ATRASO DE 10 MINUTOS
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
