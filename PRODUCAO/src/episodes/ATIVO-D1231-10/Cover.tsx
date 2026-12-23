import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, DS, F } from "../../theme";
import { aa, A } from "../NOV26/kit";
import { Personagem, Raios, VIS } from "../../estilos/cartoon";

const INK = "#16181D";
const Msg: React.FC<{ x: number; y: number; w: number; texto: string }> = ({ x, y, w, texto }) => (
  <g transform={`translate(${x} ${y})`}><rect width={w} height={104} rx={26} fill={DS.cor.alerta.fundo} stroke={INK} strokeWidth={8} /><text x={w / 2} y={70} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={50} fill="#fff">{texto}</text></g>
);

/** Capa — ATIVO-D1231-10 (Primeiro modelo): o cliente com o celular e o grupo da família opinando. */
export const D1231_10Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <Raios t={0} clima="conflito" vin={0.85} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <Msg x={120} y={600} w={430} texto="ACHEI CARO" />
      <Msg x={420} y={735} w={520} texto="É MUITO LONGE" />
      <Msg x={130} y={870} w={640} texto="CONHEÇO UM MELHOR" />
      <Personagem t={0.5} x={540} y={1580} s={0.82} v={VIS.comprador} humor="espanto" braco={95} item={<g><rect x={-20} y={-36} width={40} height={70} rx={8} fill="#22252C" stroke={INK} strokeWidth={5} /><rect x={-13} y={-26} width={26} height={48} rx={3} fill="#8FA7B8" /></g>} />
    </svg>
    <div style={{ position: "absolute", left: 50, right: 50, top: 300, textAlign: "center", fontWeight: 800, fontSize: 92, lineHeight: 1.12, letterSpacing: "-0.04em", textTransform: "uppercase", WebkitTextStroke: "16px #0A0A0C", paintOrder: "stroke fill", color: "#fff" }}>
      O grupo<br /><span style={{ color: A.hex }}>da família</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1640, display: "flex", justifyContent: "center" }}>
      <Img src={staticFile(BRAND.logo)} style={{ height: 64, filter: `drop-shadow(0 0 16px ${aa(0.4)})` }} />
    </div>
    <Grain frame={0} />
  </AbsoluteFill>
);
