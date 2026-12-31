import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { ACENTO, BRAND, C, F } from "../../theme";
import { FundoNoir } from "../../estilos/pictograma";
import { Pbr } from "./scenes/Scenes";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
/** Capa — ATIVO-D0406-15 (Segundo modelo): o para-brisa com a faixa de pontinhos. */
export const D0406_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={0.6} verde={0.3} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Pbr x={540} y={1040} s={1.14} p={1} />
    </svg>
    <div style={{ position: "absolute", left: 60, right: 60, top: 330, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 76, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>Para que servem</div>
      <div style={{ fontWeight: 800, fontSize: 86, lineHeight: 1.0, letterSpacing: "-0.03em", color: ACENTO.hex }}>os pontinhos?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
