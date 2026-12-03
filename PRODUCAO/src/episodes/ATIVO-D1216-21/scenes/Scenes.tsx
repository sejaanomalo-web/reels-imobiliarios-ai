import React from "react";
import type { Timeline } from "../../types";
import {
  A, CamNoir, Figura, Halo, Holofote, Icone, Pilula, TituloNoir, ease, luz, prog,
} from "../../../estilos/pictograma";

/**
 * ATIVO-D1216-21 — "O anúncio que ficou no ar" (grade 16/12/2026 · 21h · CORRETOR NA VIDA REAL · Pictograma).
 * Sem corte seco: o cliente liga animado; a casa recebe VENDIDO → três telas de anúncio continuam acesas → para quem liga,
 * parece isca (as telas ficam vermelhas) → anúncio esquecido fala por você → no dia da venda, as telas apagam uma a uma
 * e a lista de onde estavam é anotada → carteira atualizada, confiável → CtaNoir. Sem nomes de portais.
 */
const CHAO = 1180;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const Chao: React.FC = () => <line x1={-400} y1={CHAO} x2={1480} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;
const XS = [270, 540, 810];

/** Tela de anúncio em linha fina (moldura + casa). */
const Tela: React.FC<{ t: number; x: number; y: number; p: number; tom: "branco" | "vermelho" | "cinza" | "verde"; apagada?: number }> = ({ t, x, y, p, tom, apagada = 0 }) => {
  const cor = tom === "vermelho" ? "#FF6B5E" : tom === "cinza" ? "rgba(244,244,242,0.3)" : tom === "verde" ? A.hex : "#F4F4F2";
  return (
    <g opacity={p * (1 - 0.75 * apagada)}>
      <rect x={x - 80} y={y - 110} width={160} height={220} rx={16} fill="rgba(7,8,10,0.6)" stroke={cor} strokeWidth={3} />
      <rect x={x - 60} y={y + 60} width={120} height={10} rx={5} fill={cor} opacity={0.5} />
      <Icone t={t} nome="casa" x={x} y={y - 10} r={44} tom={apagada > 0.5 ? "cinza" : tom} />
      {apagada > 0.05 ? <path d={`M${x - 50} ${y - 70} L${x + 50} ${y + 50} M${x + 50} ${y - 70} L${x - 50} ${y + 50}`} stroke="#F4F4F2" strokeWidth={4} strokeLinecap="round" opacity={apagada} /> : null}
    </g>
  );
};

/* ---------------------------------------------------------------- 1 · o anúncio fantasma ---------------------------------------------------------------- */
export const Fantasma: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.v_esquecido - 0.5, 0.45);
  if (on <= 0.001) return null;
  const telas = prog(t, c.t_ar - 0.3, 0.5);
  const isca = prog(t, c.i_isca - 0.2, 0.4);
  const casa = 1 - telas;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.06, y: -12 }, { t: c.h_vendido, s: 1.0, e: ease.out }, { t: c.t_tres, s: 1.04, y: -8 }, { t: c.i_isca, s: 1.0, e: ease.out }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={860} p={prog(t, 0, 0.6) * 0.85} cor={isca > 0.5 ? "#FFD9D4" : "#FFFFFF"} />
          <g opacity={casa}><Icone t={t} nome="casa" x={540} y={740} r={120} tom={t > c.h_vendido - 0.2 ? "cinza" : "branco"} /></g>
          {XS.map((x, i) => <Tela key={x} t={t} x={x} y={760} p={prog(t, c.t_ar - 0.3 + i * 0.25, 0.4)} tom={isca > 0.5 ? "vermelho" : "branco"} />)}
          <Figura t={t} x={170} y={CHAO} s={0.6} pose={t < c.h_vendido ? "celular" : "cabisbaixo"} tom="luz" />
        </Svg>
        <Pilula t={t} at={c.h_animado - 0.1} ate={c.h_vendido - 0.2} x={540} y={1000} texto="QUERO VISITAR!" tom="branco" size={28} />
        <Pilula t={t} at={c.h_vendido - 0.1} ate={c.t_ar - 0.3} x={540} y={1000} texto="JÁ FOI VENDIDO" tom="vermelho" size={30} />
        <Pilula t={t} at={c.t_ar - 0.1} ate={c.i_isca - 0.2} x={540} y={1000} texto="AINDA NO AR" tom="branco" size={28} />
        <Pilula t={t} at={c.t_tres - 0.1} ate={c.i_isca - 0.2} x={540} y={590} texto="EM 3 LUGARES" tom="branco" size={26} />
        <Pilula t={t} at={c.i_isca - 0.1} ate={c.v_esquecido - 0.5} x={540} y={1000} texto="PARECE ISCA" tom="vermelho" size={30} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.t_ar - 0.4} linhas={[{ texto: "LIGOU PARA", size: 64 }, { texto: "UM VENDIDO", cor: "verde", size: 104 }]} top={300} />
      <TituloNoir t={t} at={c.t_ar - 0.25} ate={c.i_isca - 0.4} linhas={[{ texto: "O ANÚNCIO", size: 64 }, { texto: "SEGUIA NO AR", cor: "verde", size: 92 }]} top={300} />
      <TituloNoir t={t} at={c.i_isca - 0.25} ate={c.v_esquecido - 0.5} linhas={[{ texto: "PARA QUEM LIGA,", size: 64 }, { texto: "PARECE ISCA", cor: "verde", size: 96 }]} top={300} />
    </div>
  );
};

