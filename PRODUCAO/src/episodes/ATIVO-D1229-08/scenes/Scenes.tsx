import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Contorno, Cota, LINHA, Porta, Prancha, Rota, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D1229-08 — "O cliente que adiou" (grade 29/12/2026 · 08h · AGORA · Planta técnica v2).
 * Folha 1: dois pares de barras em cota (INTENÇÃO DE ALUGAR 26% → 16%; COMPRA EM ATÉ 1 ANO 33% → 29%, pesquisa Brain
 * divulgada em 22/12/2026); a linha da DECISÃO empurrada para a direita; virada: a porta entreaberta ADIOU ≠ DESISTIU e o
 * cartão FICHA (alvo do mergulho). Folha 2: a ficha do cliente com a pergunta, a data e o retorno. Ficha ilustrativa.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const TELA = { x: 90, y: 60, w: 900, h: 780 };
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 24, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.1em" opacity={fade(p)}>{texto}</text>
);
const BASE = 520;
const ESC = 9;
const Barra: React.FC<{ x: number; v: number; p: number; cor: string; rot: string; dim: number }> = ({ x, v, p, cor, rot, dim }) => {
  const h = v * ESC * clamp01(p);
  return (
    <g opacity={fade(p) * dim}>
      <rect x={x} y={BASE - h} width={110} height={h} fill={cor === LINHA ? "rgba(7,8,10,0.6)" : cor === A.hex ? aa(0.14) : "rgba(7,8,10,0.6)"} stroke={cor} strokeWidth={TRACO} />
      <text x={x + 55} y={BASE - h - 18} textAnchor="middle" fill={cor} fontFamily={M} fontWeight={700} fontSize={40}>{v}%</text>
      <text x={x + 55} y={BASE + 40} textAnchor="middle" fill={C.muted} fontFamily={M} fontWeight={700} fontSize={24}>{rot}</text>
    </g>
  );
};

