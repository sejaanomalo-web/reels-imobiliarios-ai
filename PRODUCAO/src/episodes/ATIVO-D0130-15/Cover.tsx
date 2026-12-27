import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, Figura, FundoNoir, NOIR } from "../../estilos/pictograma";
import { Caixa } from "./scenes/Scenes";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
/** Capa — ATIVO-D0130-15 (Segundo modelo): três filas, e a sua travou. */
export const D0130_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={0.6} verde={0.3} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      {[0, 1, 2].map((i) => { const y = 860 + i * 240, m = i === 1; return <g key={i}><path d={`M60 ${y + 10} H1020`} stroke={m ? NOIR.vermelho : NOIR.cinza} strokeWidth={8} /><Caixa x={900} y={y + 6} s={1.25} cor={m ? NOIR.vermelho : NOIR.branco} />{Array.from({ length: m ? 5 : 3 }, (_, n) => <Figura key={n} t={0.5} x={740 - n * 140} y={y} s={0.74} pose="pe" tom={m && n === 4 ? "verde" : "luz"} />)}</g>; })}
    </svg>
    <div style={{ position: "absolute", left: 60, right: 60, top: 330, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>A sua fila travou.</div>
      <div style={{ fontWeight: 800, fontSize: 86, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>A do lado, não.</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
