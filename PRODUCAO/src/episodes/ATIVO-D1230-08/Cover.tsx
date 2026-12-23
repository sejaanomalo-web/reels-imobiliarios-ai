import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Regua } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D1230-08 (Terceiro modelo): a régua da inflação parada em 5,08%. */
export const D1230_08Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <Regua x={280} v={5.08} /><text x={690} y={400} textAnchor="middle" fill={A.hex} fontFamily={F.sans} fontWeight={800} fontSize={190} letterSpacing="-0.03em">5,08%</text>
      <text x={690} y={490} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={42}>IPCA-15 · 12 MESES</text>
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      Não use esse número<br /><span style={{ color: A.hex }}>no aluguel</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      O QUE VALE É O CONTRATO
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
