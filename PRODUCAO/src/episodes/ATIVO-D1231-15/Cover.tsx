import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, LINHA, Prancha, SOMBRA, TRACO } from "../../estilos/planta";

const M = "JetBrains Mono";

/** Capa — ATIVO-D1231-15 (Terceiro modelo): o elogio riscado e o detalhe no lugar. */
export const D1231_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <rect x={110} y={130} width={860} height={250} fill="none" stroke={LINHA} strokeWidth={TRACO + 1} />
      <text x={540} y={290} textAnchor="middle" fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={120}>elegante</text>
      <line x1={290} y1={262} x2={790} y2={262} stroke={C.warn} strokeWidth={12} />
      <path d="M 540 400 v 70 m -26 -28 l 26 28 l 26 -28" fill="none" stroke={A.hex} strokeWidth={TRACO + 3} strokeLinecap="round" strokeLinejoin="round" />
      <rect x={110} y={500} width={860} height={250} fill="none" stroke={A.hex} strokeWidth={TRACO + 2} />
      <text x={540} y={660} textAnchor="middle" fill={A.hex} fontFamily={F.sans} fontWeight={800} fontSize={120}>limão</text>
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 88, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      Troque elogio<br />por <span style={{ color: A.hex }}>detalhe</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1310, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      NO SEU PRÓXIMO ANÚNCIO
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
