import React from "react";
import { Onda, Sala3 } from "./scenes/Scenes";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Boneco, ConeLuz, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0205-12: o cliente de olhos vendados ouvindo o apartamento. */
export const D0205_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="dilema" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0, 0]} tam={[5.5, 0.04, 4.9]} mat="grafite" />
      <Sala3 t={0.6} viz={1} gel={1} ele={1} calor={0} vento={0} />
      <Onda pos={[-1.7, 0.75, -0.6]} t={0.5} p={1} /><Onda pos={[1.6, 0.95, -0.6]} t={0.8} p={1} />
      <Boneco pos={[0.05, 0.06, 1.0]} escala={1.0} surge={1} acende={0.4} />
      <mesh position={[0.05, 1.82, 1.04]}><boxGeometry args={[0.48, 0.15, 0.4]} /><meshStandardMaterial color={A.hex} emissive={A.hex} emissiveIntensity={0.7} /></mesh>
      <ConeLuz pos={[0.05, 0.05, 1.0]} alt={6} raio={1.4} p={0.7} verde={0.5} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · E SE…?</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 78, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        E se ele visitasse<br /><span style={{ color: A.hex }}>de olhos fechados?</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
