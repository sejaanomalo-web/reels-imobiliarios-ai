import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Pnt } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0308-18 (Terceiro modelo): a ponte de duas torres pela metade. */
export const D0308_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <Pnt x={540} y={500} s={0.96} p={0.52} cor={A.hex} /><path d="M110 640 q21.5 -20 43 0 t43 0 t43 0 t43 0 t43 0 t43 0 t43 0 t43 0 t43 0 t43 0 t43 0 t43 0 t43 0 t43 0 t43 0 t43 0 t43 0 t43 0 t43 0 t43 0" stroke={C.muted} strokeWidth={10} fill="none" strokeLinecap="round" /><text x={540} y={760} textAnchor="middle" fontFamily="Manrope" fontWeight={800} fontSize={64} fill={C.text}>quem continuou?</text>
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      A ponte seguiu<br /><span style={{ color: A.hex }}>sem o engenheiro</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      NOVA YORK · 1883
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
