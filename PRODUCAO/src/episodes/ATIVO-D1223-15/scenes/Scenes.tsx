import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import {
  A, aa, CamNoir, Figura, Halo, Holofote, Icone, NOIR, Pilula, Relogio, TituloNoir, ease, luz, prog,
} from "../../../estilos/pictograma";

/**
 * ATIVO-D1223-15 — "As quatro perguntas" (grade 23/12/2026 · 15h · FORA DA BOLHA · Pictograma).
 * Sem corte seco: campo de treino noir; pictogramas-soldados em semicírculo diante de um quadro em linha fina; as quatro
 * perguntas se escrevem uma a uma; ✗ no erro e ✓ no acerto (a revisão vale para os dois) → travelling para a mesa do
 * corretor: FECHOU e CAIU passam sem revisão → 5 minutos, a mesma lista num bloco; a última resposta acende em verde.
 * After Action Review (Exército americano, desde meados dos anos 1970). Personagens ilustrativos.
 */
const CHAO = 1240;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const Chao: React.FC = () => <line x1={-400} y1={CHAO} x2={1480} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;
const PERG = ["O QUE ERA PARA ACONTECER?", "O QUE ACONTECEU?", "POR QUE FOI DIFERENTE?", "O QUE FAZER DA PRÓXIMA VEZ?"];

/** Quadro em linha fina com as quatro perguntas; `ps` = quanto de cada linha já foi escrito (0–1); `verde` acende a 4ª. */
const Quadro: React.FC<{ x: number; y: number; w: number; ps: number[]; p: number; verde?: number; size?: number; passo?: number; titulo?: string }> = ({ x, y, w, ps, p, verde = 0, size = 32, passo = 96, titulo }) => {
  const h = 70 + passo * 4 + (titulo ? 50 : 0);
  return (
    <g transform={`translate(${x} ${y})`} opacity={p}>
      <rect x={-w / 2} y={0} width={w} height={h} rx={12} fill="rgba(8,8,8,0.9)" stroke="rgba(244,244,242,0.7)" strokeWidth={4} style={{ filter: "drop-shadow(0 0 8px rgba(255,255,255,0.25))" }} />
      {titulo ? <text x={0} y={52} textAnchor="middle" fontFamily={F.mono} fontWeight={700} fontSize={28} fill="rgba(244,244,242,0.7)">{titulo}</text> : null}
      {PERG.map((q, i) => {
        const yy = (titulo ? 50 : 0) + 70 + i * passo;
        const k = ps[i] ?? 0;
        const n = Math.round(q.length * k);
        const v = i === 3 ? verde : 0;
        const cor = v > 0.5 ? A.hex : NOIR.branco;
        return (
          <g key={i} opacity={k > 0 ? 1 : 0.35}>
            <text x={-w / 2 + 34} y={yy + 10} fontFamily={F.mono} fontWeight={700} fontSize={size} fill={k > 0 ? cor : NOIR.cinza}>{`${i + 1}`}</text>
            <line x1={-w / 2 + 80} y1={yy + 22} x2={w / 2 - 30} y2={yy + 22} stroke="rgba(244,244,242,0.22)" strokeWidth={2} />
            <text x={-w / 2 + 80} y={yy + 10} fontFamily={F.sans} fontWeight={800} fontSize={size} fill={cor} style={{ filter: v > 0.5 ? `drop-shadow(0 0 10px ${aa(0.6)})` : undefined }}>{q.slice(0, n)}</text>
          </g>
        );
      })}
    </g>
  );
};

const escreve = (t: number, at: number, dur = 0.7) => prog(t, at - 0.1, dur, ease.linear);

