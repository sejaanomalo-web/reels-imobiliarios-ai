import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, Figura, FundoNoir, Holofote, NOIR } from "../../estilos/pictograma";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa — ATIVO-D1229-12 (Segundo modelo): o comprador, a casa em linha fina e a placa À VENDA. */
export const D1229_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={0.6} verde={0.3} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1180} x2={1080} y2={1180} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={800} chao={1180} w={420} p={0.6} />
      <g fill="none" stroke={NOIR.branco} strokeWidth={5} strokeLinejoin="round">
        <path d="M660 1180 V990 L800 880 L940 990 V1180" />
        <rect x={760} y={1070} width={80} height={110} />
      </g>
      <line x1={520} y1={1180} x2={520} y2={1010} stroke="rgba(244,244,242,0.75)" strokeWidth={4} />
      <rect x={370} y={850} width={300} height={160} rx={10} fill="rgba(8,8,8,0.92)" stroke={NOIR.branco} strokeWidth={4} />
      <text x={520} y={912} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={40} fill={NOIR.branco}>À VENDA</text>
      <text x={520} y={975} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={40} fill={A.hex}>POR QUÊ?</text>
      <Figura t={0.4} x={200} y={1180} s={0.6} pose="apontando" tom="luz" />
    </svg>
    <div style={{ position: "absolute", left: 80, right: 80, top: 290, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 70, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>E se o anúncio</div>
      <div style={{ fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>dissesse por quê?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
