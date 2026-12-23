import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Cadeira, Gente } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0104-12 (Terceiro modelo): três cadeiras acesas e a fila de clientes em planta. */
export const D0104_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      {[0, 1, 2].map((i) => <Cadeira key={i} x={300 + i * 240} y={300} s={2.1} on={1} />)}
      {Array.from({ length: 18 }, (_, i) => <Gente key={i} x={160 + (i % 9) * 95} y={560 + Math.floor(i / 9) * 100} s={1.15} />)}
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      E se só coubessem<br /><span style={{ color: A.hex }}>três clientes?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1310, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      QUAIS VOCÊ ESCOLHERIA?
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
