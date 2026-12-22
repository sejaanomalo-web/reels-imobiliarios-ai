import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Boneco, ConeLuz, Fluxo, Mundo, Predio } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
const FAM: [number, number, number][] = [[-2.7, 0, 1.8], [-0.9, 0, 2.9], [2.6, 0, 2.1]];
const J = (i: number): [number, number, number] => [0, (i * 0.55 + 0.21) * 0.9, -1.2 + 0.52 * 0.9];

/** Capa 1080×1920 — ATIVO-D1224-12: o prédio com a janela VENDIDO e as três famílias ligadas à janela de quem quer vender. */
export const D1224_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 5.6, 17], alvo: [0, 1.2, 0.4], fov: 40 }} atm="explicacao" holofote={{ pos: [0, 8, 6], alvo: [0, 0, 0.6], intensidade: 0.6 }}>
      <Bloco pos={[0, 0, 0.6]} tam={[16, 0.02, 7]} mat="grafite" />
      <Predio pos={[0, 0, -1.2]} andares={6} escala={0.9} />
      <Bloco pos={J(2)} tam={[0.86, 0.15, 0.04]} mat="aceso" acende={1} />
      <Bloco pos={J(4)} tam={[0.86, 0.15, 0.04]} mat="alerta" />
      {FAM.map((g, i) => (
        <group key={i}>
          {[-0.3, 0.3].map((dx, j) => <Boneco key={j} pos={[g[0] + dx, 0, g[2]]} escala={0.5} acende={0.6} />)}
          <ConeLuz pos={g} alt={5.5} raio={1} p={0.7} verde={1} />
          <Fluxo de={[g[0], 0.9, g[2]]} para={[J(4)[0], J(4)[1] + 0.07, J(4)[2]]} altura={1.6} p={1} anda={0} />
        </group>
      ))}
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 130, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · IDEIA QUE MUDA O JOGO</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 88, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        Os compradores<br /><span style={{ color: A.hex }}>que sobraram</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
