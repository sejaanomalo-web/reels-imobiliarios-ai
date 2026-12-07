import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, F } from "../../theme";
import { A, FundoNoir, Halo, Holofote, NOIR, aa } from "../../estilos/pictograma";

/** Capa — ATIVO-D1220-21 (Segundo modelo): a rua à noite com um poste aceso e a lupa verde. */
export const D1220_21Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={3} verde={0.12} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1260} x2={1080} y2={1260} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <polygon points="300,858 190,1260 410,1260" fill="rgba(255,255,255,0.08)" />
      <line x1={260} y1={1260} x2={260} y2={840} stroke="rgba(244,244,242,0.7)" strokeWidth={4} />
      <line x1={260} y1={840} x2={300} y2={840} stroke="rgba(244,244,242,0.7)" strokeWidth={4} />
      <circle cx={300} cy={852} r={11} fill="#FFFFFF" style={{ filter: "drop-shadow(0 0 14px rgba(255,255,255,0.8))" }} />
      <path d="M 640 1260 V 1070 L 725 1000 L 810 1070 V 1260 Z" fill="rgba(8,8,8,0.9)" stroke="rgba(244,244,242,0.45)" strokeWidth={3} />
      <Holofote x={540} chao={1260} w={560} p={0.7} />
      <Halo x={540} y={860} r={200} p={0.32} cor={A.hex} />
      <circle cx={525} cy={845} r={58} fill="none" stroke={A.hex} strokeWidth={7} />
      <line x1={566} y1={886} x2={612} y2={932} stroke={A.hex} strokeWidth={9} strokeLinecap="round" />
      <circle cx={525} cy={845} r={58} fill={aa(0.1)} />
    </svg>
    <div style={{ position: "absolute", left: 40, right: 40, top: 300, textAlign: "center", fontWeight: 800, letterSpacing: "0.02em", lineHeight: 1.02 }}>
      <div style={{ fontSize: 64, color: NOIR.branco, textShadow: "0 0 30px rgba(255,255,255,0.28)" }}>ESSE BAIRRO</div>
      <div style={{ fontSize: 110, color: A.hex }}>É SEGURO?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1610, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.35)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
