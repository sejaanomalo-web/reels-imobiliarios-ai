import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Contorno, LINHA, Prancha, Rota, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D1225-18 — "O guia que era de graça" (grade 25/12/2026 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a estrada de 1900 desenhada na prancha; o livrinho GRÁTIS se abre (cota 35.000 EXEMPLARES); ao longo da
 * estrada surgem pneu, mecânico, posto e hotel; NÃO VENDIA NADA → as rotas se multiplicam e o contador de pneus gastos
 * sobe; cota GRÁTIS 1900–1920. Mergulho no livrinho → Folha 2: a planta de um bairro (escola, mercado, ponto de ônibus,
 * calçadas) vira o GUIA DO BAIRRO enviado antes da visita → O CORRETOR DO BAIRRO.
 * Fontes: Michelin (história do Guia), Osher Map Library (exemplar de 1900). Desenho ilustrativo, sem marca nem mascote.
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

/** Símbolos de linha da estrada. */
const Simbolo: React.FC<{ tipo: "pneu" | "chave" | "posto" | "cama"; x: number; y: number; p: number; cor?: string }> = ({ tipo, x, y, p, cor = LINHA }) => (
  <g transform={`translate(${x} ${y})`} fill="rgba(7,8,10,0.85)" stroke={cor} strokeWidth={TRACO} strokeLinejoin="round" strokeLinecap="round" opacity={fade(p)}>
    <circle r={44} />
    {tipo === "pneu" ? <><circle r={24} fill="none" /><circle r={9} fill="none" /></> : null}
    {tipo === "chave" ? <path d="M-20 20 L8 -8 M8 -8 a14 14 0 1 0 12 -12 l-8 8 l-4 -4 l8 -8" fill="none" /> : null}
    {tipo === "posto" ? <><rect x={-18} y={-22} width={24} height={44} rx={3} fill="none" /><path d="M6 -10 h8 v20 a4 4 0 0 0 8 0 v-18" fill="none" /></> : null}
    {tipo === "cama" ? <path d="M-24 14 V-12 M-24 2 H24 V14 M-24 -4 H-6 V2" fill="none" /> : null}
  </g>
);

/* ------------------------------------------------ 1 · a estrada de 1900 ------------------------------------------------ */
const LIV = { x: 300, y: 300, w: 300, h: 200 };
const ESTRADA = "M90 800 C 260 760, 220 620, 400 600 S 640 640, 700 500 S 780 260, 990 180";
const PONTOS: { tipo: "pneu" | "chave" | "posto" | "cama"; x: number; y: number; cue: string; d?: number }[] = [
  { tipo: "pneu", x: 210, y: 700, cue: "t_pneu" },
  { tipo: "chave", x: 520, y: 640, cue: "t_mecanico" },
  { tipo: "posto", x: 760, y: 440, cue: "t_mecanico", d: 0.6 },
  { tipo: "cama", x: 900, y: 260, cue: "t_hotel" },
];
const EXTRAS = [
  "M90 400 C 260 420, 330 560, 520 640",
  "M990 640 C 840 640, 820 500, 760 440",
  "M520 640 C 560 780, 760 820, 990 800",
];

export const Estrada: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.v_informacao - 0.9, 0.8, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, LIV, TELA);
  const est = prog(t, 0.1, c.h_livrinhos, ease.inOut);
  const liv = prog(t, c.h_presente - 0.3, 0.6, ease.out);
  const nada = prog(t, c.t_nada - 0.2, 0.4);
  const mais = prog(t, c.p_viajavam - 0.2, 1.2, ease.linear);
  const gasta = prog(t, c.p_gastavam - 0.4, c.p_graca - c.p_gastavam + 0.4, ease.linear);
  const vinte = prog(t, c.p_vinte - 0.2, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[
        { t: 0, s: 1.08, y: -30 },
        { t: c.h_livrinhos, s: 1.0, y: 0, e: ease.inOut },
        { t: c.t_pneu, s: 1.04, y: -20, e: ease.inOut },
        { t: c.p_viajavam, s: 0.98, y: 0, e: ease.inOut },
        { t: c.v_informacao - 0.9, s: 1.0, y: 0, e: ease.inOut },
      ]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <Rot x={110} y={50} anchor="start" texto="ESTRADA · 1900 · PLANTA DE SITUAÇÃO" p={est} />
              <Rota id="d1225-18-estrada" d={ESTRADA} p={est} tom={mais > 0.5 ? "accent" : "linha"} tracejado={false} />
              {EXTRAS.map((d, i) => <Rota key={i} id={`d1225-18-extra${i}`} d={d} p={clamp01(mais * 3 - i)} tom="accent" />)}
              {PONTOS.map((p) => <Simbolo key={p.tipo} tipo={p.tipo} x={p.x} y={p.y} p={prog(t, c[p.cue] - 0.2 + (p.d ?? 0), 0.4)} cor={mais > 0.5 ? A.hex : LINHA} />)}
              {/* contador de pneus gastos */}
              <g opacity={fade(prog(t, c.p_pneu - 0.2, 0.4))}>
                <rect x={640} y={680} width={330} height={130} rx={12} fill="rgba(7,8,10,0.85)" stroke={gasta > 0.95 ? A.hex : LINHA} strokeWidth={TRACO} />
                <text x={805} y={728} textAnchor="middle" fill={C.muted} fontFamily={M} fontWeight={700} fontSize={24} letterSpacing="0.1em">PNEUS GASTOS</text>
                <text x={805} y={790} textAnchor="middle" fill={gasta > 0.95 ? A.hex : C.text} fontFamily={M} fontWeight={700} fontSize={56}>↑ {Math.round(1 + 99 * gasta * gasta)}</text>
              </g>
            </g>
            {/* o livrinho (alvo do mergulho) */}
            <g opacity={fade(liv)}>
              <rect x={LIV.x} y={LIV.y} width={LIV.w} height={LIV.h} rx={10} fill="rgba(7,8,10,0.85)" stroke={nada > 0.5 ? A.hex : LINHA} strokeWidth={TRACO} />
              <line x1={LIV.x + LIV.w / 2} y1={LIV.y + 14} x2={LIV.x + LIV.w / 2} y2={LIV.y + LIV.h - 14} stroke={LINHA} strokeWidth={TRACO * 0.6} />
              <text x={LIV.x + LIV.w / 4} y={LIV.y + 92} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={44}>1900</text>
              <text x={LIV.x + (3 * LIV.w) / 4} y={LIV.y + 92} textAnchor="middle" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={30}>GRÁTIS</text>
              <text x={LIV.x + LIV.w / 2} y={LIV.y + 160} textAnchor="middle" fill={C.muted} fontFamily={M} fontWeight={700} fontSize={24} opacity={fade(prog(t, c.t_guia - 0.2, 0.4))}>GUIA PARA MOTORISTAS</text>
            </g>
            {brilho(nada * (1 - mais), LIV.x, LIV.y, LIV.w, LIV.h)}
            <g opacity={fade(prog(t, c.h_livrinhos - 0.2, 0.4)) * m.outros}>
              <line x1={LIV.x} y1={LIV.y - 40} x2={LIV.x + LIV.w} y2={LIV.y - 40} stroke={LINHA} strokeWidth={TRACO * 0.6} />
              <line x1={LIV.x} y1={LIV.y - 54} x2={LIV.x} y2={LIV.y - 26} stroke={LINHA} strokeWidth={TRACO * 0.6} />
              <line x1={LIV.x + LIV.w} y1={LIV.y - 54} x2={LIV.x + LIV.w} y2={LIV.y - 26} stroke={LINHA} strokeWidth={TRACO * 0.6} />
              <text x={LIV.x + LIV.w / 2} y={LIV.y - 56} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={28}>35.000 EXEMPLARES</text>
            </g>
            <Rot x={LIV.x + LIV.w / 2} y={LIV.y + LIV.h + 50} texto="NÃO VENDIA NADA" p={nada * (1 - mais)} cor={A.hex} size={28} />
            <Rot x={LIV.x + LIV.w / 2} y={LIV.y + LIV.h + 50} texto="GRÁTIS · 1900–1920" p={vinte} cor={A.hex} size={28} />
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, 0, 0.4) * (1 - prog(t, c.t_guia - 0.45, 0.2))} size={50}>35 MIL LIVRINHOS <G>DE PRESENTE</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_guia - 0.25, 0.35) * (1 - prog(t, c.p_viajavam - 0.45, 0.2))} size={54}>O GUIA <G>ENSINAVA A VIAJAR</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_viajavam - 0.25, 0.35) * (1 - prog(t, c.v_informacao - 0.7, 0.2))} size={54}>MAIS VIAGEM, <G>MAIS PNEU</G></TituloFolha>
      <SeloPlanta texto="GUIA MICHELIN · 1900 · DESENHO ILUSTRATIVO" p={prog(t, c.h_fabrica - 0.2, 0.4) * (1 - prog(t, c.t_pneu - 0.4, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · o guia do bairro ------------------------------------------------ */
const RUAS_H = [200, 470, 740];
const RUAS_V = [250, 540, 830];
const LUGARES: { nome: string; x: number; y: number; cue: string }[] = [
  { nome: "ESCOLA", x: 395, y: 335, cue: "a_escolas" },
  { nome: "MERCADO", x: 685, y: 335, cue: "a_mercado" },
  { nome: "PONTO DE ÔNIBUS", x: 395, y: 605, cue: "a_onibus" },
];
const CASA = { x: 685, y: 605 };

export const Bairro: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_informacao - 0.15;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const planta = prog(t, ini, 1.0, ease.out);
  const guia = prog(t, c.a_guia - 0.2, 0.5);
  const anda = prog(t, c.a_caminhar - 0.2, 1.0, ease.linear);
  const envia = prog(t, c.a_visita - 0.3, 0.6);
  const fim = prog(t, c.d_corretor - 0.3, 0.6);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_escolas, s: 1.04, y: -30, e: ease.inOut }, { t: c.a_visita, s: 1.0, y: 0, e: ease.inOut }, { t: c.d_corretor, s: 1.04, y: -40, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={planta} tom={fim > 0.5 || guia > 0.5 ? "accent" : "linha"} />
          <Rot x={120} y={110} anchor="start" texto={guia > 0.5 ? "GUIA DO BAIRRO" : "PLANTA DO BAIRRO"} p={planta} cor={guia > 0.5 ? A.hex : C.text} size={28} />
          {RUAS_H.map((y, i) => <line key={`h${i}`} x1={120} y1={y} x2={960} y2={y} stroke={LINHA} strokeWidth={TRACO * 0.6} strokeDasharray="14 10" opacity={fade(planta)} />)}
          {RUAS_V.map((x, i) => <line key={`v${i}`} x1={x} y1={150} x2={x} y2={800} stroke={LINHA} strokeWidth={TRACO * 0.6} strokeDasharray="14 10" opacity={fade(planta)} />)}
          {LUGARES.map((l) => {
            const k = prog(t, c[l.cue] - 0.2, 0.4);
            return (
              <g key={l.nome} opacity={fade(Math.max(planta * 0.5, k))}>
                <rect x={l.x - 120} y={l.y - 80} width={240} height={160} rx={10} fill={aa(0.1 * k)} stroke={k > 0.5 ? A.hex : LINHA} strokeWidth={TRACO} />
                <text x={l.x} y={l.y + 10} textAnchor="middle" fill={k > 0.5 ? A.hex : C.muted} fontFamily={M} fontWeight={700} fontSize={l.nome.length > 10 ? 24 : 28}>{l.nome}</text>
              </g>
            );
          })}
          {/* o imóvel */}
          <g opacity={fade(planta)}>
            <rect x={CASA.x - 120} y={CASA.y - 80} width={240} height={160} rx={10} fill="rgba(7,8,10,0.85)" stroke={C.text} strokeWidth={TRACO * 1.3} />
            <text x={CASA.x} y={CASA.y + 10} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={28}>O IMÓVEL</text>
          </g>
          {/* onde dá para caminhar */}
          {anda > 0.001 ? <Rota id="d1225-18-calcada" d={`M${CASA.x - 120} ${CASA.y} L ${RUAS_V[1]} ${CASA.y} L ${RUAS_V[1]} ${RUAS_H[1]} L ${395} ${RUAS_H[1]} L ${395} ${RUAS_H[0]} L ${685} ${RUAS_H[0]}`} p={anda} tom="accent" /> : null}
          <Rot x={540} y={790} texto="A PÉ · CALÇADAS" p={anda} cor={A.hex} />
          {/* enviado antes da visita */}
          <g opacity={fade(envia)}>
            <rect x={700} y={60} width={250} height={70} rx={12} fill={aa(0.15)} stroke={A.hex} strokeWidth={TRACO} />
            <text x={825} y={106} textAnchor="middle" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={24}>ANTES DA VISITA</text>
          </g>
          {brilho(fim, TELA.x, TELA.y, TELA.w, TELA.h)}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.a_guia - 0.45, 0.2))} size={50}>INFORMAÇÃO ÚTIL <G>FAZ VOLTAR</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_guia - 0.25, 0.35) * (1 - prog(t, c.a_visita - 0.45, 0.2))} size={54}>O GUIA <G>DO SEU BAIRRO</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_visita - 0.25, 0.35) * (1 - prog(t, c.d_guia - 0.45, 0.2))} size={54}>ENVIE <G>ANTES DA VISITA</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_guia - 0.25, 0.35)} size={54}>O CORRETOR <G>DO BAIRRO</G></TituloFolha>
      <SeloPlanta texto="BAIRRO ILUSTRATIVO" p={prog(t, ini + 0.3, 0.4) * (1 - prog(t, c.a_escolas - 0.4, 0.3))} />
    </div>
  );
};
