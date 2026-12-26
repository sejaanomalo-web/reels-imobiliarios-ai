import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, Figura, FundoNoir } from "../../estilos/pictograma";
import { Apar, Cadeira } from "./scenes/Scenes";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
/** Capa — ATIVO-D0118-15 (Segundo modelo): a criança na cadeira e o aparelho mostrado antes. */
export const D0118_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={0.6} verde={0.3} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(-60 130) scale(1.1 1)"><Cadeira x={400} /><Figura t={0.5} x={380} y={1060} s={0.8} pose="sentado" tom="verde" /><Apar x={700} y={760} t={0.3} som={1} cor={A.hex} s={1.5} /></g>
    </svg>
    <div style={{ position: "absolute", left: 60, right: 60, top: 330, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>Por que mostrar</div>
      <div style={{ fontWeight: 800, fontSize: 100, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>antes de usar?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
