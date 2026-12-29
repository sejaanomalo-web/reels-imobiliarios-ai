import React from "react";
import { Chv, Lco } from "./scenes/Scenes";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Boneco, Casa, ConeLuz, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0301-12: a casa com laço, o pai, a filha e a chave. */
export const D0301_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="dilema" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0.06, 0.2]} tam={[4.0, 0.16, 2.8]} mat="grafite" />
      <group position={[-0.85, 0.14, -0.4]} scale={[1.2, 1.2, 1.2]}><Casa pos={[0, 0, 0]} surge={1} acende={0.4} mat="argila" /><Lco p={1} /></group>
      <Boneco pos={[0.45, 0.14, 0.5]} rot={0.6} escala={1.0} surge={1} acende={0.5} mat="argila" pose="aponta" />
      <Boneco pos={[1.5, 0.14, 0.5]} rot={-0.5} escala={0.82} surge={1} gravata={false} acende={0.6} mat="aceso" pose="bracos" />
      <group position={[0.98, 1.0, 0.95]} scale={[0.8, 0.8, 0.8]}><Chv on={1} /></group>
      <ConeLuz pos={[0, 0.05, 0]} alt={6} raio={1.8} p={0.7} verde={0.2} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · E SE…?</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 78, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        Dar a casa<br /><span style={{ color: A.hex }}>para a filha?</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
