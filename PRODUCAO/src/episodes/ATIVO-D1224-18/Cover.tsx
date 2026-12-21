import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, F } from "../../theme";
import { A, Figura, FundoNoir, Halo, Holofote, NOIR, aa } from "../../estilos/pictograma";

const TOPO = 560, BASE = 1120, CX = 540, LARG = 440;
const PTS: [number, number][] = Array.from({ length: 7 }, (_, i) => {
  const y = TOPO + 70 + ((BASE - 40 - (TOPO + 70)) / 6) * i;
  const b = ((y - TOPO) / (BASE - TOPO)) * (LARG / 2) - 14;
  return [i % 2 ? CX + b : CX - b, y];
});
const segs = PTS.slice(1).map((p, i) => Math.hypot(p[0] - PTS[i][0], p[1] - PTS[i][1]));
const TOT = segs.reduce((a, b) => a + b, 0);
const em = (u: number): [number, number] => {
  let d = u * TOT;
  for (let i = 0; i < segs.length; i++) {
    if (d <= segs[i] || i === segs.length - 1) { const k = Math.min(1, d / segs[i]); return [PTS[i][0] + (PTS[i + 1][0] - PTS[i][0]) * k, PTS[i][1] + (PTS[i + 1][1] - PTS[i][1]) * k]; }
    d -= segs[i];
  }
  return PTS[6];
};

/** Capa — ATIVO-D1224-18 (Segundo modelo): a árvore de 1882 com os 80 pontos acesos no escuro. */
export const D1224_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={3} verde={0.1} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1240} x2={1080} y2={1240} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={540} chao={1240} w={760} p={0.8} />
      <Halo x={540} y={860} r={380} p={0.3} />
      <path d={`M${CX} ${TOPO} L${CX + LARG / 2} ${BASE} L${CX - LARG / 2} ${BASE} Z`} fill="none" stroke="rgba(244,244,242,0.75)" strokeWidth={4} strokeLinejoin="round" />
      <rect x={CX - 30} y={BASE} width={60} height={120} fill="none" stroke="rgba(244,244,242,0.75)" strokeWidth={4} />
      <polyline points={PTS.map((p) => p.join(",")).join(" ")} fill="none" stroke="rgba(244,244,242,0.4)" strokeWidth={2} />
      {Array.from({ length: 80 }, (_, i) => { const [x, y] = em((i + 0.5) / 80); return <circle key={i} cx={x} cy={y} r={7} fill={NOIR.branco} style={{ filter: "drop-shadow(0 0 8px rgba(255,255,255,0.8))" }} />; })}
      <path d={`M${CX} ${TOPO - 34} l9 22 l24 2 l-18 15 l6 23 l-21 -12 l-21 12 l6 -23 l-18 -15 l24 -2 Z`} fill={A.hex} stroke="rgba(244,244,242,0.75)" strokeWidth={3} />
      <Figura t={0} x={190} y={1240} s={0.6} pose="apontando" tom="luz" respira={false} />
    </svg>
    <div style={{ position: "absolute", left: 40, right: 40, top: 290, textAlign: "center", fontWeight: 800, letterSpacing: "0.02em", lineHeight: 1.02 }}>
      <div style={{ fontSize: 60, color: NOIR.branco, textShadow: "0 0 30px rgba(255,255,255,0.28)" }}>1882: NÃO EXPLICOU</div>
      <div style={{ fontSize: 92, color: A.hex, textShadow: `0 0 34px ${aa(0.45)}` }}>ACENDEU</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1610, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.35)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
