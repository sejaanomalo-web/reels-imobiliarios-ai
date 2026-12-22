import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, FundoNoir, Holofote, NOIR } from "../../estilos/pictograma";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
const ROT = ["INDECISO", "ENROLADO", "SÓ OLHA"];

/** Capa — ATIVO-D1227-12 (Segundo modelo): a ficha do cliente com os rótulos em vermelho. */
export const D1227_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={1} verde={0} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Holofote x={540} chao={1220} w={900} p={0.55} />
      <rect x={150} y={600} width={780} height={560} rx={20} fill="rgba(8,8,8,0.95)" stroke="rgba(244,244,242,0.75)" strokeWidth={4} />
      <text x={540} y={690} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={36} fill={NOIR.branco}>FICHA DO CLIENTE</text>
      {ROT.map((r, i) => (
        <g key={r}>
          <rect x={190} y={744 + i * 120} width={700} height={84} rx={12} fill="none" stroke={NOIR.vermelho} strokeWidth={3} />
          <text x={540} y={802 + i * 120} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={48} fill={NOIR.vermelho}>{r}</text>
        </g>
      ))}
    </svg>
    <div style={{ position: "absolute", left: 80, right: 80, top: 290, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 74, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>E se o cliente</div>
      <div style={{ fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>lesse isto?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
