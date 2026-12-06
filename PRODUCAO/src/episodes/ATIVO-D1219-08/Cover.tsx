import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, F } from "../../theme";
import { A, Figura, FundoNoir, Holofote, NOIR, Icone, aa } from "../../estilos/pictograma";

/** Capa — ATIVO-D1219-08 (Segundo modelo): o dono que não mora. */
export const D1219_08Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={3} verde={0.12} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1220} x2={1080} y2={1220} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={230} chao={1220} w={360} p={0.85} />
      <Holofote x={700} chao={1220} w={460} p={0.55} cor="#FFE6BE" />
      <path d="M490 896 L700 760 L910 896" fill="none" stroke={NOIR.branco} strokeWidth={4} strokeLinejoin="round" />
      <rect x={510} y={890} width={380} height={330} fill="rgba(8,8,8,0.85)" stroke={NOIR.branco} strokeWidth={4} />
      <rect x={740} y={950} width={110} height={90} fill="rgba(244,244,242,0.4)" stroke={NOIR.branco} strokeWidth={3} />
      <rect x={550} y={1040} width={100} height={180} fill="rgba(8,8,8,0.95)" stroke={NOIR.vermelho} strokeWidth={3.5} />
      <Icone nome="cadeado" x={600} y={1120} r={34} tom="vermelho" brilho />
      <Figura t={2} x={790} y={1220} s={0.42} pose="sentado" tom="cinza" flip />
      <Figura t={1} x={230} y={1220} s={0.58} pose="cabisbaixo" tom="luz" item="chave" />
    </svg>
    <div style={{ position: "absolute", left: 40, right: 40, top: 300, textAlign: "center", fontWeight: 800, letterSpacing: "0.02em", lineHeight: 1.02 }}>
      <div style={{ fontSize: 64, color: NOIR.branco, textShadow: "0 0 30px rgba(255,255,255,0.28)" }}>O DONO QUE</div>
      <div style={{ fontSize: 120, color: A.hex }}>NÃO MORA</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1610, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.35)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
