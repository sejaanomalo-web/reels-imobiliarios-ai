import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";

/** Capa — ATIVO-D1225-10 (Primeiro modelo): o comprador com o rolo de tinta e a chave entregue cedo demais. */
export const D1225_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <rect x={140} y={960} width={800} height={580} fill="#B9B4AA" stroke="#16181D" strokeWidth={7} />
      <rect x={140} y={960} width={400} height={580} fill="#E9E2D6" />
      <rect x={140} y={960} width={800} height={580} fill="none" stroke="#16181D" strokeWidth={7} />
      <Personagem t={0.5} x={260} y={1540} s={0.58} v={VIS.comprador} seed={2} humor="espanto" olhar={0.6} braco={150} />
      <Personagem t={0.5} x={830} y={1540} s={0.58} v={VIS.B} seed={3} flip humor="bravo" olhar={-0.4} braco={120} />
      <g transform="translate(560 1180) rotate(-20) scale(1.2)">
        <circle cx={-46} cy={0} r={30} fill="#C9CED6" stroke="#16181D" strokeWidth={6} />
        <circle cx={-46} cy={0} r={11} fill="#16181D" />
        <rect x={-18} y={-9} width={90} height={18} rx={4} fill="#C9CED6" stroke="#16181D" strokeWidth={6} />
        <rect x={44} y={6} width={12} height={20} fill="#C9CED6" stroke="#16181D" strokeWidth={5} />
      </g>
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 320, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 0.98, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      A chave<br /><span style={{ color: A.hex }}>antes da escritura</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