/* ------------------------------------------------------------ 1 · o campo de treino ------------------------------------------------------------ */
export const Campo: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.v_corretagem - 0.8, 0.5);
  if (on <= 0.001) return null;
  const cena = luz(t, 0.05, 99, 0.6);
  const quadro = prog(t, c.h_quatro - 0.3, 0.5, ease.out);
  const ps = [escreve(t, c.p_1), escreve(t, c.p_2, 0.5), escreve(t, c.p_3), escreve(t, c.p_4, 0.8)];
  const erro = prog(t, c.r_errado - 0.1, 0.35, ease.out);
  const certo = prog(t, c.r_certo - 0.1, 0.35, ease.out);
  const SX = [150, 330, 540, 750, 930];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.1, y: 80 }, { t: c.h_exercito, s: 1.0, e: ease.out }, { t: c.h_quatro, s: 1.04, y: -40, e: ease.inOut }, { t: c.p_3, s: 1.06, y: -60, e: ease.inOut }, { t: c.r_setenta, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={900} p={0.7 * cena} />
          {certo > 0.01 ? <Halo x={540} y={770} r={380} p={0.22 * certo} cor={A.hex} /> : null}
          {SX.map((x, i) => (
            <Figura key={i} t={t} x={x} y={CHAO} s={0.5} pose="pe" tom={i === 2 ? "luz" : "cinza"} fase={i * 0.4} flip={x > 540} p={prog(t, 0.1 + i * 0.12, 0.5) * cena} />
          ))}
          <Quadro x={540} y={560} w={900} ps={ps} p={quadro} verde={certo} />
          <g transform="translate(300 1080)" opacity={erro}>
            <line x1={-26} y1={-26} x2={26} y2={26} stroke={NOIR.vermelho} strokeWidth={9} strokeLinecap="round" />
            <line x1={26} y1={-26} x2={-26} y2={26} stroke={NOIR.vermelho} strokeWidth={9} strokeLinecap="round" />
          </g>
          <Icone nome="check" x={780} y={1080} r={56} tom="verde" p={certo} brilho t={t} />
        </Svg>
        <Pilula t={t} at={c.h_exercito - 0.1} ate={c.h_quatro - 0.3} x={540} y={980} texto="DEPOIS DE CADA EXERCÍCIO" tom="branco" size={28} />
        <Pilula t={t} at={c.r_setenta - 0.1} ate={c.v_corretagem - 0.8} x={540} y={1440} texto="DESDE OS ANOS 1970" tom="cinza" size={26} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.p_1 - 0.3} linhas={[{ texto: "EXÉRCITO AMERICANO", size: 58 }, { texto: "4 PERGUNTAS", cor: "verde", size: 100 }]} top={290} />
      <TituloNoir t={t} at={c.r_errado - 0.25} ate={c.v_corretagem - 0.8} linhas={[{ texto: "NÃO SÓ NO ERRO", cor: "vermelho", size: 64 }, { texto: "NO ACERTO TAMBÉM", cor: "verde", size: 74 }]} top={290} />
      <Pilula t={t} at={c.h_mesmas - 0.1} ate={c.p_1 - 0.2} x={540} y={1490} texto="SEMPRE AS MESMAS" tom="verde" size={28} cheia />
    </div>
  );
};

