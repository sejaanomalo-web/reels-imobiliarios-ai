import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Boneco, ConeLuz, Mundo } from "../../estilos/maquete";
import { Bandeja, Esteira } from "./scenes/Scenes";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0119-18: a esteira da loja e o atendente com a bandeja. */
export const D0119_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="dilema" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, 4.9]} mat="grafite" />
      <Esteira t={0.4} />
      <group position={[-0.7, 0.92, 0]}><Boneco pos={[0, 0, 0]} rot={0.9} escala={0.7} surge={1} acende={0.2} pose="bracos" /></group>
      <group position={[0.95, 1.42, 0.35]}><Boneco pos={[0, 0, 0]} rot={0.7} escala={0.74} surge={1} acende={0.2} pose="bracos" /></group>
      <group position={[1.72, 1.42, 0.1]}><Boneco pos={[0, 0, 0]} rot={-0.8} escala={0.8} surge={1} gravata acende={0.45} pose="aponta" /><group position={[-0.36, 0.55, 0.42]}><Bandeja /></group></group>
      <ConeLuz pos={[1.3, 1.4, 0]} alt={5} raio={1.3} p={0.9} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · HISTÓRIA QUE ENSINA</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 80, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        Por que davam<br /><span style={{ color: A.hex }}>conhaque na escada?</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
