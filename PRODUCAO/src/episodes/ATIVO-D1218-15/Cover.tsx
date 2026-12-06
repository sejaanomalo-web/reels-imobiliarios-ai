import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Comodo, Contorno, FundoPlanta, Prancha, Rota, SOMBRA } from "../../estilos/planta";

/** Capa 1080×1920 — ATIVO-D1218-15: a cozinha com o sol da manhã. */
export const D1218_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={0} luzY={900} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.18em", color: C.muted }}>IDEIA QUE MUDA O JOGO</div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 400, textAlign: "center", fontWeight: 800, fontSize: 88, lineHeight: 0.98, letterSpacing: "-0.05em", color: C.text, textShadow: SOMBRA }}>
      Do que você vai<br /><span style={{ color: A.hex }}>sentir falta?</span>
    </div>
    <Prancha top={720} h={640}>
      <Contorno x={150} y={60} w={780} h={480} p={1} />
      <Comodo x={200} y={110} w={330} h={220} p={1} titulo="COZINHA" titleSize={30} acende={0.5} />
      <Comodo x={550} y={110} w={330} h={220} p={1} titulo="SALA" titleSize={28} />
      <Comodo x={200} y={350} w={680} h={150} p={1} titulo="VARANDA" titleSize={28} />
      <Rota id="c1" d="M160 70 L330 230" p={1} tom="accent" tracejado />
      <Rota id="c2" d="M160 130 L290 280" p={1} tom="accent" tracejado />
      <circle cx={150} cy={60} r={26} fill="none" stroke={A.hex} strokeWidth={3} />
    </Prancha>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1480, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 76 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
