import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Contorno, LINHA, Prancha, Rota, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D1226-15 — "Vinte segundos adiantado" (grade 26/12/2026 · 15h · FORA DA BOLHA · Planta técnica v2).
 * Folha 1: a estação em planta, o trilho e o trem; o relógio de projeto marca 9:44:40 e o trem sai em 9:44:20 (cota −20 s);
 * contadores RECLAMAÇÕES 0 · PERDERAM O TREM 0 · PRÓXIMO TREM ~4 MIN; o pedido de desculpas publicado e as linhas que
 * saem para o mundo. Mergulho no relógio → Folha 2: a agenda da visita (aviso ANTES × DEPOIS) e o dado do anúncio corrigido.
 * Fontes: NPR, TIME, Irish Times (16/11/2017). Desenho ilustrativo, sem logotipo da empresa.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const TELA = { x: 90, y: 60, w: 900, h: 780 };
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 24, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.1em" opacity={fade(p)}>{texto}</text>
);
const brilho = (k: number, x: number, y: number, w: number, h: number) => (k > 0.02 ? <rect x={x} y={y} width={w} height={h} fill="none" stroke={aa(0.35 * k)} strokeWidth={14} style={{ filter: "blur(10px)" }} /> : null);

/* ------------------------------------------------ 1 · a estação ------------------------------------------------ */
const REL = { x: 330, y: 90, w: 420, h: 170 };
const TRILHO_Y = 470;
const CONT = [
  { rot: "RECLAMAÇÕES", val: "0", cue: "t_reclamou", x: 110 },
  { rot: "PERDERAM O TREM", val: "0", cue: "t_perdeu", x: 410 },
  { rot: "PRÓXIMO TREM", val: "~4 MIN", cue: "t_quatro", x: 710 },
];

