import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa, Figura, FundoNoir, NOIR } from "../../estilos/pictograma";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa — ATIVO-D1231-21 (Segundo modelo): a espiral do furacão e o cone que abre. */
export const D1231_21Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={0.6} verde={0.3} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <path d="M 270 1160 L 620 720 A 230 230 0 0 1 930 1010 L 330 1220 Z" fill={aa(0.18)} stroke={A.hex} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={760} cy={880} r={150} fill="none" stroke={aa(0.5)} strokeWidth={4} strokeDasharray="8 12" />
      <circle cx={530} cy={1010} r={88} fill="none" stroke={aa(0.5)} strokeWidth={4} strokeDasharray="8 12" />
      <g transform="translate(290 1190) scale(1.25)" fill="none" stroke={NOIR.branco} strokeWidth={9} strokeLinecap="round">
        <circle r={18} />{[0, 120, 240].map((r) => <path key={r} transform={`rotate(${r})`} d="M 30 0 C 44 -30 26 -62 -10 -66 C -44 -70 -72 -50 -84 -26" />)}
      </g>
      <Figura t={0.4} x={800} y={1340} s={0.5} pose="apontando" tom="luz" flip />
    </svg>
    <div style={{ position: "absolute", left: 60, right: 60, top: 330, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 76, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>Em quanto tempo</div>
      <div style={{ fontWeight: 800, fontSize: 104, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>você vende?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
