import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Casa, ConeLuz, Instituicao, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D1220-18: a vila operária com escola, armazém e capela a poucos passos. */
export const D1220_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [7.4, 6.8, 10.6], alvo: [0.6, 0.6, 0.0], fov: 40 }} atm="memoria" holofote={{ pos: [0, 8, 6], alvo: [0.4, 0, 0], intensidade: 0.6 }}>
      <Bloco pos={[0, 0, 0]} tam={[24, 0.02, 14]} mat="grafite" />
      <Bloco pos={[-3.6, 0, -2.0]} tam={[3.0, 1.4, 2.0]} mat="grafite" />
      <Bloco pos={[-4.6, 0, -2.5]} tam={[0.42, 3.4, 0.42]} mat="grafite" />
      {[-1.5, 0, 1.5, 3.0].flatMap((x) => [1.0, 2.6].map((z) => <Casa key={`${x}${z}`} pos={[x, 0, z]} escala={0.55} acende={0.3} />))}
      <Instituicao pos={[4.8, 0, -1.8]} escala={0.55} acende={0.3} />
      <Bloco pos={[1.8, 0, -2.2]} tam={[1.6, 0.9, 1.2]} acende={0.3} />
      <Bloco pos={[5.4, 0, 2.0]} tam={[1.0, 1.2, 1.4]} acende={0.7} />
      <Bloco pos={[5.4, 0, 1.1]} tam={[0.4, 2.3, 0.4]} acende={0.7} />
      <ConeLuz pos={[0.6, 0, 0.2]} alt={6.5} raio={3.6} p={0.7} verde={0.4} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 130, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · HISTÓRIA QUE ENSINA</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 92, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        A vila<br /><span style={{ color: A.hex }}>de 1917</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
