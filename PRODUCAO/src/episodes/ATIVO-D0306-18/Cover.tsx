import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Fal } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0306-18 (Terceiro modelo): duas casas só de fachada entre as vizinhas. */
export const D0306_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <path d="M90 640 H990" stroke={C.text} strokeWidth={13} strokeLinecap="round" />{[195, 425, 655, 885].map((x, i) => <Fal key={x} x={x} y={634} s={1.06} cor={i === 1 || i === 2 ? A.hex : C.text} />)}<text x={540} y={760} textAnchor="middle" fontFamily="Manrope" fontWeight={800} fontSize={64} fill={C.text}>cadê a casa?</text>
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      As casas que são<br /><span style={{ color: A.hex }}>só a frente</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      LONDRES
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
