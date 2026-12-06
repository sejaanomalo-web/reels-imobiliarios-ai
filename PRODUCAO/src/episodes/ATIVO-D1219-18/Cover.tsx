import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, F } from "../../theme";
import { A, FundoNoir, Halo, Holofote, NOIR, aa } from "../../estilos/pictograma";

/** Capa — ATIVO-D1219-18 (Segundo modelo): a placa de metal na fachada. */
export const D1219_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={3} verde={0.12} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1220} x2={1080} y2={1220} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={540} chao={1220} w={480} p={0.85} />
      <Halo x={540} y={943} r={200} p={0.35} cor={A.hex} />
      <path d="M402 844 L540 712 L678 844" fill="none" stroke={NOIR.branco} strokeWidth={4} strokeLinejoin="round" />
      <rect x={410} y={840} width={260} height={380} fill="rgba(8,8,8,0.85)" stroke={NOIR.branco} strokeWidth={4} />
      <rect x={430} y={870} width={100} height={50} fill="none" stroke={NOIR.branco} strokeWidth={3} />
      <rect x={550} y={870} width={100} height={50} fill="none" stroke={NOIR.branco} strokeWidth={3} />
      <rect x={500} y={920} width={80} height={56} rx={6} fill={aa(0.2)} stroke={A.hex} strokeWidth={4} />
      <circle cx={540} cy={948} r={14} fill="none" stroke={A.hex} strokeWidth={3.5} />
      <rect x={514} y={1110} width={52} height={110} fill="none" stroke={NOIR.branco} strokeWidth={3} />
    </svg>
    <div style={{ position: "absolute", left: 40, right: 40, top: 300, textAlign: "center", fontWeight: 800, letterSpacing: "0.02em", lineHeight: 1.02 }}>
      <div style={{ fontSize: 64, color: NOIR.branco, textShadow: "0 0 30px rgba(255,255,255,0.28)" }}>A PLACA NA</div>
      <div style={{ fontSize: 120, color: A.hex }}>FACHADA</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1610, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.35)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
