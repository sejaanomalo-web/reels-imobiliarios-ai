import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Chamada, Comodo, Contorno, FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";

/** Capa 1080×1920 — ATIVO-D1220-08: a planta da sala com a parede em vermelho e a pergunta. */
export const D1220_08Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={0} luzY={900} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.18em", color: C.muted }}>E SE…?</div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 400, textAlign: "center", fontWeight: 800, fontSize: 88, lineHeight: 0.98, letterSpacing: "-0.05em", color: C.text, textShadow: SOMBRA }}>
      A parede<br /><span style={{ color: A.hex }}>da sala</span>
    </div>
    <Prancha top={720} h={640}>
      <Contorno x={150} y={60} w={780} h={480} p={1} />
      <Comodo x={190} y={100} w={400} h={400} p={1} titulo="SALA" titleSize={34} />
      <Comodo x={630} y={100} w={260} h={190} p={1} titulo="COZINHA" titleSize={24} />
      <Comodo x={630} y={310} w={260} h={190} p={1} titulo="QUARTO" titleSize={24} />
      <rect x={598} y={100} width={24} height={400} fill="rgba(255,107,94,0.3)" stroke={C.warn} strokeWidth={3} />
      <Chamada x={610} y={300} bx={250} by={430} bw={580} texto="ESTRUTURAL?" p={1} tone="warn" />
    </Prancha>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1480, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 76 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