/* ------------------------------------------------------------ 2 · a mesa do corretor ------------------------------------------------------------ */
export const Mesa: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_corretagem - 0.8;
  const on = luz(t, ini, c.cta_quer - 0.2, 0.6, 0.45);
  if (on <= 0.001) return null;
  const passa = (at: number) => prog(t, at - 0.2, 1.3, ease.inOut);
  const fechou = passa(c.v_fechou);
  const caiu = passa(c.v_caiu);
  const bloco = prog(t, c.a_quatro - 0.3, 0.5, ease.out);
  const ps = [0, 1, 2, 3].map((i) => escreve(t, c.a_quatro + 0.1 + i * 0.18, 0.35));
  const verde = prog(t, c.a_ultima - 0.15, 0.4);
  const fim = prog(t, c.d_anota - 0.3, 0.6);
  const relogio = prog(t, c.a_cinco - 0.2, 0.4) * (1 - prog(t, c.a_quatro - 0.3, 0.4));
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.12, x: 140 }, { t: c.v_corretagem + 0.4, s: 1.0, e: ease.inOut }, { t: c.a_cinco, s: 1.04, y: -20, e: ease.inOut }, { t: c.a_anote, s: 1.08, y: -40, e: ease.inOut }, { t: c.d_anota, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={820} p={0.75} cor={fim > 0.5 ? A.hex : "#FFFFFF"} />
          {fim > 0.01 ? <Halo x={540} y={780} r={360} p={0.26 * fim} cor={A.hex} /> : null}
          <line x1={340} y1={CHAO - 110} x2={740} y2={CHAO - 110} stroke="rgba(244,244,242,0.45)" strokeWidth={4} />
          <line x1={370} y1={CHAO - 110} x2={370} y2={CHAO} stroke="rgba(244,244,242,0.35)" strokeWidth={4} />
          <line x1={710} y1={CHAO - 110} x2={710} y2={CHAO} stroke="rgba(244,244,242,0.35)" strokeWidth={4} />
          <Figura t={t} x={220} y={CHAO} s={0.62} pose={bloco > 0.5 ? "apontando" : "sentado"} tom={fim > 0.5 ? "verde" : "luz"} p={prog(t, ini + 0.2, 0.5)} />
          {/* negócios passando direto, sem revisão */}
          <g opacity={fechou > 0 && fechou < 1 ? 1 : 0} transform={`translate(${1100 - 1300 * fechou} 1010)`}>
            <Icone nome="documento" x={0} y={0} r={50} tom="branco" p={1} /><Icone nome="check" x={58} y={-40} r={26} tom="branco" p={1} />
          </g>
          <g opacity={caiu > 0 && caiu < 1 ? 1 : 0} transform={`translate(${1100 - 1300 * caiu} 1010)`}>
            <Icone nome="documento" x={0} y={0} r={50} tom="cinza" p={1} /><Icone nome="x" x={58} y={-40} r={26} tom="vermelho" p={1} />
          </g>
          {relogio > 0.01 ? <Relogio t={t} x={760} y={880} r={110} vel={1.2} p={relogio} /> : null}
          <Quadro x={560} y={600} w={860} ps={ps} p={bloco} verde={verde} size={30} passo={84} titulo="DEPOIS DE CADA NEGÓCIO" />
          {verde > 0.3 ? <Icone nome="lampada" x={900} y={980} r={46} tom="verde" p={verde} brilho t={t} /> : null}
        </Svg>
        <Pilula t={t} at={c.v_fechou - 0.1} ate={c.v_caiu + 0.6} x={540} y={900} texto="FECHOU OU CAIU: SEGUE O BAILE" tom="vermelho" size={28} />
        <Pilula t={t} at={c.a_cinco - 0.1} ate={c.a_quatro - 0.3} x={540} y={1090} texto="5 MINUTOS" tom="verde" size={30} cheia />
        <Pilula t={t} at={c.a_anote - 0.1} ate={c.cta_quer - 0.3} x={560} y={1060} texto="ANOTE A ÚLTIMA RESPOSTA" tom="verde" size={28} />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.2} ate={c.a_cinco - 0.4} linhas={[{ texto: "NA CORRETAGEM", size: 60 }, { texto: "QUASE NINGUÉM PARA", cor: "vermelho", size: 70 }]} top={290} />
      <TituloNoir t={t} at={c.a_cinco - 0.25} ate={c.d_anota - 0.4} linhas={[{ texto: "4 PERGUNTAS", size: 66 }, { texto: "5 MINUTOS", cor: "verde", size: 96 }]} top={290} />
      <TituloNoir t={t} at={c.d_anota - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "QUEM ANOTA", size: 62 }, { texto: "NÃO PAGA DUAS VEZES", cor: "verde", size: 70 }]} top={290} />
    </div>
  );
};
