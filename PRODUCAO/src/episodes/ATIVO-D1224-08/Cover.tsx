import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, F } from "../../theme";
import { A, Figura, FundoNoir, Holofote, NOIR, aa } from "../../estilos/pictograma";

const DIAS = [24, 25, 26, 27, 28, 29, 30, 31];

/** Capa — ATIVO-D1224-08 (Segundo modelo): a porta de aço meio baixada, o relógio às 11h e a régua 24–31/12. */
export const D1224_08Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={3} verde={0.1} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1240} x2={1080} y2={1240} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={540} chao={1240} w={860} p={0.8} />
      <rect x={260} y={880} width={560} height={360} fill="rgba(8,8,8,0.9)" stroke="rgba(244,244,242,0.75)" strokeWidth={4} />
      <rect x={424} y={1000} width={232} height={150} fill="rgba(60,60,60,0.9)" stroke={NOIR.vermelho} strokeWidth={3} />
      <g transform="translate(540 790)">
        <circle r={80} fill="#080808" stroke={NOIR.branco} strokeWidth={4} />
        <line x1={0} y1={0} x2={0} y2={-40} stroke={NOIR.branco} strokeWidth={8} strokeLinecap="round" transform="rotate(330)" />
        <line x1={0} y1={0} x2={0} y2={-62} stroke={NOIR.branco} strokeWidth={4} strokeLinecap="round" />
        <circle r={8} fill={A.hex} />
      </g>
      {DIAS.map((d, i) => {
        const x = 140 + i * 100;
        const cor = d === 30 ? A.hex : d === 25 || d === 31 ? NOIR.vermelho : d === 26 || d === 27 ? NOIR.cinza : NOIR.branco;
        return (
          <g key={d}>
            <rect x={x + 6} y={560} width={88} height={100} rx={10} fill={d === 30 ? aa(0.15) : "rgba(8,8,8,0.9)"} stroke={cor} strokeWidth={d === 30 ? 5 : 3} />
            <text x={x + 50} y={626} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={38} fill={cor}>{d}</text>
          </g>
        );
      })}
      <Figura t={0} x={170} y={1240} s={0.6} pose="apontando" tom="luz" item="pasta" respira={false} />
    </svg>
    <div style={{ position: "absolute", left: 40, right: 40, top: 290, textAlign: "center", fontWeight: 800, letterSpacing: "0.02em", lineHeight: 1.02 }}>
      <div style={{ fontSize: 60, color: NOIR.branco, textShadow: "0 0 30px rgba(255,255,255,0.28)" }}>HOJE, O BANCO ABRE</div>
      <div style={{ fontSize: 96, color: A.hex, textShadow: `0 0 34px ${aa(0.45)}` }}>SÓ 2 HORAS</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1610, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.35)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
