import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, LINHA, Prancha, SOMBRA, TRACO } from "../../estilos/planta";

const M = "JetBrains Mono";

/** Capa — ATIVO-D1229-15 (Terceiro modelo): o prédio e a rota tracejada de 360° em volta dele. */
export const D1229_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={380} h={900}>
      <rect x={390} y={260} width={300} height={320} fill="none" stroke={LINHA} strokeWidth={TRACO} />
      <path d="M 540 640 L 310 640 L 310 180 L 770 180 L 770 640 L 540 640" fill="none" stroke={A.hex} strokeWidth={TRACO + 1} strokeDasharray="16 12" />
      <text x={540} y={440} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={56}>360°</text>
      <text x={540} y={110} textAnchor="middle" fill={C.warn} fontFamily={M} fontWeight={700} fontSize={30}>OS FUNDOS</text>
    </Prancha>
    <div style={{ position: "absolute", left: 90, right: 90, top: 270, textAlign: "center", fontWeight: 800, fontSize: 72, lineHeight: 1.02, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      A volta <span style={{ color: A.hex }}>dos bombeiros</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 30, letterSpacing: "0.12em", color: C.muted, textShadow: SOMBRA }}>
      ANTES DE CAPTAR, DÊ A VOLTA
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
