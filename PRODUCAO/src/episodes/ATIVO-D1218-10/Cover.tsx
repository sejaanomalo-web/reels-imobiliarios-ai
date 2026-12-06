import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, ConeLuz, Mundo, Predio, type V3 } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const Carro: React.FC<{ pos: V3; mat?: "argila" | "alerta" }> = ({ pos, mat = "argila" }) => (
  <>
    <Bloco pos={add(pos, [0, 0.12, 0])} tam={[0.9, 0.4, 1.6]} mat={mat} />
    <Bloco pos={add(pos, [0, 0.52, -0.1])} tam={[0.76, 0.32, 0.8]} mat={mat} />
    {[-1, 1].map((x) => [-1, 1].map((z) => <Bloco key={`${x}${z}`} pos={add(pos, [x * 0.47, 0, z * 0.52])} tam={[0.1, 0.26, 0.26]} mat="grafite" />))}
  </>
);

/** Capa 1080×1920 — ATIVO-D1218-10: dois carros em fila, o de trás preso. */
export const D1218_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [9.4, 5.6, 7.2], alvo: [0.4, 0.9, 0.0], fov: 40 }} atm="tensao" holofote={{ pos: [1, 8, 4], alvo: [0.6, 0, 0], intensidade: 0.6 }}>
      <Bloco pos={[0, 0, 0]} tam={[14, 0.02, 10]} mat="grafite" />
      <Predio pos={[-2.6, 0, -3.4]} andares={6} escala={1.1} />
      <Bloco pos={[0.6, 0.03, 0.1]} tam={[1.3, 0.02, 4.4]} mat="alerta" />
      <Bloco pos={[0.6, 0.6, -2.5]} tam={[1.8, 1.2, 0.2]} mat="grafite" />
      <Carro pos={[0.6, 0, 1.2]} />
      <Carro pos={[0.6, 0, -1.0]} mat="alerta" />
      <ConeLuz pos={[0.6, 0, 0]} alt={6} raio={2.6} p={0.6} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 130, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · NA VIDA REAL</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 92, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        A vaga<br /><span style={{ color: A.hex }}>presa</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
