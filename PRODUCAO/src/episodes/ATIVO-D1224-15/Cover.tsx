import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa } from "../NOV26/kit";
import { FundoPlanta, LINHA, Prancha, SOMBRA, TRACO } from "../../estilos/planta";

const M = "JetBrains Mono";
const CX = 540;
const CY = 380;
const RODAS = [[CX - 150, CY - 150], [CX + 150, CY - 150], [CX + 150, CY + 150], [CX - 150, CY + 150]];

/** Capa — ATIVO-D1224-15 (Terceiro modelo): o carro no box visto de cima, as quatro rodas acesas juntas e o 1,80 s. */
export const D1224_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={380} h={900}>
      <g stroke={LINHA} strokeWidth={TRACO} fill="none" strokeLinejoin="round">
        <path d={`M${CX - 55} ${CY + 230} L${CX - 70} ${CY - 120} L${CX - 30} ${CY - 250} L${CX + 30} ${CY - 250} L${CX + 70} ${CY - 120} L${CX + 55} ${CY + 230} Z`} />
        <rect x={CX - 150} y={CY - 290} width={300} height={34} rx={6} />
        <rect x={CX - 120} y={CY + 236} width={240} height={34} rx={6} />
      </g>
      {RODAS.map(([x, y], i) => <rect key={i} x={x - 34} y={y - 60} width={68} height={120} rx={14} fill={aa(0.22)} stroke={A.hex} strokeWidth={TRACO * 1.3} />)}
      {RODAS.flatMap(([x, y], i) => [[x + (x < CX ? -95 : 95), y], [x + (x < CX ? -70 : 70), y + 75], [x + (x < CX ? -70 : 70), y - 75]].map(([a, b], j) => <circle key={`${i}${j}`} cx={a} cy={b} r={13} fill={A.hex} />))}
      <rect x={330} y={700} width={420} height={130} rx={14} fill="rgba(7,8,10,0.85)" stroke={A.hex} strokeWidth={TRACO} />
      <text x={540} y={796} textAnchor="middle" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={84}>1,80 s</text>
    </Prancha>
    <div style={{ position: "absolute", left: 100, right: 100, top: 285, textAlign: "center", fontWeight: 800, fontSize: 68, lineHeight: 1.02, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      Ninguém faz <span style={{ color: A.hex }}>em fila</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1300, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 30, letterSpacing: "0.12em", color: C.muted, textShadow: SOMBRA }}>
      O PIT STOP E A SUA VENDA
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
