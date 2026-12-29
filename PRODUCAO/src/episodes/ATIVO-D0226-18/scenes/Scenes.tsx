import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0226-18 — "O prédio que esperou a torre" (grade 26/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a base de seis andares e a torre tracejada, a crise de 1929, a régua de 1928 a 2006, a torre prevista no projeto.
 * Folha 2 (mergulho): a casa com laje e o andar tracejado, as três perguntas, o anúncio reescrito, a prova. Desenho simplificado.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const VERDE_P = A.hex;
/** Base de seis andares (y 400–640) com torre de losangos (y 90–400): `p` traço da base, `q` torre tracejada, `s` torre construída. */
export const Bto: React.FC<{ p: number; q: number; s: number; cor?: string }> = ({ p, q, s, cor = C.text }) => <g {...LJ}><path d="M60 640 H1020" stroke={C.muted} strokeWidth={10} />{q > 0.01 ? <path d="M380 400 V90 H700 V400" stroke={s > 0.5 ? C.muted : A.hex} strokeWidth={11} strokeDasharray="26 20" opacity={q * (1 - s)} /> : null}{s > 0.01 ? <g opacity={s}><path d="M380 400 V90 H700 V400 Z" fill={ESC} stroke={A.hex} strokeWidth={14} /><path d="M380 400 L433 297 L380 193 L433 90 L487 193 L433 297 L487 400 L540 297 L487 193 L540 90 L593 193 L540 297 L593 400 L647 297 L593 193 L647 90 L700 193 L647 297 L700 400" stroke={A.hex} strokeWidth={8} /></g> : null}<path d="M280 640 V400 H800 V640 Z" fill={ESC} stroke={cor} strokeWidth={14} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} /><g opacity={prog(p, 0.5, 0.4)}>{[0, 1, 2, 3, 4, 5].map((r) => <path key={r} d={`M316 ${428 + r * 36} H764`} stroke={C.muted} strokeWidth={16} strokeDasharray="22 26" />)}</g></g>;
/** Casa térrea com laje (~440 × 260, base em 0): `an` 0–1 andar tracejado. */
const Clj: React.FC<{ x: number; y: number; an: number; cor?: string }> = ({ x, y, an, cor = C.text }) => <g transform={`translate(${x} ${y})`} {...LJ}><path d="M-230 -230 V-420 H230 V-230" stroke={cor} strokeWidth={12} strokeDasharray="26 20" opacity={an} /><path d="M-210 0 V-200 H210 V0 Z" fill={ESC} stroke={C.text} strokeWidth={13} /><path d="M-250 -200 H250 V-230 H-250 Z" fill={C.text} stroke={C.text} strokeWidth={8} /><path d="M-40 0 V-120 H40 V0 M-150 -140 H-84 V-76 H-150 Z M84 -140 H150 V-76 H84 Z" stroke={C.text} strokeWidth={11} /></g>;
/** Carimbo inclinado (~`w` × 130). */
const Cb2: React.FC<{ x: number; y: number; w: number; cor: string; p: number; r?: number; s?: number; children: string }> = ({ x, y, w, cor, p, r = -5, s = 78, children }) => p < 0.02 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${1.3 - 0.3 * p})`} opacity={p}><rect x={-w / 2} y={-68} width={w} height={136} rx={16} {...LJ} stroke={cor} strokeWidth={13} fill={ESC} /><Tt x={0} y={28} s={s} cor={cor}>{children}</Tt></g>;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · a base e a torre ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.a_laje - 2.0;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const nas = c.t_york - 0.8, cri = c.p_crise - 0.9, esp = c.p_esperou - 0.35, pre = c.v_prevista - 1.4, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, cri), q2 = w(cri, esp), q3 = w(esp, pre), q4 = prog(t, pre, 0.25);
  const q = Math.max(li(c.h_resto), 0), rg = prog(t, c.p_esperou - 0.2, 1.3, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_pronto, s: 1.0, e: ease.inOut }, { t: c.h_resto, s: 1.02, e: ease.inOut }, { t: c.t_york, s: 1.0, e: ease.inOut }, { t: c.t_base, s: 1.02, e: ease.inOut }, { t: c.t_torre, s: 1.0, e: ease.inOut }, { t: c.p_crise, s: 1.02, e: ease.inOut }, { t: c.p_subiu, s: 1.0, e: ease.inOut }, { t: c.p_esperou, s: 1.02, e: ease.inOut }, { t: c.v_prevista, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Bto p={prog(t, -0.6, 1.4, ease.inOut)} q={q} s={0} cor={t < c.h_resto - 0.3 || t > c.t_base - 0.3 ? VERDE_P : C.text} /><Tt x={170} y={540} s={62} cor={C.text} o={li(c.h_pronto + 0.4) * (1 - li(c.t_base))}>1928</Tt><Tt x={860} y={260} s={62} cor={A.hex} o={li(c.h_resto + 1.0) * (1 - li(c.t_base))}>2006</Tt><Tt x={540} y={736} s={56} cor={C.text} o={li(c.t_york) * (1 - li(c.t_base - 0.2))}>Nova York</Tt><g opacity={li(c.t_base)}><path d="M236 402 V638 M214 402 H258 M214 638 H258" {...LJ} stroke={A.hex} strokeWidth={9} /><Tt x={540} y={736} s={56} cor={A.hex}>base de 6 andares</Tt></g></g> : null}
            {q2 > 0.01 ? <g opacity={q2} {...LJ}><path d="M140 160 V700 H960" stroke={C.muted} strokeWidth={11} /><path d="M160 330 L290 260 L400 300 L520 200 L600 470 L700 430 L810 620 L930 640" stroke={C.warn} strokeWidth={17} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - prog(t, c.p_crise - 0.5, 1.4, ease.inOut)} /><Tt x={770} y={250} s={104} cor={C.warn} o={li(c.p_crise + 0.2)}>1929</Tt><Tt x={400} y={630} s={52} cor={C.text} o={li(c.p_subiu - 0.7)}>obra parada</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3} {...LJ}><path d="M150 420 H930" stroke={C.muted} strokeWidth={13} /><path d={`M150 420 H${150 + 780 * rg}`} stroke={A.hex} strokeWidth={17} />{[0, 1, 2, 3, 4, 5, 6, 7, 8].map((k) => <path key={k} d={`M${150 + k * 97.5} 392 V448`} stroke={C.muted} strokeWidth={9} />)}<circle cx={150 + 780 * rg} cy={420} r={26} fill={A.hex} /><Tt x={190} y={330} s={66} cor={C.text}>1928</Tt><Tt x={880} y={330} s={66} cor={C.text} o={prog(rg, 0.85, 0.15)}>2006</Tt><Tt x={540} y={620} s={112} cor={A.hex}>{`${Math.round(78 * rg)} anos`}</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Bto p={1} q={1} s={prog(t, c.v_prevista - 0.7, 0.8, ease.inOut)} /><Tt x={540} y={736} s={56} cor={A.hex} o={li(c.v_prevista)}>estava no projeto</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={660} s={54} cor={C.text}>e no seu</Tt><Tt x={540} y={724} s={54} cor={C.text}>anúncio?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, nas - 0.12, 0.2))} size={58}>PRONTO, <G>MAS FALTAVA</G></TituloFolha>
      <TituloFolha p={prog(t, nas + 0.13, 0.3) * (1 - prog(t, cri - 0.12, 0.2))} size={58}>NASCEU <G>PARA CRESCER</G></TituloFolha>
      <TituloFolha p={prog(t, cri + 0.13, 0.3) * (1 - prog(t, esp - 0.12, 0.2))} size={58}>VEIO <G>A CRISE</G></TituloFolha>
      <TituloFolha p={prog(t, esp + 0.13, 0.3) * (1 - prog(t, pre - 0.12, 0.2))} size={58}>A BASE <G>ESPEROU</G></TituloFolha>
      <TituloFolha p={prog(t, pre + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>PREVISTA <G>DESDE O INÍCIO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a laje do anúncio ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_laje - 2.45, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const pe = c.a_projeto - 1.5, an = c.a_prometa - 1.6, pr = c.d_crescer - 0.8, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, pe), q2 = w(pe, an), q3 = w(an, pr), q4 = prog(t, pr, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_laje, s: 1.0, e: ease.inOut }, { t: c.a_andar, s: 1.02, e: ease.inOut }, { t: c.a_projeto, s: 1.0, e: ease.inOut }, { t: c.a_engenheiro, s: 1.02, e: ease.inOut }, { t: c.a_prefeitura, s: 1.0, e: ease.inOut }, { t: c.a_prometa, s: 1.02, e: ease.inOut }, { t: c.a_escreva, s: 1.0, e: ease.inOut }, { t: c.a_conferir, s: 1.02, e: ease.inOut }, { t: c.d_crescer, s: 1.0, e: ease.inOut }, { t: c.d_prova, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M80 640 H1000" {...LJ} stroke={C.muted} strokeWidth={10} /><Clj x={460} y={640} an={li(c.a_andar)} cor={A.hex} /><Gt x={820} y={636} s={1.9} cor={C.text} /><Tt x={460} y={330} s={60} cor={A.hex} o={li(c.a_andar)}>+1 andar?</Tt><Tt x={540} y={736} s={54} cor={C.text}>{t < c.a_andar + 0.9 ? "laje pronta para subir" : "pronta segundo quem?"}</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2} {...LJ}>{([["existe projeto?", c.a_projeto], ["quem calculou?", c.a_engenheiro], ["a prefeitura deixa?", c.a_prefeitura]] as [string, number][]).map(([x, k], i) => { const q = li(k), y = 210 + i * 200; return <g key={x} opacity={0.4 + 0.6 * q}><rect x={130} y={y - 76} width={820} height={152} rx={24} stroke={q > 0.5 ? A.hex : C.text} strokeWidth={12} fill={ESC} /><circle cx={214} cy={y} r={40} stroke={q > 0.5 ? A.hex : C.text} strokeWidth={10} fill={ESC} /><Tt x={214} y={y + 18} s={50} cor={q > 0.5 ? A.hex : C.text}>{String(i + 1)}</Tt><Tt x={600} y={y + 22} s={64} cor={C.text}>{x}</Tt></g>; })}</g> : null}
          {q3 > 0.01 ? <g opacity={q3} {...LJ}><rect x={150} y={90} width={780} height={640} rx={24} stroke={C.text} strokeWidth={14} fill={ESC} /><Tt x={540} y={180} s={56} cor={C.muted}>anúncio</Tt><path d="M210 220 H870" stroke={C.muted} strokeWidth={8} /><Tt x={540} y={330} s={66} cor={C.text}>sobe mais um andar</Tt><path d={`M220 308 H${220 + 640 * li(c.a_prometa)}`} stroke={C.warn} strokeWidth={17} opacity={li(c.a_prometa)} /><Tt x={540} y={480} s={92} cor={A.hex} o={li(c.a_escreva + 0.9)}>casa com laje</Tt><g opacity={li(c.a_conferir - 0.8)}><rect x={230} y={560} width={620} height={116} rx={20} stroke={C.text} strokeWidth={10} strokeDasharray="22 16" /><Tt x={540} y={636} s={56} cor={C.text}>falta conferir: 3</Tt></g></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><path d="M80 640 H1000" {...LJ} stroke={C.muted} strokeWidth={10} /><Clj x={540} y={640} an={1} cor={li(c.d_prova) > 0.5 ? A.hex : C.text} /><Cb2 x={540} y={316} w={420} cor={A.hex} p={li(c.d_prova)} s={96}>prova</Cb2></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, pe - 0.12, 0.2))} size={58}>PRONTA <G>PARA SUBIR?</G></TituloFolha>
      <TituloFolha p={prog(t, pe + 0.13, 0.3) * (1 - prog(t, an - 0.12, 0.2))} size={58}>TRÊS <G>PERGUNTAS</G></TituloFolha>
      <TituloFolha p={prog(t, an + 0.13, 0.3) * (1 - prog(t, pr - 0.12, 0.2))} size={58}>SÓ O QUE <G>EXISTE</G></TituloFolha>
      <TituloFolha p={prog(t, pr + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>ESPAÇO <G>COM PROVA</G></TituloFolha>
    </div>
  );
};
