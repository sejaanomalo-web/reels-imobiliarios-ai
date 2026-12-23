import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";
import { Fach, Portao } from "./scenes/Scenes";

/** Capa — ATIVO-D0108-10 (Primeiro modelo): o portão aberto e o cliente que já conhecia o prédio. */
export const D0108_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(540 860)"><Fach s={1.3} /></g>
      <g transform="translate(540 1600) scale(1.1 0.9)"><Portao k={0.6} /></g>
      <Personagem t={0.5} x={225} y={1600} s={0.94} v={VIS.A} humor="espanto" olhar={0.8} braco={120} />
      <Personagem t={0.5} x={860} y={1600} s={0.94} v={VIS.comprador} flip humor="neutro" olhar={0.4} braco={95} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 300, textAlign: "center", fontWeight: 800, fontSize: 92, lineHeight: 1.12, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      Esse eu<br /><span style={{ color: A.hex }}>já vi</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
