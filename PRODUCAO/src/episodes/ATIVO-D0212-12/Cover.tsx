import React from "react";
import { Clima, DiaB } from "./scenes/Scenes";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Boneco, ConeLuz, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0212-12: os cinco dias com um clima em cima de cada um. */
export const D0212_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="dilema" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0, 0]} tam={[5.5, 0.04, 4.9]} mat="grafite" />
      {[0, 1, 2, 3, 4].map((i) => <group key={i} position={[0, 0, 0.1]}><DiaB x={-1.8 + 0.9 * i} k={i} up={i === 0 ? 0.2 : 0} m={i === 0 ? 1 : i === 3 ? -1 : 0} /><group position={[-1.8 + 0.9 * i, i === 3 ? 1.1 : 1.45, -0.45]}><Clima k={i} t={1} on={1} /></group></group>)}
      <Boneco pos={[0, 0.06, 1.3]} rot={0} escala={0.85} surge={1} gravata acende={0.55} mat="aceso" pose="bracos" />
      <ConeLuz pos={[0, 0.05, 0]} alt={6} raio={1.6} p={0.7} verde={0.2} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · E SE…?</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 78, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        A previsão<br /><span style={{ color: A.hex }}>da sua semana</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
