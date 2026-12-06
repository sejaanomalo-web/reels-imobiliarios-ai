import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa } from "../NOV26/kit";
import { Balao, Personagem, Raios, VIS } from "../../estilos/cartoon";

/** Capa — ATIVO-D1218-21 (Primeiro modelo): UNS 600? / 900 */
export const D1218_21Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="tensao" vin={0.9} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Personagem t={0.5} x={290} y={1560} s={0.78} v={VIS.A} humor="neutro" braco={70} bracoE={-70} fala />
      <Personagem t={0.9} x={800} y={1560} s={0.76} v={VIS.comprador} seed={1} flip humor="bravo" />
      <g transform="translate(450 840) scale(1.0)"><Balao texto="UNS 600" w={360} size={62} /></g>
    </svg>
    <div style={{ position: "absolute", left: 780, top: 820, transform: "translate(-50%, -50%) rotate(-6deg)", background: C.warn, color: "#fff", border: "7px solid #fff", borderRadius: 18, padding: "14px 30px", fontWeight: 800, fontSize: 92, lineHeight: 1 }}>900</div>
    <div style={{ position: "absolute", left: 50, right: 50, top: 320, textAlign: "center", fontWeight: 800, fontSize: 96, lineHeight: 0.96, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      O condomínio<br /><span style={{ color: A.hex }}>chutado</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