/* ---------------------------------------------------------------- 2 · a limpeza ---------------------------------------------------------------- */
export const Limpeza: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, c.v_esquecido - 0.6, c.cta_quer - 0.2, 0.5, 0.45);
  if (on <= 0.001) return null;
  const fim = prog(t, c.d_atualizada - 0.2, 0.6, ease.out);
  const anota = prog(t, c.a_anote - 0.2, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={c.v_esquecido - 0.6} push={0.005} keys={[{ t: c.v_esquecido - 0.6, s: 1.05 }, { t: c.v_esquecido, s: 1.0, e: ease.out }, { t: c.a_anote, s: 1.04, y: -8 }, { t: c.d_confiavel + 0.4, s: 1.08, y: -14, e: ease.out }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={860} p={0.85} cor={fim > 0.5 ? A.hex : "#FFFFFF"} />
          {fim > 0 ? <Halo x={540} y={760} r={320} p={0.4 * fim} cor={A.hex} /> : null}
          <g opacity={1 - fim}>
            {XS.map((x, i) => <Tela key={x} t={t} x={x} y={760} p={1} tom="branco" apagada={prog(t, c.a_todos - 0.4 + i * 0.35, 0.35)} />)}
          </g>
          {fim > 0 ? <Icone t={t} nome="casa" x={540} y={740} r={110} tom="verde" brilho /> : null}
          <g opacity={anota * (1 - fim)}><Icone t={t} nome="documento" x={880} y={1000} r={50} tom="verde" brilho /></g>
          <Figura t={t} x={170} y={CHAO} s={0.6} pose={t > c.a_dia - 0.2 && t < c.d_atualizada ? "apontando" : fim > 0.5 ? "bracosAbertos" : "pe"} tom={fim > 0.5 ? "verde" : "luz"} />
        </Svg>
        <Pilula t={t} at={c.v_esquecido - 0.1} ate={c.a_dia - 0.3} x={540} y={1000} texto="ANÚNCIO ESQUECIDO" tom="vermelho" size={28} />
        <Pilula t={t} at={c.a_dia - 0.1} ate={c.d_atualizada - 0.3} x={540} y={590} texto="NO DIA DA VENDA" tom="verde" size={28} />
        <Pilula t={t} at={c.a_todos - 0.1} ate={c.a_anote - 0.3} x={540} y={1000} texto="TIRE DE TODOS OS LUGARES" tom="verde" size={26} />
        <Pilula t={t} at={c.a_anote - 0.1} ate={c.d_atualizada - 0.3} x={540} y={1000} texto="ANOTE ONDE ESTAVA" tom="verde" size={28} />
        <Pilula t={t} at={c.d_atualizada - 0.1} ate={c.d_confiavel - 0.2} x={540} y={1000} texto="CARTEIRA ATUALIZADA" tom="verde" size={28} />
        <Pilula t={t} at={c.d_confiavel - 0.1} x={540} y={1000} texto="CARTEIRA CONFIÁVEL" tom="verde" size={30} />
      </CamNoir>
      <TituloNoir t={t} at={c.v_esquecido - 0.35} ate={c.a_dia - 0.4} linhas={[{ texto: "ELE TAMBÉM", size: 64 }, { texto: "FALA POR VOCÊ", cor: "verde", size: 92 }]} top={300} />
      <TituloNoir t={t} at={c.a_dia - 0.25} ate={c.d_atualizada - 0.4} linhas={[{ texto: "VENDEU?", size: 64 }, { texto: "TIRE DO AR", cor: "verde", size: 104 }]} top={300} />
      <TituloNoir t={t} at={c.d_atualizada - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "CARTEIRA", size: 64 }, { texto: "CONFIÁVEL", cor: "verde", size: 104 }]} top={300} />
    </div>
  );
};
