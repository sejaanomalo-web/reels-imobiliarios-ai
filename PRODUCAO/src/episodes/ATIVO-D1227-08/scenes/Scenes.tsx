import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Contorno, LINHA, Prancha, Rota, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D1227-08 — "O registro que faltou" (grade 27/12/2026 · 08h · AGORA · Planta técnica v2).
 * Folha 1: a elevação de um prédio na planta e, ao lado, a folha do registro com o campo vazio; o carimbo VENDA SUSPENSA
 * atravessa o prédio; contadores 8 EMPREENDIMENTOS · PORTO BELO 7 · BOMBINHAS 1; o carimbo do cartório tracejado (vazio);
 * a orientação NÃO OFERECER. Mergulho na folha do registro → Folha 2: checklist ANTES DE DIVULGAR (número, matrícula, cópia).
 * Fontes: NSC Total 22/12/2026 (alerta do Creci-SC de 21/12); Lei 4.591/1964, art. 32. Prédio ilustrativo, sem nomes.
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
const brilho = (k: number, x: number, y: number, w: number, h: number) => (k > 0.02 ? <rect x={x} y={y} width={w} height={h} fill="none" stroke={aa(0.35 * k)} strokeWidth={14} style={{ filter: "blur(10px)" }} /> : null);

/* ------------------------------------------------ 1 · o prédio e o papel ------------------------------------------------ */
const PR = { x: 130, y: 110, w: 360, h: 560 };
const DOC = { x: 560, y: 120, w: 400, h: 470 };
const CONT = [
  { rot: "EMPREENDIMENTOS", val: "8", cue: "t_suspendeu", x: 110 },
  { rot: "PORTO BELO", val: "7", cue: "t_porto", x: 410 },
  { rot: "BOMBINHAS", val: "1", cue: "t_bombinhas", x: 710 },
];

