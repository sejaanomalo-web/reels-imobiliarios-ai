import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0117-15 — "O cartão antes do dinheiro" (grade 17/01/2027 · 15h · FORA DA BOLHA · Planta técnica v2).
 * Folha 1: o caixa com as saídas numeradas. Folha 2: a ordem antiga e o cartão esquecido. Folha 3: a troca (mergulho).
 * Folha 4: endereço × confirmação. Folha 5: opinião × folheto. Folha 6: peça antes, entregue depois.
 * Fontes: Quality and Innovation e UX Movement. Caixa e conversa ilustrativos; nem todo caixa usa essa ordem.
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
const CART: React.FC<{ cor?: string }> = ({ cor = A.hex }) => <g strokeLinejoin="round"><rect x={-74} y={-46} width={148} height={92} rx={14} fill={ESC} stroke={cor} strokeWidth={9} /><path d="M-74 -14 H74" stroke={cor} strokeWidth={12} /></g>;
const NOTA: React.FC<{ cor?: string }> = ({ cor = C.text }) => <g><rect x={-86} y={-46} width={172} height={92} rx={8} fill={ESC} stroke={cor} strokeWidth={9} /><circle r={24} fill="none" stroke={cor} strokeWidth={8} /></g>;
/** Caixa eletrônico em elevação (origem no centro, 560 × 640): saída do cartão à direita e do dinheiro embaixo. */
export const CaixaEl: React.FC<{ cartao: number; nota: number; corC?: string; num?: boolean }> = ({ cartao, nota, corC = A.hex, num = true }) => <g strokeLinejoin="round"><rect x={-280} y={-330} width={560} height={660} rx={26} fill="none" stroke={C.text} strokeWidth={12} /><rect x={-226} y={-276} width={270} height={210} rx={14} fill="#1C2A40" stroke={C.text} strokeWidth={9} />{[0, 1, 2].flatMap((l) => [0, 1, 2].map((q) => <rect key={`${l}${q}`} x={-226 + q * 62} y={-24 + l * 50} width={46} height={34} rx={6} fill="none" stroke={C.muted} strokeWidth={6} />))}<rect x={86} y={-180} width={150} height={24} rx={8} fill={C.text} /><rect x={-150} y={186} width={300} height={28} rx={8} fill={C.text} /><g transform={`translate(161 ${-168 + 66 * cartao})`} opacity={fade(cartao)}><CART cor={corC} /></g><g transform={`translate(0 ${200 + 62 * nota})`} opacity={fade(nota)}><NOTA /></g>{num ? <><Tt x={161} y={-200} s={62} cor={corC} o={cartao}>1º</Tt><Tt x={-205} y={226} s={62} o={nota}>2º</Tt></> : null}</g>;
/** Duas etapas em coluna que trocam de lugar; `k` 0→1. A primeira posição é a de cima. */
const Etapas: React.FC<{ a: string; b: string; k: number; corA?: string; corB?: string; o?: number; size?: number }> = ({ a, b, k, corA = C.text, corB = C.text, o = 1, size = 74 }) => <g opacity={o}>{[0, 1].map((i) => <g key={i}><Tt x={150} y={296 + i * 300} s={90} cor={C.muted}>{`${i + 1}º`}</Tt></g>)}<Tr d="M590 376 V456 M560 428 L590 460 L620 428" p={1} w={9} cor={C.muted} />{([[a, corA, k, 1], [b, corB, 1 - k, -1]] as [string, string, number, number][]).map(([x, cor, q, l], i) => <g key={i} transform={`translate(${590 + l * 120 * Math.sin(Math.PI * k)} ${266 + 300 * q})`}><rect x={-350} y={-100} width={700} height={200} rx={22} fill={ESC} stroke={cor} strokeWidth={11} /><Tt x={0} y={size * 0.36} s={size} cor={cor}>{x}</Tt></g>)}</g>;
const CARD = { x: 240, y: 166, w: 700, h: 200 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

/* ------------------------------------------------ 1 · o caixa ------------------------------------------------ */
export const Maquina: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.t_dinheiro - 1.35;
  if (t > fim + 0.4) return null;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.0 }, { t: c.h_cartao, s: 1.05, e: ease.inOut }, { t: c.h_dinheiro + 0.2, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform="translate(540 430)"><CaixaEl cartao={prog(t, c.h_cartao - 0.15, 0.35)} nota={prog(t, c.h_dinheiro - 0.1, 0.35)} /></g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, fim, 0.2))} size={58}>REPARE NA <G>ORDEM</G></TituloFolha>
      <SeloPlanta texto="CAIXA ILUSTRATIVO" p={prog(t, 0.2, 0.4) * (1 - prog(t, fim, 0.2))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · ao contrário ------------------------------------------------ */
export const Esquece: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.t_dinheiro - 1.1, fim = c.p_conseguiu - 1.1;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const nota = prog(t, c.t_dinheiro - 0.15, 0.35), pega = prog(t, c.t_notas - 0.3, 0.3), vai = prog(t, c.t_notas + 0.35, 1.0, ease.inOut), fica = prog(t, c.t_cartao - 0.2, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.t_notas, s: 1.03, e: ease.inOut }, { t: c.t_cartao, s: 1.06, x: 30, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform="translate(330 420) scale(0.86)"><CaixaEl cartao={0} nota={nota * (1 - pega)} num={false} /><g transform="translate(161 -112)" opacity={0.35 + 0.65 * fica}><CART cor={fica > 0.5 ? C.warn : C.muted} />{fica > 0.01 ? <circle r={104 + 6 * Math.sin(t * 6)} fill="none" stroke={C.warn} strokeWidth={9} opacity={fica} /> : null}</g></g>
          {/* a pessoa pega as notas e vai embora */}
          <g transform={`translate(${760 + 330 * vai} 700)`} opacity={1 - prog(t, c.t_notas + 1.0, 0.3)}><g fill={ESC} stroke={C.text} strokeWidth={10} strokeLinejoin="round"><path d="M-92 0 Q-92 -210 0 -216 Q92 -210 92 0 Z" /><circle cx={0} cy={-296} r={66} /></g><g transform="translate(-20 -96) scale(0.8)" opacity={pega}><NOTA cor={A.hex} /></g></g>
          <Rot x={790} y={250} texto="ESQUECIDO" p={fica} cor={C.warn} size={58} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>ANTES, ERA O <G>CONTRÁRIO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 3 · a troca ------------------------------------------------ */
export const Troca: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.p_conseguiu - 0.85;
  const mg = prog(t, c.a_endereco - 1.95, 0.7, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), k = prog(t, c.p_ordem - 0.45, 0.6, ease.inOut), at = prog(t, c.p_conseguiu + 0.1, 0.9), prim = prog(t, c.v_primeiro - 0.2, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.p_ordem, s: 1.03, e: ease.inOut }, { t: c.v_atento, s: 1.0, e: ease.inOut }, { t: c.v_primeiro, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <Etapas a="DINHEIRO" b="CARTÃO" k={k} corA={C.text} corB={k > 0.5 ? A.hex : C.warn} />
          <g opacity={m.outros}><Rot x={330} y={742} texto="ATENÇÃO" p={prog(t, ini + 0.2, 0.3)} cor={C.text} size={46} /><rect x={470} y={704} width={470} height={46} rx={14} fill="none" stroke={C.muted} strokeWidth={8} /><rect x={478} y={712} width={454 * (1 - 0.78 * at)} height={30} rx={8} fill={at > 0.5 ? C.warn : A.hex} />
            {prim > 0.01 ? <rect x={224} y={150} width={732} height={232} rx={32} fill="none" stroke={A.hex} strokeWidth={9} strokeDasharray="26 18" opacity={prim} /> : null}</g></g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.p_ordem - 0.6, 0.2))} size={56}>QUEM CONSEGUIU <G>VAI EMBORA</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_ordem - 0.35, 0.3) * (1 - prog(t, c.a_endereco - 1.95, 0.2))} size={58}>SÓ MUDOU <G>A ORDEM</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 4 · endereço × confirmação ------------------------------------------------ */
