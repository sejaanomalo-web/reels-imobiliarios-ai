import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";

const INK = "#16181D";

/** Capa — ATIVO-D1230-10 (Primeiro modelo): as duas plantas espelhadas e o cliente espantado. */
export const D1230_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {[290, 790].map((x, i) => (
        <g key={x} transform={`translate(${x} 780) scale(1.05)`}>
          <rect x={-200} y={-170} width={400} height={340} rx={10} fill="#E9E2D6" stroke={INK} strokeWidth={6} />
          <g transform={`scale(${i ? -1 : 1} 1)`} fill="none" stroke={INK} strokeWidth={9}>
            <path d="M-150 -120 H150 V80 H60 M-20 80 H-150 V40 M-150 -80 V-120" />
            <path d="M-150 40 V-80" stroke={C.warn} strokeWidth={16} />
          </g>
          <text x={0} y={142} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={46} fill={INK}>{i ? "FINAL 4" : "FINAL 1"}</text>
        </g>
      ))}
      <Personagem t={0.5} x={540} y={1560} s={0.8} v={VIS.comprador} humor="espanto" />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 320, textAlign: "center", fontWeight: 800, fontSize: 86, lineHeight: 0.98, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      A planta do<br /><span style={{ color: C.warn }}>outro final</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
