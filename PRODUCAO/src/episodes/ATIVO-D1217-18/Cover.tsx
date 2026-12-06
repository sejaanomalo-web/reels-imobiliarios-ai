import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Casa, ConeLuz, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
const CASAS: { x: number; z: number; n: number }[] = [];
for (const z of [-4.4, -2.2, 0, 2.2, 4.4]) for (const x of [-1.9, 0, 1.9]) {
  if (x === 0 && z === 0) continue;
  CASAS.push({ x, z, n: Math.max(0, Math.round(8 - 2.4 * Math.hypot(x, z))) });
}

/** Capa 1080×1920 — ATIVO-D1217-18: Londres em miniatura, as barras vermelhas cercando a bomba. */
export const D1217_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 12.0, 11.0], alvo: [0, 0, -0.6], fov: 40 }} atm="tensao" holofote={{ pos: [0, 8, 4], alvo: [0, 0.4, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0, 0.6]} tam={[6.4, 0.02, 11.4]} mat="grafite" />
      {CASAS.map((k, i) => <Casa key={i} pos={[k.x, 0, k.z]} escala={0.75} />)}
      {CASAS.flatMap((k, i) => Array.from({ length: k.n }).map((_, j) => <Bloco key={`${i}-${j}`} pos={[k.x, 0.02 + j * 0.17, k.z + 0.62]} tam={[0.42, 0.13, 0.24]} mat="alerta" />))}
      <Bloco pos={[0, 0, 0]} tam={[0.26, 1.1, 0.26]} mat="alerta" />
      <ConeLuz pos={[0, 0, 0]} alt={6} raio={2.4} p={0.7} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 130, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · LONDRES, 1854</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 92, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        O mapa<br /><span style={{ color: A.hex }}>da bomba</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
