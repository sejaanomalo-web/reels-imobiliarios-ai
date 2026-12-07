import React from "react";
import type { Timeline } from "../../types";
import {
  A, aa, Bolha, CamNoir, Celular, Figura, Halo, Holofote, Icone, NOIR, Pilula, TituloNoir, ease, luz, prog,
} from "../../../estilos/pictograma";

/**
 * ATIVO-D1220-12 — "A resposta na primeira linha" (grade 20/12/2026 · 12h · FORA DA BOLHA · Pictograma).
 * Sem corte seco: uma folha de ofício em linha fina; a primeira linha acende (BLUF: a conclusão vem primeiro) e o resto
 * da folha apaga → a folha encolhe e vira o celular do cliente: bom dia, tudo bem, então… e a resposta só na última
 * bolha; uma faixa de leitura desce procurando → a mensagem refeita: a resposta na primeira bolha, a explicação depois,
 * e o cliente com o check. Regra AR 25-50 (Exército dos EUA). Mensagens ilustrativas.
 */
const CHAO = 1230;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const Chao: React.FC = () => <line x1={-400} y1={CHAO} x2={1480} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;

/** Folha de ofício: `primeira` acende a 1ª linha; `resto` 1 → 0 apaga as outras. */
const Folha: React.FC<{ x: number; y: number; p: number; primeira: number; resto: number }> = ({ x, y, p, primeira, resto }) => {
  const w = 440, h = 560;
  return (
    <g opacity={p}>
      <rect x={x - w / 2} y={y} width={w} height={h} rx={8} fill="rgba(10,10,10,0.92)" stroke={NOIR.branco} strokeWidth={3} />
      <rect x={x - w / 2 + 30} y={y + 30} width={120} height={12} rx={4} fill="rgba(244,244,242,0.5)" />
      <rect x={x - w / 2 + 20} y={y + 70} width={(w - 40) * primeira} height={50} rx={8} fill={aa(0.18 * primeira)} stroke={A.hex} strokeWidth={primeira > 0.05 ? 3 : 0} />
      <line x1={x - w / 2 + 36} y1={y + 95} x2={x + w / 2 - 36} y2={y + 95} stroke={primeira > 0.5 ? A.hex : "rgba(244,244,242,0.6)"} strokeWidth={5} strokeLinecap="round" />
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={i} x1={x - w / 2 + 36} y1={y + 160 + i * 46} x2={x + w / 2 - 36 - (i % 3 === 2 ? 90 : 0)} y2={y + 160 + i * 46} stroke="rgba(244,244,242,0.34)" strokeWidth={3} opacity={0.25 + 0.75 * resto} />
      ))}
    </g>
  );
};

/* ---------------------------------------------------------------- 1 · a regra ---------------------------------------------------------------- */
export const Regra: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.m_mensagem - 0.5, 0.45);
  if (on <= 0.001) return null;
  const folha = luz(t, 0.05, 99, 0.6);
  const primeira = prog(t, c.h_primeira - 0.2, 0.5, ease.out);
  const resto = 1 - prog(t, c.b_fim - 0.3, 0.6);
  const sabe = prog(t, c.b_sabe - 0.2, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.08, y: -10 }, { t: c.h_conclusao, s: 1.0, e: ease.out }, { t: c.h_primeira, s: 1.1, y: 60, e: ease.inOut }, { t: c.b_sabe, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={600} chao={CHAO} w={620} p={0.7 * folha} />
          {primeira > 0.01 ? <Halo x={600} y={690} r={260} p={0.3 * primeira} cor={A.hex} /> : null}
          <Folha x={600} y={600} p={folha} primeira={primeira} resto={resto} />
          <Figura t={t} x={200} y={CHAO} s={0.5} pose="pe" tom={sabe > 0.5 ? "verde" : "luz"} p={prog(t, c.b_bluf - 0.4, 0.5)} />
          <Icone t={t} nome="check" x={200} y={850} r={40} tom="verde" brilho p={sabe} />
        </Svg>
        <Pilula t={t} at={c.h_primeira - 0.1} ate={c.m_mensagem - 0.5} x={600} y={560} texto="1ª LINHA: A CONCLUSÃO" tom="verde" size={24} cheia />
        <Pilula t={t} at={c.b_fim - 0.2} ate={c.m_mensagem - 0.5} x={600} y={1190} texto="SEM PRECISAR IR ATÉ O FIM" tom="cinza" size={22} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.b_bluf - 0.4} linhas={[{ texto: "EXÉRCITO", size: 60 }, { texto: "AMERICANO", cor: "verde", size: 96 }]} top={300} />
      <TituloNoir t={t} at={c.b_bluf - 0.25} ate={c.m_mensagem - 0.5} linhas={[{ texto: "BLUF", cor: "verde", size: 120 }, { texto: "A CONCLUSÃO PRIMEIRO", size: 48 }]} top={290} />
    </div>
  );
};

