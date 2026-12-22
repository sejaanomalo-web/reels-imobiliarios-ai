import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, FundoNoir, Holofote, Icone, NOIR } from "../../estilos/pictograma";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa — ATIVO-D1229-21 (Segundo modelo): três casas; a do meio ganha o apelido em verde. */
export const D1229_21Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={0.6} verde={0.3} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1180} x2={1080} y2={1180} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={540} chao={1180} w={360} p={0.6} cor={A.hex} />
      {[[220, "AP 0342", false], [540, "DA VARANDA VERDE", true], [860, "AP 0889", false]].map(([x, txt, v]) => (
        <g key={x as number}>
          <Icone nome="casa" x={x as number} y={900} r={80} tom={v ? "verde" : "cinza"} />
          <text x={x as number} y={1060} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={v ? 34 : 28} fill={v ? A.hex : NOIR.cinza}>{txt as string}</text>
        </g>
      ))}
    </svg>
    <div style={{ position: "absolute", left: 80, right: 80, top: 290, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 72, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>O apartamento</div>
      <div style={{ fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>da varanda verde</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
