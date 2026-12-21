import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa } from "../NOV26/kit";
import { Balao, Personagem, Raios, VIS } from "../../estilos/cartoon";

/** Capa — ATIVO-D1222-10 (Primeiro modelo): o cliente cochicha "qual o mínimo?" e o corretor segura a resposta. */
export const D1222_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="tensao" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Personagem t={0.5} x={300} y={1560} s={0.7} v={VIS.A} humor="espanto" olhar={0.7} />
      <Personagem t={0.5} x={760} y={1560} s={0.72} v={VIS.comprador} seed={2} flip humor="feliz" fala braco={120} />
      <g transform="translate(320 1130)"><Balao texto="…" w={150} size={70} /></g>
      <g transform="translate(740 1130)"><Balao texto="QUAL O MÍNIMO?" w={480} size={46} cauda={-1} /></g>
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 320, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 0.98, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      O mínimo<br /><span style={{ color: A.hex }}>do dono</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
