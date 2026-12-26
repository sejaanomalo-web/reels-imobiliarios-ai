import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Boneco, Bloco, ConeLuz, Mundo } from "../../estilos/maquete";
import { Anuncio, Casinha, Mesa } from "./scenes/Scenes";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0123-12: as duas mesas com as casinhas trocadas. */
export const D0123_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="dilema" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, 4.9]} mat="grafite" />
      {[-1.28, 1.28].map((x) => <group key={x} position={[x, 0.03, 0.4]}><Mesa /></group>)}
      <Boneco pos={[-1.28, 0.03, -0.45]} rot={0.5} escala={1.05} surge={1} gravata acende={0.3} pose="aponta" />
      <Boneco pos={[1.28, 0.03, -0.45]} rot={-0.5} escala={1.05} surge={1} acende={0.2} pose="bracos" />
      <group position={[-1.28, 0.75, 0.42]}><Casinha seu={false} e={1.3} /></group>
      <group position={[1.28, 0.75, 0.42]}><Casinha seu e={1.3} /></group>
      <group position={[0, 0.03, -0.75]} scale={1.12}><Anuncio banheiro={1} /></group>
      <ConeLuz pos={[0, 0.05, 0.5]} alt={6} raio={1.9} p={0.8} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · E SE…?</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 80, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        E se vocês trocassem<br /><span style={{ color: A.hex }}>de imóveis?</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
