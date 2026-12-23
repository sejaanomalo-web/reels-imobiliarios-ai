import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA, TRACO } from "../../estilos/planta";
import { EtiquetaPreco, Msg } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0102-12 (Terceiro modelo): a mensagem com etiqueta de preço. */
export const D0102_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <Msg x={540} y={330} w={800} h={300} cor={C.text} texto="“Oi, sumido”" size={98} traco={TRACO + 3} />
      <EtiquetaPreco x={720} y={480} texto="R$ 10" p={1} cor={C.warn} rot={-6} s={1.5} />
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      E se cada mensagem<br />custasse <span style={{ color: A.hex }}>R$ 10?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1310, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      QUANTO VOCÊ JÁ TERIA GASTADO?
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
