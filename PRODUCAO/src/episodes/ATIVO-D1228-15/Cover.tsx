import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, Figura, FundoNoir, Holofote } from "../../estilos/pictograma";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa — ATIVO-D1228-15 (Segundo modelo): o visitante e dois relógios, 3:00 e 3:20. */
export const D1228_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={0.6} verde={0.3} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1180} x2={1080} y2={1180} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={540} chao={1180} w={420} p={0.6} cor={A.hex} />
      {[[300, 0, "#F4F4F2"], [780, 20, A.hex]].map(([x, m, cor]) => {
        const am = ((m as number) / 60) * Math.PI * 2 - Math.PI / 2;
        const ah = ((3 + (m as number) / 60) / 12) * Math.PI * 2 - Math.PI / 2;
        return (
          <g key={x as number}>
            <circle cx={x as number} cy={800} r={90} fill="rgba(8,8,8,0.92)" stroke={cor as string} strokeWidth={5} />
            <line x1={x as number} y1={800} x2={(x as number) + Math.cos(ah) * 45} y2={800 + Math.sin(ah) * 45} stroke={cor as string} strokeWidth={7} strokeLinecap="round" />
            <line x1={x as number} y1={800} x2={(x as number) + Math.cos(am) * 70} y2={800 + Math.sin(am) * 70} stroke={cor as string} strokeWidth={5} strokeLinecap="round" />
          </g>
        );
      })}
      <Figura t={0.4} x={540} y={1180} s={0.6} pose="pe" tom="luz" />
    </svg>
    <div style={{ position: "absolute", left: 80, right: 80, top: 290, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 74, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>O desfile</div>
      <div style={{ fontWeight: 800, fontSize: 90, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>das três</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
