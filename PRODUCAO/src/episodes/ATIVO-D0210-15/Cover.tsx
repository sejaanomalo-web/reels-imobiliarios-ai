import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, Figura, FundoNoir } from "../../estilos/pictograma";
import { Onze } from "./scenes/Scenes";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
/** Capa — ATIVO-D0210-15 (Segundo modelo): as onze casas com as duas últimas acesas. */
export const D0210_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={0.6} verde={0.3} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(540 790)"><Onze v={1} /></g>
      <path d="M90 1300 H990" stroke={A.hex} strokeWidth={8} strokeLinecap="round" opacity={0.5} />
      <Figura t={1} x={540} y={1292} s={1.3} pose="bracosAbertos" tom="luz" />
    </svg>
    <div style={{ position: "absolute", left: 60, right: 60, top: 330, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>Para que servem os</div>
      <div style={{ fontWeight: 800, fontSize: 86, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>2 últimos do CPF?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
