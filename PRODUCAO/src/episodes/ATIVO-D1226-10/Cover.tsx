import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";

const Env: React.FC<{ x: number; y: number; n: string }> = ({ x, y, n }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-90} y={-58} width={180} height={116} rx={8} fill="#E9E2D6" stroke="#16181D" strokeWidth={7} />
    <path d="M-90 -58 L0 14 L90 -58" fill="none" stroke="#16181D" strokeWidth={7} strokeLinejoin="round" />
    <text x={0} y={48} textAnchor="middle" fill="#16181D" fontFamily="Manrope" fontWeight={800} fontSize={34}>{n}</text>
  </g>
);

/** Capa — ATIVO-D1226-10 (Primeiro modelo): o corretor entre dois envelopes de proposta. */
export const D1226_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="pergunta" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Personagem t={0.5} x={540} y={1540} s={0.64} v={VIS.A} humor="espanto" braco={140} />
      <Env x={240} y={1180} n="1" />
      <Env x={840} y={1180} n="2" />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 320, textAlign: "center", fontWeight: 800, fontSize: 82, lineHeight: 0.98, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      Duas propostas<br /><span style={{ color: A.hex }}>no mesmo dia</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
