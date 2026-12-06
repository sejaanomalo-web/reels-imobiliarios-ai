import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Casa, ConeLuz, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D1219-12: a encosta, a pedra e a água parada abaixo da linha. */
export const D1219_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [9.4, 7.4, 13.6], alvo: [0.4, 1.0, 0.6], fov: 40 }} atm="memoria" holofote={{ pos: [2, 8, 6], alvo: [1.2, 1, 0], intensidade: 0.6 }}>
      <Bloco pos={[0, 0, 0]} tam={[24, 0.02, 14]} mat="grafite" />
      {[1, 2, 3, 4].map((i) => <Bloco key={i} pos={[0, 0, 4 - 2 * i]} tam={[9, 0.5 * i, 2.02]} mat="argila" />)}
      <Bloco pos={[1.2, 1.0, 0.1]} tam={[0.5, 1.05, 0.3]} mat="grafite" acende={0.8} />
      <Bloco pos={[0, 1.0, 1.02]} tam={[9.2, 0.05, 0.08]} mat="alerta" />
      <Bloco pos={[0, 0, 3.8]} tam={[9.4, 0.9, 5.5]} mat="alerta" />
      {[[-2.6, 1.5, -2.0], [0.4, 1.5, -2.2], [-1.0, 2.0, -4.0], [2.4, 2.0, -4.1]].map((p, i) => <Casa key={i} pos={p as [number, number, number]} escala={0.7} acende={0.4} />)}
      <ConeLuz pos={[1.2, 0, 0.1]} alt={6} raio={2.4} p={0.8} verde={1} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 130, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · FORA DA BOLHA</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 92, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        A pedra<br /><span style={{ color: A.hex }}>do aviso</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
