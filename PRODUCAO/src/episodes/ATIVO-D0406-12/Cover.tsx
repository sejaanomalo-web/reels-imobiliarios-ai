import React from "react";
import { Car, Pre } from "./scenes/Scenes";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, ConeLuz, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0406-12: o prédio com a fila de carros na porta. */
export const D0406_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="dilema" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0.06, 0.2]} tam={[4.0, 0.16, 2.8]} mat="grafite" />
      <group position={[0, 0.12, 0]} rotation={[0, -0.3, 0]}><group position={[-0.7, 0, -0.55]} scale={1.3}><Pre cor="#F4F4F2" pt={A.hex} /></group>{[[-0.95, 1.0, "#6E86B0"], [0.35, 1.0, A.hex], [0.85, 0.1, "#C9CDD4"]].map(([x, z, q]) => <group key={String(x)} position={[Number(x), 0, Number(z)]}><Car k={String(q)} b={0.5} s={1.2} /></group>)}</group>
      <ConeLuz pos={[0, 0.05, 0]} alt={6} raio={1.8} p={0.7} verde={0.2} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · E SE…?</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 74, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        E se todo mundo<br /><span style={{ color: A.hex }}>viesse no domingo?</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
