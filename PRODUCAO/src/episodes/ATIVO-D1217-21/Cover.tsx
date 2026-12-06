import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa } from "../NOV26/kit";
import { Calendario, Pasta, Personagem, Raios, VIS } from "../../estilos/cartoon";

/** Capa — ATIVO-D1217-21 (Primeiro modelo): o corretor promete "segunda"; o outro comprador chega com a proposta. */
export const D1217_21Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.9} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Personagem t={0.5} x={290} y={1560} s={0.78} v={VIS.A} humor="espanto" bracoE={-50} braco={50} />
      <Personagem t={0.9} x={800} y={1560} s={0.74} v={VIS.B} seed={3} flip humor="feliz" braco={95} />
      <g transform="translate(560 1200)"><Pasta s={1.3} label="PROPOSTA" /></g>
      <g transform="translate(540 820) rotate(-6)"><Calendario mes="SEGUNDA" /></g>
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 320, textAlign: "center", fontWeight: 800, fontSize: 100, lineHeight: 0.96, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      Segura<br /><span style={{ color: A.hex }}>pra mim?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
