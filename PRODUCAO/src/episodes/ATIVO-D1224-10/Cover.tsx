import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa } from "../NOV26/kit";
import { Personagem, Raios, VIS, type Visual } from "../../estilos/cartoon";

const TIO: Visual = { terno: "#5A4636", sombraTerno: "#4A3A2C", pele: "#D9A27B", cabelo: "#9A968E", calca: "#2A2520", gravata: "#B8BDC6", cabeloTipo: "careca" };

/** Capa — ATIVO-D1224-10 (Primeiro modelo): o corretor, o cliente e o tio fiador diante da placa IMÓVEL FINANCIADO. */
export const D1224_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="tensao" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Personagem t={0.5} x={220} y={1560} s={0.64} v={VIS.A} humor="espanto" olhar={0.6} braco={140} />
      <Personagem t={0.5} x={580} y={1560} s={0.64} v={VIS.comprador} seed={2} flip humor="neutro" olhar={-0.3} />
      <Personagem t={0.5} x={850} y={1560} s={0.58} v={TIO} seed={7} flip humor="triste" olhar={-0.4} />
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 820, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "#F4F5F7", color: "#111", border: "6px solid #111", borderRadius: 14, padding: "10px 30px", fontWeight: 800, fontSize: 46, letterSpacing: "0.02em" }}>FIADOR · <span style={{ color: C.warn }}>IMÓVEL FINANCIADO</span></div>
    </div>
    <div style={{ position: "absolute", left: 50, right: 50, top: 320, textAlign: "center", fontWeight: 800, fontSize: 88, lineHeight: 0.98, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      O fiador<br /><span style={{ color: A.hex }}>que não servia</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
