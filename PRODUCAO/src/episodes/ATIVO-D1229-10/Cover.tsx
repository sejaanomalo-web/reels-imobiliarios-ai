import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa } from "../NOV26/kit";
import { Chave, Personagem, Raios, VIS } from "../../estilos/cartoon";

const INK = "#16181D";

/** Capa — ATIVO-D1229-10 (Primeiro modelo): o corretor com a chave diante da porta trancada. */
export const D1229_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(740 1540)">
        <rect x={-150} y={-520} width={300} height={520} fill="#22252C" stroke={INK} strokeWidth={8} />
        <rect x={-138} y={-508} width={276} height={508} fill="#8A6A4A" stroke={INK} strokeWidth={7} />
        <circle cx={100} cy={-260} r={16} fill="#C9CED6" stroke={INK} strokeWidth={5} />
      </g>
      <Personagem t={0.5} x={400} y={1540} s={0.66} v={VIS.A} humor="espanto" braco={75} item={<g transform="rotate(-90) scale(1.4)"><Chave /></g>} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 320, textAlign: "center", fontWeight: 800, fontSize: 86, lineHeight: 0.98, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      A chave<br /><span style={{ color: C.warn }}>não abriu</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
