import React from "react";
import { Alto, Bus } from "./scenes/Scenes";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Boneco, Bloco, ConeLuz, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0130-12: o ônibus em corte com o alto-falante no teto. */
export const D0130_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="dilema" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, 4.9]} mat="grafite" />
      <group position={[0, 0.03, -0.3]} scale={1.05}><Bus /><Alto t={0.4} som={1} cor={A.hex} />{[-1.65, -0.95, 0.95, 1.65].map((x) => <Boneco key={x} pos={[x, 0.37, 0.05]} rot={(x < 0 ? 1 : -1) * 1.3} escala={0.6} surge={1} acende={0.2} />)}<Boneco pos={[0, 0.37, 0.05]} rot={0} escala={0.62} surge={1} acende={0.9} mat="aceso" pose="bracos" /></group>
      <ConeLuz pos={[0, 0.05, 0]} alt={6} raio={1.7} p={0.9} verde={0.6} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · E SE…?</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 78, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        E se a sua mensagem<br /><span style={{ color: A.hex }}>saísse no ônibus?</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
