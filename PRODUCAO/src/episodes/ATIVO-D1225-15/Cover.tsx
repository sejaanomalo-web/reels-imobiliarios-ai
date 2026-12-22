import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, F } from "../../theme";
import { A, Figura, FundoNoir, Holofote, NOIR, aa } from "../../estilos/pictograma";

const L = "rgba(244,244,242,0.75)";
const Tela: React.FC<{ x: number; children: React.ReactNode }> = ({ x, children }) => (
  <g>
    <rect x={x - 180} y={670} width={360} height={260} rx={16} fill="rgba(8,8,8,0.95)" stroke={A.hex} strokeWidth={5} style={{ filter: `drop-shadow(0 0 14px ${aa(0.5)})` }} />
    <rect x={x - 70} y={700} width={140} height={196} rx={8} fill="none" stroke="rgba(244,244,242,0.5)" strokeWidth={3} />
    {children}
    <line x1={x - 20} y1={930} x2={x - 50} y2={980} stroke={L} strokeWidth={4} />
    <line x1={x + 20} y1={930} x2={x + 50} y2={980} stroke={L} strokeWidth={4} />
  </g>
);

/** Capa — ATIVO-D1225-15 (Segundo modelo): duas telas, o mesmo filme com capas diferentes. */
export const D1225_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={3} verde={0.1} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1240} x2={1080} y2={1240} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={300} chao={1240} w={560} p={0.7} />
      <Holofote x={780} chao={1240} w={560} p={0.7} />
      <Tela x={300}><path transform="translate(300 798) scale(2.4)" d="M0 16 C-22 2 -20 -16 -9 -16 C-4 -16 -1 -12 0 -9 C1 -12 4 -16 9 -16 C20 -16 22 2 0 16 Z" fill="none" stroke={A.hex} strokeWidth={3} /></Tela>
      <Tela x={780}>
        <g transform="translate(780 798) scale(2.3)" fill="none" stroke={A.hex} strokeWidth={3} strokeLinecap="round"><circle r={18} /><path d="M-9 -6 q3 -4 6 0 M3 -6 q3 -4 6 0" /><path d="M-10 4 Q0 16 10 4 Z" /></g>
      </Tela>
      <Figura t={0} x={300} y={1240} s={0.55} pose="sentado" tom="luz" respira={false} />
      <Figura t={0} x={780} y={1240} s={0.55} pose="sentado" tom="luz" flip respira={false} />
    </svg>
    <div style={{ position: "absolute", left: 40, right: 40, top: 290, textAlign: "center", fontWeight: 800, letterSpacing: "0.02em", lineHeight: 1.02 }}>
      <div style={{ fontSize: 62, color: NOIR.branco, textShadow: "0 0 30px rgba(255,255,255,0.28)" }}>O MESMO FILME</div>
      <div style={{ fontSize: 88, color: A.hex, textShadow: `0 0 34px ${aa(0.45)}` }}>CAPAS DIFERENTES</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1610, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.35)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
