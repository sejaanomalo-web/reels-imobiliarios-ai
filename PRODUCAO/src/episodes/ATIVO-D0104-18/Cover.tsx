import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Boneco, ConeLuz, Mundo } from "../../estilos/maquete";
import { Carrinho } from "./scenes/Scenes";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D0104-18: o carrinho sozinho sob a luz e os clientes de costas. */
export const D0104_18Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.9, 12.6], alvo: [0, 1.55, 0], fov: 40 }} atm="memoria" holofote={{ pos: [0, 9, 6], alvo: [0, 0, 0], intensidade: 0.7 }}>
      <Bloco pos={[0, 0, 0.35]} tam={[5.4, 0.04, 4.6]} mat="grafite" />
      <Carrinho pos={[0.1, 0.04, 0.6]} rot={-0.55} s={1.75} />
      <Boneco pos={[-1.85, 0.04, -0.7]} rot={-0.9} escala={0.8} mat="grafite" /><Boneco pos={[1.9, 0.04, -0.7]} rot={0.9} escala={0.8} mat="grafite" />
      <ConeLuz pos={[0, 0, 0.6]} alt={6} raio={1.7} p={1} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 100, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · HISTÓRIA QUE ENSINA</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 88, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        O carrinho que<br /><span style={{ color: A.hex }}>ninguém queria</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1620, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
