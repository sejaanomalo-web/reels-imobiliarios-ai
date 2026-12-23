import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, ConeLuz, Mundo } from "../../estilos/maquete";
import { Cama, Ondas } from "./scenes/Scenes";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0101-12: o cliente dormindo no quarto em corte, com o som vindo dos dois lados. */
export const D0101_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="memoria" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0, 0.35]} tam={[5.2, 0.04, 4.4]} mat="grafite" />
      <Bloco pos={[0, 0.04, -0.25]} tam={[3.1, 0.06, 2.5]} />
      <Bloco pos={[-1.15, 0.1, -1.45]} tam={[0.8, 1.75, 0.1]} /><Bloco pos={[0.95, 0.1, -1.45]} tam={[1.2, 1.75, 0.1]} />
      <Bloco pos={[-0.2, 0.1, -1.45]} tam={[1.1, 0.72, 0.1]} /><Bloco pos={[-0.2, 1.6, -1.45]} tam={[1.1, 0.25, 0.1]} /><Bloco pos={[-1.55, 0.1, -0.65]} tam={[0.1, 1.75, 1.7]} />
      <Cama pos={[-0.15, 0.1, -0.2]} s={1} acende={0.5} />
      <Ondas t={0} fase={0.25} pos={[-2.1, 0.9, 0.9]} p={1} r={0.6} /><Ondas t={0} fase={0.25} pos={[2.1, 0.9, 0.9]} p={1} r={0.6} />
      <ConeLuz pos={[-0.2, 0.1, -0.1]} alt={5} raio={1.4} p={0.6} verde={1} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · E SE…?</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 88, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        E se ele<br /><span style={{ color: A.hex }}>dormisse lá?</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
