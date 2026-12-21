import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa } from "../NOV26/kit";
import { FundoPlanta, LINHA, Prancha, SOMBRA, TRACO } from "../../estilos/planta";

const M = "JetBrains Mono";

/** Capa — ATIVO-D1222-18 (Terceiro modelo): o muro de Pompeia com o anúncio e a linha QUANDO acesa. */
export const D1222_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={380} h={900}>
      <rect x={110} y={80} width={860} height={300} fill="rgba(7,8,10,0.7)" stroke={LINHA} strokeWidth={TRACO} />
      <text x={540} y={160} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={48} letterSpacing="0.3em">ALUGA-SE</text>
      <text x={170} y={225} fill={C.muted} fontFamily={M} fontWeight={700} fontSize={28}>O QUÊ</text>
      <text x={390} y={225} fill={C.text} fontFamily={M} fontWeight={700} fontSize={30}>LOJAS, APTOS E CASA</text>
      <text x={170} y={280} fill={C.muted} fontFamily={M} fontWeight={700} fontSize={28}>COM QUEM</text>
      <text x={390} y={280} fill={C.text} fontFamily={M} fontWeight={700} fontSize={30}>PRIMUS</text>
      <rect x={140} y={300} width={800} height={60} rx={8} fill={aa(0.12)} stroke={A.hex} strokeWidth={TRACO} />
      <text x={170} y={340} fill={A.hex} fontFamily={M} fontWeight={700} fontSize={28}>QUANDO</text>
      <text x={390} y={340} fill={A.hex} fontFamily={M} fontWeight={700} fontSize={30}>1º DE JULHO</text>
      <g stroke={LINHA} strokeWidth={TRACO} fill="none">
        <line x1={40} y1={760} x2={1040} y2={760} />
        <rect x={90} y={460} width={610} height={300} />
        {[120, 315, 510].map((x) => <rect key={x} x={x} y={620} width={150} height={140} />)}
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={130 + i * 116} y={490} width={56} height={70} />)}
        <path d="M760 760 L760 590 L875 520 L990 590 L990 760" />
      </g>
    </Prancha>
    <div style={{ position: "absolute", left: 100, right: 100, top: 285, textAlign: "center", fontWeight: 800, fontSize: 64, lineHeight: 1.02, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      O anúncio <span style={{ color: A.hex }}>de Pompeia</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
