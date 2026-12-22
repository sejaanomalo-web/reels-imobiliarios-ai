import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa } from "../NOV26/kit";
import { FundoPlanta, LINHA, Prancha, SOMBRA, TRACO } from "../../estilos/planta";

const M = "JetBrains Mono";

/** Capa — ATIVO-D1225-18 (Terceiro modelo): a estrada de 1900 e o livrinho GRÁTIS. */
export const D1225_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="memoria" />
    <Prancha top={380} h={900}>
      <path d="M90 800 C 260 760, 220 620, 400 600 S 640 640, 700 500 S 780 260, 990 180" fill="none" stroke={A.hex} strokeWidth={TRACO * 1.3} />
      {["M90 400 C 260 420, 330 560, 520 640", "M990 640 C 840 640, 820 500, 760 440", "M520 640 C 560 780, 760 820, 990 800"].map((d) => <path key={d} d={d} fill="none" stroke={aa(0.8)} strokeWidth={TRACO} strokeDasharray="12 10" />)}
      <rect x={300} y={300} width={300} height={200} rx={10} fill="rgba(7,8,10,0.85)" stroke={A.hex} strokeWidth={TRACO} />
      <line x1={450} y1={314} x2={450} y2={486} stroke={LINHA} strokeWidth={TRACO * 0.6} />
      <text x={375} y={392} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={44}>1900</text>
      <text x={525} y={392} textAnchor="middle" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={30}>GRÁTIS</text>
      <text x={450} y={250} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={28}>35.000 EXEMPLARES</text>
    </Prancha>
    <div style={{ position: "absolute", left: 90, right: 90, top: 270, textAlign: "center", fontWeight: 800, fontSize: 66, lineHeight: 1.02, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      O guia que era <span style={{ color: A.hex }}>de graça</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 30, letterSpacing: "0.12em", color: C.muted, textShadow: SOMBRA }}>
      E O CORRETOR DO BAIRRO
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
