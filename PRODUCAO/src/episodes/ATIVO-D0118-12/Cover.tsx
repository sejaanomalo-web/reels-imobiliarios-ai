import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Apto } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0118-12 (Terceiro modelo): a planta com o carimbo devolver. */
export const D0118_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <g transform="translate(540 430)"><Apto /><g transform="rotate(-7)"><rect x={-340} y={-96} width={680} height={192} rx={20} fill="#07080A" stroke={C.warn} strokeWidth={15} /><text x={0} y={44} textAnchor="middle" fill={C.warn} fontFamily={F.sans} fontWeight={800} fontSize={122}>DEVOLVER</text></g></g>
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      E se desse para<br /><span style={{ color: A.hex }}>devolver o imóvel?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      QUAL SERIA O MOTIVO?
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
