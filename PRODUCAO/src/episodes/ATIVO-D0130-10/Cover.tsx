import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";
import { Arm, Peca } from "./scenes/Scenes";

/** Capa — ATIVO-D0130-10 (Primeiro modelo): o guarda-roupa aberto e o cliente assustado. */
export const D0130_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(540 800)"><Arm ab={1} s={1.25} cheio /></g>
      <g transform="translate(200 1250) rotate(-24) scale(0.8)"><Peca k={0} /></g><g transform="translate(860 1220) rotate(18) scale(0.8)"><Peca k={1} /></g><g transform="translate(610 1330) rotate(30) scale(0.7)"><Peca k={2} /></g>
      <Personagem t={0.5} x={330} y={1720} s={0.9} v={{ ...VIS.comprador, cabeloTipo: "curto", terno: "#6E7480", sombraTerno: "#59606E" }} humor="espanto" olhar={0.3} braco={160} bracoE={160} />
      <Personagem t={0.5} x={840} y={1720} s={0.9} v={VIS.A} humor="espanto" olhar={-0.3} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 300, textAlign: "center", fontWeight: 800, fontSize: 92, lineHeight: 1.12, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      O cliente abriu<br /><span style={{ color: A.hex }}>o guarda-roupa</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
