import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0207-18 — "A escada do navio" (grade 07/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: corte das eclusas do Panamá: entra na caixa, a porta fecha, a água sobe, três vezes.
 * Folha 2 (mergulho): "vamos fechar?" é uma parede; três degraus levam o cliente até lá. Desenhos ilustrativos; fontes na Parte A.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Cliente em linha (pés em 0,0; ~96 de altura). */
const Gente: React.FC<{ x: number; y: number; cor?: string; s?: number; b?: boolean }> = ({ x, y, cor = C.text, s = 1, b = false }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={11}><circle cx={0} cy={-84} r={15} fill={cor} /><path d={b ? "M0 -66 V-32 M0 -58 L-30 -84 M0 -58 L30 -84 M0 -32 L-18 0 M0 -32 L18 0" : "M0 -66 V-32 M0 -58 L-22 -36 M0 -58 L22 -36 M0 -32 L-14 0 M0 -32 L14 0"} /></g>;
/** Navio de perfil; linha d'água em y = 0, ~150 de largura. */
export const Nav: React.FC<{ x: number; y: number; cor?: string; s?: number }> = ({ x, y, cor = C.text, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={9}><path d="M-76 -22 H76 L58 26 H-60 Z" fill={ESC} /><path d="M-62 -22 V-78 H-22 V-22 M-50 -58 H-34" /><path d="M-6 -22 V-52 H24 V-22 M24 -52 H54 V-22" /></g>;
const NIV = [676, 566, 456, 346], FX = [270, 450, 630, 810], sua = (v: number) => { const k = Math.max(0, Math.min(1, v)); return k * k * (3 - 2 * k); };
/** Corte das três eclusas (90–990). `u` 0 = navio no mar, 1–3 = caixa cheia, 4 = no lago. */
export const Eclusa: React.FC<{ u: number; t: number; p?: number; navio?: number; porta?: number }> = ({ u, t, p = 1, navio = 1, porta = 0 }) => {
  const k = Math.min(3, Math.floor(u)), f1 = sua((u - k) / 0.5), f2 = k < 3 ? sua((u - k - 0.5) / 0.5) : 0;
  const nx = 180 + 180 * (k + f1), ny = NIV[Math.min(3, k)] + (k < 3 ? (NIV[k + 1] - NIV[k]) * f2 : 0), cheia = (j: number) => u >= j ? 1 : u > j - 0.5 ? sua((u - j + 0.5) / 0.5) : 0;
  const onda = (x0: number, w: number, y: number, on: boolean) => <g key={x0}><rect x={x0 + 4} y={y} width={w - 8} height={750 - y} fill={aa(on ? 0.2 : 0.09)} /><path d={`M${x0 + 8} ${y}${` q${(w - 16) / 8} ${-9 + 3 * Math.sin(t * 3 + x0)} ${(w - 16) / 4} 0 t${(w - 16) / 4} 0`.repeat(2)}`} {...LJ} stroke={A.hex} strokeWidth={8} /></g>;
  return <g opacity={p}>{onda(90, 180, NIV[0], false)}{[1, 2, 3].map((j) => onda(90 + 180 * j, 180, NIV[j - 1] + (NIV[j] - NIV[j - 1]) * cheia(j), k === j - 1 && f1 > 0.5))}{onda(810, 180, NIV[3], false)}
    <Nav x={nx} y={ny} cor={C.text} s={navio} />
    <path d="M90 756 H990" {...LJ} stroke={C.text} strokeWidth={12} />
    {FX.map((x, g) => { const aberta = u >= g && u < g + 0.5, topo = NIV[g] - 46, h = aberta ? 0.12 : 1; return <path key={x} d={`M${x} 750 V${750 - (750 - topo) * h}`} {...LJ} stroke={g === 0 && porta > 0.1 ? A.hex : C.text} strokeWidth={g === 0 ? 13 + 9 * porta : 13} />; })}
  </g>;
};

/* ------------------------------------------------ 1 · as eclusas ------------------------------------------------ */
export const Canal: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.v_cliente - 0.95, 0.55, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.v_cliente - 1.3, 0.22), volta = c.t_panama - 0.35;
  const u = t < volta ? 0.4 + 3.6 * prog(t, 0.1, volta - 0.35, ease.linear) : 0.5 * prog(t, c.p_entra - 0.4, 1.0, ease.inOut) + 0.5 * prog(t, c.p_sobe - 0.3, 1.2, ease.linear) + 2 * prog(t, c.p_tres - 0.4, c.p_empurra - c.p_tres + 0.4, ease.linear) + prog(t, c.p_empurra, 0.7, ease.linear);
  const pisca = 1 - prog(t, volta - 0.25, 0.22) * (1 - prog(t, volta, 0.25)), lago = prog(t, c.t_lago - 0.25, 0.25), metros = prog(t, c.t_metros - 0.7, 0.4) * (1 - prog(t, c.p_entra - 0.8, 0.25));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_navio, s: 1.0, e: ease.inOut }, { t: c.h_escada, s: 1.02, e: ease.inOut }, { t: c.t_panama, s: 1.0, e: ease.inOut }, { t: c.t_lago, s: 1.02, e: ease.inOut }, { t: c.t_metros, s: 1.0, e: ease.inOut }, { t: c.p_entra, s: 1.02, e: ease.inOut }, { t: c.p_fecha, s: 1.0, e: ease.inOut }, { t: c.p_sobe, s: 1.02, e: ease.inOut }, { t: c.p_tres, s: 1.0, e: ease.inOut }, { t: c.p_empurra, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            <Eclusa u={Math.min(3.999, u)} t={t} p={prog(t, -0.4, 0.4) * pisca} porta={prog(t, c.p_fecha - 0.4, 0.2) * (1 - prog(t, c.p_sobe + 0.6, 0.3))} />
            <Tt x={900} y={250} s={64} cor={A.hex} o={lago * (1 - prog(t, c.p_empurra - 0.1, 0.2))}>lago</Tt>
            {metros > 0.01 ? <g opacity={metros} {...LJ} stroke={A.hex} strokeWidth={9}><path d="M300 346 H790" strokeDasharray="22 18" stroke={C.muted} strokeWidth={7} /><path d={`M330 ${676 - 316 * metros} V670 M306 ${676 - 316 * metros + 26} L330 ${676 - 316 * metros} L354 ${676 - 316 * metros + 26} M306 644 L330 670 L354 644`} /></g> : null}
            <Tt x={420} y={300} s={92} cor={A.hex} o={metros}>26 m</Tt>
            <Tt x={300} y={250} s={110} cor={C.text} o={prog(t, c.t_panama + 0.35, 0.2) * (1 - prog(t, c.t_metros - 0.95, 0.2))}>1914</Tt>
            {([["entra na caixa", c.p_entra - 0.5, c.p_fecha - 0.5], ["a porta fecha", c.p_fecha - 0.25, c.p_sobe - 0.55], ["a água sobe", c.p_sobe - 0.3, c.p_tres - 0.5], ["três caixas", c.p_tres - 0.25, c.p_empurra - 0.5], ["ninguém empurra", c.p_empurra - 0.25, 99]] as [string, number, number][]).map(([x, a, b]) => <Tt key={x} x={400} y={230} s={66} cor={C.text} o={prog(t, a, 0.18) * (1 - prog(t, b, 0.18))}>{x}</Tt>)}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={540} y={688} s={58} cor={C.text}>o cliente</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_panama - 0.6, 0.2))} size={58}>NAVIO <G>SOBE ESCADA</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_panama - 0.35, 0.3) * (1 - prog(t, c.p_entra - 0.8, 0.2))} size={58}>CANAL <G>DO PANAMÁ</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_entra - 0.55, 0.3) * (1 - prog(t, c.v_cliente - 1.2, 0.2))} size={58}>UMA CAIXA <G>POR VEZ</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · os degraus ------------------------------------------------ */
