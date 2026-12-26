import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";
import { Sirene } from "./scenes/Scenes";

/** Capa — ATIVO-D0126-10 (Primeiro modelo): a sirene acesa e a cliente com as mãos nos ouvidos. */
export const D0126_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(540 960)"><Sirene on={1} s={1.5} /></g>
      <Personagem t={0.5} x={270} y={1700} s={0.86} v={VIS.A} humor="espanto" olhar={0.5} />
      <Personagem t={0.5} x={810} y={1700} s={0.86} v={{ ...VIS.comprador, cabeloTipo: "curto", terno: "#6E7480", sombraTerno: "#59606E" }} humor="triste" olhar={-0.5} braco={150} bracoE={150} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 300, textAlign: "center", fontWeight: 800, fontSize: 92, lineHeight: 1.12, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      O alarme<br /><span style={{ color: A.hex }}>disparou!</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
