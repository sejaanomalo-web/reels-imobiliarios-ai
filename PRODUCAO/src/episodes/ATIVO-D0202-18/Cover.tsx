import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Igreja, Troncos } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0202-18 (Terceiro modelo): a igreja sobre os troncos na lama. */
export const D0202_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <g transform="translate(540 430) scale(1.1)"><Igreja /></g><path d="M90 442 H990" stroke={C.muted} strokeWidth={10} /><Troncos x={270} y={464} w={540} h={160} n={19} p={1} /><Troncos x={270} y={630} w={540} h={130} n={19} p={1} />
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      Uma cidade<br /><span style={{ color: A.hex }}>em cima de árvores</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      VENEZA · + DE 1 MILHÃO
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
