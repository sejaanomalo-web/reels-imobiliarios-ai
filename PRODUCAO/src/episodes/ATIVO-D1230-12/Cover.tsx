import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A, Figura, FundoNoir, Holofote, NOIR } from "../../estilos/pictograma";

const SOMBRA = "0 2px 14px rgba(0,0,0,0.85)";
const T: React.FC<{ y: number; texto: string; cor?: string; size?: number }> = ({ y, texto, cor = NOIR.branco, size = 40 }) => <text x={150} y={y} fontFamily={F.sans} fontWeight={800} fontSize={size} fill={cor}>{texto}</text>;

/** Capa — ATIVO-D1230-12 (Segundo modelo): a casa em linha fina e a bula aberta, indicado × contraindicado. */
export const D1230_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: "#050505", fontFamily: F.sans }}>
    <FundoNoir t={2} quente={0.6} verde={0.3} />
    <svg width={1080} height={1920} style={{ position: "absolute", inset: 0 }}>
      <line x1={0} y1={1240} x2={1080} y2={1240} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />
      <Holofote x={830} chao={1240} w={420} p={0.6} />
      <g fill="none" stroke={NOIR.branco} strokeWidth={5} strokeLinejoin="round"><path d="M700 1240 V1060 L830 950 L960 1060 V1240" /><rect x={792} y={1132} width={76} height={108} /></g>
      <rect x={110} y={620} width={560} height={460} rx={14} fill="rgba(8,8,8,0.94)" stroke={NOIR.branco} strokeWidth={5} />
      <T y={700} texto="INDICADO PARA" cor={A.hex} size={46} /><T y={764} texto="Quer silêncio" />
      <line x1={150} y1={820} x2={630} y2={820} stroke="rgba(244,244,242,0.3)" strokeWidth={3} />
      <T y={900} texto="CONTRAINDICADO" cor={NOIR.vermelho} size={46} /><T y={964} texto="Três carros" />
      <Figura t={0.4} x={380} y={1240} s={0.42} pose="apontando" tom="luz" />
    </svg>
    <div style={{ position: "absolute", left: 60, right: 60, top: 320, textAlign: "center", textShadow: SOMBRA }}>
      <div style={{ fontWeight: 800, fontSize: 76, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text }}>E se o imóvel</div>
      <div style={{ fontWeight: 800, fontSize: 96, lineHeight: 1.0, letterSpacing: "-0.03em", color: A.hex }}>viesse com bula?</div>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
