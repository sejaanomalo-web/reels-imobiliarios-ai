import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Mesa, PlantaFam } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0109-12 (Terceiro modelo): a planta da casa com mais uma pessoa no menor cômodo. */
export const D0109_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <g transform="translate(108 120) scale(0.96)"><PlantaFam /><Mesa x={262} y={514} /><g fill={A.hex} transform="translate(760 150) scale(2.4)"><path d="M-25 28 C-25 -3 25 -3 25 28 Z" /><circle cy={-16} r={13} /></g><text x={760} y={50} textAnchor="middle" fill={A.hex} fontFamily={F.sans} fontWeight={800} fontSize={56}>+1</text></g>
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      E se morasse<br /><span style={{ color: A.hex }}>mais alguém aqui?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      O TESTE DO MENOR CÔMODO
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
