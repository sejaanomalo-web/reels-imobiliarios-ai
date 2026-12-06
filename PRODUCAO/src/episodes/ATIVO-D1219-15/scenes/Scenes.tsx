import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A } from "../../NOV26/kit";
import {
  Chamada, Comodo, Contorno, Cota, Porta, Prancha, Rota, SeloPlanta, TituloFolha,
  clamp01, ease, mergulho, prog,
} from "../../../estilos/planta";

/**
 * ATIVO-D1219-15 — "Trinta dias depois" (grade 19/12/2026 · 15h · IDEIA QUE MUDA O JOGO · Planta técnica v2).
 * Folha 1: a casa do cliente em planta; a venda termina e a rota da mudança entra → no primeiro mês aparecem as
 * pendências (chuveiro, tomada, chave do portão) → o corretor some → o cliente lembra de quem apareceu depois da
 * assinatura (mergulho no corretor) → Folha 2: a cota de 30 dias, a mensagem "o que ficou faltando?", o eletricista e
 * o chaveiro para indicar → a próxima venda começa no fim da última. Casa e personagens ilustrativos.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const TELA = { x: 120, y: 120, w: 840, h: 640 };
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const W: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number }> = ({ x, y, texto, p, cor = C.muted, size = 26 }) => (
  <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.12em" opacity={fade(p)}>{texto}</text>
);

/* ------------------------------------------------ 1 · a casa no primeiro mês ------------------------------------------------ */
export const Casa: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_trinta - 0.8, 0.6, ease.linear);
  if (mg >= 1) return null;
  const COR = { x: 380, y: 600, w: 320, h: 100 };
  const m = mergulho(mg, COR, TELA);
  const casa = prog(t, -0.1, 0.9, ease.out);
  const venda = prog(t, c.h_venda - 0.2, 0.4) * (1 - prog(t, c.h_mudanca - 0.2, 0.3));
  const mud = prog(t, c.h_mudanca - 0.2, 0.9, ease.inOut) * (1 - prog(t, c.m_mes - 0.3, 0.4));
  const cli = prog(t, c.h_cliente - 0.2, 0.4);
  const fimMes = 1 - prog(t, c.s_ai - 0.4, 0.3);
  const ch = prog(t, c.m_chuveiro - 0.25, 0.5) * fimMes;
  const to = prog(t, c.m_tomada - 0.25, 0.5) * fimMes;
  const cv = prog(t, c.m_chave - 0.25, 0.5) * fimMes;
  const corIn = prog(t, c.s_ai - 0.2, 0.4);
  const sumiu = prog(t, c.s_sumiu - 0.25, 0.4) * (1 - prog(t, c.v_apareceu - 0.25, 0.4));
  const apareceu = prog(t, c.v_apareceu - 0.2, 0.4);
  const depois = prog(t, c.v_assinatura - 0.2, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.05, y: -8 }, { t: c.h_mudanca, s: 1.0, e: ease.out }, { t: c.m_chuveiro, s: 1.02, y: -4, e: ease.inOut }, { t: c.v_lembra, s: 1.05, y: -10, e: ease.out }]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <Contorno {...TELA} p={prog(t, -0.1, 0.9, ease.out)} />
              <Rot x={540} y={168} texto="CASA DO CLIENTE · PLANTA ILUSTRATIVA" p={prog(t, 0.2, 0.5)} size={24} />
              <Comodo x={170} y={200} w={420} h={220} p={casa} titulo="SALA" titleSize={28} acende={cli * 0.25 * (1 - prog(t, c.m_mes - 0.3, 0.4))} />
              <Comodo x={610} y={200} w={300} h={100} p={prog(t, 0.1, 0.8, ease.out)} titulo="BANHEIRO" titleSize={24} tone={ch > 0.5 ? "warn" : "linha"} />
              <Comodo x={610} y={320} w={300} h={100} p={prog(t, 0.2, 0.8, ease.out)} titulo="COZINHA" titleSize={24} />
              <Comodo x={170} y={440} w={740} h={100} p={prog(t, 0.3, 0.8, ease.out)} titulo="ENTRADA · PORTÃO" titleSize={24} tone={cv > 0.5 ? "warn" : "linha"} />
              <Porta x={540} y={540} r={56} p={casa} />
              {/* a venda termina, a mudança entra */}
              <Rot x={380} y={398} texto="VENDA: FIM" p={venda} cor={C.text} size={30} />
              <Rota id="mud" d="M540 740 L540 560 L380 370" p={mud} tom="accent" tracejado />
              <Rot x={380} y={398} texto="MUDANÇA" p={cli * (1 - prog(t, c.m_mes - 0.3, 0.4))} cor={A.hex} size={30} />
              {/* o primeiro mês: as pendências */}
              <Chamada x={760} y={250} bx={540} by={565} bw={420} texto="CHUVEIRO FRIO" p={ch} tone="warn" />
              <Chamada x={300} y={300} bx={120} by={565} bw={400} texto="TOMADA SEM LUZ" p={to} tone="warn" />
              <Chamada x={540} y={500} bx={270} by={660} bw={540} texto="CHAVE DO PORTÃO?" p={cv} tone="warn" />
              {/* o corretor sumiu */}
              <Cota x1={170} x2={540} y={735} texto="ASSINATURA" p={depois} />
              <Cota x1={540} x2={910} y={735} texto="DEPOIS" p={depois} cor={A.hex} />
              <Rot x={540} y={590} texto="SUMIU" p={sumiu} cor={C.warn} size={28} />
            </g>
            <g opacity={corIn * (1 - 0.8 * sumiu)}>
              <Comodo {...COR} p={corIn} titulo="CORRETOR" titleSize={28} tone={sumiu > 0.5 ? "warn" : apareceu > 0.5 ? "accent" : "linha"} acende={Math.max(apareceu * 0.6, mg * 0.6)} />
            </g>
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.3, 0.4) * (1 - prog(t, c.h_mudanca - 0.4, 0.2))} size={56}>A VENDA <G>TERMINA</G></TituloFolha>
      <TituloFolha p={prog(t, c.h_mudanca - 0.2, 0.35) * (1 - prog(t, c.m_mes - 0.5, 0.2))} size={56}>A MUDANÇA <G>COMEÇA</G></TituloFolha>
      <TituloFolha p={prog(t, c.m_mes - 0.3, 0.35) * (1 - prog(t, c.s_ai - 0.5, 0.2))} size={54}>NO 1º MÊS, <W>APARECE TUDO</W></TituloFolha>
      <TituloFolha p={prog(t, c.s_ai - 0.3, 0.35) * (1 - prog(t, c.v_lembra - 0.5, 0.2))} size={56}>E O CORRETOR <W>SUMIU</W></TituloFolha>
      <TituloFolha p={prog(t, c.v_lembra - 0.3, 0.35) * (1 - prog(t, c.a_trinta - 0.8, 0.2))} size={52}>LEMBRA DE QUEM <G>APARECEU</G></TituloFolha>
      <SeloPlanta texto="CASA ILUSTRATIVA" p={prog(t, 0.4, 0.4) * (1 - prog(t, c.a_trinta - 0.8, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · os 30 dias ------------------------------------------------ */
export const Trinta: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_trinta - 0.25;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const msg = prog(t, c.a_mensagem - 0.2, 0.5, ease.out);
  const falta = prog(t, c.a_faltando - 0.2, 0.5);
  const ele = prog(t, c.a_eletricista - 0.2, 0.5, ease.out);
  const chav = prog(t, c.a_chaveiro - 0.2, 0.5, ease.out);
  const prox = prog(t, c.d_proxima - 0.2, 0.5, ease.out);
  const fimU = prog(t, c.d_fim - 0.2, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.35), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_eletricista, s: 1.02, y: -6, e: ease.out }, { t: c.d_proxima, s: 1.05, y: -14, e: ease.out }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={prog(t, ini, 0.6, ease.out)} />
          <Rot x={540} y={168} texto="PÓS-VENDA · 30 DIAS" p={prog(t, ini + 0.2, 0.5)} />
          <Cota x1={170} x2={910} y={215} texto="MUDANÇA → 30 DIAS" p={prog(t, c.a_trinta - 0.1, 0.5)} cor={A.hex} />
          <Comodo x={170} y={260} w={740} h={170} p={msg} titulo="MENSAGEM" titleSize={26} acende={falta * 0.35} />
          <Rot x={540} y={390} texto="O QUE FICOU FALTANDO?" p={falta} cor={A.hex} size={32} />
          <Rota id="r1" d="M350 430 L350 460" p={ele} tom="accent" tracejado />
          <Rota id="r2" d="M730 430 L730 460" p={chav} tom="accent" tracejado />
          <Comodo x={170} y={460} w={360} h={130} p={ele} titulo="ELETRICISTA" titleSize={24} acende={ele * 0.45} />
          <Comodo x={550} y={460} w={360} h={130} p={chav} titulo="CHAVEIRO" titleSize={24} acende={chav * 0.45} />
          <Rot x={540} y={630} texto="DE CONFIANÇA · PARA INDICAR" p={prog(t, c.a_chaveiro + 0.2, 0.4) * (1 - prox)} size={22} />
          <Rota id="r3" d="M540 590 L540 620" p={prox} tom="accent" tracejado />
          <Comodo x={270} y={620} w={540} h={110} p={prox} titulo="PRÓXIMA VENDA" titleSize={28} tone="accent" acende={prox * 0.6} />
          <Rot x={540} y={790} texto="COMEÇA NO FIM DA ÚLTIMA" p={fimU} cor={A.hex} size={24} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.a_eletricista - 0.5, 0.2))} size={54}>30 DIAS DEPOIS, <G>PERGUNTE</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_eletricista - 0.3, 0.35) * (1 - prog(t, c.d_proxima - 0.5, 0.2))} size={54}>TENHA A QUEM <G>INDICAR</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_proxima - 0.3, 0.35)} size={50}>A PRÓXIMA VENDA <G>COMEÇA AQUI</G></TituloFolha>
    </div>
  );
};
