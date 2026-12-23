import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Boneco, Mundo } from "../../estilos/maquete";
import { Esfera, TOPO } from "./scenes/Scenes";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D1231-18: a torre nova na praça, a multidão e a bola de luz no mastro. */
export const D1231_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 8.8, 14.6], alvo: [0, 2.5, 0], fov: 40 }} atm="memoria" holofote={{ pos: [0, 9, 6], alvo: [0, 1, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0, 0.3]} tam={[5.3, 0.03, 4.6]} mat="grafite" />
      {([[-2.05, -0.9, 0.95, 0.95], [-1.15, -1.3, 0.8, 1.25], [1.2, -1.3, 0.8, 1.1], [2.05, -0.9, 0.95, 0.85]] as const).map(([x, z, w, h], i) => <Bloco key={i} pos={[x, 0.03, z]} tam={[w, h, 0.9]} />)}
      <Bloco pos={[0, 0.03, -0.55]} tam={[0.95, TOPO, 0.95]} />
      {Array.from({ length: 7 }, (_, i) => <Bloco key={i} pos={[0, 0.3 + i * 0.37, -0.065]} tam={[0.7, 0.14, 0.02]} mat="grafite" />)}
      <Bloco pos={[0, TOPO + 0.03, -0.55]} tam={[1.08, 0.09, 1.08]} mat="grafite" />
      <Bloco pos={[0, TOPO + 0.1, -0.55]} tam={[0.05, 0.9, 0.05]} mat="grafite" />
      <Esfera pos={[0, TOPO + 0.75, -0.5]} r={0.34} />
      {[-1.6, -1.05, -0.5, 0.05, 0.6, 1.15, 1.7].map((x, i) => <Boneco key={x} pos={[x, 0.03, 1.2 + (i % 2) * 0.45]} rot={Math.PI} escala={0.4} pose={i % 2 ? "bracos" : "pe"} />)}
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · HISTÓRIA</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 88, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        A festa do<br /><span style={{ color: A.hex }}>prédio novo</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
