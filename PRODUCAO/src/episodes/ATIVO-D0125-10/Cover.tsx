import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";
import { Bom } from "./scenes/Scenes";

/** Capa — ATIVO-D0125-10 (Primeiro modelo): o cartão de flor que chega todo dia às sete. */
export const D0125_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(540 900) rotate(-4)"><Bom s={1.25} /></g>
      <Personagem t={0.5} x={270} y={1700} s={0.84} v={VIS.A} humor="espanto" olhar={0.5} />
      <Personagem t={0.5} x={810} y={1700} s={0.84} v={{ ...VIS.comprador, cabeloTipo: "curto", terno: "#6E7480", sombraTerno: "#59606E" }} humor="feliz" olhar={-0.5} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 300, textAlign: "center", fontWeight: 800, fontSize: 92, lineHeight: 1.12, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      Quem te manda<br /><span style={{ color: A.hex }}>a flor das 7h?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
