import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";
import { Porta } from "./scenes/Scenes";

/** Capa — ATIVO-D0124-10 (Primeiro modelo): os quatro travados na porta do imóvel. */
export const D0124_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(540 1640)"><Porta ab={1} s={0.93} /></g>
      <Personagem t={0.5} x={140} y={1650} s={0.84} v={{ ...VIS.comprador, cabeloTipo: "curto", terno: "#6E7480", sombraTerno: "#59606E" }} humor="espanto" olhar={0.8} />
      <Personagem t={0.5} x={370} y={1650} s={0.9} v={VIS.A} humor="espanto" olhar={0.8} />
      <Personagem t={0.5} x={735} y={1650} s={0.9} v={{ ...VIS.lider, terno: "#3A4A60", sombraTerno: "#2C3A4C" }} humor="espanto" olhar={-0.8} />
      <Personagem t={0.5} x={950} y={1650} s={0.84} v={{ ...VIS.comprador, terno: "#8E9096", sombraTerno: "#6E7480", camisa: "#8E9096" }} humor="espanto" olhar={-0.8} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 300, textAlign: "center", fontWeight: 800, fontSize: 92, lineHeight: 1.12, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      Tem outro corretor<br /><span style={{ color: A.hex }}>saindo de lá</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
