import React from "react";
import { Dua } from "./scenes/Scenes";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, ConeLuz, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0414-12: dois apartamentos em corte com o vizinho fumando embaixo. */
export const D0414_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="dilema" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0.06, 0.2]} tam={[4.0, 0.16, 2.8]} mat="grafite" />
      <group position={[0, 0.12, 0]} rotation={[0, -0.24, 0]}><Dua g b={A.hex} />{[0, 1, 2, 3, 4, 5].map((i) => <mesh key={i} position={[1.0 + 0.08 * Math.sin(i * 2) - (i > 3 ? 0.34 * (i - 3) : 0), 0.9 + Math.min(i, 4) * 0.24, 0.32]}><sphereGeometry args={[0.07 + 0.022 * i, 20, 20]} /><meshStandardMaterial color="#C9CDD4" emissive="#C9CDD4" emissiveIntensity={0.5} /></mesh>)}</group>
      <ConeLuz pos={[0, 0.05, 0]} alt={6} raio={1.8} p={0.7} verde={0.2} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · E SE…?</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 74, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        E se a fumaça<br /><span style={{ color: A.hex }}>do vizinho entrasse?</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
