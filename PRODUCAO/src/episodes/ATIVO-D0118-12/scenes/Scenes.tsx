import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0118-12 — "E se desse para devolver o imóvel?" (grade 18/01/2027 · 12h · E SE…? · Planta técnica v2).
 * Folha 1: a planta com o carimbo DEVOLVER. Folha 2: o papel do motivo. Folha 3: as três chamadas e o NÃO TESTADO (mergulho).
 * Folha 4: os três testes de morador. Folha 5: o teste vem antes. Hipótese autoral; planta ilustrativa.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 34, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.03em" opacity={fade(p)}>{texto}</text>
);
/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;
const Ok: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${p})`}><circle r={30} fill={A.hex} /><path d="M-13 1 l9 10 l18 -22" fill="none" stroke="#01290B" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
/** Apartamento (origem no centro, 800 × 560): quarto e banheiro em cima, sala e cozinha embaixo. */
export const Apto: React.FC<{ p?: number; nomes?: boolean; cor?: string }> = ({ p = 1, nomes = true, cor = C.text }) => <g><Tr d="M-400 -280 H400 V280 H-400 Z" p={p} w={13} cor={cor} /><Tr d="M-400 0 H-250 M-150 0 H60 M60 -280 V-120 M60 -30 V0 H400" p={p} w={10} cor={cor} /><Tr d="M60 0 V70 M60 170 V280" p={p} w={10} cor={cor} />{nomes ? <><Rot x={-170} y={-216} texto="QUARTO" p={p} cor={C.text} size={36} /><Rot x={230} y={-216} texto="BANHEIRO" p={p} cor={C.text} size={36} /><Rot x={-170} y={64} texto="SALA" p={p} cor={C.text} size={36} /><Rot x={230} y={64} texto="COZINHA" p={p} cor={C.text} size={36} /></> : null}</g>;
/** Chamada: ponto pulsante + duas linhas de texto. */
const Cham: React.FC<{ x: number; y: number; a: string; b: string; p: number; cor: string; t: number }> = ({ x, y, a, b, p, cor, t }) => p < 0.01 ? null : <g opacity={p}><circle cx={x} cy={y} r={20 + 4 * Math.sin(t * 6)} fill={cor} /><circle cx={x} cy={y} r={34} fill="none" stroke={cor} strokeWidth={6} /><Tt x={x} y={y + 84} s={44} cor={cor}>{a}</Tt><Tt x={x} y={y + 130} s={44} cor={cor}>{b}</Tt></g>;
const CARD = { x: 610, y: 170, w: 330, h: 270 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

/* ------------------------------------------------ 1 · devolver ------------------------------------------------ */
export const Devolve: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.t_papel - 1.35;
  if (t > fim + 0.4) return null;
  const q = prog(t, c.h_devolver - 0.15, 0.2, ease.out), d = prog(t, c.h_sete - 0.2, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.0 }, { t: c.h_devolver, s: 1.05, e: ease.inOut }, { t: c.h_sete + 0.2, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform="translate(540 400)"><Apto /></g>
          {q > 0.01 ? <g transform={`translate(540 400) rotate(-7) scale(${1.5 - 0.5 * q})`} opacity={q}><rect x={-330} y={-92} width={660} height={184} rx={20} fill={ESC} stroke={C.warn} strokeWidth={15} /><Tt x={0} y={42} s={118} cor={C.warn}>DEVOLVER</Tt></g> : null}
          <Rot x={540} y={756} texto="PRAZO: 7 DIAS" p={d} cor={C.text} size={50} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, fim, 0.2))} size={58}>E SE DESSE PARA <G>DEVOLVER</G>?</TituloFolha>
      <SeloPlanta texto="PLANTA ILUSTRATIVA" p={prog(t, 0.2, 0.4) * (1 - prog(t, fim, 0.2))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · o papel ------------------------------------------------ */
export const Papel: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.t_papel - 1.1, fim = c.p_chuveiro - 0.65;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const m = prog(t, c.t_motivo - 0.2, 0.3), tam = prog(t, c.p_tamanho - 0.3, 0.3), r = prog(t, c.p_tamanho + 0.3, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.t_motivo, s: 1.03, e: ease.inOut }, { t: c.p_tamanho, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <rect x={190} y={70} width={700} height={690} rx={24} fill={ESC} stroke={C.text} strokeWidth={12} />
          <Tt x={540} y={168} s={62}>DEVOLUÇÃO</Tt>
          <path d="M250 210 H830" stroke={C.muted} strokeWidth={8} />
          <Tt x={540} y={318} s={74} cor={A.hex} o={m}>Qual o motivo?</Tt>
          {[430, 540, 650].map((y, i) => <g key={y}><rect x={250} y={y - 34} width={64} height={64} rx={12} fill="none" stroke={i === 0 && tam > 0.5 ? C.warn : C.muted} strokeWidth={9} />{i === 0 && tam > 0.5 ? null : <path d={`M350 ${y} H${i === 1 ? 760 : 700}`} stroke={C.muted} strokeWidth={9} strokeDasharray="20 18" strokeLinecap="round" />}</g>)}
          <Tt x={600} y={450} s={58} o={tam}>tamanho da sala</Tt>
          <Tr d="M350 434 H848" p={r} cor={C.warn} w={14} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>O <G>MOTIVO</G> NO PAPEL</TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 3 · as chamadas ------------------------------------------------ */
export const Motivos: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.p_chuveiro - 0.45;
  const mg = prog(t, c.a_teste - 1.55, 0.7, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), nt = prog(t, c.v_testou - 0.2, 0.22, ease.out);
  const P = (at: number) => prog(t, at - 0.2, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.p_quarto, s: 1.03, e: ease.inOut }, { t: c.p_tomada, s: 1.0, e: ease.inOut }, { t: c.v_testou, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}><g transform="translate(540 410) scale(1.06)">
          <Apto />
          <Cham x={230} y={-170} a="CHUVEIRO" b="FRACO" p={P(c.p_chuveiro)} cor={C.warn} t={t} />
          <g opacity={m.outros}><Cham x={-170} y={-170} a="SEM SINAL" b="DE CELULAR" p={P(c.p_quarto)} cor={C.warn} t={t + 1} /><Cham x={230} y={116} a="FALTA" b="TOMADA" p={P(c.p_tomada)} cor={C.warn} t={t + 2} />
            {nt > 0.01 ? <g transform={`translate(0 0) rotate(-6) scale(${1.4 - 0.4 * nt})`} opacity={nt}><rect x={-370} y={-78} width={740} height={156} rx={20} fill={ESC} stroke={A.hex} strokeWidth={13} /><Tt x={0} y={34} s={94} cor={A.hex}>NÃO TESTADO</Tt></g> : null}</g>
        </g></g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.v_escondido - 0.8, 0.2))} size={58}>SERIA <G>UM DETALHE</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_escondido - 0.55, 0.3) * (1 - prog(t, c.a_teste - 1.55, 0.2))} size={56}>NÃO ESTAVA <G>ESCONDIDO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 4 · os três testes ------------------------------------------------ */
export const Testes: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_teste - 1.0, fim = c.d_loja - 1.05;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const L: [string, string, number][] = [["CHUVEIRO", "abra", c.a_abra], ["QUARTO", "faça uma ligação", c.a_ligacao], ["GELADEIRA", "procure a tomada", c.a_procure]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_abra, s: 1.03, e: ease.inOut }, { t: c.a_procure, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>{L.map(([a, k, at], i) => { const q = prog(t, at - 0.15, 0.22); return <g key={a} transform={`translate(540 ${176 + i * 236})`}><rect x={-420} y={-100} width={840} height={200} rx={24} fill={q > 0.5 ? aa(0.18) : ESC} stroke={q > 0.5 ? A.hex : C.muted} strokeWidth={11} /><Rot x={-60} y={-28} texto={a} p={1} cor={q > 0.5 ? C.text : C.muted} size={46} /><Tt x={-60} y={52} s={66} cor={A.hex} o={q}>{k}</Tt><Ok x={348} y={0} p={1.5 * q} /></g>; })}</Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>TESTE COMO <G>QUEM JÁ MORA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 5 · antes ------------------------------------------------ */
export const Antes: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.d_loja - 0.8;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const n = prog(t, c.d_loja - 0.2, 0.25), k = prog(t, c.d_antes - 0.3, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - prog(t, c.cta_quer - 0.2, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.d_antes, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform="translate(540 250)"><rect x={-420} y={-130} width={840} height={260} rx={24} fill={ESC} stroke={C.warn} strokeWidth={11} opacity={0.4 + 0.6 * n} /><Rot x={0} y={-50} texto="VOLTAR PARA A LOJA" p={1} cor={C.text} size={46} /><Tt x={0} y={78} s={120} cor={C.warn} o={n}>NÃO DÁ</Tt></g>
          <Tr d="M190 590 H890" p={prog(t, ini + 0.2, 0.6)} w={12} cor={C.muted} />
          {([[300, "TESTE", k > 0.5 ? A.hex : C.muted], [780, "COMPRA", C.text]] as [number, string, string][]).map(([x, a, cor]) => <g key={a}><circle cx={x} cy={590} r={34} fill={cor} /><Tt x={x} y={706} s={66} cor={cor}>{a}</Tt></g>)}
          <Ok x={300} y={590} p={1.5 * k} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3)} size={58}>O TESTE <G>VEM ANTES</G></TituloFolha>
    </div>
  );
};
