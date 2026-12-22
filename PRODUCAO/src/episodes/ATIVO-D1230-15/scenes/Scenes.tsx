import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Chamada, Contorno, Cota, LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D1230-15 — "A hora de voltar" (grade 30/12/2026 · 15h · FORA DA BOLHA · Planta técnica v2).
 * Folha 1: corte da montanha com curvas; a rota sobe em tracejado, a linha 14h marca a hora de voltar; parte da rota continua
 * depois dela e fica vermelha; a virada acende o cartão ANTES DE SUBIR na base (alvo do mergulho). Folha 2: cronograma da
 * captação, do dia 0 ao dia 60, com a revisão combinada; fecho ANTES × DEPOIS. Everest, 10 e 11 de maio de 1996
 * (Wikipedia; History.com). Corte e prazos ilustrativos.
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
const Tr: React.FC<{ d: string; p: number; cor: string; id: string; w?: number }> = ({ d, p, cor, id, w = TRACO + 2 }) => (
  <>
    <mask id={id}><path d={d} fill="none" stroke="#fff" strokeWidth={24} pathLength={1} strokeDasharray={`${p} 1.01`} /></mask>
    {p > 0.001 ? <path d={d} mask={`url(#${id})`} fill="none" stroke={cor} strokeWidth={w} strokeDasharray="16 12" strokeLinecap="round" /> : null}
  </>
);

