import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, Figura, FundoNoir, NOIR } from "../../estilos/pictograma";
import { Pe } from "./scenes/Scenes";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
/** Capa — ATIVO-D0131-15 (Segundo modelo): o visitante, as pegadas e quem observa. */
export const D0131_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={0.6} verde={0.3} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <path d="M60 1300 H1020" stroke={NOIR.cinza} strokeWidth={8} />
      {[250, 540, 830].map((x) => <rect key={x} x={x - 110} y={640} width={220} height={190} rx={8} fill="none" stroke={NOIR.branco} strokeWidth={10} opacity={0.7} />)}
      <Figura t={0.5} x={760} y={1290} s={1.35} pose="pe" tom="verde" /><Figura t={0.5} x={210} y={1290} s={1.35} pose="apontando" tom="luz" />
      {[0, 1, 2, 3, 4].map((i) => <Pe key={i} x={330 + i * 100} y={1345} g={90} s={1.05} />)}
    </svg>
    <div style={{ position: "absolute", left: 60, right: 60, top: 330, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>O museu olha</div>
      <div style={{ fontWeight: 800, fontSize: 86, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>os seus pés</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