export const Estacao: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.v_avisa - 0.9, 0.8, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, REL, TELA);
  const planta = prog(t, 0.1, 1.2, ease.inOut);
  const sai = prog(t, c.h_segundos - 0.2, 1.6, ease.in);
  const trem = 150 + 700 * sai;
  const real = prog(t, c.h_vinte - 0.2, 0.4);
  const aviso = prog(t, c.p_avisou - 0.2, 0.5);
  const mundo = prog(t, c.p_mundo - 0.4, 0.9, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[
        { t: 0, s: 1.08, y: -30 },
        { t: c.h_horario, s: 1.0, y: 0, e: ease.inOut },
        { t: c.t_reclamou, s: 1.04, y: -40, e: ease.inOut },
        { t: c.p_avisou, s: 1.0, y: 0, e: ease.inOut },
        { t: c.v_avisa - 0.9, s: 1.0, y: 0, e: ease.inOut },
      ]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <Rot x={110} y={50} anchor="start" texto="ESTAÇÃO · PLANTA · 14/11/2017" p={planta} />
              {/* plataforma e trilho */}
              <rect x={110} y={TRILHO_Y - 120} width={860} height={70} rx={6} fill="none" stroke={LINHA} strokeWidth={TRACO} opacity={fade(planta)} />
              <Rot x={540} y={TRILHO_Y - 76} texto="PLATAFORMA" p={planta} />
              <line x1={90} y1={TRILHO_Y - 20} x2={990} y2={TRILHO_Y - 20} stroke={LINHA} strokeWidth={TRACO} opacity={fade(planta)} />
              <line x1={90} y1={TRILHO_Y + 20} x2={990} y2={TRILHO_Y + 20} stroke={LINHA} strokeWidth={TRACO} opacity={fade(planta)} />
              {Array.from({ length: 19 }, (_, i) => <line key={i} x1={100 + i * 48} y1={TRILHO_Y - 30} x2={100 + i * 48} y2={TRILHO_Y + 30} stroke={LINHA} strokeWidth={TRACO * 0.5} opacity={fade(planta) * 0.6} />)}
              {/* o trem */}
              <g opacity={fade(prog(t, c.h_trem - 0.3, 0.4))}>
                <rect x={trem - 130} y={TRILHO_Y - 34} width={260} height={68} rx={18} fill="rgba(7,8,10,0.9)" stroke={real > 0.5 ? C.warn : C.text} strokeWidth={TRACO * 1.2} />
                {[0, 1, 2, 3].map((i) => <rect key={i} x={trem - 100 + i * 56} y={TRILHO_Y - 18} width={38} height={22} rx={4} fill="none" stroke={LINHA} strokeWidth={TRACO * 0.6} />)}
              </g>
              {/* contadores */}
              {CONT.map((k) => {
                const p = prog(t, c[k.cue] - 0.25, 0.4);
                return (
                  <g key={k.rot} opacity={fade(p)}>
                    <rect x={k.x} y={600} width={270} height={150} rx={12} fill="rgba(7,8,10,0.85)" stroke={LINHA} strokeWidth={TRACO} />
                    <text x={k.x + 135} y={646} textAnchor="middle" fill={C.muted} fontFamily={M} fontWeight={700} fontSize={24}>{k.rot}</text>
                    <text x={k.x + 135} y={722} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={56}>{k.val}</text>
                  </g>
                );
              })}
              {/* as linhas para o mundo */}
              {[0, 1, 2, 3, 4].map((i) => <Rota key={i} id={`d1226-15-mundo${i}`} d={`M540 300 C ${540 + (i - 2) * 120} 220, ${540 + (i - 2) * 260} 140, ${540 + (i - 2) * 220} 70`} p={mundo} tom="accent" />)}
            </g>
            {/* o relógio (alvo do mergulho) */}
            <g opacity={fade(prog(t, c.h_trem - 0.2, 0.4))}>
              <rect x={REL.x} y={REL.y} width={REL.w} height={REL.h} rx={14} fill="rgba(7,8,10,0.9)" stroke={aviso > 0.5 ? A.hex : LINHA} strokeWidth={TRACO} />
              <text x={REL.x + REL.w / 2} y={REL.y + 56} textAnchor="middle" fill={C.muted} fontFamily={M} fontWeight={700} fontSize={24}>{real > 0.5 ? "SAIU" : "PREVISTO"}</text>
              <text x={REL.x + REL.w / 2} y={REL.y + 130} textAnchor="middle" fill={real > 0.5 ? C.warn : C.text} fontFamily={M} fontWeight={700} fontSize={72}>{real > 0.5 ? "9:44:20" : "9:44:40"}</text>
            </g>
            {/* cota −20 s */}
            <g opacity={fade(real) * m.outros}>
              <line x1={REL.x} y1={REL.y + REL.h + 30} x2={REL.x + REL.w} y2={REL.y + REL.h + 30} stroke={C.warn} strokeWidth={TRACO * 0.8} />
              <line x1={REL.x} y1={REL.y + REL.h + 16} x2={REL.x} y2={REL.y + REL.h + 44} stroke={C.warn} strokeWidth={TRACO * 0.8} />
              <line x1={REL.x + REL.w} y1={REL.y + REL.h + 16} x2={REL.x + REL.w} y2={REL.y + REL.h + 44} stroke={C.warn} strokeWidth={TRACO * 0.8} />
              <text x={REL.x + REL.w + 20} y={REL.y + REL.h + 40} fill={C.warn} fontFamily={M} fontWeight={700} fontSize={30}>−20 s</text>
            </g>
            {brilho(aviso * (1 - mundo * 0.5), REL.x, REL.y, REL.w, REL.h)}
            <Rot x={540} y={830} texto="PEDIDO DE DESCULPAS PUBLICADO" p={aviso} cor={A.hex} size={28} />
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, 0, 0.4) * (1 - prog(t, c.t_japao - 0.45, 0.2))} size={52}>DESCULPAS POR <G>20 SEGUNDOS</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_japao - 0.25, 0.35) * (1 - prog(t, c.p_avisou - 0.45, 0.2))} size={52}>NINGUÉM <G>RECLAMOU</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_avisou - 0.25, 0.35) * (1 - prog(t, c.v_avisa - 0.7, 0.2))} size={52}>AVISOU <G>PRIMEIRO</G></TituloFolha>
      <SeloPlanta texto="TSUKUBA EXPRESS · JAPÃO · 2017 · DESENHO ILUSTRATIVO" p={prog(t, c.t_japao - 0.2, 0.4) * (1 - prog(t, c.p_avisou - 0.4, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · a agenda do corretor ------------------------------------------------ */
const X0 = 160;
const X1 = 920;
const LY = 250;
export const Agenda: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_avisa - 0.15;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const planta = prog(t, ini, 0.8, ease.out);
  const antes = prog(t, c.a_horario - 0.2, 0.5);
  const depois = prog(t, c.a_depois - 0.2, 0.5);
  const anun = prog(t, c.a_anuncio - 0.2, 0.5);
  const corr = prog(t, c.a_corrija - 0.2, 0.5);
  const rec = prog(t, c.a_recebeu - 0.2, 0.6);
  const fim = prog(t, c.d_confianca - 0.3, 0.6);
  const xV = X0 + (X1 - X0) * 0.6;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_atrasar, s: 1.04, y: 30, e: ease.inOut }, { t: c.a_anuncio, s: 1.04, y: -50, e: ease.inOut }, { t: c.d_desculpas, s: 1.0, y: 0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={planta} tom={fim > 0.5 ? "accent" : "linha"} />
          <Rot x={120} y={120} anchor="start" texto="AGENDA · VISITA DAS 15:00" p={planta} cor={C.text} size={28} />
          {/* linha do tempo */}
          <line x1={X0} y1={LY} x2={X1} y2={LY} stroke={LINHA} strokeWidth={TRACO} opacity={fade(planta)} />
          {[0, 0.2, 0.4, 0.6, 0.8, 1].map((k) => <line key={k} x1={X0 + (X1 - X0) * k} y1={LY - 12} x2={X0 + (X1 - X0) * k} y2={LY + 12} stroke={LINHA} strokeWidth={TRACO * 0.6} opacity={fade(planta)} />)}
          <g opacity={fade(planta)}>
            <rect x={xV - 70} y={LY - 70} width={140} height={46} rx={8} fill="rgba(7,8,10,0.9)" stroke={C.text} strokeWidth={TRACO} />
            <text x={xV} y={LY - 38} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={24}>15:00</text>
          </g>
          {/* avisar antes × depois */}
          <g opacity={fade(antes)}>
            <path d={`M${X0 + (X1 - X0) * 0.35} ${LY + 20} L ${X0 + (X1 - X0) * 0.35} ${LY + 110}`} stroke={A.hex} strokeWidth={TRACO} />
            <rect x={X0 + (X1 - X0) * 0.35 - 130} y={LY + 110} width={260} height={64} rx={10} fill={aa(0.14)} stroke={A.hex} strokeWidth={TRACO} />
            <text x={X0 + (X1 - X0) * 0.35} y={LY + 152} textAnchor="middle" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={24}>14:40 · AVISO</text>
          </g>
          <g opacity={fade(depois)}>
            <path d={`M${X0 + (X1 - X0) * 0.85} ${LY + 20} L ${X0 + (X1 - X0) * 0.85} ${LY + 110}`} stroke={C.warn} strokeWidth={TRACO} strokeDasharray="8 8" />
            <rect x={X0 + (X1 - X0) * 0.85 - 120} y={LY + 110} width={240} height={64} rx={10} fill="none" stroke={C.warn} strokeWidth={TRACO} />
            <text x={X0 + (X1 - X0) * 0.85} y={LY + 152} textAnchor="middle" fill={C.warn} fontFamily={M} fontWeight={700} fontSize={24}>DEPOIS, NÃO</text>
          </g>
          {/* o dado do anúncio */}
          <g opacity={fade(anun)}>
            <rect x={160} y={520} width={760} height={110} rx={12} fill="rgba(7,8,10,0.85)" stroke={corr > 0.5 ? A.hex : C.warn} strokeWidth={TRACO} />
            <text x={200} y={566} fill={C.muted} fontFamily={M} fontWeight={700} fontSize={24}>ANÚNCIO · DADO</text>
            <text x={200} y={608} fill={corr > 0.5 ? A.hex : C.warn} fontFamily={M} fontWeight={700} fontSize={28}>{corr > 0.5 ? "CORRIGIDO" : "ERRADO"}</text>
          </g>
          {rec > 0.001 ? <Rota id="d1226-15-avisa" d="M540 640 C 540 700, 700 700, 760 760" p={rec} tom="accent" /> : null}
          <Rot x={760} y={800} texto="AVISO A QUEM JÁ RECEBEU" p={rec} cor={A.hex} />
          {brilho(fim, TELA.x, TELA.y, TELA.w, TELA.h)}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.a_atrasar - 0.45, 0.2))} size={50}>QUEM AVISA ANTES <G>GANHA CONFIANÇA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_atrasar - 0.25, 0.35) * (1 - prog(t, c.a_anuncio - 0.45, 0.2))} size={54}>AVISE <G>ANTES DO HORÁRIO</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_anuncio - 0.25, 0.35) * (1 - prog(t, c.d_desculpas - 0.45, 0.2))} size={54}>CORRIJA <G>E CONTE</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_desculpas - 0.25, 0.35)} size={52}>UMA MENSAGEM <G>ANTES</G></TituloFolha>
      <SeloPlanta texto="AGENDA ILUSTRATIVA" p={prog(t, ini + 0.3, 0.4) * (1 - prog(t, c.a_atrasar - 0.4, 0.3))} />
    </div>
  );
};
