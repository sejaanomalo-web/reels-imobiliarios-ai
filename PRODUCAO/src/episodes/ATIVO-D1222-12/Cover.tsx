import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, F } from "../../theme";
import { A, Figura, FundoNoir, Halo, Holofote, NOIR, aa } from "../../estilos/pictograma";

/** Capa — ATIVO-D1222-12 (Segundo modelo): o cronômetro parado em 18 S e a fala cortada entre duas figuras. */
export const D1222_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={3} verde={0.1} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1230} x2={1080} y2={1230} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={540} chao={1230} w={700} p={0.8} />
      <Halo x={540} y={800} r={220} p={0.25} cor={NOIR.vermelho} />
      <g transform="translate(540 800)">
        <circle r={130} fill="rgba(8,8,8,0.9)" stroke={NOIR.vermelho} strokeWidth={6} />
        <rect x={-20} y={-162} width={40} height={22} rx={4} fill="none" stroke={NOIR.vermelho} strokeWidth={4} />
        <line x1={0} y1={0} x2={70} y2={-58} stroke={NOIR.vermelho} strokeWidth={6} strokeLinecap="round" />
        <text x={0} y={60} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={64} fill={NOIR.vermelho}>18 S</text>
      </g>
      <Figura t={0} x={290} y={1230} s={0.62} pose="pe" tom="cinza" respira={false} />
      <Figura t={0} x={790} y={1230} s={0.62} pose="pe" tom="luz" flip respira={false} />
      {[[750, 690], [670, 620], [600, 560]].map(([a, b], i) => <line key={i} x1={a} y1={1050} x2={b} y2={1050} stroke={NOIR.branco} strokeWidth={7} strokeLinecap="round" />)}
      <g transform="translate(520 1050)"><line x1={-18} y1={-18} x2={18} y2={18} stroke={NOIR.vermelho} strokeWidth={7} strokeLinecap="round" /><line x1={18} y1={-18} x2={-18} y2={18} stroke={NOIR.vermelho} strokeWidth={7} strokeLinecap="round" /></g>
    </svg>
    <div style={{ position: "absolute", left: 40, right: 40, top: 300, textAlign: "center", fontWeight: 800, letterSpacing: "0.02em", lineHeight: 1.02 }}>
      <div style={{ fontSize: 64, color: NOIR.branco, textShadow: "0 0 30px rgba(255,255,255,0.28)" }}>INTERROMPIDO</div>
      <div style={{ fontSize: 92, color: A.hex, textShadow: `0 0 34px ${aa(0.45)}` }}>AOS 18 SEGUNDOS</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1610, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.35)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
