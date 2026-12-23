import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Placa } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0115-15 (Terceiro modelo): a placa de vende-se com duas informações. */
export const D0115_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <g transform="translate(540 380)"><Placa w={860} h={420} cor={A.hex} cheia poste={210}><text y={-24} textAnchor="middle" fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={158}>VENDE-SE</text><text y={132} textAnchor="middle" fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={104}>90000-0000</text></Placa></g>
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      Sua placa tem<br /><span style={{ color: A.hex }}>3 segundos</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      PASSE DE CARRO E TENTE LER
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
