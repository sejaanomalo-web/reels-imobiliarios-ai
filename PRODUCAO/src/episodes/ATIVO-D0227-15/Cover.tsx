import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, FundoNoir } from "../../estilos/pictograma";
import { Cms, Lmp } from "./scenes/Scenes";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
/** Capa — ATIVO-D0227-15 (Segundo modelo): a mesma camiseta em duas luzes. */
export const D0227_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={0.6} verde={0.3} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Lmp x={300} y={800} k={0} on={1} fio={160} />
      <Lmp x={780} y={800} k={1} on={1} fio={160} />
      <g transform="translate(300 1160) scale(1.08)"><Cms h={0} /></g>
      <g transform="translate(780 1160) scale(1.08)"><Cms h={1} cor={A.hex} /></g>
    </svg>
    <div style={{ position: "absolute", left: 60, right: 60, top: 330, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 76, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>A roupa mudou</div>
      <div style={{ fontWeight: 800, fontSize: 86, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>ou foi a luz?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
