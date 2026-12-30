import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Bot, Cha, Crt } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0325-18 (Terceiro modelo): a casa em corte com o chapéu e as botas acesos. */
export const D0325_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <Crt x={540} y={760} s={1.3} w={330} h={250} bei={95} k={A.hex} tr bk={1} />
      <Cha x={235} y={250} s={1.1} k={C.text} />
      <Bot x={840} y={280} s={1.05} k={C.text} />
      <path d="M90 772 H990" fill="none" stroke={C.muted} strokeWidth={14} strokeLinecap="round" />
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      A casa de<br /><span style={{ color: A.hex }}>chapéu e bota</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      SÃO PAULO ANTIGA · ILUSTRAÇÃO
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
