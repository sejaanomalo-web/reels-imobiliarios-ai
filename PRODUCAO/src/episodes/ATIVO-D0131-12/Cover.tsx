import React from "react";
import { Mala } from "./scenes/Scenes";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Boneco, Bloco, Casa, ConeLuz, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0131-12: o boneco com a mala na cidade sem nome. */
export const D0131_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="dilema" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0, 0]} tam={[5.5, 0.04, 4.9]} mat="grafite" />
      {([[-1.95, -1.35], [1.95, -0.2], [-2.0, -0.35], [-1.05, -1.55], [0.7, -1.6], [1.2, -0.75], [-0.75, -0.6], [2.0, -1.4]] as [number, number][]).map(([x, z]) => <Casa key={`${x}${z}`} pos={[x, 0.03, z]} escala={0.5} surge={1} acende={0.08} mat="grafite" />)}
      <Boneco pos={[-0.1, 0.03, 1.1]} rot={0.2} escala={1.25} surge={1} acende={0.8} mat="aceso" pose="bracos" /><group position={[0.75, 0.03, 1.2]} scale={1.3}><Mala /></group>
      <ConeLuz pos={[0, 0.05, 1.1]} alt={6} raio={1.5} p={0.9} verde={0.5} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · E SE…?</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 78, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        E se você acordasse<br /><span style={{ color: A.hex }}>em outra cidade?</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
