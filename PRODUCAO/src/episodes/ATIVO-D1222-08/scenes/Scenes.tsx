import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Chamada, Comodo, Contorno, Cota, LINHA, Prancha, Rota, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D1222-08 — "A casa que não existe no papel" (grade 22/12/2026 · 08h · E SE…? · Planta técnica v2).
 * Folha 1: à esquerda, a planta da casa no lote (NO TERRENO); à direita, a folha da MATRÍCULA (NO PAPEL), que só traz
 * o contorno do terreno — a casa ali é um tracejado que some. "Averbada" → chamada vermelha NÃO AVERBADA.
 * "Banco" → uma rota sai da matrícula até a caixa ANÁLISE DO BANCO e segue para FINANCIAMENTO; em "travar" a rota é
 * cortada (X vermelho). Virada: a câmera vai da casa (visita OK) ao banco. Mergulho na matrícula → Folha 2: a matrícula
 * atualizada com duas conferências que acendem (CONSTRUÇÃO AVERBADA? · ÁREA = CONSTRUÍDO?) e, no desfecho, a casa
 * desenhada no terreno e no papel. Imóvel e matrícula ilustrativos.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const TELA = { x: 110, y: 110, w: 860, h: 660 };
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 26, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.12em" opacity={fade(p)}>{texto}</text>
);

/* a casa em planta baixa (usada no lote e dentro da matrícula) */
const Casa: React.FC<{ x: number; y: number; w: number; h: number; p: number; cor?: string; tracejado?: boolean; legendas?: boolean }> = ({ x, y, w, h, p, cor = LINHA, tracejado = false, legendas = true }) => {
  const k = clamp01(p);
  if (k <= 0.001) return null;
  const dash = tracejado ? "12 10" : undefined;
  return (
    <g opacity={fade(k)} stroke={cor} strokeWidth={TRACO} fill="none" strokeLinejoin="round">
      <rect x={x} y={y} width={w} height={h} pathLength={tracejado ? undefined : 1} strokeDasharray={tracejado ? dash : 1} strokeDashoffset={tracejado ? 0 : 1 - k} fill={tracejado ? "none" : "rgba(255,255,255,0.03)"} />
      <g opacity={clamp01((k - 0.5) * 2)} strokeWidth={TRACO * 0.67} strokeDasharray={dash}>
        <line x1={x + w * 0.55} y1={y} x2={x + w * 0.55} y2={y + h} />
        <line x1={x} y1={y + h * 0.55} x2={x + w * 0.55} y2={y + h * 0.55} />
        <line x1={x + w * 0.55} y1={y + h * 0.45} x2={x + w} y2={y + h * 0.45} />
      </g>
      {legendas && !tracejado ? (
        <g opacity={clamp01((k - 0.7) * 3)} fill={C.muted} stroke="none" fontFamily={M} fontWeight={700} fontSize={24} textAnchor="middle" letterSpacing="0.1em">
          <text x={x + w * 0.275} y={y + h * 0.3}>SALA</text>
          <text x={x + w * 0.275} y={y + h * 0.8}>QUARTO</text>
          <text x={x + w * 0.775} y={y + h * 0.25}>COZINHA</text>
          <text x={x + w * 0.775} y={y + h * 0.75}>QUARTO</text>
        </g>
      ) : null}
    </g>
  );
};

/* a folha da matrícula: cabeçalho + linhas de texto (traços) */
const Folha: React.FC<{ x: number; y: number; w: number; h: number; p: number; titulo: string; cor?: string }> = ({ x, y, w, h, p, titulo, cor = LINHA }) => {
  const k = clamp01(p);
  if (k <= 0.001) return null;
  return (
    <g opacity={fade(k)}>
      <rect x={x} y={y} width={w} height={h} fill="rgba(7,8,10,0.6)" stroke={cor} strokeWidth={TRACO} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
      <path d={`M${x + w - 40} ${y} L${x + w} ${y + 40}`} stroke={cor} strokeWidth={TRACO * 0.67} opacity={clamp01((k - 0.6) * 3)} />
      <g opacity={clamp01((k - 0.5) * 2)}>
        <text x={x + 26} y={y + 46} fill={C.text} fontFamily={M} fontWeight={700} fontSize={26} letterSpacing="0.1em">{titulo}</text>
        {[0, 1, 2].map((i) => <line key={i} x1={x + 26} y1={y + 78 + i * 22} x2={x + w - 26 - (i === 2 ? 120 : 0)} y2={y + 78 + i * 22} stroke={C.dim} strokeWidth={6} strokeLinecap="round" />)}
      </g>
    </g>
  );
};

