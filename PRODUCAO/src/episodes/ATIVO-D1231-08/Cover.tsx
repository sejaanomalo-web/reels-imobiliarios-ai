import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, LINHA, Prancha, SOMBRA } from "../../estilos/planta";
import { Coluna } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D1231-08 (Terceiro modelo): o aluguel antes e depois do IGP-M de 2026. */
export const D1231_08Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <path d="M150 690 H930" stroke={LINHA} strokeWidth={9} /><Coluna x={320} h={400} w={220} /><Coluna x={750} h={400} w={220} extra={80} />
      <text x={320} y={250} textAnchor="middle" fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={92} letterSpacing="-0.03em">R$ 2.000</text>
      <text x={750} y={170} textAnchor="middle" fill={A.hex} fontFamily={F.sans} fontWeight={800} fontSize={104} letterSpacing="-0.03em">R$ 2.135</text>
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      O aluguel vai subir.<br /><span style={{ color: A.hex }}>E o inquilino sabe?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      IGP-M DE 2026: 6,73%
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
