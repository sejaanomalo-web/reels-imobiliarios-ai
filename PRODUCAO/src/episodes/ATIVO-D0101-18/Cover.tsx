import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA, TRACO } from "../../estilos/planta";
import { Tabuleiro } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0101-18 (Terceiro modelo): o tabuleiro como loteamento, sem o nome de quem criou. */
export const D0101_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <Tabuleiro x={240} y={140} cel={120} p={1} lotes={1} casas={1} andar={2} />
      <text x={540} y={420} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={36}>CRIADO POR</text>
      <line x1={400} y1={510} x2={680} y2={510} stroke={C.warn} strokeWidth={TRACO + 3} strokeDasharray="16 12" />
      <text x={540} y={494} textAnchor="middle" fill={C.warn} fontFamily={M} fontWeight={700} fontSize={64}>???</text>
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 88, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      A inventora<br />do <span style={{ color: A.hex }}>tabuleiro</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1310, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      E A PARCERIA SEM NADA ESCRITO
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
