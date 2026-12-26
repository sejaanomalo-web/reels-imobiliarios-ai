import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";
import { CLI } from "./scenes/Scenes";

/** Capa — ATIVO-D0117-21 (Primeiro modelo): o cliente perguntando a comissão e o corretor sem graça. */
export const D0117_21Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(540 1010)"><text x={0} y={0} textAnchor="middle" fill="#F4F4F2" stroke="#111318" strokeWidth={22} paintOrder="stroke" fontFamily="Manrope" fontWeight={800} fontSize={420}>?</text></g>
      <Personagem t={0.5} x={300} y={1610} s={0.94} v={CLI} humor="neutro" olhar={0.5} />
      <Personagem t={0.5} x={780} y={1610} s={0.94} v={VIS.A} flip humor="espanto" olhar={0.5} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 300, textAlign: "center", fontWeight: 800, fontSize: 92, lineHeight: 1.12, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      Quanto você ganha<br /><span style={{ color: A.hex }}>nessa venda?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
