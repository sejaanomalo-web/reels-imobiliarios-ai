import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa } from "../NOV26/kit";
import { Chamada, FundoPlanta, LINHA, Prancha, SOMBRA, TRACO } from "../../estilos/planta";

/** Capa 1080×1920 — ATIVO-D1222-08: a casa no terreno (acesa) × a matrícula com só o terreno e a casa tracejada. */
const M = "JetBrains Mono";
export const D1222_08Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={0} luzY={900} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.18em", color: C.muted }}>E SE…?</div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 400, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 0.98, letterSpacing: "-0.05em", color: C.text, textShadow: SOMBRA }}>
      A casa que não<br /><span style={{ color: A.hex }}>existe no papel</span>
    </div>
    <Prancha top={660} h={760}>
      <text x={290} y={110} textAnchor="middle" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={28} letterSpacing="0.12em">NO TERRENO</text>
      <rect x={90} y={140} width={400} height={420} fill="none" stroke={LINHA} strokeWidth={TRACO} />
      <rect x={140} y={200} width={300} height={280} fill={aa(0.12)} stroke={A.hex} strokeWidth={TRACO} />
      <rect x={140} y={200} width={300} height={280} fill="none" stroke={aa(0.35)} strokeWidth={14} style={{ filter: "blur(10px)" }} />
      <g stroke={A.hex} strokeWidth={2}><line x1={305} y1={200} x2={305} y2={480} /><line x1={140} y1={354} x2={305} y2={354} /><line x1={305} y1={326} x2={440} y2={326} /></g>
      <text x={790} y={110} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={28} letterSpacing="0.12em">NO PAPEL</text>
      <rect x={590} y={140} width={400} height={420} fill="rgba(7,8,10,0.6)" stroke={LINHA} strokeWidth={TRACO} />
      <text x={616} y={188} fill={C.text} fontFamily={M} fontWeight={700} fontSize={26} letterSpacing="0.1em">MATRÍCULA</text>
      {[0, 1].map((i) => <line key={i} x1={616} y1={216 + i * 22} x2={964 - i * 120} y2={216 + i * 22} stroke={C.dim} strokeWidth={6} strokeLinecap="round" />)}
      <rect x={650} y={290} width={280} height={210} fill="none" stroke={LINHA} strokeWidth={TRACO} />
      <rect x={690} y={320} width={200} height={140} fill="none" stroke={C.muted} strokeWidth={TRACO} strokeDasharray="12 10" />
      <text x={790} y={400} textAnchor="middle" fill={C.muted} fontFamily={M} fontWeight={700} fontSize={30}>?</text>
      <Chamada x={790} y={500} bx={560} by={620} bw={460} texto="NÃO AVERBADA" p={1} tone="warn" />
    </Prancha>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1480, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 76 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