/* ------------------------------------------------ 1 · a montanha ------------------------------------------------ */
const SERRA = "M 60 720 L 190 610 L 260 640 L 400 470 L 470 500 L 640 200 L 720 330 L 780 310 L 900 520 L 1020 640";
const SOBE = "M 130 690 L 270 610 L 410 450 L 520 370";
const PASSA = "M 520 370 L 580 285 L 632 212";
const DESCE = "M 648 212 L 720 345 L 800 380";
const CARD = { x: 110, y: 770, w: 400, h: 96 };
const Y14 = 370;
export const Montanha: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_captacao - 0.9, 0.8, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA);
  const serra = prog(t, 0.05, 1.1, ease.inOut);
  const sobe = prog(t, c.t_lider - 0.4, c.p_duas - c.t_lider + 0.2, ease.inOut);
  const linha = prog(t, c.h_voltar - 0.25, 0.5, ease.out);
  const passa = prog(t, c.p_subindo - 0.3, 1.2, ease.inOut);
  const desce = prog(t, c.p_descida - 0.2, 0.8, ease.inOut);
  const tempo = prog(t, c.p_tempestade - 0.2, 0.6);
  const vir = prog(t, c.v_decide - 0.2, 0.5);
  const dim = 1 - 0.65 * vir;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[
        { t: 0, s: 1.12, y: 40 },
        { t: c.h_voltar, s: 1.0, e: ease.inOut },
        { t: c.p_subindo, s: 1.07, x: -30, y: 40, e: ease.inOut },
        { t: c.v_decide, s: 1.0, x: 0, y: 0, e: ease.inOut },
      ]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <Rot x={930} y={758} anchor="end" texto="CORTE DA MONTANHA · ILUSTRATIVO" p={serra} />
              <g opacity={dim}>
                <path d={`${SERRA} V 720 H 60 Z`} fill="rgba(244,244,242,0.05)" opacity={serra} />
                <path d={SERRA} fill="none" stroke={LINHA} strokeWidth={TRACO + 1} strokeLinejoin="round" pathLength={1} strokeDasharray={`${serra} 1.01`} />
                <line x1={60} y1={720} x2={1020} y2={720} stroke={LINHA} strokeWidth={TRACO * 0.6} opacity={serra} />
                {[0, 1, 2].map((i) => <path key={i} d={`M ${430 + i * 50} ${560 - i * 90} l 60 26 l 50 -30 l 70 34`} fill="none" stroke={C.muted} strokeWidth={2} opacity={0.5 * serra} />)}
                <Rot x={640} y={168} texto="TOPO" p={prog(t, c.h_topo - 0.8, 0.4)} cor={C.text} size={30} />
                {/* a hora de voltar */}
                <line x1={60} y1={Y14} x2={60 + 960 * linha} y2={Y14} stroke={A.hex} strokeWidth={TRACO + 1} />
                <Rot x={80} y={Y14 - 18} anchor="start" texto={t > c.t_duas - 0.15 ? "14H · MEIA-VOLTA" : "HORA DE VOLTAR"} p={linha} cor={A.hex} size={30} />
                <Tr id="d1230-15-a" d={SOBE} p={sobe} cor={LINHA} />
                <Tr id="d1230-15-b" d={PASSA} p={passa} cor={C.warn} w={TRACO + 4} />
                <Tr id="d1230-15-c" d={DESCE} p={desce} cor={C.warn} w={TRACO + 4} />
                {/* a tempestade: hachura de vento */}
                <g opacity={0.8 * tempo} stroke={C.text} strokeWidth={3} strokeLinecap="round">
                  {Array.from({ length: 26 }, (_, i) => {
                    const x = 560 + ((i * 97 + t * 260) % 440);
                    const y = 190 + ((i * 61) % 260);
                    return <line key={i} x1={x} y1={y} x2={x - 44} y2={y + 16} opacity={0.3 + 0.5 * ((i * 7) % 5) / 5} />;
                  })}
                </g>
                <Chamada x={625} y={212} bx={90} by={228} bw={390} texto="CONTINUOU SUBINDO" p={prog(t, c.p_continuou - 0.3, 0.6)} tone="warn" />
                <Chamada x={790} y={380} bx={640} by={560} bw={320} texto="TEMPESTADE" p={prog(t, c.p_tempestade - 0.3, 0.6)} tone="warn" />
                <Rot x={540} y={690} texto="8 MORTES EM 2 DIAS" p={prog(t, c.p_oito - 0.2, 0.4)} cor={C.text} size={36} />
              </g>
            </g>
            {/* o cartão da base (alvo do mergulho) */}
            <g opacity={fade(prog(t, c.v_antes - 0.3, 0.4))}>
              <rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={12} fill="rgba(7,8,10,0.92)" stroke={A.hex} strokeWidth={TRACO} />
              <text x={CARD.x + CARD.w / 2} y={CARD.y + 60} textAnchor="middle" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={32}>ANTES DE SUBIR</text>
              <line x1={130} y1={690} x2={200} y2={CARD.y} stroke={A.hex} strokeWidth={TRACO} />
            </g>
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, 0, 0.4) * (1 - prog(t, c.t_seis - 1.6, 0.2))} size={56}>EXISTE UMA <G>HORA DE VOLTAR</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_seis - 1.35, 0.35) * (1 - prog(t, c.p_subindo - 0.6, 0.2))} size={52}>ÀS 14H, <G>TODO MUNDO VOLTA</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_subindo - 0.35, 0.35) * (1 - prog(t, c.v_decide - 0.6, 0.2))} size={52}>PASSOU DA HORA, <R>CONTINUOU</R></TituloFolha>
      <TituloFolha p={prog(t, c.v_decide - 0.35, 0.35) * (1 - prog(t, c.a_captacao - 0.7, 0.2))} size={52}>DECIDE-SE <G>ANTES DE SUBIR</G></TituloFolha>
      <SeloPlanta texto="EVEREST · 10 E 11 DE MAIO DE 1996" p={prog(t, c.t_seis - 0.2, 0.4) * (1 - prog(t, c.v_decide - 0.4, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · o prazo da captação ------------------------------------------------ */
const X0 = 170;
const X1 = 830;
const YB = 330;
export const Prazo: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_captacao - 0.15;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const base = prog(t, ini, 0.8, ease.out);
  const anda = prog(t, c.a_proposta - 0.3, c.a_sessenta - c.a_proposta + 0.3, ease.inOut);
  const marco = prog(t, c.a_sessenta - 0.2, 0.4);
  const rev = prog(t, c.a_revisam - 0.2, 0.5);
  const esc = prog(t, c.a_escrito - 0.3, 0.5);
  const fim = prog(t, c.d_antes - 0.6, 0.4);
  const depois = prog(t, c.d_depois - 0.2, 0.4);
  const x = X0 + (X1 - X0) * anda;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_sessenta, s: 1.04, x: -20, e: ease.inOut }, { t: c.d_antes - 0.4, s: 1.0, x: 0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g opacity={1 - fim}>
            <Contorno {...TELA} p={base} tom="linha" />
            <Rot x={130} y={120} anchor="start" texto="CAPTAÇÃO · PRAZO ILUSTRATIVO" p={base} cor={C.text} size={28} />
            <line x1={X0} y1={YB} x2={X0 + (X1 - X0) * base} y2={YB} stroke={LINHA} strokeWidth={TRACO} />
            {Array.from({ length: 13 }, (_, i) => <line key={i} x1={X0 + (i * (X1 - X0)) / 12} y1={YB - (i % 6 ? 12 : 24)} x2={X0 + (i * (X1 - X0)) / 12} y2={YB + (i % 6 ? 12 : 24)} stroke={LINHA} strokeWidth={TRACO * 0.7} opacity={base} />)}
            <line x1={X0} y1={YB} x2={x} y2={YB} stroke={A.hex} strokeWidth={TRACO + 5} />
            <circle cx={x} cy={YB} r={14} fill={A.hex} opacity={base} />
            <Rot x={X0} y={YB - 48} texto="DIA 0" p={base} cor={C.text} size={32} />
            <Rot x={X1} y={YB - 48} texto="DIA 60" p={marco} cor={A.hex} size={38} />
            <Cota x1={X0} x2={X1} y={YB + 76} texto="SEM PROPOSTA ATÉ AQUI" p={prog(t, c.a_proposta - 0.1, 0.5)} cor={C.text} />
            {/* os dois passos seguintes, ainda vazios */}
            {[470, 630].map((y) => <rect key={y} x={220} y={y} width={640} height={104} rx={12} fill="none" stroke={C.muted} strokeWidth={2} strokeDasharray="10 10" opacity={0.55 * base} />)}
            <g opacity={fade(rev)}>
              <path d={`M ${X1} ${YB + 24} V 520 H 860`} fill="none" stroke={A.hex} strokeWidth={TRACO} />
              <rect x={220} y={470} width={640} height={104} rx={12} fill={aa(0.12)} stroke={A.hex} strokeWidth={TRACO} />
              <text x={540} y={535} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={34}>REVISAM O PREÇO JUNTOS</text>
            </g>
            <g opacity={fade(esc)}>
              <rect x={220} y={630} width={640} height={104} rx={12} fill="rgba(7,8,10,0.85)" stroke={LINHA} strokeWidth={TRACO} />
              <text x={290} y={695} fill={A.hex} fontFamily={M} fontWeight={700} fontSize={36}>✓</text>
              <text x={350} y={695} fill={C.text} fontFamily={M} fontWeight={700} fontSize={34}>COMBINADO ESCRITO</text>
            </g>
          </g>
          {/* antes × depois */}
          <g opacity={fim}>
            <Contorno x={130} y={150} w={820} h={250} p={fim} tom="accent" />
            <Rot x={540} y={240} texto="DECIDIDO ANTES" p={fim} cor={C.text} size={34} />
            <text x={540} y={340} textAnchor="middle" fill={A.hex} fontFamily={F.sans} fontWeight={800} fontSize={84} opacity={prog(t, c.d_combinado - 0.15, 0.35)}>COMBINADO</text>
            <g opacity={depois}>
              <Contorno x={130} y={460} w={820} h={250} p={depois} tom="linha" />
              <Rot x={540} y={550} texto="DECIDIDO DEPOIS" p={depois} cor={C.text} size={34} />
              <text x={540} y={650} textAnchor="middle" fill={C.warn} fontFamily={F.sans} fontWeight={800} fontSize={84} opacity={prog(t, c.d_discussao - 0.15, 0.35)}>DISCUSSÃO</text>
            </g>
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.d_antes - 0.6, 0.2))} size={52}>COMBINE A DATA <G>NA CAPTAÇÃO</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_antes - 0.35, 0.35)} size={52}>A MESMA CONVERSA, <G>ANTES</G></TituloFolha>
      <SeloPlanta texto="60 DIAS É EXEMPLO: O PRAZO É DE VOCÊS" p={prog(t, c.a_sessenta - 0.1, 0.4) * (1 - prog(t, c.d_antes - 0.6, 0.3))} />
    </div>
  );
};
