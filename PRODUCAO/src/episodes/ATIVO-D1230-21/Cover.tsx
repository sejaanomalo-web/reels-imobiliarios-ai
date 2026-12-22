import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";

const INK = "#16181D";

/** Capa — ATIVO-D1230-21 (Primeiro modelo): o corretor diante do relógio, com o celular sem resposta. */
export const D1230_21Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(540 800) scale(1.5)" stroke={INK} strokeLinecap="round">
        <circle r={120} fill="#F4F4F2" strokeWidth={12} />
        {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={-102} x2={0} y2={-88} strokeWidth={7} transform={`rotate(${i * 30})`} />)}
        <line x1={0} y1={0} x2={30} y2={-42} strokeWidth={13} />
        <line x1={0} y1={0} x2={-72} y2={-38} strokeWidth={9} stroke={C.warn} />
      </g>
      <Personagem t={0.5} x={540} y={1580} s={0.82} v={VIS.A} humor="espanto" braco={120} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 320, textAlign: "center", fontWeight: 800, fontSize: 86, lineHeight: 0.98, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      E se o cliente<br /><span style={{ color: A.hex }}>fosse você?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
