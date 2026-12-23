import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, Figura, FundoNoir, Halo, Holofote, NOIR } from "../../estilos/pictograma";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
const Casa: React.FC<{ x: number; on: boolean }> = ({ x, on }) => (
  <g>
    {on ? <Halo x={x} y={860} r={150} p={0.35} cor={A.hex} /> : null}
    <g fill="none" stroke={on ? A.hex : NOIR.branco} strokeWidth={5} strokeLinejoin="round" opacity={on ? 1 : 0.32}>
      <path d={`M${x - 74} 940 V830 L${x} 758 L${x + 74} 830 V940 Z`} /><rect x={x - 22} y={874} width={44} height={66} /><rect x={x - 56} y={840} width={26} height={26} /><rect x={x + 30} y={840} width={26} height={26} />
    </g>
  </g>
);

/** Capa — ATIVO-D1231-12 (Segundo modelo): casas acesas e apagadas em volta do corretor. */
export const D1231_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={0.6} verde={0.3} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1300} x2={1080} y2={1300} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={540} chao={1300} w={560} p={0.6} />
      <Casa x={180} on /><Casa x={420} on={false} /><Casa x={660} on /><Casa x={900} on={false} />
      <Figura t={0.4} x={540} y={1300} s={0.7} pose="pe" tom="luz" />
    </svg>
    <div style={{ position: "absolute", left: 60, right: 60, top: 330, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>E se a carteira</div>
      <div style={{ fontWeight: 800, fontSize: 108, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>zerasse?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
