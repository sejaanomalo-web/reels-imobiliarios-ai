import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";
import { Etq } from "./scenes/Scenes";

/** Capa — ATIVO-D0123-21 (Primeiro modelo): a etiqueta velha e a etiqueta nova. */
export const D0123_21Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(540 700) rotate(-5)"><Etq k="520 mil" s={1.05} /></g>
      <g transform="translate(540 990) rotate(3)"><Etq k="490 mil" nova s={1.3} /></g>
      <Personagem t={0.5} x={270} y={1690} s={0.96} v={{ ...VIS.comprador, terno: "#6E7480", sombraTerno: "#59606E", camisa: "#6E7480" }} humor="espanto" olhar={0} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 300, textAlign: "center", fontWeight: 800, fontSize: 92, lineHeight: 1.12, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      O preço baixou.<br /><span style={{ color: A.hex }}>E ela, sabe?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
