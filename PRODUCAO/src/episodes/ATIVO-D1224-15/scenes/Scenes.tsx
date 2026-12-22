import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Contorno, LINHA, Prancha, Rota, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D1224-15 — "O pit stop" (grade 24/12/2026 · 15h · FORA DA BOLHA · Planta técnica v2).
 * Folha 1: a planta do box vista de cima — o carro, os quatro pneus e o cronômetro 1,80 s. Primeiro a hipótese de um
 * mecânico sozinho, roda por roda (em fila, vermelho); depois cerca de vinte pessoas surgem, cada uma ligada à sua tarefa,
 * e as quatro rodas acendem juntas. Mergulho no cronômetro → Folha 2: o cronograma da venda em fila (proposta → certidões →
 * crédito → escritura); certidões do vendedor e crédito do comprador se alinham lado a lado e o prazo encolhe; as setas
 * mostram o que de fato espera o quê. Fonte: Guinness World Records / F1 (McLaren, GP do Catar, 8/10/2023, 1,80 s).
 * Posições da equipe e cronograma ilustrativos.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const TELA = { x: 90, y: 80, w: 900, h: 740 };
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const brilho = (k: number, x: number, y: number, w: number, h: number) => (k > 0.02 ? <rect x={x} y={y} width={w} height={h} fill="none" stroke={aa(0.35 * k)} strokeWidth={14} style={{ filter: "blur(10px)" }} /> : null);
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 24, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.1em" opacity={fade(p)}>{texto}</text>
);

/* ------------------------------------------------ 1 · o box ------------------------------------------------ */
const CX = 540;
const CY = 380;
const RODAS = [
  { x: CX - 150, y: CY - 150 },
  { x: CX + 150, y: CY - 150 },
  { x: CX + 150, y: CY + 150 },
  { x: CX - 150, y: CY + 150 },
];
/* ~20 posições: 4 por roda (16) + macaco dianteiro e traseiro + 2 laterais */
const EQUIPE: { x: number; y: number; r: number }[] = [
  ...RODAS.flatMap((w, i) => {
    const sx = w.x < CX ? -1 : 1;
    const sy = w.y < CY ? -1 : 1;
    return [
      { x: w.x + sx * 95, y: w.y, r: i },
      { x: w.x + sx * 70, y: w.y + sy * 75, r: i },
      { x: w.x + sx * 70, y: w.y - sy * 75, r: i },
      { x: w.x + sx * 150, y: w.y + sy * 30, r: i },
    ];
  }),
  { x: CX, y: CY - 330, r: -1 },
  { x: CX, y: CY + 330, r: -1 },
  { x: CX - 260, y: CY, r: -1 },
  { x: CX + 260, y: CY, r: -1 },
];
const CRONO = { x: 330, y: 700, w: 420, h: 130 };