export const Conversa: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_endereco - 1.4, fim = c.a_visita - 0.8;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const some = prog(t, c.a_some - 0.2, 0.25), k = prog(t, c.a_inverta - 0.15, 0.6, ease.inOut), ok = prog(t, c.a_confirma - 0.2, 0.25), vai = prog(t, c.a_confirma + 0.65, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_some, s: 1.03, e: ease.inOut }, { t: c.a_inverta, s: 1.0, e: ease.inOut }, { t: c.a_confirma, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Etapas a="ENDEREÇO" b={k > 0.5 ? "SÁBADO ÀS 10?" : some > 0.5 ? "SUMIU" : "CONFIRMA?"} k={k} corA={vai > 0.5 ? A.hex : C.text} corB={k > 0.5 ? A.hex : some > 0.5 ? C.warn : C.muted} />
          <Ok x={940} y={172} p={1.4 * ok} /><Ok x={940} y={472} p={1.4 * vai} />
          <Rot x={560} y={750} texto={k > 0.5 ? "CONFIRMOU, ENVIA" : "ENTREGOU ANTES"} p={k > 0.5 ? ok : prog(t, ini + 0.4, 0.3)} cor={k > 0.5 ? A.hex : some > 0.5 ? C.warn : C.text} size={50} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_inverta - 0.3, 0.2))} size={58}>NO <G>ATENDIMENTO</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_inverta - 0.05, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>INVERTA <G>A ORDEM</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 5 · na visita ------------------------------------------------ */
export const Visita: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_visita - 0.55, fim = c.d_esconde - 0.75;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const a = prog(t, c.a_achou - 0.25, 0.25), f = prog(t, c.a_folheto - 0.25, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_achou, s: 1.03, e: ease.inOut }, { t: c.a_folheto, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><Etapas a="O QUE ACHOU?" b="FOLHETO" k={0} corA={a > 0.5 ? A.hex : C.muted} corB={f > 0.5 ? A.hex : C.muted} /><Ok x={940} y={172} p={1.4 * a} /><Ok x={940} y={472} p={1.4 * f} /></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>E NO FIM <G>DA VISITA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 6 · a sua parte ------------------------------------------------ */
export const Parte: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.d_esconde - 0.5;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const L: [string, string, number, string][] = [["ESCONDER", "NÃO", prog(t, c.d_esconde - 0.2, 0.25), C.warn], ["PEDIR A SUA PARTE", "ANTES", prog(t, c.d_parte - 0.3, 0.25), A.hex]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - prog(t, c.cta_quer - 0.2, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.d_parte, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>{L.map(([a, k, q, cor], i) => <g key={k} transform={`translate(540 ${260 + i * 350})`}><rect x={-430} y={-140} width={860} height={280} rx={24} fill={q > 0.5 && i ? aa(0.2) : ESC} stroke={q > 0.5 ? cor : C.muted} strokeWidth={11} /><Rot x={0} y={-56} texto={a} p={1} cor={C.text} size={50} /><Tt x={0} y={82} s={128} cor={cor} o={q}>{k}</Tt></g>)}</Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3)} size={58}>É SÓ UMA <G>ORDEM MELHOR</G></TituloFolha>
    </div>
  );
};
