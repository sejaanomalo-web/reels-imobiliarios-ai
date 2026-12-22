import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
const TAP = ["0-0-1", "0-0-2", "0-1-2", "1-1-1", "2-1-1", "2-0-1", "2-0-2"];

/** Capa 1080×1920 — ATIVO-D1229-18: três fachadas de argila com janelas tapadas de tijolo; a do meio acende. */
export const D1229_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 3.0, 9.0], alvo: [0, 0.9, 0], fov: 40 }} atm="memoria" holofote={{ pos: [0, 9, 5], alvo: [0, 0, 0], intensidade: 0.6 }}>
      <Bloco pos={[0, 0, 0.6]} tam={[8.5, 0.02, 5]} mat="grafite" />
      {[-2.2, 0, 2.2].map((x, k) => (
        <React.Fragment key={k}>
          <Bloco pos={[x, 0, 0]} tam={[1.3, 1.7, 0.9]} mat={k === 1 ? "aceso" : "argila"} acende={k === 1 ? 1 : 0} />
          {[-0.3, 0.3].map((cx, i) => [0.3, 0.75, 1.2].map((ly, j) => (
            <Bloco key={`${i}-${j}`} pos={[x + cx, ly, 0.47]} tam={[0.32, 0.36, 0.05]} mat={TAP.includes(`${k}-${i}-${j}`) ? "argila" : "grafite"} />
          )))}
        </React.Fragment>
      ))}
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 130, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · HISTÓRIA · 1696</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 80, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        O imposto que<br /><span style={{ color: A.hex }}>tapou janelas</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
