import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";


/** Capa — ATIVO-D1227-15 (Primeiro modelo): o corretor e o selo US$ 2 MIL. */
export const D1227_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="evento" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Personagem t={0.5} x={380} y={1540} s={0.66} v={VIS.A} humor="espanto" />
      <g transform="translate(760 1130) rotate(-6)">
        <rect x={-200} y={-70} width={400} height={140} rx={14} fill="#F4F1EA" stroke={aa(1)} strokeWidth={9} />
        <text x={0} y={22} textAnchor="middle" fill="#01290B" fontFamily="Manrope" fontWeight={800} fontSize={64}>US$ 2 MIL</text>
      </g>
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 320, textAlign: "center", fontWeight: 800, fontSize: 86, lineHeight: 0.98, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      Sem pedir<br /><span style={{ color: aa(1) }}>licença</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
