import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Boneco, Bloco, ConeLuz, Mundo } from "../../estilos/maquete";
import { Apto } from "./scenes/Scenes";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0124-12: o corretor apontando a sala no apartamento em corte. */
export const D0124_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="dilema" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, 4.9]} mat="grafite" />
      <Apto acesa={[0.6, 0.2, 0.2]} raio={0} cano={0} sol={0.5} gas={0} />
      <Boneco pos={[-0.55, 0.1, 0.75]} rot={2.4} escala={1.0} surge={1} gravata acende={0.4} pose="aponta" />
      <Boneco pos={[0.5, 0.1, 0.75]} rot={-0.4} escala={1.0} surge={1} acende={0.2} pose="pe" />
      <ConeLuz pos={[0, 0.05, 0.5]} alt={6} raio={1.9} p={0.8} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · E SE…?</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 80, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        Sua visita em<br /><span style={{ color: A.hex }}>30 palavras?</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
