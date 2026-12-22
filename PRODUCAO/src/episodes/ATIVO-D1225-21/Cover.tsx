import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa } from "../NOV26/kit";
import { Personagem, Raios, VIS, type Visual } from "../../estilos/cartoon";

const VIZ: Visual = { terno: "#8A6A4A", sombraTerno: "#6E543A", pele: "#C98C64", cabelo: "#2A1C14", calca: "#2E3442", camisa: "#8A6A4A", cabeloTipo: "coque" };

/** Capa — ATIVO-D1225-21 (Primeiro modelo): o comprador e o vizinho com a sacola no hall. */
export const D1225_21Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="pergunta" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <rect x={420} y={1120} width={240} height={420} rx={6} fill="#3A3F4A" stroke="#16181D" strokeWidth={7} />
      <line x1={540} y1={1120} x2={540} y2={1540} stroke="#16181D" strokeWidth={6} />
      <Personagem t={0.5} x={260} y={1540} s={0.6} v={VIS.comprador} seed={2} humor="feliz" olhar={0.6} />
      <Personagem t={0.5} x={820} y={1540} s={0.6} v={VIZ} seed={5} flip humor="feliz" olhar={-0.5} braco={140} />
      <g transform="translate(920 1400) scale(0.85)">
        <path d="M-40 -50 Q0 -100 40 -50" fill="none" stroke="#16181D" strokeWidth={7} />
        <rect x={-50} y={-50} width={100} height={110} rx={10} fill="#E9E2D6" stroke="#16181D" strokeWidth={6} />
      </g>
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 320, textAlign: "center", fontWeight: 800, fontSize: 80, lineHeight: 0.98, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      E se ele falasse<br /><span style={{ color: A.hex }}>com o vizinho?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
