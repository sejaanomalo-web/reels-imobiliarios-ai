import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Crc, Lar } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0407-18 (Terceiro modelo): a carroça de mudança e as casas. */
export const D0407_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      {[200, 540, 880].map((x) => <Lar key={x} x={x} y={330} s={1.3} k={C.text} />)}
      <path d="M80 740 H1000" fill="none" stroke={C.text} strokeWidth={18} strokeLinecap="round" />
      <Crc x={510} y={730} s={1.3} k={A.hex} />
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      A cidade inteira<br /><span style={{ color: A.hex }}>no mesmo dia</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      NOVA YORK, 1º DE MAIO · ILUSTRAÇÃO
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
