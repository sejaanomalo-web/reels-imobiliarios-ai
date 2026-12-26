import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";
import { Relo } from "./scenes/Scenes";

/** Capa — ATIVO-D0123-10 (Primeiro modelo): o relógio entre o proprietário e o corretor. */
export const D0123_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(540 840)"><Relo m={40} s={1.4} /></g>
      <Personagem t={0.5} x={260} y={1640} s={0.98} v={{ ...VIS.lider, terno: "#4F6A8C", sombraTerno: "#405878", gravata: undefined, cabeloTipo: "careca" }} humor="bravo" olhar={0.6} />
      <Personagem t={0.5} x={820} y={1640} s={0.98} v={VIS.A} humor="espanto" olhar={-0.6} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 300, textAlign: "center", fontWeight: 800, fontSize: 92, lineHeight: 1.12, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      40 minutos<br /><span style={{ color: A.hex }}>de atraso</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
