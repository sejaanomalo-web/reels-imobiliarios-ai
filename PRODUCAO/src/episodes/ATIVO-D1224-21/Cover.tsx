import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";


/** Capa — ATIVO-D1224-21 (Primeiro modelo): o cliente com o celular cheio de cartões iguais e a única mensagem com o nome dele. */
export const D1224_21Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="pergunta" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Personagem t={0.5} x={220} y={1560} s={0.6} v={VIS.comprador} seed={2} humor="feliz" olhar={0.6} braco={150} />
      {[0, 1, 2, 3].map((i) => {
        const y = 780 + i * 120;
        const eu = i === 2;
        return (
          <g key={i} transform={`rotate(${[-4, 3, -2, 4][i]} 700 ${y + 46})`}>
            <rect x={480} y={y} width={440} height={96} rx={14} fill={eu ? A.hex : "#B9B4AA"} stroke="#16181D" strokeWidth={6} />
            <text x={700} y={y + 62} textAnchor="middle" fontFamily="Manrope" fontWeight={800} fontSize={38} fill={eu ? A.ink : "#5A574F"}>{eu ? "OI, PAULO!" : "BOAS FESTAS!"}</text>
          </g>
        );
      })}
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 320, textAlign: "center", fontWeight: 800, fontSize: 80, lineHeight: 0.98, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      A única que<br /><span style={{ color: A.hex }}>ele leu até o fim</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
