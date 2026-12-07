import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa } from "../NOV26/kit";
import { Chamada, FundoPlanta, LINHA, Prancha, SOMBRA, TRACO } from "../../estilos/planta";

/** Capa 1080×1920 — ATIVO-D1221-18: o corte do prédio de Paris com o 2º andar aceso (andar nobre). */
const BX = 340, BW = 400, CHAO = 600;
const H = [70, 64, 90, 64, 58, 54];
const BASE = H.map((_, i) => CHAO - H.slice(0, i).reduce((a, b) => a + b, 0));
export const D1221_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={0} luzY={900} />
    <div style={{ position: "absolute", left: 0, right: 0, top: 330, textAlign: "center", fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.18em", color: C.muted }}>HISTÓRIA QUE ENSINA</div>
    <div style={{ position: "absolute", left: 60, right: 60, top: 400, textAlign: "center", fontWeight: 800, fontSize: 88, lineHeight: 0.98, letterSpacing: "-0.05em", color: C.text, textShadow: SOMBRA }}>
      O andar<br /><span style={{ color: A.hex }}>nobre</span>
    </div>
    <Prancha top={640} h={760}>
      <line x1={BX - 60} y1={CHAO} x2={BX + BW + 60} y2={CHAO} stroke={LINHA} strokeWidth={TRACO} />
      {H.map((h, i) => {
        const y = BASE[i] - h;
        const ac = i === 2;
        return (
          <g key={i}>
            <rect x={BX} y={y} width={BW} height={h} fill={ac ? aa(0.16) : "rgba(255,255,255,0.025)"} stroke={ac ? A.hex : LINHA} strokeWidth={TRACO} />
            {ac ? <rect x={BX} y={y} width={BW} height={h} fill="none" stroke={aa(0.35)} strokeWidth={14} style={{ filter: "blur(10px)" }} /> : null}
            {[0.08, 0.31, 0.54, 0.77].map((f) => <rect key={f} x={BX + BW * f} y={y + h * 0.24} width={BW * 0.14} height={h * 0.56} fill="none" stroke={ac ? A.hex : C.muted} strokeWidth={2} />)}
          </g>
        );
      })}
      <path d={`M${BX - 12} ${BASE[5] - H[5]} L${BX + 34} ${BASE[5] - H[5] - 70} L${BX + BW - 34} ${BASE[5] - H[5] - 70} L${BX + BW + 12} ${BASE[5] - H[5]}`} fill="rgba(255,255,255,0.03)" stroke={LINHA} strokeWidth={TRACO} strokeLinejoin="round" />
      <line x1={BX - 18} y1={BASE[2]} x2={BX + BW + 18} y2={BASE[2]} stroke={A.hex} strokeWidth={TRACO * 1.4} />
      <line x1={BX - 18} y1={BASE[2] - 24} x2={BX + BW + 18} y2={BASE[2] - 24} stroke={A.hex} strokeWidth={TRACO * 0.8} />
      <Chamada x={BX + BW * 0.4} y={BASE[2] - 45} bx={300} by={630} bw={480} texto="2º ANDAR" p={1} tone="accent" />
    </Prancha>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1480, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 76 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
