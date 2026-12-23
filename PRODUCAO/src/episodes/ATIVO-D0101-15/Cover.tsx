import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, FundoNoir } from "../../estilos/pictograma";
import { Farol } from "./scenes/Scenes";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
/** Capa — ATIVO-D0101-15 (Segundo modelo): três faróis, um com luz própria. */
export const D0101_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={0.6} verde={0.3} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1130} x2={1080} y2={1130} stroke="rgba(244,244,242,0.5)" strokeWidth={3} />
      <Farol x={200} y={1130} s={1.05} k={0} /><Farol x={880} y={1130} s={1.05} k={0} />
      <Farol x={540} y={1130} s={1.5} k={1} cor={A.hex} />
      {[0, 1, 2].map((i) => <path key={i} d={`M-40 ${1210 + i * 50} ${Array.from({ length: 12 }, () => "q 25 -14 50 0 t 50 0").join(" ")}`} fill="none" stroke="rgba(244,244,242,0.28)" strokeWidth={3} />)}
    </svg>
    <div style={{ position: "absolute", left: 60, right: 60, top: 330, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 76, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>Cada farol pisca</div>
      <div style={{ fontWeight: 800, fontSize: 108, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>de um jeito</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
