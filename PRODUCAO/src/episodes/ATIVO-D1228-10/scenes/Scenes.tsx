import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Contorno, LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D1228-10 — "Cadê o resto?" (grade 28/12/2026 · 10h · CORRETOR NA VIDA REAL · Planta técnica v2).
 * Folha 1: a planta do apartamento com a cota ANÚNCIO: 70 m²; o cliente entra pela porta e a cota pisca; a hachura se divide:
 * a fração das áreas comuns (corredor e hall, fora da porta) × a área privativa (dentro das paredes, MENOR); carimbo
 * O NÚMERO NÃO ERA FALSO. Mergulho no cartão do anúncio → Folha 2: o anúncio corrigido (área privativa com o nome, matrícula,
 * o que a total inclui). Planta e números ilustrativos.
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
const Hachura: React.FC<{ id: string; x: number; y: number; w: number; h: number; cor: string; p: number }> = ({ id, x, y, w, h, cor, p }) => (
  <g opacity={p}>
    <clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath>
    <g clipPath={`url(#${id})`}>
      {Array.from({ length: Math.ceil((w + h) / 26) }, (_, i) => <line key={i} x1={x + i * 26} y1={y} x2={x + i * 26 - h} y2={y + h} stroke={cor} strokeWidth={2} opacity={0.55} />)}
    </g>
  </g>
);

