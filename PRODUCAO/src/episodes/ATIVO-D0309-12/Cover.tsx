import React from "react";
import { Ave } from "./scenes/Scenes";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Casa, ConeLuz, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0309-12: a avenida chegando na casinha. */
export const D0309_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="dilema" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0.06, 0.2]} tam={[4.0, 0.16, 2.8]} mat="grafite" />
      <group position={[0, 0.24, 0.45]} scale={[1.05, 1.05, 1.1]}><Ave p={0.72} al /></group>
      <group position={[0.95, 0.22, 0.0]}><Casa pos={[0, 0, 0]} escala={1.2} surge={1} acende={0.8} mat="argila" duasAguas /></group>
      <ConeLuz pos={[0, 0.05, 0]} alt={6} raio={1.8} p={0.7} verde={0.2} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · E SE…?</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 78, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        E se a prefeitura<br /><span style={{ color: A.hex }}>quiser a casa?</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
