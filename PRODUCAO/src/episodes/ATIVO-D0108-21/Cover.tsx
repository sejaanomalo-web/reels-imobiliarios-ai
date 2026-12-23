import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";
import { Relo } from "./scenes/Scenes";

/** Capa — ATIVO-D0108-21 (Primeiro modelo): o relógio com vinte minutos marcados. */
export const D0108_21Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(540 860)"><Relo t={0.5} s={1.6} de={0} ate={4} verde rosto="feliz" /></g>
      <Personagem t={0.5} x={260} y={1600} s={0.94} v={VIS.A} humor="feliz" olhar={0.6} braco={140} />
      <Personagem t={0.5} x={820} y={1600} s={0.94} v={VIS.comprador} flip humor="feliz" olhar={0.5} braco={150} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 300, textAlign: "center", fontWeight: 800, fontSize: 92, lineHeight: 1.12, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      Das dez às<br /><span style={{ color: A.hex }}>dez e vinte</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
