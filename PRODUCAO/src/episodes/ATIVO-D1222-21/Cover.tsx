import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";

/** Capa — ATIVO-D1222-21 (Primeiro modelo): corretor e cliente sob o guarda-chuva, olhando o teto, com a chuva caindo. */
export const D1222_21Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="pergunta" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g opacity={0.45}>
        {Array.from({ length: 60 }).map((_, i) => { const x = ((i * 397) % 1000) / 1000 * 1080; const y = (i * 211) % 1900; return <line key={i} x1={x} y1={y} x2={x - 14} y2={y + 64} stroke="#DCE4F0" strokeWidth={4} strokeLinecap="round" />; })}
      </g>
      <g transform="translate(540 1040) scale(1.3)">
        <path d="M-170 0 Q0 -150 170 0 Q128 -20 85 0 Q42 -20 0 0 Q-42 -20 -85 0 Q-128 -20 -170 0 Z" fill="#2C3E66" stroke="#16181D" strokeWidth={5} />
        <line x1={0} y1={-6} x2={0} y2={190} stroke="#16181D" strokeWidth={8} strokeLinecap="round" />
      </g>
      <Personagem t={0.5} x={420} y={1560} s={0.66} v={VIS.A} humor="feliz" olhar={0.3} braco={120} />
      <Personagem t={0.5} x={680} y={1560} s={0.68} v={VIS.comprador} seed={2} flip humor="espanto" olhar={0.3} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 320, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 0.98, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      Choveu?<br /><span style={{ color: A.hex }}>Não remarque</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