/* ------------------------------------------------ 1 · a planta e a cota ------------------------------------------------ */
const AP = { x: 330, y: 150, w: 520, h: 460 };
const ANUN = { x: 620, y: 660, w: 320, h: 130 };
export const Planta: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_escreva - 0.9, 0.8, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, ANUN, TELA);
  const desenho = prog(t, 0.1, 1.2, ease.inOut);
  const cota = prog(t, c.h_setenta - 0.2, 0.4);
  const entra = prog(t, c.h_visita - 0.2, c.h_cade - c.h_visita + 0.3, ease.inOut);
  const pisca = t > c.h_cade - 0.1 && t < c.t_total ? 0.5 + 0.5 * Math.sin(t * 14) : 0;
  const comum = prog(t, c.t_comuns - 0.2, 0.5);
  const priv = prog(t, c.p_privativa - 0.2, 0.5);
  const falso = prog(t, c.v_falso - 0.2, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[
        { t: 0, s: 1.06, y: -10 },
        { t: c.h_cade, s: 1.0, e: ease.inOut },
        { t: c.t_comuns, s: 1.03, x: 60, e: ease.inOut },
        { t: c.p_privativa, s: 1.05, x: -30, e: ease.inOut },
        { t: c.v_numero, s: 1.0, x: 0, e: ease.inOut },
      ]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <Rot x={110} y={70} anchor="start" texto="PLANTA · APARTAMENTO · ILUSTRATIVO" p={desenho} />
              {/* áreas comuns: corredor e hall fora da porta */}
              <Hachura id="d1228-10-com" x={130} y={150} w={200} h={560} cor={C.warn} p={comum} />
              <rect x={130} y={150} width={200} height={560} fill="none" stroke={comum > 0.5 ? C.warn : "none"} strokeWidth={TRACO} strokeDasharray="10 8" />
              <Rot x={230} y={330} texto="CORREDOR" p={prog(t, c.t_corredor - 0.2, 0.4)} cor={C.warn} size={24} />
              <Rot x={230} y={520} texto="HALL" p={prog(t, c.t_hall - 0.2, 0.4)} cor={C.warn} size={24} />
              {/* o apartamento */}
              <Contorno {...AP} p={desenho} tom={priv > 0.5 ? "accent" : "linha"} />
              {desenho > 0.5 ? (
                <g stroke={LINHA} strokeWidth={TRACO * 0.6}>
                  <line x1={AP.x + 300} y1={AP.y} x2={AP.x + 300} y2={AP.y + 260} />
                  <line x1={AP.x + 300} y1={AP.y + 260} x2={AP.x + AP.w} y2={AP.y + 260} />
                  <line x1={AP.x} y1={AP.y + 300} x2={AP.x + 160} y2={AP.y + 300} />
                </g>
              ) : null}
              <Rot x={AP.x + 150} y={AP.y + 150} texto="SALA" p={desenho} />
              <Rot x={AP.x + 410} y={AP.y + 140} texto="QUARTO" p={desenho} />
              <Rot x={AP.x + 80} y={AP.y + 390} texto="COZINHA" p={desenho} />
              <Hachura id="d1228-10-priv" x={AP.x} y={AP.y} w={AP.w} h={AP.h} cor={A.hex} p={0.6 * priv} />
              {/* a porta e o cliente */}
              <rect x={AP.x - 6} y={AP.y + 300} width={12} height={90} fill={C.bg0} />
              <circle cx={180 + (AP.x + 120 - 180) * entra} cy={AP.y + 345} r={16} fill={C.text} opacity={fade(prog(t, c.h_visita - 0.3, 0.3))} />
              {/* a cota do anúncio */}
              <g opacity={fade(cota)}>
                <line x1={130} y1={110} x2={AP.x + AP.w} y2={110} stroke={pisca > 0.5 ? C.warn : LINHA} strokeWidth={TRACO} />
                <line x1={130} y1={96} x2={130} y2={124} stroke={LINHA} strokeWidth={TRACO} />
                <line x1={AP.x + AP.w} y1={96} x2={AP.x + AP.w} y2={124} stroke={LINHA} strokeWidth={TRACO} />
              </g>
              {/* a cota da privativa */}
              <g opacity={fade(priv)}>
                <line x1={AP.x} y1={AP.y + AP.h + 40} x2={AP.x + AP.w} y2={AP.y + AP.h + 40} stroke={A.hex} strokeWidth={TRACO} />
                <text x={AP.x} y={AP.y + AP.h + 80} textAnchor="start" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={26}>PRIVATIVA · MENOR</text>
              </g>
              {falso > 0.01 ? (
                <g transform={`translate(${AP.x + AP.w / 2} ${AP.y + 230}) rotate(-8) scale(${1.3 - 0.3 * falso})`} opacity={falso}>
                  <rect x={-230} y={-48} width={460} height={96} rx={10} fill="rgba(7,8,10,0.9)" stroke={C.text} strokeWidth={5} />
                  <text x={0} y={14} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={34}>NÃO ERA FALSO</text>
                </g>
              ) : null}
            </g>
            {/* o cartão do anúncio (alvo do mergulho) */}
            <g opacity={fade(cota)}>
              <rect x={ANUN.x} y={ANUN.y} width={ANUN.w} height={ANUN.h} rx={12} fill="rgba(7,8,10,0.92)" stroke={pisca > 0.5 ? C.warn : LINHA} strokeWidth={TRACO} />
              <text x={ANUN.x + 24} y={ANUN.y + 46} fill={C.muted} fontFamily={M} fontWeight={700} fontSize={24}>ANÚNCIO</text>
              <text x={ANUN.x + 24} y={ANUN.y + 114} fill={pisca > 0.5 ? C.warn : C.text} fontFamily={M} fontWeight={700} fontSize={56}>70 m²</text>
              <text x={ANUN.x + ANUN.w - 24} y={ANUN.y + 114} textAnchor="end" fill={C.warn} fontFamily={M} fontWeight={700} fontSize={26} opacity={fade(prog(t, c.t_total - 0.2, 0.4))}>TOTAL</text>
            </g>
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, 0, 0.4) * (1 - prog(t, c.t_total - 0.45, 0.2))} size={56}>CADÊ <R>O RESTO?</R></TituloFolha>
      <TituloFolha p={prog(t, c.t_total - 0.25, 0.35) * (1 - prog(t, c.p_dentro - 0.45, 0.2))} size={52}>ERA A <R>ÁREA TOTAL</R></TituloFolha>
      <TituloFolha p={prog(t, c.p_dentro - 0.25, 0.35) * (1 - prog(t, c.v_numero - 0.45, 0.2))} size={52}>DENTRO, <G>BEM MENOR</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_numero - 0.25, 0.35) * (1 - prog(t, c.a_escreva - 0.7, 0.2))} size={52}>NÃO DIZIA <R>QUAL ÁREA</R></TituloFolha>
      <SeloPlanta texto="TOTAL = PRIVATIVA + PARTE DAS ÁREAS COMUNS" p={prog(t, c.t_soma - 0.2, 0.4) * (1 - prog(t, c.v_numero - 0.4, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · o anúncio corrigido ------------------------------------------------ */
const ITENS = [
  { n: "01", texto: "ÁREA PRIVATIVA, COM O NOME", cue: "a_nome" },
  { n: "02", texto: "CONFERIDA NA MATRÍCULA", cue: "a_matricula" },
  { n: "03", texto: "TOTAL: O QUE ELA INCLUI", cue: "a_inclui" },
];
export const Anuncio: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_escreva - 0.15;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const planta = prog(t, ini, 0.8, ease.out);
  const fim = prog(t, c.d_clara - 0.3, 0.6);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_matricula, s: 1.03, y: -20, e: ease.inOut }, { t: c.d_metragem, s: 1.0, y: 0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={planta} tom={fim > 0.5 ? "accent" : "linha"} />
          <Rot x={130} y={130} anchor="start" texto="ANÚNCIO · APARTAMENTO" p={planta} cor={C.text} size={30} />
          {ITENS.map((it, i) => {
            const k = prog(t, c[it.cue] - 0.15, 0.35);
            const y = 240 + i * 150;
            return (
              <g key={it.n} opacity={fade(Math.max(0.35 * planta, k))}>
                <rect x={130} y={y - 50} width={820} height={100} rx={12} fill={k > 0.5 ? aa(0.12) : "rgba(7,8,10,0.85)"} stroke={k > 0.5 ? A.hex : LINHA} strokeWidth={TRACO} />
                <text x={170} y={y + 12} fill={k > 0.5 ? A.hex : C.muted} fontFamily={M} fontWeight={700} fontSize={34}>{it.n}</text>
                <text x={250} y={y + 10} fill={k > 0.5 ? C.text : C.muted} fontFamily={M} fontWeight={700} fontSize={28}>{it.texto}</text>
              </g>
            );
          })}
          <g opacity={fade(fim)}>
            <rect x={130} y={700} width={820} height={90} rx={12} fill="none" stroke={A.hex} strokeWidth={TRACO} />
            <text x={540} y={757} textAnchor="middle" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={32}>VISITA SEM SUSTO</text>
          </g>
          {fim > 0.02 ? <rect x={TELA.x} y={TELA.y} width={TELA.w} height={TELA.h} fill="none" stroke={aa(0.35 * fim)} strokeWidth={14} style={{ filter: "blur(10px)" }} /> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.d_metragem - 0.45, 0.2))} size={54}>DIGA <G>QUAL ÁREA</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_metragem - 0.25, 0.35)} size={52}>METRAGEM <G>CLARA</G></TituloFolha>
      <SeloPlanta texto="CONFIRA O QUADRO DE ÁREAS DO PRÉDIO" p={prog(t, ini + 0.3, 0.4) * (1 - prog(t, c.d_metragem - 0.4, 0.3))} />
    </div>
  );
};
