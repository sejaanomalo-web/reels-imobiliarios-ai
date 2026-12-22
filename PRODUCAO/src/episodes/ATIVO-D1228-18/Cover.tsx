import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Casa, Mundo, Predio } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
const PR = [[1.9, -1.6], [2.9, -1.4], [1.9, -0.2], [2.9, 0.0], [1.9, 1.2], [2.9, 1.4]];

/** Capa 1080×1920 — ATIVO-D1228-18: Botafogo, o morro com o túnel e Copacabana acendendo na praia. */
export const D1228_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.0, 11.0], alvo: [0, 0.6, 0.2], fov: 40 }} atm="memoria" holofote={{ pos: [0, 9, 5], alvo: [0, 0, 0], intensidade: 0.6 }}>
      <Bloco pos={[0, 0, 0]} tam={[11, 0.02, 6]} mat="grafite" />
      <Bloco pos={[3.8, 0, 0]} tam={[0.8, 0.03, 6]} mat="argila" />
      <Bloco pos={[0, 0, 0]} tam={[1.2, 0.9, 4.0]} mat="argila" />
      <Bloco pos={[0, 0.9, 0.2]} tam={[0.8, 0.4, 2.6]} mat="argila" />
      <Bloco pos={[0, 0, 0.4]} tam={[1.3, 0.4, 0.5]} mat="aceso" acende={1} />
      {[[-3.0, -1.4], [-2.0, -1.6], [-3.0, 0], [-2.0, 0.2], [-3.0, 1.4], [-2.0, 1.6]].map(([x, z], i) => (i % 2 ? <Predio key={i} pos={[x, 0, z]} andares={3} escala={0.4} /> : <Casa key={i} pos={[x, 0, z]} escala={0.4} />))}
      {PR.map(([x, z], i) => <Casa key={i} pos={[x, 0, z]} escala={0.4} acende={i === 3 ? 1 : 0} mat={i === 3 ? "aceso" : "argila"} />)}
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 130, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · HISTÓRIA · 1892</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 80, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        O túnel que fez<br /><span style={{ color: A.hex }}>Copacabana</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
