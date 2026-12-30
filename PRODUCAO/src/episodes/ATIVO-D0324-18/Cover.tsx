import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Chr, Prl, Rio } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0324-18 (Terceiro modelo): o Parlamento com as linhas de cheiro subindo do rio. */
export const D0324_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <Prl x={570} y={620} s={1.3} k={C.text} />
      <path d="M90 628 H990" fill="none" stroke={C.muted} strokeWidth={14} strokeLinecap="round" />
      <Rio y={690} k={A.hex} t={0.4} />
      <Chr xs={[130, 205]} y={600} h={240} k={A.hex} t={0.5} />
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      O verão que parou<br /><span style={{ color: A.hex }}>o Parlamento</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      LONDRES, 1858 · ILUSTRAÇÃO
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
