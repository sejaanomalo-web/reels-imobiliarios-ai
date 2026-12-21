import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, aa } from "../NOV26/kit";
import { Personagem, Raios, VIS, type Visual } from "../../estilos/cartoon";

const MAE: Visual = { terno: "#8C6A4F", sombraTerno: "#735640", pele: "#E0AD88", cabelo: "#C9CED6", calca: "#3A3F4A", camisa: "#8C6A4F", cabeloTipo: "coque" };

/** Capa — ATIVO-D1223-21 (Primeiro modelo): o corretor, o cliente e a mãe dele diante da placa 3º ANDAR · SEM ELEVADOR. */
export const D1223_21Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="pergunta" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Personagem t={0.5} x={220} y={1560} s={0.64} v={VIS.A} humor="espanto" olhar={0.6} braco={140} />
      <Personagem t={0.5} x={580} y={1560} s={0.64} v={VIS.comprador} seed={2} flip humor="neutro" olhar={-0.3} />
      <Personagem t={0.5} x={850} y={1560} s={0.58} v={MAE} seed={5} flip humor="neutro" olhar={-0.4} />
    </svg>
    <div style={{ position: "absolute", left: 0, right: 0, top: 820, display: "flex", justifyContent: "center" }}>
      <div style={{ background: "#F4F5F7", color: "#111", border: "6px solid #111", borderRadius: 14, padding: "10px 30px", fontWeight: 800, fontSize: 46, letterSpacing: "0.02em" }}>3º ANDAR · <span style={{ color: C.warn }}>SEM ELEVADOR</span></div>
    </div>
    <div style={{ position: "absolute", left: 50, right: 50, top: 320, textAlign: "center", fontWeight: 800, fontSize: 88, lineHeight: 0.98, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      Quem vem<br /><span style={{ color: A.hex }}>na visita?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
