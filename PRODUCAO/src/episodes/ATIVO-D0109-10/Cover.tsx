import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";
import { Placa } from "./scenes/Scenes";

/** Capa — ATIVO-D0109-10 (Primeiro modelo): a placa velha de venda e a pergunta do cliente. */
export const D0109_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(540 860)"><Placa t={0.2} s={1.5} /></g>
      <Personagem t={0.5} x={240} y={1600} s={0.94} v={{ ...VIS.comprador, cabeloTipo: "curto" }} humor="neutro" olhar={0.7} braco={130} />
      <Personagem t={0.5} x={840} y={1600} s={0.94} v={VIS.A} flip humor="triste" olhar={0.5} braco={40} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 300, textAlign: "center", fontWeight: 800, fontSize: 92, lineHeight: 1.12, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      Faz quanto tempo<br /><span style={{ color: A.hex }}>está à venda?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
