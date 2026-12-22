import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, Figura, FundoNoir, Holofote, Icone, NOIR } from "../../estilos/pictograma";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa — ATIVO-D1226-12 (Segundo modelo): o pictograma do dono no corredor, a lâmpada queimada acesa em vermelho. */
export const D1226_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={1} verde={0} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1180} x2={1080} y2={1180} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={540} chao={1180} w={520} p={0.7} />
      <Icone nome="lampada" x={540} y={760} r={70} tom="vermelho" p={1} />
      <Figura t={0.4} x={540} y={1180} s={0.62} pose="apontando" tom="luz" />
      <rect x={760} y={900} width={110} height={200} rx={4} fill="none" stroke="rgba(244,244,242,0.75)" strokeWidth={4} />
      {[0, 1, 2].map((i) => <path key={i} d={`M${890 + i * 18} 940 q12 30 0 60`} fill="none" stroke={NOIR.vermelho} strokeWidth={4} />)}
    </svg>
    <div style={{ position: "absolute", left: 80, right: 80, top: 290, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 74, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>O dono como</div>
      <div style={{ fontWeight: 800, fontSize: 90, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>comprador</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