/* ------------------------------------------------ 1 · os números ------------------------------------------------ */
const FICHA = { x: 620, y: 640, w: 320, h: 130 };
export const Barras: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_pergunte - 0.9, 0.8, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, FICHA, TELA);
  const ini = prog(t, 0.1, 0.8, ease.inOut);
  const dez = prog(t, c.h_caiu - 0.2, 0.6, ease.out);
  const compra = prog(t, c.t_comprar - 0.2, 0.6, ease.out);
  const compra2 = prog(t, c.t_nove - 0.3, 0.6, ease.out);
  const linha = prog(t, c.p_continua - 0.2, 0.6, ease.inOut);
  const empurra = prog(t, c.p_empurrou - 0.1, c.p_longe - c.p_empurrou + 0.3, ease.inOut);
  const vir = prog(t, c.v_parou - 0.2, 0.5);
  const dim = 1 - 0.8 * vir;
  const adiado = prog(t, c.v_adiado - 0.2, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[
        { t: 0, s: 1.05, y: -10 },
        { t: c.t_pesquisa, s: 1.0, x: 0, e: ease.inOut },
        { t: c.p_pratica, s: 1.02, y: 30, e: ease.inOut },
        { t: c.v_parou, s: 1.05, y: 0, e: ease.inOut },
      ]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <Rot x={110} y={70} anchor="start" texto="INTENÇÃO DE ALUGAR · BRASIL" p={ini * dim} />
              <Rot x={970} y={70} anchor="end" texto="BRAIN · 22/12/2026" p={prog(t, c.t_brain - 0.2, 0.4) * dim} cor={C.text} />
              <line x1={110} y1={BASE} x2={970} y2={BASE} stroke={LINHA} strokeWidth={TRACO} opacity={fade(ini) * dim} />
              <Barra x={140} v={26} p={ini} cor={LINHA} rot="SET" dim={dim} />
              <Barra x={290} v={16} p={dez} cor={C.warn} rot="DEZ" dim={dim} />
              <Cota x1={140} x2={400} y={130} texto="−10 PONTOS" p={prog(t, c.h_dezesseis - 0.1, 0.5)} cor={C.warn} />
              <Rot x={700} y={110} texto="COMPRA EM ATÉ 1 ANO" p={compra * dim} cor={C.text} />
              <Barra x={590} v={33} p={compra} cor={LINHA} rot="SET" dim={dim} />
              <Barra x={740} v={29} p={compra2} cor={C.warn} rot="DEZ" dim={dim} />
              {/* a linha da decisão */}
              <g opacity={fade(linha) * dim}>
                <line x1={130} y1={640} x2={130 + 820 * linha} y2={640} stroke={LINHA} strokeWidth={TRACO} strokeDasharray="12 10" />
                <Rot x={130} y={700} anchor="start" texto="DECISÃO" p={linha} cor={C.text} />
                <circle cx={300 + 470 * empurra} cy={640} r={18} fill={empurra > 0.95 ? C.warn : C.text} />
                <Rot x={300 + 470 * empurra} y={610} texto={empurra > 0.9 ? "MAIS LONGE" : ""} p={prog(t, c.p_longe - 0.2, 0.4)} cor={C.warn} />
              </g>
              {/* a porta entreaberta */}
              <g opacity={fade(vir)} transform="translate(400 330)">
                <rect x={-30} y={-180} width={300} height={220} rx={14} fill="rgba(7,8,10,0.85)" stroke={LINHA} strokeWidth={TRACO} />
                <Porta x={40} y={10} r={150} p={vir} aberta />
                <circle cx={200} cy={-40} r={16} fill={C.text} />
              </g>
              {adiado > 0.01 ? (
                <g transform={`translate(540 600) rotate(-6) scale(${1.3 - 0.3 * adiado})`} opacity={adiado}>
                  <rect x={-260} y={-48} width={520} height={96} rx={10} fill="rgba(7,8,10,0.9)" stroke={A.hex} strokeWidth={5} />
                  <text x={0} y={14} textAnchor="middle" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={36}>ADIOU ≠ DESISTIU</text>
                </g>
              ) : null}
            </g>
            {/* o cartão da ficha (alvo do mergulho) */}
            <g opacity={fade(prog(t, c.v_adiado + 0.3, 0.4))}>
              <rect x={FICHA.x} y={FICHA.y + 40} width={FICHA.w} height={FICHA.h - 40} rx={12} fill="rgba(7,8,10,0.92)" stroke={A.hex} strokeWidth={TRACO} />
              <text x={FICHA.x + 24} y={FICHA.y + 100} fill={A.hex} fontFamily={M} fontWeight={700} fontSize={28}>FICHA DO CLIENTE</text>
            </g>
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, 0, 0.4) * (1 - prog(t, c.t_pesquisa - 0.45, 0.2))} size={54}>ALUGAR: <R>26% → 16%</R></TituloFolha>
      <TituloFolha p={prog(t, c.t_pesquisa - 0.25, 0.35) * (1 - prog(t, c.p_pratica - 0.45, 0.2))} size={52}>COMPRA EM 1 ANO: <R>33% → 29%</R></TituloFolha>
      <TituloFolha p={prog(t, c.p_pratica - 0.25, 0.35) * (1 - prog(t, c.v_parou - 0.45, 0.2))} size={52}>SÓ <R>EMPURROU</R> A DECISÃO</TituloFolha>
      <TituloFolha p={prog(t, c.v_parou - 0.25, 0.35) * (1 - prog(t, c.a_pergunte - 0.7, 0.2))} size={52}>SUMIU <G>OU ADIOU?</G></TituloFolha>
      <SeloPlanta texto="PESQUISA BRAIN · LOCAÇÃO: 800 ENTREVISTAS" p={prog(t, c.t_brain - 0.2, 0.4) * (1 - prog(t, c.p_pratica - 0.4, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · a ficha ------------------------------------------------ */
const ITENS = [
  { n: "01", texto: "QUANDO PRETENDE MUDAR?", cue: "a_pergunte" },
  { n: "02", texto: "DATA ANOTADA NA FICHA", cue: "a_anote" },
  { n: "03", texto: "VOLTAR NESSA DATA", cue: "a_volte" },
  { n: "04", texto: "O QUE MUDOU DESDE ENTÃO?", cue: "a_mudou" },
];
export const Ficha: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_pergunte - 0.15;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const planta = prog(t, ini, 0.8, ease.out);
  const fim = prog(t, c.d_quem - 0.3, 0.6);
  const rota = prog(t, c.d_volta - 0.2, c.d_voltar - c.d_volta + 0.4, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_volte, s: 1.03, y: -20, e: ease.inOut }, { t: c.d_adiou, s: 1.0, y: 0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={planta} tom={fim > 0.5 ? "accent" : "linha"} />
          <Rot x={130} y={130} anchor="start" texto="FICHA DO CLIENTE · ILUSTRATIVA" p={planta} cor={C.text} size={30} />
          {ITENS.map((it, i) => {
            const k = prog(t, c[it.cue] - 0.15, 0.35);
            const y = 220 + i * 118;
            return (
              <g key={it.n} opacity={fade(Math.max(0.35 * planta, k))}>
                <rect x={130} y={y - 44} width={820} height={88} rx={12} fill={k > 0.5 ? aa(0.12) : "rgba(7,8,10,0.85)"} stroke={k > 0.5 ? A.hex : LINHA} strokeWidth={TRACO} />
                <text x={170} y={y + 12} fill={k > 0.5 ? A.hex : C.muted} fontFamily={M} fontWeight={700} fontSize={32}>{it.n}</text>
                <text x={250} y={y + 10} fill={k > 0.5 ? C.text : C.muted} fontFamily={M} fontWeight={700} fontSize={28}>{it.texto}</text>
              </g>
            );
          })}
          <Rota id="d1229-08-volta" d="M 170 720 L 520 720 L 520 760 L 900 760" p={rota} />
          <g opacity={fade(fim)}>
            <rect x={600} y={700} width={330} height={100} rx={12} fill="rgba(7,8,10,0.9)" stroke={A.hex} strokeWidth={TRACO} />
            <text x={765} y={765} textAnchor="middle" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={30}>VOCÊ ESTÁ LÁ</text>
          </g>
          {fim > 0.02 ? <rect x={TELA.x} y={TELA.y} width={TELA.w} height={TELA.h} fill="none" stroke={aa(0.35 * fim)} strokeWidth={14} style={{ filter: "blur(10px)" }} /> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.d_adiou - 0.45, 0.2))} size={54}>PERGUNTE <G>QUANDO</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_adiou - 0.25, 0.35)} size={52}>QUEM ADIOU <G>VOLTA</G></TituloFolha>
      <SeloPlanta texto="UMA PERGUNTA, UMA DATA, UM RETORNO" p={prog(t, ini + 0.3, 0.4) * (1 - prog(t, c.d_adiou - 0.4, 0.3))} />
    </div>
  );
};
