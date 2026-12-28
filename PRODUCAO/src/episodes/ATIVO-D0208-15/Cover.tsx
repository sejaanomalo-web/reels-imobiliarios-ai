import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, Figura, FundoNoir } from "../../estilos/pictograma";
import { Porta } from "./scenes/Scenes";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
/** Capa — ATIVO-D0208-15 (Segundo modelo): a bandeira acesa e o mestre-sala ao lado. */
export const D0208_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={0.6} verde={0.3} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <path d="M70 1288 H1010" stroke="#8E9096" strokeWidth={9} strokeLinecap="round" />
      <Figura t={1} x={250} y={1280} s={1.7} pose="apontando" tom="cinza" />
      <g transform="translate(600 1280) scale(1.12)"><Porta g={0.2} /></g>
    </svg>
    <div style={{ position: "absolute", left: 60, right: 60, top: 330, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>Ele dança.</div>
      <div style={{ fontWeight: 800, fontSize: 86, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>Você olha para ela</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