export const Predio: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_divulgar - 0.9, 0.8, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, DOC, TELA);
  const desenho = prog(t, 0.1, 1.4, ease.inOut);
  const andares = Math.round(8 * desenho);
  const carimbo = prog(t, c.h_proibidos - 0.15, 0.35, ease.out);
  const doc = prog(t, c.h_papel - 0.3, 0.5);
  const sem = prog(t, c.p_registro - 0.2, 0.4);
  const cart = prog(t, c.p_cartorio - 0.2, 0.4);
  const cont = prog(t, c.t_suspendeu - 0.3, 0.4) * (1 - prog(t, c.p_ministerio - 0.4, 0.4));
  const nao = prog(t, c.v_orientou - 0.2, 0.5);
  const rota = prog(t, c.v_anuncia - 0.3, c.v_problema - c.v_anuncia + 0.4, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[
        { t: 0, s: 1.08, y: -20 },
        { t: c.h_papel, s: 1.0, y: 0, e: ease.inOut },
        { t: c.t_suspendeu, s: 1.03, y: -40, e: ease.inOut },
        { t: c.p_registro, s: 1.06, x: -60, y: 20, e: ease.inOut },
        { t: c.v_orientou, s: 1.0, x: 0, y: 0, e: ease.inOut },
        { t: c.a_divulgar - 0.9, s: 1.0, e: ease.inOut },
      ]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <Rot x={110} y={70} anchor="start" texto="ELEVAÇÃO · NA PLANTA · ILUSTRATIVO" p={desenho} />
              {/* o prédio em elevação */}
              <rect x={PR.x} y={PR.y + PR.h * (1 - desenho)} width={PR.w} height={PR.h * desenho} fill="none" stroke={LINHA} strokeWidth={TRACO} />
              {Array.from({ length: andares }, (_, i) => {
                const y = PR.y + PR.h - (i + 1) * 70;
                return (
                  <g key={i}>
                    <line x1={PR.x} y1={y} x2={PR.x + PR.w} y2={y} stroke={LINHA} strokeWidth={TRACO * 0.5} />
                    {[0, 1, 2].map((k) => <rect key={k} x={PR.x + 40 + k * 110} y={y + 18} width={60} height={34} fill="none" stroke={LINHA} strokeWidth={TRACO * 0.5} />)}
                  </g>
                );
              })}
              {/* carimbo VENDA SUSPENSA */}
              {carimbo > 0.01 ? (
                <g transform={`translate(${PR.x + PR.w / 2} ${PR.y + PR.h / 2}) rotate(-14) scale(${1.4 - 0.4 * carimbo})`} opacity={carimbo}>
                  <rect x={-190} y={-52} width={380} height={104} rx={10} fill="rgba(7,8,10,0.85)" stroke={C.warn} strokeWidth={6} />
                  <text x={0} y={16} textAnchor="middle" fill={C.warn} fontFamily={M} fontWeight={700} fontSize={44}>VENDA SUSPENSA</text>
                </g>
              ) : null}
              {/* contadores */}
              {CONT.map((k) => {
                const p = prog(t, c[k.cue] - 0.25, 0.4) * cont;
                return (
                  <g key={k.rot} opacity={fade(p)}>
                    <rect x={k.x} y={700} width={270} height={130} rx={12} fill="rgba(7,8,10,0.92)" stroke={LINHA} strokeWidth={TRACO} />
                    <text x={k.x + 135} y={742} textAnchor="middle" fill={C.muted} fontFamily={M} fontWeight={700} fontSize={24}>{k.rot}</text>
                    <text x={k.x + 135} y={806} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={52}>{k.val}</text>
                  </g>
                );
              })}
              {/* a orientação e o caminho até o problema */}
              <g opacity={fade(nao)}>
                <rect x={130} y={720} width={820} height={90} rx={12} fill="rgba(7,8,10,0.92)" stroke={C.warn} strokeWidth={TRACO} />
                <text x={540} y={778} textAnchor="middle" fill={C.warn} fontFamily={M} fontWeight={700} fontSize={32}>NÃO OFERECER · NÃO INTERMEDIAR</text>
              </g>
              {rota > 0.001 ? <Rota id="d1227-08-rota" d="M310 690 C 310 640, 560 650, 640 600" p={rota} tom="warn" tracejado /> : null}
            </g>
            {/* a folha do registro (alvo do mergulho) */}
            <g opacity={fade(doc)}>
              <rect x={DOC.x} y={DOC.y} width={DOC.w} height={DOC.h} rx={10} fill="rgba(7,8,10,0.92)" stroke={sem > 0.5 && mg < 0.1 ? C.warn : LINHA} strokeWidth={TRACO} />
              <text x={DOC.x + 30} y={DOC.y + 56} fill={C.text} fontFamily={M} fontWeight={700} fontSize={26}>REGISTRO DE</text>
              <text x={DOC.x + 30} y={DOC.y + 92} fill={C.text} fontFamily={M} fontWeight={700} fontSize={26}>INCORPORAÇÃO</text>
              {[0, 1, 2].map((i) => <line key={i} x1={DOC.x + 30} y1={DOC.y + 140 + i * 34} x2={DOC.x + DOC.w - 30 - i * 60} y2={DOC.y + 140 + i * 34} stroke={LINHA} strokeWidth={TRACO * 0.5} />)}
              <text x={DOC.x + 30} y={DOC.y + 268} fill={C.muted} fontFamily={M} fontWeight={700} fontSize={24}>Nº</text>
              <rect x={DOC.x + 80} y={DOC.y + 236} width={DOC.w - 110} height={48} rx={6} fill="none" stroke={sem > 0.5 ? C.warn : LINHA} strokeWidth={TRACO} strokeDasharray="10 8" />
              <text x={DOC.x + 80 + (DOC.w - 110) / 2} y={DOC.y + 270} textAnchor="middle" fill={C.warn} fontFamily={M} fontWeight={700} fontSize={26} opacity={fade(sem)}>SEM REGISTRO</text>
              <circle cx={DOC.x + DOC.w / 2} cy={DOC.y + 380} r={62} fill="none" stroke={cart > 0.5 ? C.warn : LINHA} strokeWidth={TRACO} strokeDasharray="8 10" opacity={fade(Math.max(cart, 0.4 * doc))} />
              <text x={DOC.x + DOC.w / 2} y={DOC.y + 388} textAnchor="middle" fill={C.muted} fontFamily={M} fontWeight={700} fontSize={24} opacity={fade(cart)}>CARTÓRIO</text>
            </g>
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, 0, 0.4) * (1 - prog(t, c.t_creci - 0.45, 0.2))} size={52}>PROIBIDOS DE VENDER <R>NA PLANTA</R></TituloFolha>
      <TituloFolha p={prog(t, c.t_creci - 0.25, 0.35) * (1 - prog(t, c.p_ministerio - 0.45, 0.2))} size={52}>A JUSTIÇA <R>SUSPENDEU</R></TituloFolha>
      <TituloFolha p={prog(t, c.p_ministerio - 0.25, 0.35) * (1 - prog(t, c.v_orientou - 0.45, 0.2))} size={52}>SEM REGISTRO, <R>SEM VENDA</R></TituloFolha>
      <TituloFolha p={prog(t, c.v_orientou - 0.25, 0.35) * (1 - prog(t, c.a_divulgar - 0.7, 0.2))} size={52}>QUEM ANUNCIA <R>LEVA O CLIENTE</R></TituloFolha>
      <SeloPlanta texto="CRECI-SC · ALERTA DE 21/12/2026 · PORTO BELO E BOMBINHAS" p={prog(t, c.t_creci - 0.2, 0.4) * (1 - prog(t, c.p_ministerio - 0.4, 0.3))} />
      <SeloPlanta texto="SEGUNDO O MINISTÉRIO PÚBLICO · LEI 4.591/1964" p={prog(t, c.p_ministerio - 0.2, 0.4) * (1 - prog(t, c.v_orientou - 0.4, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · antes de divulgar ------------------------------------------------ */
const ITENS = [
  { n: "01", texto: "Nº DO REGISTRO DE INCORPORAÇÃO", cue: "a_numero" },
  { n: "02", texto: "CONFERIR NA MATRÍCULA DO TERRENO", cue: "a_matricula" },
  { n: "03", texto: "GUARDAR A CÓPIA", cue: "a_copia" },
];
export const Checklist: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_divulgar - 0.15;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const planta = prog(t, ini, 0.8, ease.out);
  const fim = prog(t, c.d_risco - 0.3, 0.6);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_matricula, s: 1.03, y: -20, e: ease.inOut }, { t: c.d_predio, s: 1.0, y: 0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={planta} tom={fim > 0.5 ? "accent" : "linha"} />
          <Rot x={130} y={130} anchor="start" texto="ANTES DE DIVULGAR UM LANÇAMENTO" p={planta} cor={C.text} size={30} />
          {ITENS.map((it, i) => {
            const k = prog(t, c[it.cue] - 0.15, 0.35);
            const y = 240 + i * 150;
            return (
              <g key={it.n} opacity={fade(Math.max(0.35 * planta, k))}>
                <rect x={130} y={y - 50} width={820} height={100} rx={12} fill={k > 0.5 ? aa(0.12) : "rgba(7,8,10,0.85)"} stroke={k > 0.5 ? A.hex : LINHA} strokeWidth={TRACO} />
                <text x={170} y={y + 12} fill={k > 0.5 ? A.hex : C.muted} fontFamily={M} fontWeight={700} fontSize={34}>{it.n}</text>
                <text x={250} y={y + 10} fill={k > 0.5 ? C.text : C.muted} fontFamily={M} fontWeight={700} fontSize={26}>{it.texto}</text>
              </g>
            );
          })}
          <g opacity={fade(fim)}>
            <rect x={130} y={700} width={820} height={90} rx={12} fill="none" stroke={A.hex} strokeWidth={TRACO} />
            <text x={540} y={757} textAnchor="middle" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={30}>PROTEGE O CLIENTE · PROTEGE O NOME</text>
          </g>
          {brilho(fim, TELA.x, TELA.y, TELA.w, TELA.h)}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.d_predio - 0.45, 0.2))} size={54}>ANTES DE <G>DIVULGAR</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_predio - 0.25, 0.35)} size={52}>SEM REGISTRO <G>É RISCO</G></TituloFolha>
      <SeloPlanta texto="CHECKLIST ILUSTRATIVO" p={prog(t, ini + 0.3, 0.4) * (1 - prog(t, c.a_matricula - 0.4, 0.3))} />
    </div>
  );
};
