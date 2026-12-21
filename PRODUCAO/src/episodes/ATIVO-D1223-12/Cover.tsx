import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Boneco, ConeLuz, Mundo, Predio } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
const GR: [number, number, number][] = [[-3.7, 0, 1.4], [-1.35, 0, 2.6], [1.35, 0, 2.6], [3.7, 0, 1.4]];

/** Capa 1080×1920 — ATIVO-D1223-12: o prédio que acabou de entrar e, entre quatro grupos, só a família acesa. */
export const D1223_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 5.6, 16.5], alvo: [0, 1.1, 0.4], fov: 40 }} atm="solucao" holofote={{ pos: [0, 8, 6], alvo: [0, 0, 0.6], intensidade: 0.6 }}>
      <Bloco pos={[0, 0, 0.6]} tam={[16, 0.02, 7]} mat="grafite" />
      <Predio pos={[0, 0, -1.2]} andares={5} escala={0.9} acende={0.7} />
      {GR.map((g, i) => (i === 2
        ? [-0.42, 0.42, 0].map((dx, j) => <Boneco key={`f${j}`} pos={[g[0] + dx, 0, g[2] + (j === 2 ? 0.45 : 0)]} escala={j === 2 ? 0.36 : 0.52} acende={1} />)
        : [-0.3, 0.3].map((dx, j) => <Boneco key={`${i}${j}`} pos={[g[0] + dx, 0, g[2]]} escala={0.52} mat="grafite" />)))}
      <ConeLuz pos={GR[2]} alt={6} raio={1.4} p={1} verde={1} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 130, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · IDEIA QUE MUDA O JOGO</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 88, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        Quem você<br /><span style={{ color: A.hex }}>avisa primeiro?</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
