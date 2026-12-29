import React from "react";
import { Crt, Tri } from "./scenes/Scenes";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Boneco, ConeLuz, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0226-12: duas ilhas separadas, o cartório e o dono no Japão. */
export const D0226_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="dilema" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0, 0]} tam={[5.5, 0.04, 4.9]} mat="grafite" />
      {[-1.15, 1.15].map((x) => <Bloco key={x} pos={[x, 0.08, 0.3]} tam={[1.8, 0.2, 2.8]} mat="grafite" />)}
      <group position={[-1.15, 0.18, -0.5]} scale={[1.2, 1.2, 1.2]}><Crt on={1} /></group>
      <group position={[1.15, 0.18, -0.5]} scale={[1.2, 1.2, 1.2]}><Tri on={0} /></group>
      <Boneco pos={[-1.2, 0.18, 0.9]} rot={0.5} escala={1.05} surge={1} gravata={false} acende={0.5} mat="argila" pose="bracos" />
      <Boneco pos={[1.2, 0.18, 0.9]} rot={-0.4} escala={1.05} surge={1} gravata={false} acende={0.6} mat="aceso" pose="pe" />
      <ConeLuz pos={[0, 0.05, 0]} alt={6} raio={1.8} p={0.7} verde={0.2} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · E SE…?</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 78, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        O dono no Japão<br /><span style={{ color: A.hex }}>e a escritura aqui</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
