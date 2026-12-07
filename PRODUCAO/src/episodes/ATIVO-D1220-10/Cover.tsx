import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa } from "../NOV26/kit";
import { Balao, Personagem, Predio, Raios, VIS } from "../../estilos/cartoon";

/** Capa — ATIVO-D1220-10 (Primeiro modelo): o cliente na rua sem achar o prédio. */
export const D1220_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="pergunta" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(220 1530) scale(0.9)" opacity={0.6}><Predio w={220} h={520} cor="#3B4456" /></g>
      <g transform="translate(870 1530) scale(0.9)" opacity={0.6}><Predio w={220} h={460} cor="#4A3E3A" /></g>
      <Personagem t={0.5} x={540} y={1560} s={0.76} v={VIS.comprador} seed={2} humor="bravo" bracoE={-150} />
      <g transform="translate(540 880)"><Balao texto="NÃO ACHO O PRÉDIO!" w={640} size={50} /></g>
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 320, textAlign: "center", fontWeight: 800, fontSize: 92, lineHeight: 0.96, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      O prédio que<br /><span style={{ color: A.hex }}>ninguém achou</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
