import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Contorno, LINHA, Prancha, Rota, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D1223-18 — "Primeiro de maio" (grade 23/12/2026 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a elevação do Empire State sobe andar por andar; à direita, a folhinha MAIO · 1931 e a régua dos meses
 * (contratos de aluguel em Nova York começavam em 1º de maio; perder a data = esperar até 1º de outubro). A seta da data
 * volta para a obra: planejada a partir dela; o prédio abre no dia marcado. Mergulho na folhinha → Folha 2: o cronograma
 * do cliente lido de trás para frente (data à direita; mudança, chaves, registro, assinatura, crédito em escada).
 * Fonte: History.com (abertura em 1º/5/1931; costume do 1º de maio). Cronograma e prazos ilustrativos.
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

/* ------------------------------------------------ 1 · a obra e a data ------------------------------------------------ */
const CHAO = 800;
const TORRE = [
  { x: 120, w: 340, y: 560 }, // base
  { x: 170, w: 240, y: 360 },
  { x: 215, w: 150, y: 200 },
  { x: 255, w: 70, y: 130 },
];
const MASTRO = { x: 290, y: 50 };
const FOLHA = { x: 560, y: 110, w: 400, h: 290 };
const MESES = ["MAI", "JUN", "JUL", "AGO", "SET", "OUT"];
const RX = (i: number) => 600 + i * 66;
const RY = 560;

export const Obra: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.v_cliente - 0.9, 0.8, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, FOLHA, TELA);
  const sobe = prog(t, c.h_empire - 0.2, c.h_1931 - c.h_empire + 0.6, ease.out);
  const folha = prog(t, c.h_data - 0.25, 0.5);
  const dia = prog(t, c.h_primeiro - 0.2, 0.4);
  const ano = prog(t, c.h_1931 - 0.2, 0.4);
  const regua = prog(t, c.n_contratos - 0.3, 0.7, ease.out);
  const maio = prog(t, c.n_maio - 0.2, 0.4);
  const perde = prog(t, c.n_perder - 0.1, c.n_outubro - c.n_perder + 0.2, ease.linear);
  const out = prog(t, c.n_outubro - 0.2, 0.4);
  const inq = prog(t, c.n_inquilinos - 0.2, 0.4);
  const volta = prog(t, c.o_planejada - 0.2, 0.9, ease.inOut);
  const abriu = prog(t, c.o_abriu - 0.2, 0.5);
  const marcado = prog(t, c.o_marcado - 0.2, 0.4);
  const topo = CHAO - sobe * (CHAO - MASTRO.y);
  const corT = abriu > 0.5 ? A.hex : LINHA;
  const vermelho = out * (1 - prog(t, c.o_planejada - 0.3, 0.5));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[
        { t: 0, s: 1.06, y: -60, x: 120 },
        { t: c.h_data, s: 1.0, y: 0, x: 0, e: ease.inOut },
        { t: c.n_contratos, s: 1.05, y: -40, x: -110, e: ease.inOut },
        { t: c.o_planejada, s: 1.0, y: 0, x: 0, e: ease.inOut },
        { t: c.o_abriu, s: 1.05, y: -30, x: 100, e: ease.inOut },
        { t: c.v_cliente - 0.9, s: 1.0, y: 0, x: 0, e: ease.inOut },
      ]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <defs>
                <clipPath id="d1223-18-sobe"><rect x={0} y={topo} width={1080} height={CHAO - topo + 4} /></clipPath>
              </defs>
              <line x1={40} y1={CHAO} x2={520} y2={CHAO} stroke={LINHA} strokeWidth={TRACO} />
              <g clipPath="url(#d1223-18-sobe)" stroke={corT} strokeWidth={TRACO} fill="none" strokeLinejoin="round">
                {TORRE.map((b, i) => {
                  const base = i === 0 ? CHAO : TORRE[i - 1].y;
                  const andares = Math.max(2, Math.round((base - b.y) / 34));
                  return (
                    <g key={i}>
                      <rect x={b.x} y={b.y} width={b.w} height={base - b.y} fill={aa(0.07 * abriu)} />
                      {Array.from({ length: andares - 1 }).map((_, k) => {
                        const y = b.y + ((base - b.y) / andares) * (k + 1);
                        return <line key={k} x1={b.x + 12} y1={y} x2={b.x + b.w - 12} y2={y} strokeWidth={TRACO * 0.5} opacity={0.6} />;
                      })}
                    </g>
                  );
                })}
                <line x1={MASTRO.x} y1={TORRE[3].y} x2={MASTRO.x} y2={MASTRO.y} strokeWidth={TRACO * 1.2} />
              </g>
              {brilho(abriu, TORRE[0].x, TORRE[0].y, TORRE[0].w, CHAO - TORRE[0].y)}
              <Rot x={290} y={CHAO + 46} texto="NOVA YORK · 1931" p={prog(t, c.n_york - 0.2, 0.4)} />
              {/* a régua dos meses */}
              <g opacity={fade(regua)}>
                <line x1={RX(0)} y1={RY} x2={RX(5)} y2={RY} stroke={LINHA} strokeWidth={TRACO} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - regua} />
                {MESES.map((ms, i) => {
                  const cor = i === 0 && maio > 0.5 ? A.hex : i === 5 && vermelho > 0.5 ? C.warn : C.muted;
                  return (
                    <g key={ms}>
                      <line x1={RX(i)} y1={RY - 14} x2={RX(i)} y2={RY + 14} stroke={cor === C.muted ? LINHA : cor} strokeWidth={TRACO} />
                      <text x={RX(i)} y={RY + 50} textAnchor="middle" fill={cor} fontFamily={M} fontWeight={700} fontSize={24}>{ms}</text>
                    </g>
                  );
                })}
              </g>
              <Rot x={RX(0) - 20} y={RY - 40} anchor="start" texto="CONTRATOS DE ALUGUEL" p={regua} cor={C.text} />
              {brilho(maio * (1 - perde), RX(0) - 30, RY - 22, 60, 44)}
              {perde > 0.001 ? <Rota id="d1223-18-perde" d={`M${RX(0)} ${RY + 80} L${RX(5)} ${RY + 80}`} p={perde} tom="warn" /> : null}
              <Rot x={RX(5)} y={RY + 124} anchor="end" texto="PRÓXIMA RODADA" p={vermelho} cor={C.warn} />
              <Rot x={RX(5)} y={RY + 160} anchor="end" texto="DE INQUILINOS" p={inq * vermelho} cor={C.warn} />
              {/* a data volta para a obra */}
              {volta > 0.001 ? <Rota id="d1223-18-volta" d={`M${FOLHA.x + 40} ${FOLHA.y + FOLHA.h - 40} C ${FOLHA.x - 40} ${FOLHA.y + FOLHA.h + 60}, 520 480, ${TORRE[0].x + TORRE[0].w + 10} 620`} p={volta} tom="accent" /> : null}
              <g opacity={fade(marcado)}>
                <rect x={130} y={CHAO - 130} width={320} height={64} rx={32} fill={aa(0.15)} stroke={A.hex} strokeWidth={TRACO} />
                <text x={290} y={CHAO - 87} textAnchor="middle" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={26} letterSpacing="0.1em">ABRIU · 01/05/31</text>
              </g>
            </g>
            {/* a folhinha de maio (alvo do mergulho) */}
            <g opacity={fade(folha)}>
              <rect x={FOLHA.x} y={FOLHA.y} width={FOLHA.w} height={FOLHA.h} rx={14} fill="rgba(7,8,10,0.8)" stroke={dia > 0.5 ? A.hex : LINHA} strokeWidth={TRACO} />
              <line x1={FOLHA.x} y1={FOLHA.y + 66} x2={FOLHA.x + FOLHA.w} y2={FOLHA.y + 66} stroke={LINHA} strokeWidth={TRACO * 0.8} />
              {[0.25, 0.75].map((k) => <circle key={k} cx={FOLHA.x + FOLHA.w * k} cy={FOLHA.y} r={9} fill="none" stroke={LINHA} strokeWidth={TRACO} />)}
              <text x={FOLHA.x + FOLHA.w / 2} y={FOLHA.y + 46} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={28} letterSpacing="0.2em">{ano > 0.5 ? "MAIO · 1931" : "MAIO"}</text>
              <text x={FOLHA.x + FOLHA.w / 2} y={FOLHA.y + 220} textAnchor="middle" fill={dia > 0.5 ? A.hex : C.text} fontFamily={M} fontWeight={700} fontSize={140} opacity={fade(dia)}>01</text>
            </g>
            {brilho(dia * (1 - mg), FOLHA.x, FOLHA.y, FOLHA.w, FOLHA.h)}
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, 0, 0.4) * (1 - prog(t, c.n_york - 0.45, 0.2))} size={52}>UMA DATA QUE <G>NÃO PODIA PASSAR</G></TituloFolha>
      <TituloFolha p={prog(t, c.n_york - 0.25, 0.35) * (1 - prog(t, c.n_perder - 0.45, 0.2))} size={56}>ALUGUEL: <G>1º DE MAIO</G></TituloFolha>
      <TituloFolha p={prog(t, c.n_perder - 0.25, 0.35) * (1 - prog(t, c.o_planejada - 0.45, 0.2))} size={56}>PERDEU? <span style={{ color: C.warn }}>OUTUBRO</span></TituloFolha>
      <TituloFolha p={prog(t, c.o_planejada - 0.25, 0.35) * (1 - prog(t, c.v_cliente - 0.6, 0.25))} size={52}>A OBRA <G>PARTIU DA DATA</G></TituloFolha>
      <SeloPlanta texto="HISTÓRIA REAL · DESENHO ILUSTRATIVO" p={prog(t, 0.4, 0.4) * (1 - prog(t, c.n_contratos - 0.5, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · o cronograma do cliente ------------------------------------------------ */
const DATA_X = 920;
const ETAPAS = [
  { nome: "MUDANÇA", cue: "a_mudanca", prazo: "D-5" },
  { nome: "CHAVES", cue: "a_chaves", prazo: "D-10" },
  { nome: "REGISTRO", cue: "a_registro", prazo: "D-20" },
  { nome: "ASSINATURA", cue: "a_assinatura", prazo: "D-30" },
  { nome: "CRÉDITO", cue: "a_aprovacao", prazo: "D-45" },
];
const BW = 170;
const BY = (i: number) => 420 + i * 78;
const MOTIVOS = [
  { txt: "FIM DO ALUGUEL", cue: "a_aluguel" },
  { txt: "COMEÇO DAS AULAS", cue: "a_aulas" },
  { txt: "CHEGADA DE UM FILHO", cue: "a_filho" },
];

export const Cronograma: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_cliente - 0.15;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const card = prog(t, ini + 0.1, 0.5);
  const seu = prog(t, c.v_maio - 0.25, 0.4);
  const pergunta = prog(t, c.a_pergunte - 0.2, 0.4);
  const tras = prog(t, c.a_tras - 0.2, 0.9, ease.inOut);
  const dataV = prog(t, c.d_data - 0.2, 0.4);
  const etapa = prog(t, c.d_etapa - 0.2, 0.4);
  const prazo = prog(t, c.d_prazo - 0.25, 0.5);
  const linhaData = prog(t, c.a_tras - 0.3, 0.6, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_aluguel, s: 1.05, y: 60, e: ease.inOut }, { t: c.a_tras, s: 1.0, y: -20, e: ease.inOut }, { t: c.a_registro, s: 1.04, y: -60, x: 30, e: ease.inOut }, { t: c.d_data, s: 1.0, y: 0, x: 0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={prog(t, ini, 0.6, ease.out)} tom={dataV > 0.5 ? "accent" : "linha"} />
          {/* o cartão do cliente */}
          <g opacity={fade(card)}>
            <rect x={140} y={110} width={800} height={250} rx={14} fill="rgba(7,8,10,0.8)" stroke={seu > 0.5 ? A.hex : LINHA} strokeWidth={TRACO} />
            <text x={160} y={162} fill={C.text} fontFamily={M} fontWeight={700} fontSize={28} letterSpacing="0.12em">A DATA DO CLIENTE</text>
            <text x={810} y={240} textAnchor="middle" fill={seu > 0.5 ? A.hex : C.muted} fontFamily={M} fontWeight={700} fontSize={84} opacity={fade(seu)}>01/05</text>
            <text x={810} y={292} textAnchor="middle" fill={pergunta > 0.5 ? C.text : C.muted} fontFamily={M} fontWeight={700} fontSize={24} letterSpacing="0.1em" opacity={fade(seu)}>{pergunta > 0.5 ? "PERGUNTE" : "DATA FIXA"}</text>
          </g>
          {MOTIVOS.map((mt, i) => {
            const k = prog(t, c[mt.cue] - 0.25, 0.4);
            const ac = k * (1 - prog(t, (i < 2 ? c[MOTIVOS[i + 1].cue] : c.a_pergunte) - 0.3, 0.4));
            return (
              <g key={mt.txt} opacity={fade(k)}>
                <circle cx={175} cy={212 + i * 50} r={8} fill={ac > 0.5 ? A.hex : C.muted} />
                <text x={198} y={221 + i * 50} fill={ac > 0.5 ? A.hex : C.text} fontFamily={M} fontWeight={700} fontSize={26}>{mt.txt}</text>
              </g>
            );
          })}
          {brilho(seu * (1 - prog(t, c.a_aluguel - 0.3, 0.4)), 690, 175, 240, 90)}
          {/* a linha da data e a escada de trás para frente */}
          <line x1={DATA_X} y1={380} x2={DATA_X} y2={BY(4) + 70} stroke={dataV > 0.5 ? A.hex : LINHA} strokeWidth={TRACO * 1.4} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - linhaData} />
          {brilho(dataV * (1 - prog(t, c.d_etapa - 0.2, 0.4)), DATA_X - 8, 380, 16, BY(4) + 70 - 380)}
          {tras > 0.001 ? <Rota id="d1223-18-tras" d={`M${DATA_X - 20} 396 L${DATA_X - 5 * BW + 20} 396`} p={tras} tom="accent" /> : null}
          {tras > 0.95 ? <path d={`M${DATA_X - 5 * BW + 36} 384 L${DATA_X - 5 * BW + 20} 396 L${DATA_X - 5 * BW + 36} 408`} fill="none" stroke={A.hex} strokeWidth={TRACO} strokeLinecap="round" /> : null}
          {ETAPAS.map((e, i) => {
            const x = DATA_X - (i + 1) * BW;
            const k = prog(t, c[e.cue] - 0.25, 0.5, ease.out);
            const prox = i < 4 ? c[ETAPAS[i + 1].cue] : c.d_data;
            const ac = Math.max(k * (1 - prog(t, prox - 0.3, 0.4)), etapa);
            return (
              <g key={e.nome} opacity={fade(k)}>
                <rect x={x + 4} y={BY(i)} width={BW - 8} height={56} rx={8} fill={aa(0.1 * ac)} stroke={ac > 0.5 ? A.hex : LINHA} strokeWidth={TRACO} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
                <text x={x + BW / 2} y={BY(i) + 37} textAnchor="middle" fill={ac > 0.5 ? A.hex : C.text} fontFamily={M} fontWeight={700} fontSize={24}>{e.nome}</text>
                <g opacity={fade(prazo)}>
                  <line x1={x + BW - 4} y1={BY(i) + 56} x2={x + BW - 4} y2={BY(i) + 70} stroke={LINHA} strokeWidth={TRACO * 0.6} />
                  <text x={x + BW + 6} y={BY(i) + 70} textAnchor="start" fill={C.muted} fontFamily={M} fontWeight={700} fontSize={24}>{e.prazo}</text>
                </g>
              </g>
            );
          })}
          <Rot x={DATA_X} y={BY(4) + 110} anchor="end" texto="PRAZOS ILUSTRATIVOS" p={prazo} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.a_pergunte - 0.45, 0.2))} size={50}>SEU CLIENTE TAMBÉM <G>TEM UMA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_pergunte - 0.25, 0.35) * (1 - prog(t, c.a_tras - 0.45, 0.2))} size={56}>PERGUNTE <G>A DATA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_tras - 0.25, 0.35) * (1 - prog(t, c.d_data - 0.45, 0.2))} size={56}>DE TRÁS <G>PARA FRENTE</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_data - 0.25, 0.35)} size={50}>CADA ETAPA <G>GANHA UM PRAZO</G></TituloFolha>
      <SeloPlanta texto="CRONOGRAMA ILUSTRATIVO" p={prog(t, ini + 0.3, 0.4) * (1 - prog(t, c.a_aluguel - 0.4, 0.3))} />
    </div>
  );
};
