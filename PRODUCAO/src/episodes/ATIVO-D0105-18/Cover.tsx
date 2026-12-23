import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Caco, Escada } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0105-18 (Terceiro modelo): a escada com os primeiros degraus de azulejo e os cacos. */
export const D0105_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <g transform="translate(-162 -145) scale(1.3)"><Escada f={(i) => (i < 5 ? 1 : 0)} /></g>
      <Caco x={210} y={700} s={2.1} on rot={-12} /><Caco x={880} y={640} s={1.7} v={1} rot={24} /><Caco x={860} y={790} s={1.9} v={2} rot={-30} />
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      Tudo começou<br /><span style={{ color: A.hex }}>com entulho</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1310, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      RIO DE JANEIRO, 1990
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
