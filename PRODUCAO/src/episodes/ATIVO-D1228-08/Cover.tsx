import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Boneco, Instituicao, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
/** Capa 1080×1920 — ATIVO-D1228-08: dois estados, a divisa acesa e a segunda pilha de moedas afundando. */
export const D1228_08Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [0.4, 6.2, 11.5], alvo: [0, 0.8, 0.4], fov: 40 }} atm="dados" holofote={{ pos: [0, 9, 5], alvo: [0, 0, 0], intensidade: 0.6 }}>
      <Bloco pos={[-3.1, 0, -0.2]} tam={[5.9, 0.04, 6.5]} mat="grafite" />
      <Bloco pos={[3.1, 0, -0.2]} tam={[5.9, 0.04, 6.5]} mat="grafite" />
      <Bloco pos={[0, 0, -0.2]} tam={[0.08, 0.06, 6.5]} mat="aceso" acende={1} />
      <Instituicao pos={[-2.6, 0, -0.6]} escala={0.7} />
      <Instituicao pos={[2.6, 0, -0.6]} escala={0.7} acende={0.8} />
      {[0, 1, 2, 3].map((i) => <Bloco key={i} pos={[-0.6, i * 0.12, 2.2]} tam={[0.5, 0.1, 0.5]} rot={i * 0.3} mat="argila" />)}
      <Bloco pos={[0.6, 0, 2.2]} tam={[0.5, 0.1, 0.5]} mat="aceso" acende={0.6} />
      <Boneco pos={[0, 0, 1.4]} rot={-1.2} escala={0.5} acende={0.4} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 130, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · AGORA</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 80, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        A segunda<br />anuidade <span style={{ color: A.hex }}>caiu</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
