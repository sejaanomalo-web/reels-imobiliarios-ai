import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";
import { Caminhao, Edificio, PORTEIRO } from "./scenes/Scenes";

const INK = "#16181D";
/** Capa — ATIVO-D0101-10 (Primeiro modelo): o porteiro barra a mudança. */
export const D0101_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Edificio x={800} y={1080} s={1.0} /><line x1={0} y1={1080} x2={1080} y2={1080} stroke={INK} strokeWidth={12} />
      <Caminhao x={330} y={1080} s={1.05} />
      <Personagem t={0.5} x={340} y={1580} s={0.72} v={PORTEIRO} humor="neutro" olhar={0.6} braco={92} />
      <Personagem t={0.5} x={770} y={1580} s={0.72} v={VIS.comprador} flip humor="espanto" olhar={-0.6} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 300, textAlign: "center", fontWeight: 800, fontSize: 92, lineHeight: 1.12, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      O caminhão<br /><span style={{ color: A.hex }}>não subiu</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
