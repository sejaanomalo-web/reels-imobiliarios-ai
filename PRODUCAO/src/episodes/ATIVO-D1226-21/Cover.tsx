import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";

const INK = "#16181D";

/** Capa — ATIVO-D1226-21 (Primeiro modelo): o cliente com o áudio riscado. */
export const D1226_21Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Personagem t={0.5} x={300} y={1540} s={0.6} v={VIS.A} humor="feliz" braco={150} />
      <Personagem t={0.5} x={790} y={1540} s={0.6} v={VIS.comprador} seed={2} flip humor="bravo" olhar={-0.5} />
      <g transform="translate(790 1020)">
        <circle r={62} fill="#F4F1EA" stroke={INK} strokeWidth={7} />
        <g stroke={INK} strokeWidth={7} strokeLinecap="round">{[-24, -12, 0, 12, 24].map((dx, i) => <line key={dx} x1={dx} y1={-8 - (i % 2) * 14} x2={dx} y2={8 + (i % 2) * 14} />)}</g>
        <line x1={-44} y1={44} x2={44} y2={-44} stroke={C.warn} strokeWidth={10} strokeLinecap="round" />
      </g>
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 320, textAlign: "center", fontWeight: 800, fontSize: 82, lineHeight: 0.98, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      Ligação, áudio<br /><span style={{ color: A.hex }}>ou texto?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
