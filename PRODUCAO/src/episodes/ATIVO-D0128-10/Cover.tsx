import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";
import { Porta } from "./scenes/Scenes";

/** Capa — ATIVO-D0128-10 (Primeiro modelo): o vizinho na porta aberta e o corretor espantado. */
export const D0128_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(700 1560)"><Porta ab={1} s={0.86} /></g>
      <Personagem t={0.5} x={745} y={1560} s={0.96} v={{ ...VIS.lider, terno: "#8E9096", sombraTerno: "#6E7480" }} humor="feliz" olhar={-0.6} braco={120} />
      <Personagem t={0.5} x={250} y={1640} s={0.94} v={VIS.A} humor="espanto" olhar={0.6} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 300, textAlign: "center", fontWeight: 800, fontSize: 92, lineHeight: 1.12, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      O vizinho perguntou<br /><span style={{ color: A.hex }}>o preço na visita</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
