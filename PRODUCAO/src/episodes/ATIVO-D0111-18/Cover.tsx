import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Boneco, Casa, Mundo } from "../../estilos/maquete";
import { Rocha } from "./scenes/Scenes";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0111-18: a cidade subterrânea em corte, embaixo da casa. */
export const D0111_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="dilema" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, 4.9]} mat="grafite" />
      <Rocha ab={[1, 1, 1]} lz={[1, 1, 1]} />
      <Casa pos={[-1.35, 2.09, -0.35]} rot={-0.35} escala={0.56} acende={0.5} />
      {Array.from({ length: 12 }).map((_, i) => <Boneco key={i} pos={[-1.9 + ((i * 5) % 12) * 0.33, (2 - (i % 3)) * 0.68 + 0.05, 0.5]} rot={0.4 * Math.sin(i * 2)} escala={0.21} acende={0.4} />)}
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · HISTÓRIA REAL</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 80, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        Tinha uma cidade<br /><span style={{ color: A.hex }}>atrás da parede</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
