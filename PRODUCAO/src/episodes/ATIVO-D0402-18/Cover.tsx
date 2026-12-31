import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Ilh, Nav } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0402-18 (Terceiro modelo): o navio chegando à ilha. */
export const D0402_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <Nav x={330} y={330} s={0.88} k={C.text} />
      <path d="M110 346 q34 -26 68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0 t68 0" fill="none" stroke={C.muted} strokeWidth={13} strokeLinecap="round" />
      <Ilh x={540} y={620} s={1.36} k={A.hex} />
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      A ilha de<br /><span style={{ color: A.hex }}>60 florins</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      MANHATTAN, 1626 · ILUSTRAÇÃO
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
