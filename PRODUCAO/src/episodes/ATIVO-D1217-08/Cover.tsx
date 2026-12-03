import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Boneco, ConeLuz, Mundo, Predio } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D1217-08: a chave com a dívida pendurada. */
export const D1217_08Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [2.4, 4.6, 10.6], alvo: [1.0, 1.4, 0.4], fov: 42 }} atm="dilema" holofote={{ pos: [0, 8, 4], alvo: [1, 0.6, 0.6], intensidade: 0.6 }}>
      <Bloco pos={[0, 0, 0]} tam={[12, 0.02, 8]} mat="grafite" />
      <Predio pos={[-0.6, 0, -0.8]} andares={6} escala={1.1} />
      <Boneco pos={[1.9, 0, 1.4]} rot={-0.5} pose="bracos" />
      <Bloco pos={[2.35, 1.15, 1.6]} tam={[0.34, 0.16, 0.12]} mat="aceso" acende={0.6} />
      <Bloco pos={[2.35, 0.62, 1.6]} tam={[0.42, 0.42, 0.42]} mat="alerta" />
      {[0, 1, 2, 3, 4].map((i) => <Bloco key={i} pos={[-2.4, 0.02 + i * 0.36, 0.2]} tam={[0.6, 0.32, 0.6]} mat="alerta" />)}
      <ConeLuz pos={[1.5, 0, 1.2]} alt={6} raio={2.6} p={0.6} verde={0.2} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 130, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · E SE…?</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 92, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        A dívida<br /><span style={{ color: A.hex }}>que vem junto</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
