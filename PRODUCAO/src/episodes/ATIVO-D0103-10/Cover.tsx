import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios } from "../../estilos/cartoon";
import { Chamada, Fone, MARIDO } from "./scenes/Scenes";

/** Capa — ATIVO-D0103-10 (Primeiro modelo): a chamada de vídeo com o dedo na câmera. */
export const D0103_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <g transform="translate(540 840) rotate(-3)"><Chamada modo="dedo" t={0.5} cid="d0103capa" /></g>
      <Personagem t={0.5} x={540} y={1600} s={0.86} v={MARIDO} humor="espanto" braco={60} item={<Fone />} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 300, textAlign: "center", fontWeight: 800, fontSize: 92, lineHeight: 1.12, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      Ele visitou<br /><span style={{ color: A.hex }}>um dedo</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
