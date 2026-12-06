import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Comodo, Contorno, Cota, FundoPlanta, Prancha, Rota, SOMBRA } from "../../estilos/planta";

/** Capa 1080×1920 — ATIVO-D1219-15: a cota de 30 dias e a mensagem do pós-venda. */
export const D1219_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={0} luzY={900} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.18em", color: C.muted }}>IDEIA QUE MUDA O JOGO</div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 400, textAlign: "center", fontWeight: 800, fontSize: 88, lineHeight: 0.98, letterSpacing: "-0.05em", color: C.text, textShadow: SOMBRA }}>
      Trinta dias<br /><span style={{ color: A.hex }}>depois</span>
    </div>
    <Prancha top={720} h={640}>
      <Contorno x={150} y={60} w={780} h={480} p={1} />
      <Cota x1={200} x2={880} y={110} texto="MUDANÇA → 30 DIAS" cor={A.hex} />
      <Comodo x={200} y={160} w={680} h={150} p={1} titulo="MENSAGEM" titleSize={28} acende={0.35} />
      <Comodo x={200} y={350} w={330} h={150} p={1} titulo="ELETRICISTA" titleSize={24} />
      <Comodo x={550} y={350} w={330} h={150} p={1} titulo="CHAVEIRO" titleSize={24} />
      <Rota id="c1" d="M365 310 L365 350" p={1} tom="accent" tracejado />
      <Rota id="c2" d="M715 310 L715 350" p={1} tom="accent" tracejado />
    </Prancha>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1480, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 76 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