export const Box: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.v_venda - 0.9, 0.8, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CRONO, TELA);
  const carro = prog(t, 0.1, 0.8, ease.out);
  const pneus = prog(t, c.h_pneus - 0.2, 0.5);
  const crono = prog(t, c.h_segundo - 0.5, 0.4);
  const conta = prog(t, c.h_segundo - 0.3, c.h_oitenta - c.h_segundo + 0.5, ease.linear);
  const sozinho = prog(t, c.e_sozinho - 0.2, 0.4) * (1 - prog(t, c.e_vinte - 0.4, 0.4));
  const fila = prog(t, c.e_fila - 0.2, 1.0, ease.linear) * (1 - prog(t, c.e_vinte - 0.4, 0.4));
  const vinte = prog(t, c.e_vinte - 0.3, 1.0, ease.linear);
  const tarefa = prog(t, c.e_tarefa - 0.2, 0.6);
  const juntos = prog(t, c.e_tempo - 0.2, 0.4);
  const corRoda = (i: number) => (juntos > 0.5 ? A.hex : fila > (i + 1) / 4.2 ? C.warn : LINHA);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[
        { t: 0, s: 1.08, y: -40 },
        { t: c.h_segundo - 0.4, s: 1.0, y: 0, e: ease.inOut },
        { t: c.e_sozinho, s: 1.04, y: -30, e: ease.inOut },
        { t: c.e_vinte, s: 0.98, y: 0, e: ease.inOut },
        { t: c.e_tempo, s: 1.04, y: -20, e: ease.inOut },
        { t: c.v_venda - 0.9, s: 1.0, y: 0, e: ease.inOut },
      ]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              {/* faixa do box */}
              <rect x={150} y={20} width={780} height={660} rx={8} fill="none" stroke={LINHA} strokeWidth={TRACO * 0.6} strokeDasharray="14 12" opacity={fade(carro) * 0.6} />
              <Rot x={170} y={60} anchor="start" texto="BOX · VISTA SUPERIOR" p={carro} />
              {/* o carro (corpo + bico + asas) */}
              <g stroke={juntos > 0.5 ? A.hex : LINHA} strokeWidth={TRACO} fill="none" strokeLinejoin="round" opacity={fade(carro)}>
                <path d={`M${CX - 55} ${CY + 230} L${CX - 70} ${CY - 120} L${CX - 30} ${CY - 250} L${CX + 30} ${CY - 250} L${CX + 70} ${CY - 120} L${CX + 55} ${CY + 230} Z`} fill={aa(0.06 * juntos)} />
                <rect x={CX - 150} y={CY - 290} width={300} height={34} rx={6} />
                <rect x={CX - 120} y={CY + 236} width={240} height={34} rx={6} />
                <ellipse cx={CX} cy={CY - 20} rx={32} ry={56} />
              </g>
              {RODAS.map((w, i) => (
                <g key={i} opacity={fade(carro)}>
                  <rect x={w.x - 34} y={w.y - 60} width={68} height={120} rx={14} fill={corRoda(i) === LINHA ? "rgba(7,8,10,0.85)" : corRoda(i) === A.hex ? aa(0.22) : "rgba(7,8,10,0.85)"} stroke={corRoda(i)} strokeWidth={TRACO * (pneus > 0.5 ? 1.3 : 1)} />
                  {brilho(juntos, w.x - 34, w.y - 60, 68, 120)}
                  <text x={w.x} y={w.y + 9} textAnchor="middle" fill={corRoda(i) === LINHA ? C.muted : corRoda(i)} fontFamily={M} fontWeight={700} fontSize={26} opacity={fade(Math.max(sozinho, pneus))}>{i + 1}</text>
                </g>
              ))}
              {/* um mecânico sozinho, roda por roda */}
              {sozinho > 0.001 ? (() => {
                const k = Math.min(3, Math.floor(fila * 4.2));
                const w = RODAS[k];
                const sx = w.x < CX ? -1 : 1;
                return <circle cx={w.x + sx * 95} cy={w.y} r={15} fill={C.warn} opacity={fade(sozinho)} />;
              })() : null}
              {fila > 0.001 ? <Rota id="d1224-15-fila" d={`M${RODAS[0].x - 95} ${RODAS[0].y} L${RODAS[1].x + 95} ${RODAS[1].y} L${RODAS[2].x + 95} ${RODAS[2].y} L${RODAS[3].x - 95} ${RODAS[3].y}`} p={fila} tom="warn" /> : null}
              {/* a equipe: cerca de vinte pessoas, cada uma com uma tarefa */}
              {EQUIPE.map((e, i) => {
                const k = clamp01(vinte * 21 - i);
                if (k <= 0) return null;
                const w = e.r >= 0 ? RODAS[e.r] : { x: CX, y: CY };
                return (
                  <g key={i} opacity={fade(k)}>
                    <line x1={e.x} y1={e.y} x2={e.x + (w.x - e.x) * 0.6} y2={e.y + (w.y - e.y) * 0.6} stroke={juntos > 0.5 ? A.hex : LINHA} strokeWidth={TRACO * 0.6} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - tarefa} />
                    <circle cx={e.x} cy={e.y} r={13} fill={juntos > 0.5 ? A.hex : C.text} />
                  </g>
                );
              })}
            </g>
            {/* o cronômetro (alvo do mergulho) */}
            <g opacity={fade(crono)}>
              <rect x={CRONO.x} y={CRONO.y} width={CRONO.w} height={CRONO.h} rx={14} fill="rgba(7,8,10,0.85)" stroke={conta > 0.98 ? A.hex : LINHA} strokeWidth={TRACO} />
              <text x={CRONO.x + CRONO.w / 2} y={CRONO.y + 96} textAnchor="middle" fill={conta > 0.98 ? A.hex : C.text} fontFamily={M} fontWeight={700} fontSize={84}>{(1.8 * conta).toFixed(2).replace(".", ",")} s</text>
            </g>
            {brilho(prog(t, c.h_oitenta, 0.3) * (1 - prog(t, c.e_sozinho - 0.3, 0.4)), CRONO.x, CRONO.y, CRONO.w, CRONO.h)}
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, 0, 0.4) * (1 - prog(t, c.e_sozinho - 0.45, 0.2))} size={54}>4 PNEUS EM <G>1,80 SEGUNDO</G></TituloFolha>
      <TituloFolha p={prog(t, c.e_sozinho - 0.25, 0.35) * (1 - prog(t, c.e_vinte - 0.45, 0.2))} size={56}>SOZINHO? <span style={{ color: C.warn }}>EM FILA?</span></TituloFolha>
      <TituloFolha p={prog(t, c.e_vinte - 0.25, 0.35) * (1 - prog(t, c.v_venda - 0.7, 0.2))} size={50}>~20 PESSOAS · <G>AO MESMO TEMPO</G></TituloFolha>
      <SeloPlanta texto="MCLAREN · GP DO CATAR · 2023 · DESENHO ILUSTRATIVO" p={prog(t, c.h_mclaren - 0.2, 0.4) * (1 - prog(t, c.e_sozinho - 0.4, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · o cronograma da venda ------------------------------------------------ */
const X0 = 250;
const U = 108;
const RY = (i: number) => 160 + i * 112;
const LINHAS = [
  { nome: "PROPOSTA", sub: "", cue: "t_proposta" },
  { nome: "CERTIDÕES", sub: "VENDEDOR", cue: "t_certidoes" },
  { nome: "CRÉDITO", sub: "COMPRADOR", cue: "t_credito" },
  { nome: "ESCRITURA", sub: "", cue: "t_credito" },
];

export const Venda: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_venda - 0.15;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const fila = prog(t, c.v_fila - 0.2, 0.4);
  const sub = prog(t, c.t_vendedor - 0.2, 0.4);
  const dep = prog(t, c.t_dependem - 0.2, 0.4);
  const junta = prog(t, c.a_dia - 0.3, 0.9, ease.inOut);
  const anote = prog(t, c.a_anote - 0.2, 0.8);
  const cai = prog(t, c.d_prazo - 0.2, 0.5);
  // início/duração (em U) de cada linha: em fila → lado a lado
  const barras = [
    { a: 0, d: 1 },
    { a: 1, d: 2 },
    { a: 3 - 2 * junta, d: 2 },
    { a: 5 - 2 * junta, d: 1 },
  ];
  const fim = X0 + (barras[3].a + barras[3].d) * U;
  const corFim = junta > 0.5 ? A.hex : fila > 0.5 ? C.warn : LINHA;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.t_vendedor, s: 1.04, y: -30, e: ease.inOut }, { t: c.a_dia, s: 1.0, y: 0, e: ease.inOut }, { t: c.d_prazo, s: 1.05, y: -60, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={prog(t, ini, 0.6, ease.out)} tom={junta > 0.5 ? "accent" : "linha"} />
          <Rot x={X0 - 130} y={120} anchor="start" texto="CRONOGRAMA DA VENDA" p={prog(t, ini + 0.2, 0.4)} cor={C.text} />
          {LINHAS.map((l, i) => {
            const k = prog(t, Math.min(c.v_tudo - 0.2 + i * 0.3, c[l.cue] - 0.25 + (i === 3 ? 0.6 : 0)), 0.5, ease.out);
            const b = barras[i];
            const ac = (i === 1 || i === 2) ? Math.max(dep, junta) : i === 3 ? anote : 0;
            const x = X0 + b.a * U;
            return (
              <g key={l.nome} opacity={fade(k)}>
                <text x={X0 - 130} y={RY(i) + 44} textAnchor="start" fill={ac > 0.5 ? A.hex : C.text} fontFamily={M} fontWeight={700} fontSize={24}>{l.nome}</text>
                {l.sub ? <text x={X0 - 130} y={RY(i) + 76} textAnchor="start" fill={C.muted} fontFamily={M} fontWeight={700} fontSize={24} opacity={fade(sub)}>{l.sub}</text> : null}
                <rect x={x + 8} y={RY(i) + 6} width={b.d * U - 16} height={56} rx={8} fill={aa(0.12 * ac)} stroke={ac > 0.5 ? A.hex : LINHA} strokeWidth={TRACO} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
              </g>
            );
          })}
          {/* a fila: cada etapa espera a anterior */}
          {[0, 1, 2].map((i) => {
            const a = barras[i];
            const ok = i === 1 ? junta : 0;
            const p = fila * (1 - (i === 1 ? junta : 0));
            if (p < 0.01) return null;
            return <path key={i} d={`M${X0 + (a.a + a.d) * U - 8} ${RY(i) + 62} L${X0 + (a.a + a.d) * U - 8} ${RY(i + 1) + 6}`} stroke={ok > 0.5 ? A.hex : C.warn} strokeWidth={TRACO} strokeDasharray="8 8" opacity={fade(p) * 0.9} />;
          })}
          {/* o que de fato espera o quê: escritura espera certidões E crédito */}
          {anote > 0.001 ? <Rota id="d1224-15-dep1" d={`M${X0 + 3 * U - 8} ${RY(1) + 34} C ${X0 + 3 * U + 40} ${RY(1) + 34}, ${X0 + 3 * U + 20} ${RY(3) - 10}, ${X0 + 3 * U + 14} ${RY(3) + 6}`} p={anote} tom="accent" /> : null}
          {anote > 0.001 ? <Rota id="d1224-15-dep2" d={`M${X0 + (barras[2].a + 2) * U - 8} ${RY(2) + 34} C ${X0 + (barras[2].a + 2) * U + 30} ${RY(2) + 34}, ${X0 + 3 * U + 30} ${RY(3) - 20}, ${X0 + 3 * U + 24} ${RY(3) + 6}`} p={anote} tom="accent" /> : null}
          {/* o prazo */}
          <g opacity={fade(fila)}>
            <line x1={X0} y1={RY(4) + 40} x2={fim} y2={RY(4) + 40} stroke={corFim} strokeWidth={TRACO * 1.3} />
            <line x1={X0} y1={RY(4) + 24} x2={X0} y2={RY(4) + 56} stroke={LINHA} strokeWidth={TRACO} />
            <line x1={fim} y1={RY(4) + 24} x2={fim} y2={RY(4) + 56} stroke={corFim} strokeWidth={TRACO} />
            <text x={X0} y={RY(4) + 96} textAnchor="start" fill={corFim} fontFamily={M} fontWeight={700} fontSize={26} letterSpacing="0.1em">PRAZO</text>
          </g>
          {brilho(cai, X0 - 10, RY(4) + 14, fim - X0 + 20, 52)}
          <Rot x={900} y={RY(4) + 96} anchor="end" texto="ETAPAS ILUSTRATIVAS" p={fila} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.t_vendedor - 0.45, 0.2))} size={52}>NA VENDA, <span style={{ color: C.warn }}>TUDO EM FILA</span></TituloFolha>
      <TituloFolha p={prog(t, c.t_vendedor - 0.25, 0.35) * (1 - prog(t, c.a_peca - 0.45, 0.2))} size={50}>NÃO DEPENDEM <G>UMA DA OUTRA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_peca - 0.25, 0.35) * (1 - prog(t, c.a_anote - 0.45, 0.2))} size={52}>AS DUAS <G>NO MESMO DIA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_anote - 0.25, 0.35) * (1 - prog(t, c.d_prazo - 0.45, 0.2))} size={50}>O QUE <G>ESPERA O QUÊ</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_prazo - 0.25, 0.35)} size={56}>O PRAZO <G>CAI</G></TituloFolha>
      <SeloPlanta texto="CRONOGRAMA ILUSTRATIVO" p={prog(t, ini + 0.3, 0.4) * (1 - prog(t, c.t_vendedor - 0.4, 0.3))} />
    </div>
  );
};
