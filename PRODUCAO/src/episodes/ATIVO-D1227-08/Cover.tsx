import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { FundoPlanta, LINHA, Prancha, SOMBRA, TRACO } from "../../estilos/planta";

const M = "JetBrains Mono";

/** Capa — ATIVO-D1227-08 (Terceiro modelo): o prédio na planta com o carimbo VENDA SUSPENSA. */
export const D1227_08Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="tensao" />
    <Prancha top={380} h={900}>
      <rect x={300} y={110} width={480} height={640} fill="none" stroke={LINHA} strokeWidth={TRACO} />
      {Array.from({ length: 8 }, (_, i) => (
        <g key={i}>
          <line x1={300} y1={750 - (i + 1) * 80} x2={780} y2={750 - (i + 1) * 80} stroke={LINHA} strokeWidth={TRACO * 0.5} />
          {[0, 1, 2].map((k) => <rect key={k} x={350 + k * 150} y={750 - (i + 1) * 80 + 20} width={80} height={40} fill="none" stroke={LINHA} strokeWidth={TRACO * 0.5} />)}
        </g>
      ))}
      <g transform="translate(540 430) rotate(-14)">
        <rect x={-230} y={-60} width={460} height={120} rx={10} fill="rgba(7,8,10,0.9)" stroke={C.warn} strokeWidth={7} />
        <text x={0} y={18} textAnchor="middle" fill={C.warn} fontFamily={M} fontWeight={700} fontSize={52}>VENDA SUSPENSA</text>
      </g>
    </Prancha>
    <div style={{ position: "absolute", left: 90, right: 90, top: 270, textAlign: "center", fontWeight: 800, fontSize: 66, lineHeight: 1.02, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      O registro <span style={{ color: C.warn }}>que faltou</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 30, letterSpacing: "0.12em", color: C.muted, textShadow: SOMBRA }}>
      CONFIRA ANTES DE DIVULGAR
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
