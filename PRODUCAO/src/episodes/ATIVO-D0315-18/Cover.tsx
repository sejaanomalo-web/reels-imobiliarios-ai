import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Cav, Csv, Liv, Tor } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0315-18 (Terceiro modelo): o cavaleiro chegando à vila com o livro acima. */
export const D0315_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <Liv x={540} y={230} s={1.05} on={1} />
      <path d="M80 746 H1000" fill="none" stroke="#F4F4F2" strokeWidth={13} strokeLinecap="round" />
      <Tor x={760} y={740} s={1.0} /><Csv x={590} y={740} s={1.0} /><Csv x={900} y={740} s={0.95} />
      <Cav x={290} y={740} s={1.2} />
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      O livro do<br /><span style={{ color: A.hex }}>juízo final</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      INGLATERRA · 1086
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
