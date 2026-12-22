import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, F } from "../../theme";
import { A, Figura, FundoNoir, Holofote, NOIR, aa } from "../../estilos/pictograma";

/** Capa — ATIVO-D1225-08 (Segundo modelo): a folhinha em 1/JAN e o carnê IPTU 2027 entre vendedor e comprador. */
export const D1225_08Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={3} verde={0.1} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1240} x2={1080} y2={1240} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={540} chao={1240} w={860} p={0.8} />
      <g transform="translate(540 700)">
        <rect x={-110} y={-120} width={220} height={220} rx={14} fill="rgba(8,8,8,0.95)" stroke={A.hex} strokeWidth={5} style={{ filter: `drop-shadow(0 0 14px ${aa(0.55)})` }} />
        <rect x={-110} y={-120} width={220} height={56} rx={14} fill={aa(0.22)} />
        <text x={0} y={-80} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={30} fill={A.hex}>JAN · 2027</text>
        <text x={0} y={58} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={110} fill={A.hex}>1</text>
      </g>
      <g transform="translate(540 990) rotate(-8)">
        {[2, 1, 0].map((i) => <rect key={i} x={-90 + i * 6} y={-60 - i * 6} width={180} height={120} rx={8} fill="rgba(8,8,8,0.95)" stroke={i ? "rgba(244,244,242,0.35)" : NOIR.vermelho} strokeWidth={i ? 2 : 4} />)}
        <text x={0} y={-16} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={30} fill={NOIR.vermelho}>IPTU 2027</text>
        <text x={0} y={40} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={40} fill={NOIR.vermelho}>?</text>
      </g>
      <Figura t={0} x={190} y={1240} s={0.6} pose="pe" tom="luz" respira={false} />
      <Figura t={0} x={890} y={1240} s={0.6} pose="bracosAbertos" tom="luz" flip respira={false} />
    </svg>
    <div style={{ position: "absolute", left: 40, right: 40, top: 290, textAlign: "center", fontWeight: 800, letterSpacing: "0.02em", lineHeight: 1.02 }}>
      <div style={{ fontSize: 62, color: NOIR.branco, textShadow: "0 0 30px rgba(255,255,255,0.28)" }}>QUEM PAGA O</div>
      <div style={{ fontSize: 96, color: A.hex, textShadow: `0 0 34px ${aa(0.45)}` }}>IPTU DE 2027?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1610, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.35)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
