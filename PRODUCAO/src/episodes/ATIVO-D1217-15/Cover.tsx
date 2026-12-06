import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Comodo, Contorno, Cota, FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";

/** Capa 1080×1920 — ATIVO-D1217-15: o sofá na planta da sala. */
export const D1217_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={0} luzY={900} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.18em", color: C.muted }}>IDEIA QUE MUDA O JOGO</div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 400, textAlign: "center", fontWeight: 800, fontSize: 96, lineHeight: 0.98, letterSpacing: "-0.05em", color: C.text, textShadow: SOMBRA }}>
      O sofá<br /><span style={{ color: A.hex }}>cabe?</span>
    </div>
    <Prancha top={720} h={640}>
      <Contorno x={150} y={60} w={780} h={480} p={1} />
      <Comodo x={240} y={110} w={300} h={90} p={1} titulo="ESTANTE" titleSize={26} />
      <Comodo x={700} y={110} w={170} h={170} p={1} titulo="MESA" titleSize={26} />
      <Comodo x={240} y={330} w={420} h={110} p={1} titulo="SOFÁ" titleSize={30} acende={0.45} />
      <Cota x1={240} x2={660} y={470} texto="SOFÁ: 2,60 M" p={1} cor={A.hex} />
      <Cota x1={150} x2={930} y={590} texto="PAREDE: ? M" p={1} cor={C.text} />
    </Prancha>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1480, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 76 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
