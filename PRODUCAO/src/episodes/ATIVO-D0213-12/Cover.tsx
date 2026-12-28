import React from "react";
import { Comd } from "./scenes/Scenes";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Boneco, ConeLuz, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0213-12: os cômodos soltos no ar. */
export const D0213_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="dilema" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0, 0]} tam={[5.5, 0.04, 4.9]} mat="grafite" />
      {([[5, -1.5, 2.1, 0.3], [2, 0.05, 2.3, -0.2], [4, 1.5, 2.05, 0.25], [1, -1.35, 0.95, -0.25], [0, 1.4, 0.95, 0.2]] as [number, number, number, number][]).map(([q, x, y, r]) => <group key={q} position={[x, y, 0]} rotation={[0.95, r, r]}><Comd k={q} m={q === 4 ? 1 : 0} /></group>)}
      <Boneco pos={[0, 0.06, 1.2]} rot={0} escala={0.72} surge={1} gravata acende={0.55} mat="aceso" pose="bracos" />
      <ConeLuz pos={[0, 0.05, 0]} alt={6} raio={1.8} p={0.7} verde={0.2} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · E SE…?</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 78, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        Fotos fora<br /><span style={{ color: A.hex }}>de ordem</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
