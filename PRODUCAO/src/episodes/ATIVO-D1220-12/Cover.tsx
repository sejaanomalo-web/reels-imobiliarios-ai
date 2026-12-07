import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, F } from "../../theme";
import { A, FundoNoir, Halo, Holofote, NOIR, aa } from "../../estilos/pictograma";

/** Capa — ATIVO-D1220-12 (Segundo modelo): a folha com a primeira linha acesa. */
export const D1220_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={3} verde={0.12} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1260} x2={1080} y2={1260} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={540} chao={1260} w={560} p={0.85} />
      <Halo x={540} y={780} r={240} p={0.35} cor={A.hex} />
      <rect x={320} y={690} width={440} height={540} rx={8} fill="rgba(10,10,10,0.92)" stroke={NOIR.branco} strokeWidth={3} />
      <rect x={340} y={740} width={400} height={56} rx={8} fill={aa(0.18)} stroke={A.hex} strokeWidth={3} />
      <line x1={356} y1={768} x2={724} y2={768} stroke={A.hex} strokeWidth={6} strokeLinecap="round" />
      {Array.from({ length: 8 }).map((_, i) => <line key={i} x1={356} y1={840 + i * 46} x2={724 - (i % 3 === 2 ? 90 : 0)} y2={840 + i * 46} stroke="rgba(244,244,242,0.3)" strokeWidth={3} />)}
    </svg>
    <div style={{ position: "absolute", left: 40, right: 40, top: 300, textAlign: "center", fontWeight: 800, letterSpacing: "0.02em", lineHeight: 1.02 }}>
      <div style={{ fontSize: 60, color: NOIR.branco, textShadow: "0 0 30px rgba(255,255,255,0.28)" }}>A RESPOSTA NA</div>
      <div style={{ fontSize: 100, color: A.hex }}>PRIMEIRA LINHA</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1610, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.35)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
