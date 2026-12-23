import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";
import { Cabine, VIZINHO } from "./scenes/Scenes";

/** Capa — ATIVO-D0102-10 (Primeiro modelo): a cabine com o vizinho, o cliente e o corretor. */
export const D0102_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(43 120) scale(0.92)">
      <g transform="translate(0 70)"><Cabine t={0} andar={4} /></g>
      <Personagem t={0.5} x={250} y={1610} s={0.78} v={VIZINHO} humor="bravo" olhar={0.9} braco={95} fala />
      <Personagem t={0.5} x={550} y={1610} s={0.78} v={VIS.comprador} flip humor="espanto" olhar={0.8} />
      <Personagem t={0.5} x={830} y={1610} s={0.78} v={VIS.A} flip humor="espanto" olhar={0.9} />
      </g>
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 300, textAlign: "center", fontWeight: 800, fontSize: 92, lineHeight: 1.12, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      O vizinho<br /><span style={{ color: A.hex }}>no elevador</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
