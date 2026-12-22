import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa, Figura, FundoNoir, Holofote, Icone } from "../../estilos/pictograma";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa — ATIVO-D1227-21 (Segundo modelo): o corretor e o cliente ligados pelo fio de luz verde. */
export const D1227_21Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={0.6} verde={0.4} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1180} x2={1080} y2={1180} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={280} chao={1180} w={400} p={0.6} />
      <Holofote x={800} chao={1180} w={400} p={0.6} cor={A.hex} />
      <Icone nome="casa" x={930} y={1040} r={64} tom="branco" p={1} />
      <line x1={320} y1={880} x2={760} y2={880} stroke={A.hex} strokeWidth={4} strokeDasharray="10 10" />
      <line x1={320} y1={880} x2={760} y2={880} stroke={aa(0.4)} strokeWidth={14} style={{ filter: "blur(8px)" }} />
      <Figura t={0.4} x={280} y={1180} s={0.58} pose="pe" tom="luz" />
      <Figura t={0.4} x={800} y={1180} s={0.58} pose="pe" tom="luz" flip />
    </svg>
    <div style={{ position: "absolute", left: 80, right: 80, top: 290, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 74, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>A venda que</div>
      <div style={{ fontWeight: 800, fontSize: 90, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>você perdeu</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
