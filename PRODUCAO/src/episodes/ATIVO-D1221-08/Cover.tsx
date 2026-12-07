import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, Casa, ConeLuz, Fluxo, Mundo } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D1221-08: a casa e o cofre do FGTS ligados pelo arco verde. */
export const D1221_08Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [3.4, 5.0, 10.4], alvo: [1.6, 0.4, 0.6], fov: 38 }} atm="explicacao" holofote={{ pos: [0.8, 8, 6], alvo: [0.8, 0, 0.6], intensidade: 0.6 }}>
      <Bloco pos={[4, 0, 0]} tam={[24, 0.02, 14]} mat="grafite" />
      <Casa pos={[0, 0, 0]} escala={1.0} acende={0.5} />
      <Bloco pos={[3.4, 0, 1.6]} tam={[1.3, 1.1, 1.1]} acende={0.6} />
      <Bloco pos={[3.4, 1.1, 1.6]} tam={[1.4, 0.12, 1.2]} />
      <Bloco pos={[3.85, 0.45, 2.18]} tam={[0.2, 0.2, 0.06]} mat="aceso" acende={1} />
      <Fluxo de={[3.0, 1.0, 1.6]} para={[0.6, 1.2, 0.4]} altura={1.6} p={1} n={16} mat="aceso" />
      <ConeLuz pos={[0.8, 0, 0.8]} alt={6.5} raio={3.8} p={0.7} verde={0.6} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 130, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · E SE…?</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 92, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        A entrada<br /><span style={{ color: A.hex }}>guardada</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
