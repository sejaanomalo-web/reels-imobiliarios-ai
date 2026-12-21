import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, F } from "../../theme";
import { A, Figura, FundoNoir, Halo, Holofote, NOIR, aa } from "../../estilos/pictograma";

/** Capa — ATIVO-D1223-08 (Segundo modelo): o contrato saindo da gaveta, com firma, e um ? vermelho sobre o dono. */
export const D1223_08Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={3} verde={0.1} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1240} x2={1080} y2={1240} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={540} chao={1240} w={720} p={0.8} />
      <Halo x={540} y={760} r={240} p={0.22} />
      <rect x={330} y={960} width={420} height={280} rx={8} fill="rgba(8,8,8,0.9)" stroke="rgba(244,244,242,0.45)" strokeWidth={4} />
      <rect x={330} y={945} width={420} height={96} rx={6} fill="rgba(14,14,14,0.95)" stroke={NOIR.branco} strokeWidth={4} />
      <line x1={510} y1={993} x2={570} y2={993} stroke={NOIR.branco} strokeWidth={6} strokeLinecap="round" />
      <g transform="translate(540 600)" style={{ filter: "drop-shadow(0 0 10px rgba(255,255,255,0.3))" }}>
        <rect x={-170} y={-210} width={340} height={420} rx={10} fill="rgba(8,8,8,0.92)" stroke={NOIR.branco} strokeWidth={4} />
        <text x={0} y={-158} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={30} fill={NOIR.branco}>CONTRATO</text>
        {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={-136} y1={-110 + i * 34} x2={136 - (i % 3) * 40} y2={-110 + i * 34} stroke="rgba(244,244,242,0.4)" strokeWidth={4} strokeLinecap="round" />)}
        <path d="M-130 160 c 20 -30 40 20 60 -6 s 30 -24 50 4 s 26 10 44 -12" fill="none" stroke={NOIR.branco} strokeWidth={4} strokeLinecap="round" />
        <g transform="translate(100 148) rotate(-14)"><circle r={48} fill="none" stroke={NOIR.branco} strokeWidth={4} /><circle r={38} fill="none" stroke={NOIR.branco} strokeWidth={2} /><text x={0} y={8} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={24} fill={NOIR.branco}>FIRMA</text></g>
        <text x={215} y={-140} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={130} fill={NOIR.vermelho} style={{ filter: `drop-shadow(0 0 14px ${NOIR.vermelho})` }}>?</text>
      </g>
      <Figura t={0} x={190} y={1240} s={0.6} pose="apontando" tom="luz" item="pasta" respira={false} />
      <Figura t={0} x={900} y={1240} s={0.6} pose="pe" tom="cinza" item="chave" flip respira={false} />
    </svg>
    <div style={{ position: "absolute", left: 40, right: 40, top: 270, textAlign: "center", fontWeight: 800, letterSpacing: "0.02em", lineHeight: 1.02 }}>
      <div style={{ fontSize: 60, color: NOIR.branco, textShadow: "0 0 30px rgba(255,255,255,0.28)" }}>O CONTRATO NA GAVETA</div>
      <div style={{ fontSize: 86, color: A.hex, textShadow: `0 0 34px ${aa(0.45)}` }}>QUEM É O DONO?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1380, textAlign: "center", fontWeight: 800, fontSize: 40, color: NOIR.branco, textShadow: "0 2px 10px rgba(0,0,0,0.9)" }}>A RESPOSTA ESTÁ NA MATRÍCULA</div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1610, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.35)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
