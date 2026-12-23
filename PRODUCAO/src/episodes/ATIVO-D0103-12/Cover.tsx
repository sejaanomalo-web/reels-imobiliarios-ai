import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, FundoNoir } from "../../estilos/pictograma";
import { Anuncio, Leite } from "./scenes/Scenes";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
/** Capa — ATIVO-D0103-12 (Segundo modelo): a caixa de leite e o anúncio vencido. */
export const D0103_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={0.6} verde={0.3} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Leite x={300} y={1290} s={1.5} brilho={1} />
      <Anuncio x={745} y={985} s={1.45} data="VENCIDO" venc={1} rot={4} />
    </svg>
    <div style={{ position: "absolute", left: 60, right: 60, top: 330, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 88, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>E se anúncio</div>
      <div style={{ fontWeight: 800, fontSize: 120, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>vencesse?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
