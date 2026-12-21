import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import {
  A, aa, Caminho, CamNoir, Figura, Halo, Holofote, Icone, NOIR, Pilula, TituloNoir, ease, luz, prog,
} from "../../../estilos/pictograma";

/**
 * ATIVO-D1223-08 — "O contrato na gaveta" (grade 23/12/2026 · 08h · E SE…? · Pictograma).
 * Sem corte seco: no escuro, uma gaveta se abre e dela sobe um contrato com assinatura e firma; o vendedor o mostra;
 * a palavra "dono" põe um ? vermelho sobre ele; compra paga, registro nunca feito (cartório com X); pelo Código Civil
 * o antigo dono acende no lugar dele → travelling até a MATRÍCULA: o campo PROPRIETÁRIO é a régua; a lupa confere;
 * se o nome não bate, REGULARIZAR vem antes da PROPOSTA; no fim o papel apaga e a matrícula acende em verde.
 * Personagens e documentos ilustrativos (CC art. 1.245).
 */
const CHAO = 1240;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const Chao: React.FC = () => <line x1={-400} y1={CHAO} x2={1480} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;

/** Documento em linha fina: título em mono, linhas de texto, assinatura e carimbo opcionais. */
const Doc: React.FC<{ x: number; y: number; w: number; h: number; titulo: string; p: number; cor?: string; linhas?: number; assina?: number; carimbo?: number; brilho?: number }> = ({ x, y, w, h, titulo, p, cor = NOIR.branco, linhas = 5, assina = 0, carimbo = 0, brilho = 0 }) => (
  <g transform={`translate(${x} ${y})`} opacity={p} style={{ filter: brilho > 0.01 ? `drop-shadow(0 0 ${16 * brilho}px ${aa(0.6)})` : "drop-shadow(0 0 8px rgba(255,255,255,0.25))" }}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="rgba(8,8,8,0.92)" stroke={cor} strokeWidth={4} />
    <text x={0} y={-h / 2 + 52} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={30} fill={cor}>{titulo}</text>
    {Array.from({ length: linhas }).map((_, i) => (
      <line key={i} x1={-w / 2 + 34} y1={-h / 2 + 100 + i * 34} x2={w / 2 - 34 - (i % 3) * 40} y2={-h / 2 + 100 + i * 34} stroke="rgba(244,244,242,0.4)" strokeWidth={4} strokeLinecap="round" />
    ))}
    {assina > 0.01 ? <path d={`M${-w / 2 + 40} ${h / 2 - 50} c 20 -30 40 20 60 -6 s 30 -24 50 4 s 26 10 44 -12`} fill="none" stroke={cor} strokeWidth={4} strokeLinecap="round" strokeDasharray={300} strokeDashoffset={300 * (1 - assina)} /> : null}
    {carimbo > 0.01 ? (
      <g transform={`translate(${w / 2 - 70} ${h / 2 - 62}) rotate(-14) scale(${1.4 - 0.4 * carimbo})`} opacity={carimbo}>
        <circle r={48} fill="none" stroke={cor} strokeWidth={4} />
        <circle r={38} fill="none" stroke={cor} strokeWidth={2} />
        <text x={0} y={8} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={24} fill={cor}>FIRMA</text>
      </g>
    ) : null}
  </g>
);

