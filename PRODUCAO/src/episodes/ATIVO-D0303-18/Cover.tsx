import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Htl, Rlt } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0303-18 (Terceiro modelo): o hotel comprido e a roleta riscada. */
export const D0303_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <path d="M90 480 H990" stroke={C.text} strokeWidth={13} strokeLinecap="round" /><Htl x={540} y={474} s={0.98} luz={0.45} /><Rlt x={540} y={680} r={130} cor={C.warn} /><path d="M430 570 L650 790" stroke={C.warn} strokeWidth={24} strokeLinecap="round" />
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      O hotel que<br /><span style={{ color: A.hex }}>perdeu o motivo</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      PETRÓPOLIS, 1946
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
