import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, F } from "../../theme";
import { A, FundoNoir, Halo, Holofote, NOIR, aa } from "../../estilos/pictograma";

const casa = (x: number, cor: string) => (
  <g key={x} transform={`translate(${x} 1120)`}>
    <path d="M-60 0 L-60 -90 L0 -140 L60 -90 L60 0 Z" fill="rgba(8,8,8,0.9)" stroke={cor} strokeWidth={4} strokeLinejoin="round" />
    <rect x={-16} y={-46} width={32} height={46} fill="none" stroke={cor} strokeWidth={3} />
  </g>
);

/** Capa — ATIVO-D1221-12 (Segundo modelo): cinco casas iguais e uma diferente, acesa. */
export const D1221_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={3} verde={0.12} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1120} x2={1080} y2={1120} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={540} chao={1120} w={420} p={0.85} />
      <Halo x={540} y={1000} r={200} p={0.35} cor={A.hex} />
      {[170, 355, 725, 910].map((x) => casa(x, "rgba(244,244,242,0.45)"))}
      {casa(540, A.hex)}
      <g transform="translate(540 880)"><circle r={22} fill="none" stroke={A.hex} strokeWidth={4} />{Array.from({ length: 8 }).map((_, i) => { const a = (i / 8) * Math.PI * 2; return <line key={i} x1={32 * Math.cos(a)} y1={32 * Math.sin(a)} x2={44 * Math.cos(a)} y2={44 * Math.sin(a)} stroke={A.hex} strokeWidth={4} strokeLinecap="round" />; })}</g>
    </svg>
    <div style={{ position: "absolute", left: 40, right: 40, top: 300, textAlign: "center", fontWeight: 800, letterSpacing: "0.02em", lineHeight: 1.02 }}>
      <div style={{ fontSize: 60, color: NOIR.branco, textShadow: "0 0 30px rgba(255,255,255,0.28)" }}>O IMÓVEL</div>
      <div style={{ fontSize: 110, color: A.hex }}>DIFERENTE</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1610, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.35)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
