import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Boneco, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D1230-18: a casa sem telhado; a sala da frente fechada, os outros cômodos em uso. */
export const D1230_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.3, 11.6, 13.4], alvo: [0, 0, 0.6], fov: 40 }} atm="memoria" holofote={{ pos: [0, 9, 5], alvo: [0, 0, 0], intensidade: 0.6 }}>
      <Bloco pos={[0, 0, 0]} tam={[6.2, 0.02, 4.6]} mat="grafite" />
      {[[-1.35, 0.95], [1.35, 0.95], [-1.35, -0.95], [1.35, -0.95]].map(([x, z], i) => <Bloco key={i} pos={[x, 0.02, z]} tam={[2.5, 0.05, 1.8]} mat={i === 0 ? "alerta" : "argila"} />)}
      <Bloco pos={[0, 0, -1.9]} tam={[5.4, 0.9, 0.1]} />
      <Bloco pos={[-2.65, 0, 0]} tam={[0.1, 0.8, 3.8]} />
      <Bloco pos={[2.65, 0, 0]} tam={[0.1, 0.8, 3.8]} />
      <Bloco pos={[0, 0, 0]} tam={[0.08, 0.7, 3.8]} />
      <Bloco pos={[-1.35, 0, 0]} tam={[2.5, 0.7, 0.08]} />
      <Bloco pos={[-1.35, 0, 1.88]} tam={[2.5, 0.28, 0.08]} />
      <Bloco pos={[-2.0, 0.05, 0.6]} tam={[0.95, 0.35, 0.42]} />
      <Bloco pos={[-0.85, 0.05, 0.6]} tam={[0.5, 0.35, 0.42]} />
      <Bloco pos={[-1.45, 0.05, 1.2]} tam={[0.7, 0.2, 0.42]} mat="grafite" />
      <Bloco pos={[1.5, 0.05, 0.7]} tam={[0.9, 0.34, 0.6]} mat="grafite" />
      <Bloco pos={[-1.6, 0.05, -1.1]} tam={[1.0, 0.26, 1.1]} mat="grafite" />
      <Boneco pos={[0.8, 0.05, 1.45]} rot={-0.4} escala={0.42} />
      <Boneco pos={[1.35, 0.05, 1.5]} rot={-0.4} escala={0.42} />
      <Boneco pos={[1.85, 0.05, 1.5]} rot={-0.4} escala={0.3} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · HISTÓRIA</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 88, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        A sala que<br /><span style={{ color: A.hex }}>ninguém usava</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
