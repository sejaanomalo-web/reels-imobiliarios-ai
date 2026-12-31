import React from "react";
import { Gdt, Oit } from "./scenes/Scenes";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, ConeLuz, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0412-12: o prédio de oito apartamentos e o guindaste. */
export const D0412_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="dilema" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0.06, 0.2]} tam={[4.0, 0.16, 2.8]} mat="grafite" />
      <group position={[0, 0.12, 0]} rotation={[0, -0.24, 0]}><group position={[-0.5, 0, 0]}><Oit cor={["#F4F4F2", A.hex, "#F4F4F2", "#F4F4F2", A.hex, "#F4F4F2", "#F4F4F2", A.hex]} /></group><group position={[1.35, 0, -0.35]}><Gdt g={-0.25} /></group></group>
      <ConeLuz pos={[0, 0.05, 0]} alt={6} raio={1.8} p={0.7} verde={0.2} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · E SE…?</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 74, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        E se quisessem<br /><span style={{ color: A.hex }}>o prédio inteiro?</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
