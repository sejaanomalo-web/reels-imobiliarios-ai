import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Gt } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0321-18 (Terceiro modelo): a formatura com trinta e dois homens apagados e ela acesa. */
export const D0321_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      {Array.from({ length: 32 }, (_, i) => { const j = Math.floor(i / 11), n = j === 2 ? 10 : 11; return <g key={i} opacity={0.55}><Gt x={540 + (i - j * 11 - (n - 1) / 2) * 84} y={210 + j * 140} s={1.05} cor={C.text} f /></g>; })}
      <Gt x={540} y={800} s={2.7} cor={A.hex} f m />
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      Trinta e dois homens<br /><span style={{ color: A.hex }}>e ela</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      CURITIBA, 1945 · ILUSTRAÇÃO
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
