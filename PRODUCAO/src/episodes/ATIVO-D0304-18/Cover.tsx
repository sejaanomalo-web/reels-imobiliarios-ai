import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Cta, Fbr } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0304-18 (Terceiro modelo): a fábrica antiga sobre a cota de nove mil anos. */
export const D0304_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <path d="M90 520 H990" stroke={C.text} strokeWidth={13} strokeLinecap="round" /><Fbr x={540} y={514} s={1.15} on={1} /><Cta a={90} b={990} y={620} l={14} /><text x={540} y={770} textAnchor="middle" fontFamily="Manrope" fontWeight={800} fontSize={112} fill={C.text}>9.000</text>
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      Nove mil anos<br /><span style={{ color: A.hex }}>de aluguel</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      DUBLIN, 1759
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