/* ---------------------------------------------------------------- 2 · a mensagem do corretor ---------------------------------------------------------------- */
export const Mensagem: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.m_mensagem - 0.6;
  const on = luz(t, ini, c.a_comece - 0.4, 0.5, 0.45);
  if (on <= 0.001) return null;
  const busca = prog(t, c.v_procurando - 0.3, 0.8, ease.inOut);
  const achou = prog(t, c.v_procurando + 0.45, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.05 }, { t: c.m_mensagem, s: 1.0, e: ease.out }, { t: c.m_ultimo, s: 1.06, y: -30, e: ease.out }, { t: c.v_esperando, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={700} p={0.6} />
          <Celular x={540} y={900} w={600} h={620} brilho={0.4}>
            {busca > 0.01 && busca < 0.99 ? <rect x={20} y={70 + 500 * busca} width={560} height={46} rx={10} fill={aa(0.14)} stroke={A.hex} strokeWidth={2} /> : null}
          </Celular>
          <Figura t={t} x={920} y={CHAO} s={0.42} pose="celular" tom={t > c.v_esperando - 0.2 ? "luz" : "cinza"} p={prog(t, c.v_esperando - 0.4, 0.5)} />
        </Svg>
        <Bolha t={t} at={c.m_mensagem + 0.6} x={270} y={680} texto="Bom dia! Tudo bem?" tom="cinza" size={32} />
        <Bolha t={t} at={c.m_entao - 0.15} x={270} y={770} texto="Então…" tom="cinza" size={32} />
        <Bolha t={t} at={c.m_entao + 0.45} x={270} y={860} texto="Conversei com o proprietário…" tom="cinza" size={32} />
        <Bolha t={t} at={c.m_resposta - 0.1} x={270} y={950} texto="Ele disse que…" tom="cinza" size={32} />
        <Bolha t={t} at={c.m_ultimo - 0.1} x={270} y={1050} texto="…aceitou a visita." tom={achou > 0.5 ? "verde" : "branco"} size={32} />
        <Pilula t={t} at={c.m_ultimo + 0.1} ate={c.a_comece - 0.4} x={540} y={1170} texto="A RESPOSTA, NO FIM" tom="vermelho" size={22} />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.3} ate={c.v_esperando - 0.4} linhas={[{ texto: "E A SUA", size: 60 }, { texto: "MENSAGEM?", cor: "verde", size: 100 }]} top={300} />
      <TituloNoir t={t} at={c.v_esperando - 0.25} ate={c.a_comece - 0.4} linhas={[{ texto: "QUEM ESPERA", size: 60 }, { texto: "PROCURA A RESPOSTA", cor: "verde", size: 72 }]} top={300} />
    </div>
  );
};

/* ---------------------------------------------------------------- 3 · a resposta primeiro ---------------------------------------------------------------- */
export const Resposta: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_comece - 0.5;
  const on = luz(t, ini, c.cta_quer - 0.2, 0.5, 0.45);
  if (on <= 0.001) return null;
  const ok = prog(t, c.d_poupa - 0.2, 0.4);
  const verde = prog(t, c.a_aceitou - 0.2, 0.5);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.05 }, { t: c.a_comece, s: 1.0, e: ease.out }, { t: c.a_sabado, s: 1.06, y: 40, e: ease.out }, { t: c.a_depois, s: 1.0, e: ease.inOut }, { t: c.d_decide, s: 1.05, y: -10 }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={720} p={0.8} cor={ok > 0.5 ? A.hex : "#FFFFFF"} />
          {verde > 0.01 ? <Halo x={540} y={700} r={300} p={0.28 * verde} cor={A.hex} /> : null}
          <Celular x={540} y={900} w={600} h={620} brilho={0.5} tom={ok > 0.5 ? A.hex : NOIR.branco} />
          <Figura t={t} x={920} y={CHAO} s={0.42} pose={ok > 0.5 ? "comemorando" : "celular"} tom={ok > 0.5 ? "verde" : "luz"} />
          <Icone t={t} nome="check" x={920} y={980} r={36} tom="verde" brilho p={ok} />
        </Svg>
        <Bolha t={t} at={c.a_aceitou - 0.2} x={270} y={700} texto="Aceitou a visita:" tom="verde" size={36} />
        <Bolha t={t} at={c.a_sabado - 0.15} x={270} y={790} texto="sábado, às 10h." tom="verde" size={36} />
        <Bolha t={t} at={c.a_depois - 0.1} x={270} y={900} texto="Detalhes:" tom="cinza" size={30} />
        <Bolha t={t} at={c.a_explique - 0.2} x={270} y={980} texto="ele pediu para…" tom="cinza" size={30} />
        <Pilula t={t} at={c.d_poupa - 0.1} x={540} y={1170} texto="TEMPO POUPADO" tom="verde" size={24} cheia />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.2} ate={c.d_primeira - 0.4} linhas={[{ texto: "COMECE PELA", size: 60 }, { texto: "RESPOSTA", cor: "verde", size: 110 }]} top={300} />
      <TituloNoir t={t} at={c.d_primeira - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "PRIMEIRA LINHA,", size: 60 }, { texto: "QUEM DECIDE AGRADECE", cor: "verde", size: 66 }]} top={300} />
    </div>
  );
};
