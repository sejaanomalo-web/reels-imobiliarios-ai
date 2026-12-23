import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";
import { Janela } from "./scenes/Scenes";

/** Capa — ATIVO-D0113-10 (Primeiro modelo): a cliente pergunta e o corretor se espanta. */
export const D0113_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(540 760) scale(1.2)"><Janela /></g>
      <Personagem t={0.5} x={290} y={1610} s={1.05} v={{ ...VIS.comprador, terno: "#3A4A60", sombraTerno: "#2C394C" }} humor="neutro" olhar={0.6} braco={120} />
      <Personagem t={0.5} x={790} y={1610} s={1.05} v={VIS.A} flip humor="espanto" olhar={0.5} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 300, textAlign: "center", fontWeight: 800, fontSize: 92, lineHeight: 1.12, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      Você compraria<br /><span style={{ color: A.hex }}>esse apartamento?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
