import React from "react";
import { Interro3, Oca, Sofa3 } from "./scenes/Scenes";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Boneco, ConeLuz, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0206-12: a interrogação na sala vazia e o cliente no sofá. */
export const D0206_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="dilema" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0, 0]} tam={[5.5, 0.04, 4.9]} mat="grafite" />
      <Oca />
      <Sofa3 pos={[-1.15, 0.06, -0.55]} p={1} dele={1} />
      <Interro3 pos={[0.15, 0.06, 0.4]} s={1.5} />
      <Boneco pos={[-1.15, 0.26, -0.2]} escala={0.78} surge={1} acende={0.4} pose="bracos" />
      <Boneco pos={[1.45, 0.06, 0.9]} rot={-0.4} escala={0.95} surge={1} gravata acende={0.55} mat="aceso" pose="aponta" />
      <ConeLuz pos={[0.15, 0.05, 0.4]} alt={6} raio={1.3} p={0.7} verde={0.5} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · E SE…?</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 78, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        E se você só<br /><span style={{ color: A.hex }}>pudesse perguntar?</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
