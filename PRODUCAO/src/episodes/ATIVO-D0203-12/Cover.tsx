import React from "react";
import { Cel, Mural } from "./scenes/Scenes";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Boneco, ConeLuz, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0203-12: o mural dos portais apagado e o corretor com o telefone. */
export const D0203_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="dilema" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0, 0]} tam={[5.5, 0.04, 4.9]} mat="grafite" />
      <group position={[0, 1.55, -1.3]}><Mural on={0} /></group>
      {[-1.6, 1.6].map((x) => <Boneco key={x} pos={[x, 0.02, 0.7]} rot={x < 0 ? 0.8 : -0.8} escala={0.8} surge={1} acende={0.1} mat="grafite" />)}
      <Boneco pos={[-0.35, 0.02, 1.1]} rot={0} escala={1.05} surge={1} gravata acende={0.8} mat="aceso" /><group position={[0.6, 0.05, 1.1]} scale={1.1}><Cel t={0.62} on={1} /></group>
      <ConeLuz pos={[0, 0.05, 0.7]} alt={6} raio={1.4} p={0.9} verde={0.6} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · E SE…?</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 78, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        E se os portais<br /><span style={{ color: A.hex }}>saíssem do ar?</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
