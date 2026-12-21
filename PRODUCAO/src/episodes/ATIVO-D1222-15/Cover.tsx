import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Casa, ConeLuz, Haste, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
const XS = [-3.3, -1.1, 1.1, 3.3];

/** Capa 1080×1920 — ATIVO-D1222-15: a rua de quatro casas, uma haste por casa, a de nota 9 acesa. */
export const D1222_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.2, 5.6, 17], alvo: [-0.2, 1.0, 0.6], fov: 40 }} atm="solucao" holofote={{ pos: [0, 8, 6], alvo: [0, 0, 0.8], intensidade: 0.6 }}>
      <Bloco pos={[0, 0, 0.9]} tam={[30, 0.02, 1.0]} mat="grafite" />
      {XS.map((x, i) => <Casa key={i} pos={[x, 0, 0]} escala={0.85} acende={i === 1 ? 1 : 0} />)}
      {XS.map((x, i) => <Haste key={`h${i}`} pos={[x + 0.7, 0, 1.25]} alt={i % 2 ? 2.9 : 2.3} />)}
      <ConeLuz pos={[XS[1], 0, 0.3]} alt={6} raio={1.6} p={1} verde={1} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 130, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · IDEIA QUE MUDA O JOGO</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 92, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        A nota<br /><span style={{ color: A.hex }}>na calçada</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
