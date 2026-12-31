import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Cof, Obr } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0330-18 (Terceiro modelo): os prédios pela metade ligados a um cofre só. */
export const D0330_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      {[0, 1, 2].map((i) => <g key={i}><Obr x={250 + i * 290} y={420} s={0.78} n={2 + (i % 2)} k={C.text} /><path d={`M${250 + i * 290} 440 V510 L${500 + i * 40} 570`} fill="none" stroke={A.hex} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" /></g>)}
      <Cof x={540} y={700} s={1.3} k={A.hex} />
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      A construtora<br /><span style={{ color: A.hex }}>que parou tudo</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      BRASIL, 1999 · ILUSTRAÇÃO
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
