import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, Figura, FundoNoir } from "../../estilos/pictograma";
import { Musica } from "./scenes/Scenes";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
/** Capa — ATIVO-D0104-15 (Segundo modelo): a música só na cabeça de quem batuca. */
export const D0104_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={0.6} verde={0.3} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Musica x={400} y={760} t={0.4} s={1.5} />
      <Figura t={0} x={270} y={1330} s={1.35} pose="pe" tom="luz" /><Figura t={0} x={830} y={1330} s={1.35} pose="pe" tom="cinza" />
      <path d="M360 1330 V1110 M740 1330 V1110 M310 1105 H790" stroke="#F4F4F2" strokeWidth={11} fill="none" strokeLinecap="round" />
      {[0, 1, 2, 3].map((i) => <circle key={i} cx={520 + i * 58} cy={1064} r={13} fill="#F4F4F2" opacity={0.9 - i * 0.17} />)}
      <text x={830} y={930} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={150} fill="#F4F4F2">?</text>
    </svg>
    <div style={{ position: "absolute", left: 60, right: 60, top: 330, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 80, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>Só você está</div>
      <div style={{ fontWeight: 800, fontSize: 100, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>ouvindo a música</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
