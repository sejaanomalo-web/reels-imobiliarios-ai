import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";
import { Lencol, Sala } from "./scenes/Scenes";

/** Capa — ATIVO-D0201-10 (Primeiro modelo): a sogra, a sala e o lençol no varal. */
export const D0201_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(540 850) scale(1.2)"><Sala k={0} /></g><g transform="translate(540 640) scale(1.2)"><Lencol t={0.4} w={560} /></g>
      <Personagem t={0.5} x={300} y={1700} s={0.98} v={{ ...VIS.comprador, cabelo: "#C9CDD4", terno: "#8E9096", sombraTerno: "#6E7480", camisa: "#8E9096" }} humor="bravo" olhar={0.3} braco={150} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 300, textAlign: "center", fontWeight: 800, fontSize: 92, lineHeight: 1.12, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      A sogra perguntou:<br /><span style={{ color: A.hex }}>cadê o varal?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
