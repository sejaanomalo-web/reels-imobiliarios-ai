import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, F } from "../../theme";
import { A, Figura, FundoNoir, Holofote, NOIR, aa } from "../../estilos/pictograma";

const PERG = ["O QUE ERA PARA ACONTECER?", "O QUE ACONTECEU?", "POR QUE FOI DIFERENTE?", "O QUE FAZER DA PRÓXIMA VEZ?"];

/** Capa — ATIVO-D1223-15 (Segundo modelo): o quadro das quatro perguntas diante dos pictogramas, a última em verde. */
export const D1223_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={3} verde={0.12} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1240} x2={1080} y2={1240} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={540} chao={1240} w={860} p={0.8} />
      <g transform="translate(540 560)">
        <rect x={-450} y={0} width={900} height={454} rx={12} fill="rgba(8,8,8,0.9)" stroke="rgba(244,244,242,0.7)" strokeWidth={4} />
        {PERG.map((q, i) => (
          <g key={i}>
            <text x={-416} y={80 + i * 96} fontFamily={F.mono} fontWeight={700} fontSize={32} fill={i === 3 ? A.hex : NOIR.branco}>{i + 1}</text>
            <text x={-370} y={80 + i * 96} fontFamily={F.sans} fontWeight={800} fontSize={32} fill={i === 3 ? A.hex : NOIR.branco} style={{ filter: i === 3 ? `drop-shadow(0 0 10px ${aa(0.6)})` : undefined }}>{q}</text>
          </g>
        ))}
      </g>
      {[150, 330, 540, 750, 930].map((x, i) => <Figura key={i} t={0} x={x} y={1240} s={0.5} pose="pe" tom={i === 2 ? "luz" : "cinza"} flip={x > 540} respira={false} />)}
    </svg>
    <div style={{ position: "absolute", left: 40, right: 40, top: 290, textAlign: "center", fontWeight: 800, letterSpacing: "0.02em", lineHeight: 1.02 }}>
      <div style={{ fontSize: 60, color: NOIR.branco, textShadow: "0 0 30px rgba(255,255,255,0.28)" }}>DEPOIS DE CADA NEGÓCIO</div>
      <div style={{ fontSize: 96, color: A.hex, textShadow: `0 0 34px ${aa(0.45)}` }}>4 PERGUNTAS</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1610, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.35)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
