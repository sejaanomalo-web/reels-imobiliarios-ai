import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";

const INK = "#16181D";

/** Capa — ATIVO-D1227-10 (Primeiro modelo): o comprador espantado e o envelope do laudo. */
export const D1227_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Personagem t={0.5} x={380} y={1540} s={0.66} v={VIS.comprador} seed={2} humor="espanto" />
      <g transform="translate(760 1240) rotate(6)">
        <rect x={-120} y={-78} width={240} height={156} rx={10} fill="#E9E2D6" stroke={INK} strokeWidth={7} />
        <path d="M-120 -78 L0 14 L120 -78" fill="none" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <text x={0} y={62} textAnchor="middle" fill={INK} fontFamily="Manrope" fontWeight={800} fontSize={34}>LAUDO</text>
      </g>
      <g transform="translate(760 1030) rotate(-6)">
        <rect x={-190} y={-48} width={380} height={96} rx={12} fill="#F4F1EA" stroke={C.warn} strokeWidth={8} />
        <text x={0} y={18} textAnchor="middle" fill={C.warn} fontFamily="Manrope" fontWeight={800} fontSize={50}>−R$ 40 MIL</text>
      </g>
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 320, textAlign: "center", fontWeight: 800, fontSize: 86, lineHeight: 0.98, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      O laudo<br /><span style={{ color: C.warn }}>veio menor</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