const DEG: [number, number][] = [[330, 590], [530, 460], [730, 330]];
export const Degraus: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_cliente - 0.55, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const par = prog(t, c.v_parede - 0.5, 0.35, ease.out) * (1 - prog(t, c.a_degraus - 0.5, 0.25)), deg = prog(t, c.a_degraus - 0.4, 0.5, ease.inOut), ptx = c.a_porta - 1.1, portas = prog(t, ptx, 0.25) * (1 - prog(t, c.d_pula - 0.6, 0.25));
  const passo = (a: number) => prog(t, a - 0.25, 0.45, ease.inOut), sobe = t < c.d_pula - 0.5 ? passo(c.a_imovel) + passo(c.a_conta) + passo(c.a_proposta) : 3 * prog(t, c.d_sobe - 0.35, 0.75, ease.linear), k = Math.min(2, Math.floor(sobe)), f = sobe - k;
  const ex = [200, 425, 625, 850], ey = [740, 590, 460, 330], gx = ex[k] + (ex[k + 1] - ex[k]) * f, gy = ey[k] + (ey[k + 1] - ey[k]) * f - 50 * Math.sin(Math.PI * f), aceso = [c.a_imovel, c.a_conta, c.a_proposta], fecha = prog(t, c.a_porta + 0.85, 0.25), abre = prog(t, c.a_porta + 1.25, 0.35, ease.out);
  const rot: [string, number, number][] = [["voltar ao imóvel", c.a_imovel - 0.4, c.a_decide - 0.45], ["com quem decide junto", c.a_decide - 0.25, c.a_conta - 0.55], ["a conta inteira", c.a_conta - 0.35, c.a_escrito - 0.35], ["por escrito", c.a_escrito - 0.15, c.a_proposta - 0.5], ["a proposta", c.a_proposta - 0.3, c.a_prazo - 0.35], ["com prazo", c.a_prazo - 0.15, ptx - 0.15]];
  const Porta: React.FC<{ x: number; n: string; a: number; ok: number }> = ({ x, n, a, ok }) => <g transform={`translate(${x} 0)`}><rect x={-130} y={250} width={260} height={490} {...LJ} stroke={C.text} strokeWidth={12} fill={a > 0.5 ? aa(0.16) : ESC} /><path d={`M-130 250 L${130 - 170 * a} ${250 + 44 * a} V${740 + 30 * a} L-130 740 Z`} {...LJ} stroke={ok > 0.5 || a > 0.5 ? A.hex : C.text} strokeWidth={12} fill={ESC} /><Tt x={-20 * a - 6} y={470} s={120} cor={ok > 0.5 || a > 0.5 ? A.hex : C.text}>{a > 0.5 ? "" : n}</Tt>{ok > 0.01 ? <g opacity={ok}><circle cx={0} cy={610} r={50} fill={A.hex} /><path d="M-22 610 L-6 628 L24 592" {...LJ} stroke={DS.cor.acento.ink} strokeWidth={14} /></g> : null}</g>;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_cliente, s: 1.0, e: ease.inOut }, { t: c.v_visita, s: 1.02, e: ease.inOut }, { t: c.v_fechar, s: 1.0, e: ease.inOut }, { t: c.v_parede, s: 1.02, e: ease.inOut }, { t: c.a_degraus, s: 1.0, e: ease.inOut }, { t: c.a_imovel, s: 1.02, e: ease.inOut }, { t: c.a_decide, s: 1.0, e: ease.inOut }, { t: c.a_conta, s: 1.02, e: ease.inOut }, { t: c.a_escrito, s: 1.0, e: ease.inOut }, { t: c.a_proposta, s: 1.02, e: ease.inOut }, { t: c.a_prazo, s: 1.0, e: ease.inOut }, { t: c.a_porta, s: 1.02, e: ease.inOut }, { t: c.d_pula, s: 1.0, e: ease.inOut }, { t: c.d_sobe, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g opacity={1 - portas}>
            <path d="M90 746 H990" {...LJ} stroke={C.text} strokeWidth={12} />
            {DEG.map(([x, y], i) => { const on = t > aceso[i] - 0.25, w = i === 2 ? 260 : 200, h = (746 - y) * deg; return deg < 0.02 ? null : <g key={x}><rect x={x} y={746 - h} width={w} height={h} {...LJ} stroke={on ? A.hex : C.text} strokeWidth={11} fill={on ? aa(0.16) : ESC} /><Tt x={x + w / 2} y={738 - h / 2 + 34} s={96} cor={on ? A.hex : C.muted} o={prog(t, c.a_degraus, 0.2)}>{String(i + 1)}</Tt></g>; })}
            {par > 0.01 ? <g><rect x={470} y={746 - 560 * par} width={150} height={560 * par} {...LJ} stroke={C.warn} strokeWidth={13} fill={ESC} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M470 ${650 - i * 96} H620 M${i % 2 ? 520 : 570} ${650 - i * 96} V${Math.max(190, 554 - i * 96)}`} {...LJ} stroke={C.warn} strokeWidth={7} opacity={prog(par, 0.75, 0.25)} />)}</g> : null}
            <Gente x={gx} y={gy} s={1.7} cor={sobe > 2.95 ? A.hex : par > 0.3 ? C.warn : C.text} b={sobe > 2.95} />
            <g opacity={prog(t, c.v_visita - 0.5, 0.2) * (1 - prog(t, c.v_fechar - 1.2, 0.2))}><circle cx={400} cy={520} r={42} fill={A.hex} /><path d="M382 520 L396 535 L420 504" {...LJ} stroke={DS.cor.acento.ink} strokeWidth={12} /><Tt x={706} y={540} s={58}>gostou da visita</Tt></g>
            <g opacity={prog(t, c.v_fechar - 0.55, 0.18) * (1 - prog(t, c.v_parede - 0.6, 0.18))}><path d="M370 440 H950 V600 H470 L400 660 L416 600 H370 Z" {...LJ} strokeWidth={11} stroke={C.text} fill={ESC} /><Tt x={660} y={542} s={66}>vamos fechar?</Tt></g>
            {rot.map(([x, a, b]) => <Tt key={x} x={390} y={210} s={x.length > 18 ? 54 : 64} cor={C.text} o={prog(t, a, 0.18) * (1 - prog(t, b, 0.18))}>{x}</Tt>)}
            <Tt x={330} y={300} s={92} cor={C.warn} o={prog(t, c.d_pula + 0.1, 0.2) * (1 - prog(t, c.d_sobe - 0.4, 0.2))}>26 m</Tt>
          </g>
          {portas > 0.01 ? <g opacity={portas}><path d="M90 746 H990" {...LJ} stroke={C.text} strokeWidth={12} /><Porta x={330} n="1" a={0} ok={fecha} /><Porta x={750} n="2" a={abre} ok={0} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.v_parede - 0.6, 0.2))} size={58}>AGORA, <G>O CLIENTE</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_parede - 0.35, 0.3) * (1 - prog(t, c.a_degraus - 0.6, 0.2))} size={58}>PARA ELE, <G>PAREDE</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_degraus - 0.35, 0.3) * (1 - prog(t, ptx - 0.2, 0.2))} size={58}>FAÇA <G>TRÊS DEGRAUS</G></TituloFolha>
      <TituloFolha p={prog(t, ptx + 0.05, 0.3) * (1 - prog(t, c.d_pula - 0.65, 0.2))} size={58}>UMA PORTA <G>POR VEZ</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_pula - 0.4, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>NINGUÉM PULA. <G>MAS SOBE</G></TituloFolha>
    </div>
  );
};
