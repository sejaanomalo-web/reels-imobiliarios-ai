import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Contorno, Cota, FundoPlanta, Prancha, Rota, SOMBRA } from "../../estilos/planta";

/** Capa 1080×1920 — ATIVO-D1216-18: as conchas e as cotas que se esticam. */
export const D1216_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={0} luzY={900} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.18em", color: C.muted }}>HISTÓRIA</div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 400, textAlign: "center", fontWeight: 800, fontSize: 96, lineHeight: 0.98, letterSpacing: "-0.05em", color: C.text, textShadow: SOMBRA }}>
      A ópera que<br /><span style={{ color: A.hex }}>atrasou</span>
    </div>
    <Prancha top={720} h={640}>
      <Contorno x={150} y={60} w={780} h={480} p={1} />
      <Rota id="k1" d="M220 360 Q300 120 430 360" p={1} tom="linha" tracejado={false} />
      <Rota id="k2" d="M350 360 Q470 80 620 360" p={1} tom="linha" tracejado={false} />
      <Rota id="k3" d="M520 360 Q650 110 790 360" p={1} tom="linha" tracejado={false} />
      <Rota id="kb" d="M190 360 L890 360" p={1} tom="linha" tracejado={false} />
      <Cota x1={190} x2={890} y={430} texto="1963 → 1973" p={1} cor={C.warn} />
      <Cota x1={190} x2={890} y={490} texto="A$ 7 MI → A$ 102 MI" p={1} cor={C.warn} />
    </Prancha>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1480, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 76 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
