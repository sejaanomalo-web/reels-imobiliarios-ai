import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, FundoNoir } from "../../estilos/pictograma";
import { Doze, Pao } from "./scenes/Scenes";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
/** Capa — ATIVO-D0125-15 (Segundo modelo): doze pães e o décimo terceiro aceso. */
export const D0125_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={0.6} verde={0.3} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Doze n={13} y0={720} />
      <Pao x={540} y={1230} s={1.7} cor={A.hex} cheio />
    </svg>
    <div style={{ position: "absolute", left: 60, right: 60, top: 330, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>A dúzia do padeiro</div>
      <div style={{ fontWeight: 800, fontSize: 86, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>tem treze</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
