import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Casa, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
const XS = [-2.1, -0.7, 0.7, 2.1];

/** Capa 1080×1920 — ATIVO-D1227-18: a cidade em grade cercada pela floresta, uma casa acesa. */
export const D1227_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 7.0, 12.5], alvo: [0, 0.6, -0.4], fov: 40 }} atm="memoria" holofote={{ pos: [0, 9, 5], alvo: [0, 0, 0], intensidade: 0.6 }}>
      <Bloco pos={[0, 0, -0.4]} tam={[12, 0.02, 7]} mat="grafite" />
      <Bloco pos={[0, 0, 3.2]} tam={[12, 0.03, 0.8]} mat="argila" />
      {[-5.2, -4.0, -2.8, -1.6, -0.4, 0.8, 2.0, 3.2, 4.4, 5.4].map((x, i) => <Bloco key={i} pos={[x, 0, -3.1 - (i % 2) * 0.4]} tam={[0.5, 0.6 + (i % 3) * 0.3, 0.5]} mat="argila" />)}
      {XS.flatMap((x) => [-1.2, 0.2].map((z) => <Casa key={`${x}${z}`} pos={[x, 0, z]} escala={0.42} acende={x === 0.7 && z === 0.2 ? 1 : 0} mat={x === 0.7 && z === 0.2 ? "aceso" : "argila"} />))}
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 130, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · HISTÓRIA</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 80, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        A cidade de Ford<br />na <span style={{ color: A.hex }}>Amazônia</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
