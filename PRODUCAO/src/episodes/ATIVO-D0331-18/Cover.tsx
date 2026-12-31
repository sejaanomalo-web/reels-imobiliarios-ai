import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Sol, Tor } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0331-18 (Terceiro modelo): a rua escura entre dois prédios altos. */
export const D0331_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <Sol x={540} y={150} s={1.1} k={A.hex} />
      <Tor x={270} y={790} w={360} n={11} k={C.text} />
      <Tor x={810} y={790} w={360} n={11} k={C.text} />
      <path d="M540 270 V470" fill="none" stroke={A.hex} strokeWidth={20} strokeDasharray="36 28" strokeLinecap="round" />
      <path d="M484 530 L596 642 M596 530 L484 642" fill="none" stroke={C.warn} strokeWidth={24} strokeLinecap="round" />
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      O bairro onde o<br /><span style={{ color: A.hex }}>sol não chegava</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      HONG KONG, 1987 · ILUSTRAÇÃO
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
