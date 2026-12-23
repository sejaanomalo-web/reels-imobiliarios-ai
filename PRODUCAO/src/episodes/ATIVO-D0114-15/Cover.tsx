import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Etiqueta } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0114-15 (Terceiro modelo): o número 6 com a etiqueta MEIA. */
export const D0114_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <text x={430} y={690} textAnchor="middle" fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={660}>6</text><g transform="translate(770 330) scale(1.15)"><Etiqueta x={0} y={0} k="MEIA" p={1} bal={-5} /></g>
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      Por que o brasileiro<br /><span style={{ color: A.hex }}>fala meia?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      E O QUE ISSO TEM A VER COM VENDA
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
