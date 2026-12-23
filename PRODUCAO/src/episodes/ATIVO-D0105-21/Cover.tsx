import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";
import { Balao } from "./scenes/Scenes";

/** Capa — ATIVO-D0105-21 (Primeiro modelo): o balão de silêncio e o corretor assustado. */
export const D0105_21Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(700 800) scale(1.45)"><Balao w={400} h={230} t={0.3} pontos bico={0.4} /></g>
      <Personagem t={0.5} x={300} y={1600} s={0.98} v={VIS.A} humor="espanto" olhar={0.8} braco={100} />
      <Personagem t={0.5} x={800} y={1600} s={0.94} v={VIS.comprador} flip humor="neutro" olhar={0.3} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 300, textAlign: "center", fontWeight: 800, fontSize: 92, lineHeight: 1.12, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      O desconto que<br /><span style={{ color: A.hex }}>ninguém pediu</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
