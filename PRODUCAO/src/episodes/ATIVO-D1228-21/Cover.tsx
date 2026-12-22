import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";

const INK = "#16181D";

/** Capa — ATIVO-D1228-21 (Primeiro modelo): o corretor e o celular que não recebeu. */
export const D1228_21Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="pergunta" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Personagem t={0.5} x={380} y={1540} s={0.66} v={VIS.A} humor="espanto" />
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${700 + i * 170} 1230)`}>
          <rect x={-60} y={-110} width={120} height={220} rx={18} fill="#22252C" stroke={INK} strokeWidth={7} />
          <rect x={-46} y={-90} width={92} height={170} rx={9} fill={i ? "#3A3F4A" : aa(0.9)} />
          {i ? <line x1={-46} y1={-90} x2={46} y2={80} stroke={C.warn} strokeWidth={9} strokeLinecap="round" /> : null}
        </g>
      ))}
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 320, textAlign: "center", fontWeight: 800, fontSize: 86, lineHeight: 0.98, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      Salva<br /><span style={{ color: aa(1) }}>meu número</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