const Xis: React.FC<{ x: number; y: number; p: number; r?: number }> = ({ x, y, p, r = 22 }) => (
  <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * p})`} opacity={p} style={{ filter: `drop-shadow(0 0 8px ${NOIR.vermelho})` }}>
    <line x1={-r} y1={-r} x2={r} y2={r} stroke={NOIR.vermelho} strokeWidth={8} strokeLinecap="round" />
    <line x1={r} y1={-r} x2={-r} y2={r} stroke={NOIR.vermelho} strokeWidth={8} strokeLinecap="round" />
  </g>
);

/* ------------------------------------------------------------ 1 · a gaveta ------------------------------------------------------------ */
export const Gaveta: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.v_lei - 0.8, 0.5);
  if (on <= 0.001) return null;
  const cena = luz(t, 0.05, 99, 0.6);
  const abre = prog(t, 0.2, 0.8, ease.out);
  const sobe = prog(t, c.h_contrato - 0.35, 0.7, ease.out);
  const assina = prog(t, c.h_contrato, 0.6);
  const firma = prog(t, c.h_firma - 0.05, 0.3, ease.out);
  const duvida = prog(t, c.h_dono - 0.1, 0.4, ease.out);
  const pago = prog(t, c.g_comprou - 0.1, 0.35, ease.out);
  const pago2 = prog(t, c.g_pagou - 0.1, 0.35, ease.out);
  const cart = prog(t, c.g_nunca - 0.2, 0.4, ease.out);
  const xcart = prog(t, c.g_cartorio - 0.05, 0.3, ease.out);
  const antigo = prog(t, c.l_vendeu - 0.15, 0.6);
  const docY = 900 - 250 * sobe;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.12, y: 60 }, { t: c.h_contrato, s: 1.0, e: ease.out }, { t: c.g_gaveta, s: 1.04, y: 30, e: ease.inOut }, { t: c.g_cartorio, s: 1.0, x: -40, e: ease.inOut }, { t: c.l_vendeu, s: 1.06, x: -60, y: -20, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={780} p={0.7 * cena} />
          {/* móvel com a gaveta */}
          <g opacity={cena}>
            <rect x={330} y={960} width={420} height={280} rx={8} fill="rgba(8,8,8,0.9)" stroke="rgba(244,244,242,0.45)" strokeWidth={4} />
            <g transform={`translate(0 ${-40 * abre})`}>
              <rect x={350 - 20 * abre} y={985} width={380 + 40 * abre} height={96} rx={6} fill="rgba(14,14,14,0.95)" stroke={NOIR.branco} strokeWidth={4} />
              <line x1={510} y1={1033} x2={570} y2={1033} stroke={NOIR.branco} strokeWidth={6} strokeLinecap="round" />
            </g>
            <rect x={350} y={1110} width={380} height={96} rx={6} fill="none" stroke="rgba(244,244,242,0.3)" strokeWidth={3} />
          </g>
          <Doc x={540} y={docY} w={320} h={360} titulo="CONTRATO" p={sobe * (1 - 0.65 * antigo)} assina={assina} carimbo={firma} />
          {duvida > 0.01 ? <text x={540 + 215} y={docY - 70} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={120} fill={NOIR.vermelho} opacity={duvida * (1 - antigo)} style={{ filter: `drop-shadow(0 0 14px ${NOIR.vermelho})` }}>?</text> : null}
          <Figura t={t} x={190} y={CHAO} s={0.6} pose={sobe > 0.6 ? "apontando" : "pe"} tom={antigo > 0.5 ? "apagado" : "luz"} item="pasta" p={cena} />
          {/* antigo dono: continua sendo o dono no papel */}
          {antigo > 0.01 ? <Halo x={810} y={CHAO - 110} r={170} p={0.35 * antigo} /> : null}
          <Figura t={t} x={810} y={CHAO} s={0.6} pose="pe" tom="luz" item="chave" flip p={antigo} />
          {/* pagou sim, registrou não */}
          <Icone nome="dinheiro" x={160} y={760} r={42} tom="branco" p={pago * (1 - antigo)} />
          <Icone nome="check" x={160} y={850} r={30} tom="branco" p={pago2 * (1 - antigo)} />
          <Icone nome="predio" x={920} y={760} r={46} tom="cinza" p={cart * (1 - antigo)} />
          <Xis x={920} y={760} p={xcart * (1 - antigo)} r={30} />
        </Svg>
        <Pilula t={t} at={c.g_comprou - 0.1} ate={c.l_codigo - 0.3} x={160} y={920} texto="PAGOU" tom="branco" size={26} />
        <Pilula t={t} at={c.g_cartorio - 0.1} ate={c.l_codigo - 0.3} x={920} y={850} texto="SEM REGISTRO" tom="vermelho" size={26} />
        <Pilula t={t} at={c.l_vendeu - 0.1} ate={c.v_lei - 0.8} x={810} y={1030} texto="QUEM VENDEU" tom="branco" size={26} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.h_dono - 0.3} linhas={[{ texto: "CONTRATO ASSINADO", size: 62 }, { texto: "COM FIRMA", cor: "verde", size: 92 }]} top={290} />
      <TituloNoir t={t} at={c.h_dono - 0.15} ate={c.g_gaveta - 0.4} linhas={[{ texto: "E NÃO É", size: 64 }, { texto: "O DONO?", cor: "vermelho", size: 104 }]} top={290} />
      <TituloNoir t={t} at={c.g_gaveta - 0.25} ate={c.l_codigo - 0.4} linhas={[{ texto: "CONTRATO", size: 64 }, { texto: "DE GAVETA", cor: "vermelho", size: 96 }]} top={290} />
      <TituloNoir t={t} at={c.l_codigo - 0.25} ate={c.v_lei - 0.8} linhas={[{ texto: "SEM REGISTRO, O DONO", size: 52 }, { texto: "AINDA É QUEM VENDEU", cor: "vermelho", size: 60 }]} top={290} />
      <Pilula t={t} at={c.l_codigo - 0.1} ate={c.v_lei - 0.8} x={540} y={1490} texto="CÓDIGO CIVIL · ART. 1.245" tom="cinza" size={26} />
    </div>
  );
};

/* ------------------------------------------------------------ 2 · a matrícula ------------------------------------------------------------ */
export const Matricula: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_lei - 0.8;
  const on = luz(t, ini, c.cta_quer - 0.2, 0.6, 0.45);
  if (on <= 0.001) return null;
  const doc = prog(t, ini + 0.2, 0.7, ease.out);
  const campo = prog(t, c.v_nome - 0.15, 0.4, ease.out);
  const lupa = prog(t, c.a_matricula - 0.2, 0.5, ease.out);
  const confere = prog(t, c.a_nome - 0.1, 0.4);
  const nao = prog(t, c.a_estiver - 0.1, 0.35, ease.out) * (1 - prog(t, c.d_papel - 0.4, 0.4));
  const rota = prog(t, c.a_regularizacao - 0.1, c.a_proposta - c.a_regularizacao + 0.4, ease.inOut) * (1 - prog(t, c.d_papel - 0.4, 0.4));
  const fim = prog(t, c.d_matricula - 0.25, 0.6);
  const papel = prog(t, c.d_papel - 0.3, 0.6);
  const MX = 540, MY = 820, MW = 520, MH = 620;
  const lupaX = MX - 120 + 200 * prog(t, c.a_matricula, c.a_nome - c.a_matricula, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.12, x: -120 }, { t: c.v_lei + 0.4, s: 1.0, e: ease.inOut }, { t: c.v_nome, s: 1.08, y: 20, e: ease.out }, { t: c.a_matricula, s: 1.0, e: ease.inOut }, { t: c.a_regularizacao, s: 1.02, y: -20, e: ease.inOut }, { t: c.d_papel, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={MX} chao={CHAO} w={800} p={0.7} cor={fim > 0.5 ? A.hex : "#FFFFFF"} />
          {fim > 0.01 ? <Halo x={fim > 0 ? MX + 150 * papel : MX} y={MY} r={340} p={0.3 * fim} cor={A.hex} /> : null}
          {/* o papel da gaveta volta, apagado, no desfecho */}
          <Doc x={250} y={MY + 40} w={260} h={330} titulo="CONTRATO" p={papel * 0.55} cor={NOIR.cinza} linhas={4} assina={1} carimbo={1} />
          <g transform={`translate(${150 * papel} 0) scale(1)`}>
            <Doc x={MX} y={MY} w={MW * (1 - 0.2 * papel)} h={MH * (1 - 0.2 * papel)} titulo="MATRÍCULA" p={doc} linhas={6} cor={fim > 0.5 ? A.hex : NOIR.branco} brilho={fim} />
            {/* campo PROPRIETÁRIO */}
            <g opacity={doc}>
              <rect x={MX - MW / 2 + 30 + 52 * papel} y={MY + 150 - 60 * papel} width={(MW - 60) * (1 - 0.2 * papel)} height={92} rx={8} fill={campo > 0.5 ? aa(0.14) : "rgba(20,20,20,0.9)"} stroke={campo > 0.5 ? A.hex : "rgba(244,244,242,0.5)"} strokeWidth={4} />
              <text x={MX - MW / 2 + 52 + 52 * papel} y={MY + 186 - 60 * papel} fontFamily={F.mono} fontWeight={700} fontSize={24} fill={campo > 0.5 ? A.hex : NOIR.branco}>PROPRIETÁRIO</text>
              <line x1={MX - MW / 2 + 52 + 52 * papel} y1={MY + 218 - 60 * papel} x2={MX - MW / 2 + 52 + 52 * papel + 300 * campo * (1 - 0.2 * papel)} y2={MY + 218 - 60 * papel} stroke={campo > 0.5 ? A.hex : NOIR.branco} strokeWidth={8} strokeLinecap="round" />
            </g>
          </g>
          {lupa > 0.01 && papel < 0.99 ? <Icone nome="lupa" x={lupaX} y={MY + 200} r={70} tom={confere > 0.5 ? "verde" : "branco"} p={lupa * (1 - papel)} brilho={confere > 0.5} t={t} /> : null}
          <Xis x={MX + 200} y={MY + 190} p={nao} r={26} />
          <Caminho pontos={[[230, 1150], [540, 1150], [850, 1150]]} p={rota} />
          <Figura t={t} x={130} y={CHAO} s={0.55} pose={lupa > 0.5 ? "apontando" : "pe"} tom={fim > 0.5 ? "verde" : "luz"} item="pasta" p={prog(t, c.a_matricula - 0.4, 0.5) * (1 - papel)} />
        </Svg>
        <Pilula t={t} at={c.a_matricula} ate={c.a_estiver - 0.2} x={MX} y={MY + MH / 2 + 46} texto="ATUALIZADA" tom="verde" size={28} cheia />
        <Pilula t={t} at={c.a_regularizacao - 0.05} ate={c.d_papel - 0.4} x={230} y={1210} texto="1 · REGULARIZAR" tom="verde" size={26} />
        <Pilula t={t} at={c.a_proposta - 0.05} ate={c.d_papel - 0.4} x={850} y={1210} texto="2 · PROPOSTA" tom="branco" size={26} />
        <Pilula t={t} at={c.d_historia - 0.1} ate={c.cta_quer - 0.3} x={250} y={1110} texto="HISTÓRIA" tom="cinza" size={26} />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.2} ate={c.a_matricula - 0.4} linhas={[{ texto: "QUEM VENDE É", size: 60 }, { texto: "O NOME NA MATRÍCULA", cor: "verde", size: 70 }]} top={290} />
      <TituloNoir t={t} at={c.a_matricula - 0.25} ate={c.a_estiver - 0.4} linhas={[{ texto: "ANTES DA VISITA", size: 56 }, { texto: "CONFIRA O NOME", cor: "verde", size: 82 }]} top={290} />
      <TituloNoir t={t} at={c.a_estiver - 0.25} ate={c.d_papel - 0.4} linhas={[{ texto: "NÃO BATEU?", cor: "vermelho", size: 70 }, { texto: "REGULARIZE ANTES", cor: "verde", size: 78 }]} top={290} />
      <TituloNoir t={t} at={c.d_papel - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "A MATRÍCULA DIZ", size: 64 }, { texto: "QUEM É O DONO", cor: "verde", size: 88 }]} top={290} />
    </div>
  );
};
