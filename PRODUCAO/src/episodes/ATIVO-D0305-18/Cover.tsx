import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Csn, Fnt } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0305-18 (Terceiro modelo): a fronteira passando no meio da casa. */
export const D0305_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <path d="M90 640 H990" stroke={C.text} strokeWidth={13} strokeLinecap="round" /><Csn x={540} y={634} s={1.5} /><Fnt x={540} a={60} b={790} /><text x={220} y={750} textAnchor="middle" fontFamily="Manrope" fontWeight={800} fontSize={58} fill={C.text}>Bélgica</text><text x={860} y={750} textAnchor="middle" fontFamily="Manrope" fontWeight={800} fontSize={58} fill={C.text}>Holanda</text>
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      A casa que<br /><span style={{ color: A.hex }}>mudou de país</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      BAARLE
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