/* lote e casa (esquerda) · matrícula (direita) */
const LX = 70, LY = 170, LW = 430, LH = 470;
const CX = LX + 50, CY = LY + 70, CW = LW - 100, CH = 300;
const MX = 580, MY = 170, MW = 430, MH = 470;
const TX = MX + 70, TY = MY + 160, TW = MW - 140, TH = 230;
const BANCO = { x: 330, y: 700, w: 420, h: 96 };

/* ------------------------------------------------ 1 · no terreno × no papel ------------------------------------------------ */
export const Terreno: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_anunciar - 0.9, 0.8, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, { x: MX, y: MY, w: MW, h: MH }, TELA);
  const lote = prog(t, -0.1, 0.8, ease.out);
  const casa = prog(t, c.h_casa - 0.3, 1.0, ease.out);
  const folha = prog(t, c.h_existisse - 0.5, 0.8, ease.out);
  const fantasma = prog(t, c.h_existisse - 0.1, 0.4) * (1 - prog(t, c.h_papel - 0.05, 0.5));
  const terrenoP = prog(t, c.h_papel - 0.2, 0.6, ease.out);
  const acTer = prog(t, c.m_terreno - 0.2, 0.5) * (1 - prog(t, c.m_casa - 0.2, 0.4));
  const acCasa = prog(t, c.m_casa - 0.2, 0.5) * (1 - prog(t, c.b_banco - 0.3, 0.4));
  const naoAv = prog(t, c.m_averbada - 0.25, 0.6) * (1 - prog(t, c.b_banco - 0.4, 0.3));
  const cart = prog(t, c.m_cartorio - 0.2, 0.5);
  const rotA = prog(t, c.b_banco - 0.25, 0.8, ease.out);
  const banco = prog(t, c.b_banco - 0.15, 0.6, ease.out);
  const reg = prog(t, c.b_registrado - 0.2, 0.5);
  const rotB = prog(t, c.b_financiamento - 0.3, 0.7, ease.out);
  const trava = prog(t, c.b_travar - 0.1, 0.35, ease.out);
  const negoc = prog(t, c.b_negociacao - 0.25, 0.6);
  const visOk = prog(t, c.v_visita - 0.2, 0.5) * (1 - prog(t, c.v_analise - 0.3, 0.4));
  const analise = prog(t, c.v_analise - 0.2, 0.5);
  const xFin = BANCO.x + BANCO.w + 60;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[
        { t: 0, s: 1.04, x: -200 },
        { t: c.h_existisse, s: 1.0, x: 0, e: ease.inOut },
        { t: c.m_casa, s: 1.04, x: -120, e: ease.inOut },
        { t: c.m_averbada, s: 1.04, x: 120, e: ease.inOut },
        { t: c.b_banco, s: 0.98, x: 0, y: 40, e: ease.inOut },
        { t: c.v_visita, s: 1.06, x: -160, y: -10, e: ease.inOut },
        { t: c.v_analise, s: 1.06, x: 0, y: 90, e: ease.inOut },
        { t: c.a_anunciar - 0.9, s: 1.0, x: 0, y: 0, e: ease.inOut },
      ]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              {/* o lote e a casa construída */}
              <Contorno x={LX} y={LY} w={LW} h={LH} p={lote} tom="linha" />
              <Rot x={LX + LW / 2} y={LY - 24} texto="NO TERRENO" p={lote} cor={acCasa > 0.5 || visOk > 0.5 ? A.hex : C.text} size={28} />
              <Casa x={CX} y={CY} w={CW} h={CH} p={casa} cor={acCasa > 0.5 || visOk > 0.5 ? A.hex : LINHA} />
              {acCasa > 0.02 || visOk > 0.02 ? <rect x={CX} y={CY} width={CW} height={CH} fill="none" stroke={aa(0.35 * Math.max(acCasa, visOk))} strokeWidth={16} style={{ filter: "blur(10px)" }} /> : null}
              <Rot x={LX + LW / 2} y={LY + LH - 34} texto="CASA CONSTRUÍDA" p={casa} size={24} />
              <Chamada x={CX + CW / 2} y={CY + CH / 2} bx={LX + 20} by={LY + LH + 30} bw={LW - 40} texto="NA VISITA: TUDO CERTO" p={visOk} tone="linha" />
              {/* a matrícula: só o terreno */}
              <Folha x={MX} y={MY} w={MW} h={MH} p={folha} titulo="MATRÍCULA" />
              <Rot x={MX + MW / 2} y={MY - 24} texto="NO PAPEL" p={folha} cor={C.text} size={28} />
              <Casa x={TX + 30} y={TY + 30} w={TW - 60} h={TH - 70} p={fantasma} cor={C.muted} tracejado legendas={false} />
              <g opacity={fade(terrenoP)}>
                <rect x={TX} y={TY} width={TW} height={TH} fill={aa(0.1 * acTer)} stroke={acTer > 0.5 ? A.hex : LINHA} strokeWidth={TRACO} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - terrenoP} />
                {acTer > 0.02 ? <rect x={TX} y={TY} width={TW} height={TH} fill="none" stroke={aa(0.35 * acTer)} strokeWidth={14} style={{ filter: "blur(10px)" }} /> : null}
                <text x={TX + TW / 2} y={TY + TH / 2 + 10} textAnchor="middle" fill={acTer > 0.5 ? A.hex : C.text} fontFamily={M} fontWeight={700} fontSize={30}>TERRENO</text>
                <text x={TX + TW / 2} y={TY + TH + 44} textAnchor="middle" fill={C.muted} fontFamily={M} fontWeight={700} fontSize={24} letterSpacing="0.1em">CONSTRUÇÃO: —</text>
              </g>
              <Chamada x={TX + TW / 2} y={TY + TH + 36} bx={MX - 10} by={MY + MH + 30} bw={MW + 20} texto="NÃO AVERBADA" p={naoAv} tone="warn" />
              <Rot x={MX + MW - 26} y={MY + 46} texto="CARTÓRIO" p={cart} size={22} anchor="end" />
              {/* rota até o banco e o financiamento */}
              <Rota id="d1222-08-a" d={`M${MX + MW / 2} ${MY + MH} L${MX + MW / 2} ${BANCO.y + BANCO.h / 2} L${BANCO.x + BANCO.w} ${BANCO.y + BANCO.h / 2}`} p={rotA} tom="linha" />
              <Comodo x={BANCO.x} y={BANCO.y} w={BANCO.w} h={BANCO.h} p={banco} titulo="ANÁLISE DO BANCO" titleSize={30} tone="linha" acende={analise} />
              <Rot x={BANCO.x + BANCO.w / 2} y={BANCO.y - 18} texto="VALE O QUE ESTÁ REGISTRADO" p={reg * (1 - analise)} size={22} />
              <Rota id="d1222-08-b" d={`M${BANCO.x} ${BANCO.y + BANCO.h / 2} L${120} ${BANCO.y + BANCO.h / 2} L${120} ${BANCO.y + BANCO.h + 50}`} p={rotB} tom="linha" />
              <g opacity={fade(rotB)}>
                <text x={120} y={BANCO.y + BANCO.h + 86} textAnchor="middle" fill={trava > 0.5 ? C.warn : C.muted} fontFamily={M} fontWeight={700} fontSize={24} letterSpacing="0.1em">FINANCIAMENTO</text>
              </g>
              <g opacity={fade(trava)} stroke={C.warn} strokeWidth={TRACO * 1.6} strokeLinecap="round">
                <line x1={210 - 22 * trava} y1={BANCO.y + BANCO.h / 2 - 22 * trava} x2={210 + 22 * trava} y2={BANCO.y + BANCO.h / 2 + 22 * trava} />
                <line x1={210 + 22 * trava} y1={BANCO.y + BANCO.h / 2 - 22 * trava} x2={210 - 22 * trava} y2={BANCO.y + BANCO.h / 2 + 22 * trava} />
              </g>
              <Rot x={xFin - 60} y={BANCO.y + BANCO.h + 70} texto="NO MEIO DA NEGOCIAÇÃO" p={negoc * (1 - analise)} cor={C.warn} size={22} />
            </g>
            {/* a matrícula fica fora de `outros`: é o alvo do mergulho */}
            <rect x={MX} y={MY} width={MW} height={MH} fill="none" stroke={LINHA} strokeWidth={TRACO} opacity={mg > 0 ? 1 : 0} />
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, 0, 0.4) * (1 - prog(t, c.m_terreno - 0.4, 0.2))} size={58}>A CASA <G>EXISTE?</G></TituloFolha>
      <TituloFolha p={prog(t, c.m_terreno - 0.2, 0.35) * (1 - prog(t, c.b_banco - 0.4, 0.2))} size={54}>NO PAPEL, <G>SÓ O TERRENO</G></TituloFolha>
      <TituloFolha p={prog(t, c.b_banco - 0.2, 0.35) * (1 - prog(t, c.v_visita - 0.4, 0.2))} size={54}>O BANCO OLHA <G>O REGISTRO</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_visita - 0.2, 0.35) * (1 - prog(t, c.a_anunciar - 0.5, 0.25))} size={50}>O PROBLEMA <G>APARECE NO BANCO</G></TituloFolha>
      <SeloPlanta texto="IMÓVEL E MATRÍCULA ILUSTRATIVOS" p={prog(t, 0.4, 0.4) * (1 - prog(t, c.m_casa - 0.4, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · a matrícula atualizada ------------------------------------------------ */
const Check: React.FC<{ y: number; texto: string; p: number; ok: number }> = ({ y, texto, p, ok }) => (
  <g opacity={fade(p)}>
    <rect x={170} y={y} width={740} height={84} rx={12} fill={ok > 0.5 ? aa(0.12) : "rgba(7,8,10,0.75)"} stroke={ok > 0.5 ? A.hex : LINHA} strokeWidth={TRACO} />
    <rect x={196} y={y + 22} width={40} height={40} rx={6} fill="none" stroke={ok > 0.5 ? A.hex : LINHA} strokeWidth={TRACO} />
    {ok > 0 ? <path d={`M${204} ${y + 42} L${214} ${y + 52} L${230} ${y + 30}`} fill="none" stroke={A.hex} strokeWidth={TRACO * 1.4} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp01(ok)} /> : null}
    <text x={264} y={y + 53} fill={ok > 0.5 ? A.hex : C.text} fontFamily={M} fontWeight={700} fontSize={30}>{texto}</text>
  </g>
);

export const Conferencia: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_anunciar - 0.15;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const atual = prog(t, c.a_atualizada - 0.25, 0.5);
  const comp = prog(t, c.a_compare - 0.3, 0.8, ease.out);
  const q1 = prog(t, c.a_averbada - 0.25, 0.5);
  const q2a = prog(t, c.a_area - 0.25, 0.5);
  const q2 = prog(t, c.a_construido - 0.25, 0.5);
  const fim = prog(t, c.d_boa - 0.2, 0.8, ease.out);
  const ter = prog(t, c.d_terreno - 0.2, 0.5);
  const pap = prog(t, c.d_papel - 0.2, 0.5);
  const L = { x: 190, y: 300, w: 300, h: 210 };
  const P = { x: 590, y: 300, w: 300, h: 210 };
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_averbada, s: 1.03, y: 30, e: ease.out }, { t: c.d_boa, s: 1.0, y: -10, e: ease.inOut }, { t: c.d_papel, s: 1.05, y: -20, e: ease.out }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={prog(t, ini, 0.6, ease.out)} tom={pap > 0.5 ? "accent" : "linha"} />
          <text x={150} y={170} fill={C.text} fontFamily={M} fontWeight={700} fontSize={28} letterSpacing="0.1em" opacity={fade(prog(t, ini + 0.2, 0.4))}>MATRÍCULA</text>
          <g opacity={fade(atual)}>
            <rect x={540} y={136} width={400} height={50} rx={10} fill={aa(0.12)} stroke={A.hex} strokeWidth={TRACO * 0.8} />
            <text x={740} y={170} textAnchor="middle" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={26}>ATUALIZADA</text>
          </g>
          {/* comparação: o imóvel × o papel */}
          <g opacity={fade(comp)}>
            <Rot x={L.x + L.w / 2} y={L.y - 20} texto="O IMÓVEL" p={comp} size={24} cor={ter > 0.5 ? A.hex : C.muted} />
            <rect x={L.x} y={L.y} width={L.w} height={L.h} fill="none" stroke={ter > 0.5 ? A.hex : LINHA} strokeWidth={TRACO * 0.8} />
            <Casa x={L.x + 40} y={L.y + 34} w={L.w - 80} h={L.h - 68} p={comp} cor={ter > 0.5 ? A.hex : LINHA} legendas={false} />
            <Rot x={P.x + P.w / 2} y={P.y - 20} texto="O PAPEL" p={comp} size={24} cor={pap > 0.5 ? A.hex : C.muted} />
            <rect x={P.x} y={P.y} width={P.w} height={P.h} fill="none" stroke={pap > 0.5 ? A.hex : LINHA} strokeWidth={TRACO * 0.8} />
            <Casa x={P.x + 40} y={P.y + 34} w={P.w - 80} h={P.h - 68} p={Math.max(q1, fim)} cor={pap > 0.5 ? A.hex : q1 > 0.5 ? LINHA : C.muted} tracejado={q1 < 0.5} legendas={false} />
            <text x={540} y={L.y + L.h / 2 + 12} textAnchor="middle" fill={q2 > 0.5 ? A.hex : C.muted} fontFamily={M} fontWeight={700} fontSize={40}>{q2 > 0.5 ? "=" : "?"}</text>
            {ter > 0.02 || pap > 0.02 ? (
              <>
                <rect x={L.x} y={L.y} width={L.w} height={L.h} fill="none" stroke={aa(0.35 * ter)} strokeWidth={14} style={{ filter: "blur(10px)" }} />
                <rect x={P.x} y={P.y} width={P.w} height={P.h} fill="none" stroke={aa(0.35 * pap)} strokeWidth={14} style={{ filter: "blur(10px)" }} />
              </>
            ) : null}
          </g>
          <Cota x1={L.x + 40} x2={L.x + L.w - 40} y={L.y + L.h + 40} texto="ÁREA" p={q2a} cor={q2 > 0.5 ? A.hex : C.muted} />
          <Cota x1={P.x + 40} x2={P.x + P.w - 40} y={P.y + P.h + 40} texto="ÁREA" p={q2a} cor={q2 > 0.5 ? A.hex : C.muted} />
          <Check y={600} texto="CONSTRUÇÃO AVERBADA?" p={prog(t, c.a_compare - 0.1, 0.4)} ok={prog(t, c.a_averbada + 0.05, 0.4)} />
          <Check y={700} texto="ÁREA = CONSTRUÍDO?" p={prog(t, c.a_area - 0.3, 0.4)} ok={prog(t, c.a_construido + 0.05, 0.4)} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.d_boa - 0.5, 0.2))} size={56}>ANTES DE <G>ANUNCIAR</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_boa - 0.3, 0.35)} size={54}>NO TERRENO <G>E NO PAPEL</G></TituloFolha>
    </div>
  );
};
