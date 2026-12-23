import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, FundoNoir } from "../../estilos/pictograma";
import { Roda, Tabela } from "./scenes/Scenes";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
/** Capa — ATIVO-D0102-18 (Segundo modelo): a roda de 12 fatias sobre as tabelas. */
export const D0102_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={0.6} verde={0.3} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g opacity={0.45}><Tabela x={210} y={930} w={420} h={520} rot={-8} /><Tabela x={880} y={930} w={420} h={520} rot={8} /></g>
      <circle cx={540} cy={930} r={372} fill="rgba(5,5,5,0.9)" /><Roda x={540} y={930} s={1.25} p={1} verde={1} />
    </svg>
    <div style={{ position: "absolute", left: 60, right: 60, top: 330, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 72, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>Ninguém lia a tabela.</div>
      <div style={{ fontWeight: 800, fontSize: 96, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>Ela desenhou.</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
