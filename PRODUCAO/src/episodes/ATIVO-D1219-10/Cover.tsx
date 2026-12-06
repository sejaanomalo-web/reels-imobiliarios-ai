import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa } from "../NOV26/kit";
import { Balao, Personagem, Raios, VIS } from "../../estilos/cartoon";

/** Capa — ATIVO-D1219-10 (Primeiro modelo): a visita no escuro, só o facho da lanterna. */
export const D1219_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="tensao" vin={0.9} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Personagem t={0.5} x={330} y={1560} s={0.76} v={VIS.A} humor="espanto" braco={50} />
      <Personagem t={0.9} x={780} y={1560} s={0.74} v={VIS.comprador} seed={2} flip humor="espanto" />
      <g transform="translate(520 840)"><Balao texto="CLIC… CLIC…" w={470} size={54} /></g>
    </svg>
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 560px 1240px, rgba(0,0,0,0) 0px, rgba(0,0,0,0) 230px, rgba(2,3,5,0.88) 440px)" }} />
    <div style={{ position: "absolute", left: 50, right: 50, top: 320, textAlign: "center", fontWeight: 800, fontSize: 104, lineHeight: 0.96, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      A luz<br /><span style={{ color: A.hex }}>cortada</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
