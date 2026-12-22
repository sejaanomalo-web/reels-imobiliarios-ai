import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Boneco, Casa, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
const XS = [-4.2, -2.8, -1.4, 0, 1.4, 2.8, 4.2];

/** Capa 1080×1920 — ATIVO-D1226-08: a fileira de casas, a barreira do teto recuando e os clientes do lado de fora. */
export const D1226_08Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [1.4, 6.0, 11.5], alvo: [0.8, 0.8, 0.2], fov: 40 }} atm="dados" holofote={{ pos: [0, 9, 5], alvo: [0, 0, 0], intensidade: 0.6 }}>
      <Bloco pos={[0, 0, 0.4]} tam={[12, 0.02, 6]} mat="grafite" />
      {XS.map((x, i) => <Casa key={i} pos={[x, 0, -0.6]} escala={0.45 + i * 0.035} acende={x < 3.5 ? (x > 0.7 ? 1 : 0.55) : 0} mat={x < 3.5 && x > 0.7 ? "aceso" : "argila"} />)}
      <Bloco pos={[3.5, 0, 0.1]} tam={[0.12, 1.3, 3.4]} mat="aceso" acende={1} />
      <Boneco pos={[2.1, 0, 1.6]} escala={0.5} acende={0.6} />
      <Boneco pos={[4.9, 0, 1.5]} rot={Math.PI} escala={0.5} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 130, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · AGORA</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 80, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        O teto subiu.<br />Quem <span style={{ color: A.hex }}>voltou?</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
