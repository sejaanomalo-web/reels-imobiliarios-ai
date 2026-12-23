import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Solo, Torre } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0107-18 (Terceiro modelo): a torre inclinada e o vão de terra do lado alto. */
export const D0107_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <g transform="translate(-40 40) scale(1.08)"><Solo furo={1} /><Torre ang={10} /></g>
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      Ninguém<br /><span style={{ color: A.hex }}>empurrou a torre</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      PISA, 1990–2001
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
