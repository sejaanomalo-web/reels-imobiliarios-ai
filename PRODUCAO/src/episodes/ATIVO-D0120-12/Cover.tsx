import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import "../../fonts";
import { Grain } from "../../components/Background";
import { BRAND, C, F } from "../../theme";
import { A } from "../NOV26/kit";
import { FundoPlanta, Prancha, SOMBRA } from "../../estilos/planta";
import { Casa3, ROTA } from "./scenes/Scenes";

const M = "JetBrains Mono";

/** Capa — ATIVO-D0120-12 (Terceiro modelo): a planta com a rota ligando as fotos. */
export const D0120_12Cover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg0, fontFamily: F.sans }}>
    <FundoPlanta t={2} atm="dados" />
    <Prancha top={480} h={900}>
      <g transform="translate(90 60)"><Casa3 nomes={false} /><path d={ROTA.replace("830", "780")} fill="none" stroke={A.hex} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" />{[[270, 590, 1], [690, 590, 2], [170, 170, 3], [860, 170, 4]].map(([x, y, n]) => <g key={n}><circle cx={x} cy={y} r={52} fill="#07080A" stroke={A.hex} strokeWidth={11} /><text x={x} y={y + 22} textAnchor="middle" fill={A.hex} fontWeight={800} fontSize={62}>{n}</text></g>)}</g>
    </Prancha>
    <div style={{ position: "absolute", left: 80, right: 80, top: 300, textAlign: "center", fontWeight: 800, fontSize: 84, lineHeight: 1.0, letterSpacing: "-0.03em", color: C.text, textShadow: SOMBRA }}>
      E se as fotos<br /><span style={{ color: A.hex }}>tivessem caminho?</span>
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1350, textAlign: "center", fontFamily: M, fontWeight: 700, fontSize: 34, letterSpacing: "0.1em", color: C.text, textShadow: SOMBRA }}>
      A ORDEM DO ÁLBUM
    </div>
    <div style={{ position: "absolute", left: 0, right: 0, top: 1450, display: "flex", justifyContent: "center" }}><Img src={staticFile(BRAND.logo)} style={{ height: 80 }} /></div>
    <Grain frame={0} />
  </AbsoluteFill>
);
