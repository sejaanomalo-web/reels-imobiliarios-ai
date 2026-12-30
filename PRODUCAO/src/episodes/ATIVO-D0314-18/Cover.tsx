import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Plc, Prn } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0314-18 (Terceiro modelo): a rua com as placas caindo e a fachada antiga aparecendo. */
export const D0314_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <Prn x={230} y={740} w={260} h={440} f={4} c={3} />
      <Prn x={540} y={740} w={310} h={540} f={5} c={4} det={1} />
      <Prn x={850} y={740} w={260} h={400} f={3} c={3} />
      <path d="M80 746 H1000" fill="none" stroke="#F4F4F2" strokeWidth={13} strokeLinecap="round" />
      <Plc x={230} y={500} w={290} h={200} q={0} /><Plc x={850} y={540} w={290} h={200} q={0.35} r={40} />
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      A cidade que arrancou<br /><span style={{ color: A.hex }}>as placas</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      SÃO PAULO · 2007
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
