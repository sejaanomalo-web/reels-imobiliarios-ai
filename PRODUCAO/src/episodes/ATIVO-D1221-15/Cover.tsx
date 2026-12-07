import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { Bloco, ConeLuz, Mundo, Predio } from "../../estilos/maquete";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";

/** Capa 1080×1920 — ATIVO-D1221-15: o prédio e a pilha parcela + condomínio + IPTU acesa. */
export const D1221_15Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Mundo cam={{ pos: [2.2, 5.4, 12.6], alvo: [1.4, 1.2, 0.9], fov: 40 }} atm="explicacao" holofote={{ pos: [1.2, 8, 6], alvo: [1.2, 0, 0.8], intensidade: 0.6 }}>
      <Bloco pos={[4, 0, 0]} tam={[24, 0.02, 14]} mat="grafite" />
      <Predio pos={[0, 0, 0]} andares={5} escala={0.85} acende={0.3} />
      <Bloco pos={[2.6, 0, 1.4]} tam={[1.2, 0.68, 1.2]} acende={1} />
      <Bloco pos={[2.6, 0.7, 1.4]} tam={[1.2, 0.43, 1.2]} acende={1} />
      <Bloco pos={[2.6, 1.15, 1.4]} tam={[1.2, 0.3, 1.2]} acende={1} />
      <ConeLuz pos={[0.8, 0, 0.8]} alt={6.5} raio={3.8} p={0.7} verde={0.6} />
    </Mundo>
    <div style={{ position: "absolute", left: 100, right: 130, top: 300, textShadow: SOMBRA }}>
      <div style={{ fontFamily: F.mono, fontWeight: 700, fontSize: 28, letterSpacing: "0.16em", color: C.muted }}>ATIVO · IDEIA QUE MUDA O JOGO</div>
      <div style={{ marginTop: 22, fontWeight: 800, fontSize: 92, lineHeight: 0.98, letterSpacing: "-0.04em", color: C.text }}>
        O custo<br /><span style={{ color: A.hex }}>do mês</span>
      </div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1500, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 80 }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
