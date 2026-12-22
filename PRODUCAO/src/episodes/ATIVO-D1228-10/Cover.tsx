import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { FundoPlanta, LINHA, Prancha, SOMBRA, TRACO } from "../../estilos/planta";

const M = "JetBrains Mono";

/** Capa — ATIVO-D1228-10 (Terceiro modelo): a planta com a cota 70 m² piscando em vermelho. */
export const D1228_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="tensao" />
    <Prancha top={380} h={900}>
      <rect x={300} y={200} width={520} height={460} fill="none" stroke={LINHA} strokeWidth={TRACO} />
      <line x1={600} y1={200} x2={600} y2={460} stroke={LINHA} strokeWidth={TRACO * 0.6} />
      <line x1={600} y1={460} x2={820} y2={460} stroke={LINHA} strokeWidth={TRACO * 0.6} />
      <line x1={130} y1={150} x2={820} y2={150} stroke={C.warn} strokeWidth={TRACO} />
      <text x={475} y={125} textAnchor="middle" fill={C.warn} fontFamily={M} fontWeight={700} fontSize={64}>70 m²?</text>
    </Prancha>
    <div style={{ position: "absolute", left: 90, right: 90, top: 270, textAlign: "center", fontWeight: 800, fontSize: 72, lineHeight: 1.02, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      Cadê <span style={{ color: C.warn }}>o resto?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 30, letterSpacing: "0.12em", color: C.muted, textShadow: SOMBRA }}>
      ÁREA TOTAL × PRIVATIVA
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
