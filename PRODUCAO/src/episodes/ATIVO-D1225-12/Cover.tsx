import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Casa, ConeLuz, Fluxo, Mundo, Predio } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
type V = [number, number, number];
const B: V[] = [[0, 0, -3.4], [0, 0, 0.4], [4.0, 0, -1.2], [-4.0, 0, -0.6]];
const CASAS: V[] = [[-0.9, 0, -0.3], [0.9, 0, -0.2], [0, 0, -0.9]];
const r = (p: V): V => [p[0], 0.15, p[2] + 1.3];
const ROTA: V[] = [r(B[1]), r(B[0]), r(B[1]), r(B[0]), r(B[2]), r(B[3]), r(B[2]), r(B[0])];

/** Capa 1080×1920 — ATIVO-D1225-12: a cidade em quatro bairros e o rastro emaranhado da semana. */
export const D1225_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 10.5, 16.5], alvo: [0, 0, -1], fov: 40 }} atm="tensao" holofote={{ pos: [0, 9, 5], alvo: [0, 0, -1], intensidade: 0.6 }}>
      <Bloco pos={[0, 0, -1]} tam={[12, 0.02, 8]} mat="grafite" />
      {B.map((b, i) => (
        <group key={i}>
          {CASAS.map((o, j) => <Casa key={j} pos={[b[0] + o[0], 0, b[2] + o[2]]} escala={0.42} rot={(j - 1) * 0.15} />)}
          <Predio pos={[b[0] + 0.15, 0, b[2] - 1.5]} andares={3} escala={0.5} />
          <ConeLuz pos={b} alt={5} raio={1.5} p={0.4} />
        </group>
      ))}
      {ROTA.slice(1).map((p, i) => <Fluxo key={i} de={ROTA[i]} para={p} altura={0.5 + 0.15 * (i % 3)} p={1} mat="alerta" n={22} />)}
      <Bloco pos={r(B[0])} tam={[0.55, 0.28, 0.34]} mat="alerta" acende={1} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 130, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · IDEIA QUE MUDA O JOGO</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 84, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        Sua semana<br />no <span style={{ color: A.hex }}>mapa</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
