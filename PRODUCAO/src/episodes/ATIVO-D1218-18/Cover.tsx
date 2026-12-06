import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Boneco, Casa, ConeLuz, Mundo, Predio } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D1218-18: a tábua de argila, a casa de barro e o prédio novo. */
export const D1218_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [1.2, 5.6, 12.8], alvo: [1.0, 0.9, -0.6], fov: 40 }} atm="tensao" holofote={{ pos: [1, 8, 4], alvo: [1.2, 0, 0], intensidade: 0.6 }}>
      <Bloco pos={[1, 0, 0]} tam={[16, 0.02, 10]} mat="grafite" />
      <Bloco pos={[-1.3, 0, -1.4]} tam={[1.5, 1.9, 0.3]} mat="argila" />
      {[0, 1, 2, 3, 4].map((i) => <Bloco key={i} pos={[-1.35 - (i % 2) * 0.12, 1.55 - i * 0.29, -1.23]} tam={[1.05 - (i % 2) * 0.3, 0.08, 0.04]} mat="grafite" />)}
      <Casa pos={[1.0, 0, -0.2]} escala={1.15} mat="alerta" />
      <Bloco pos={[1.1, 0.25, 0.4]} tam={[0.06, 0.8, 0.04]} rot={0.3} mat="alerta" />
      <Predio pos={[3.5, 0, -1.8]} andares={3} escala={1.15} acende={0.45} />
      <Boneco pos={[2.6, 0, 1.4]} rot={-0.4} pose="bracos" acende={0.4} />
      <ConeLuz pos={[1.0, 0, 0]} alt={6} raio={2.6} p={0.6} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 130, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · HISTÓRIA QUE ENSINA</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 92, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        A lei do<br /><span style={{ color: A.hex }}>construtor</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
