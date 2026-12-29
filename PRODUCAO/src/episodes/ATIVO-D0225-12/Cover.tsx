import React from "react";
import { Ond, Sim } from "./scenes/Scenes";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Boneco, Casa, ConeLuz, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0225-12: o corretor falando e as ondas que não chegam ao cliente. */
export const D0225_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="dilema" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0, 0]} tam={[5.5, 0.04, 4.9]} mat="grafite" />
      <Casa pos={[0, 0.03, -1.1]} escala={1.25} surge={1} acende={0.5} mat="argila" duasAguas />
      <Boneco pos={[-1.05, 0.03, 0.6]} rot={0.5} escala={1.15} surge={1} gravata={false} acende={0.6} mat="aceso" pose="pe" />
      <Boneco pos={[1.05, 0.03, 0.6]} rot={-0.7} escala={1.15} surge={1} gravata acende={0.5} mat="argila" pose="pe" />
      <group position={[0.65, 1.75, 0.7]}><Ond t={0.35} p={1} lim={0.8} ruim /></group>
      {[0, 1, 2].map((i) => <group key={i} position={[-0.85 + i * 0.85, 0.03, 1.75]}><Sim k={i} on={1} /></group>)}
      <ConeLuz pos={[0, 0.05, 0]} alt={6} raio={1.8} p={0.7} verde={0.2} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · E SE…?</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 78, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        E se o cliente<br /><span style={{ color: A.hex }}>fosse surdo?</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
