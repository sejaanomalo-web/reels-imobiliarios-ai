import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, F } from "../../theme";
import { A, Figura, FundoNoir, Holofote, NOIR, Icone, aa } from "../../estilos/pictograma";

/** Capa — ATIVO-D1218-08 (Segundo modelo): a assinatura que faltou. */
export const D1218_08Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={3} verde={0.15} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1220} x2={1080} y2={1220} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={230} chao={1220} w={380} p={0.8} />
      <Holofote x={850} chao={1220} w={380} p={0.6} cor="#FFD9D4" />
      <rect x={390} y={720} width={300} height={380} rx={10} fill="rgba(10,10,10,0.9)" stroke={NOIR.branco} strokeWidth={3} />
      {[0, 1, 2, 3].map((i) => <line key={i} x1={424} y1={774 + i * 34} x2={656} y2={774 + i * 34} stroke="rgba(244,244,242,0.35)" strokeWidth={3} />)}
      <line x1={414} y1={1030} x2={524} y2={1030} stroke="rgba(244,244,242,0.6)" strokeWidth={2.5} />
      <path d="M424 1018 c 14 -26 22 -26 26 0 s 14 18 24 -8 s 12 -14 22 4 s 16 10 28 -6" fill="none" stroke={NOIR.branco} strokeWidth={4} strokeLinecap="round" />
      <line x1={556} y1={1030} x2={666} y2={1030} stroke={NOIR.vermelho} strokeWidth={4} strokeDasharray="8 8" />
      <Icone nome="x" x={611} y={985} r={30} tom="vermelho" />
      <Figura t={1} x={230} y={1220} s={0.58} pose="apontando" tom="luz" />
      <Figura t={2} x={850} y={1220} s={0.58} pose="pe" tom="cinza" flip />
    </svg>
    <div style={{ position: "absolute", left: 40, right: 40, top: 300, textAlign: "center", fontWeight: 800, letterSpacing: "0.02em", lineHeight: 1.02 }}>
      <div style={{ fontSize: 64, color: NOIR.branco, textShadow: "0 0 30px rgba(255,255,255,0.28)" }}>A ASSINATURA</div>
      <div style={{ fontSize: 120, color: A.hex }}>QUE FALTOU</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1610, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.35)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
