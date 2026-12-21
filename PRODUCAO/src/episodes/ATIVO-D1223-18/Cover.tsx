import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa } from "../NOV26/kit";
import { FundoPlanta, LINHA, Prancha, SOMBRA, TRACO } from "../../estilos/planta";

const M = "JetBrains Mono";
const TORRE = [{ x: 140, w: 340, y: 560, b: 820 }, { x: 190, w: 240, y: 360, b: 560 }, { x: 235, w: 150, y: 200, b: 360 }, { x: 275, w: 70, y: 130, b: 200 }];

/** Capa — ATIVO-D1223-18 (Terceiro modelo): a elevação do Empire State e a folhinha MAIO · 1931 com o 01 aceso. */
export const D1223_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={380} h={900}>
      <g stroke={LINHA} strokeWidth={TRACO} fill="none">
        <line x1={60} y1={820} x2={540} y2={820} />
        {TORRE.map((b, i) => <rect key={i} x={b.x} y={b.y} width={b.w} height={b.b - b.y} />)}
        <line x1={310} y1={130} x2={310} y2={50} strokeWidth={TRACO * 1.2} />
      </g>
      <rect x={580} y={200} width={400} height={300} rx={14} fill={aa(0.1)} stroke={A.hex} strokeWidth={TRACO} />
      <line x1={580} y1={266} x2={980} y2={266} stroke={LINHA} strokeWidth={TRACO * 0.8} />
      <text x={780} y={246} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={28} letterSpacing="0.2em">MAIO · 1931</text>
      <text x={780} y={420} textAnchor="middle" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={140}>01</text>
    </Prancha>
    <div style={{ position: "absolute", left: 100, right: 100, top: 285, textAlign: "center", fontWeight: 800, fontSize: 68, lineHeight: 1.02, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      Primeiro <span style={{ color: A.hex }}>de maio</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 30, letterSpacing: "0.12em", color: C.muted, textShadow: SOMBRA }}>
      A DATA QUE NÃO PODIA PASSAR
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
