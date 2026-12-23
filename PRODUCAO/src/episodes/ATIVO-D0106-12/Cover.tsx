import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Contorno, FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Fala, Gente } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0106-12 (Terceiro modelo): quatro clientes na mesma sala com respostas que não batem. */
export const D0106_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <Contorno x={110} y={60} w={860} h={700} p={1} tom="accent" />
      {[[320, 330], [760, 330], [320, 690], [760, 690]].map(([x, y], i) => <Gente key={i} x={x} y={y} s={2.1} cheio />)}
      <Fala x={320} y={226} p={1} l={["“tem pressa”"]} w={370} size={48} /><Fala x={760} y={226} p={1} l={["“não tem”"]} w={330} size={48} cor={C.warn} />
      <Fala x={320} y={586} p={1} l={["“aceita carro”"]} w={390} size={48} /><Fala x={760} y={586} p={1} l={["“não aceita”"]} w={360} size={48} cor={C.warn} />
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      E se eles<br /><span style={{ color: A.hex }}>se falassem?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1310, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      4 CLIENTES, 1 IMÓVEL
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
