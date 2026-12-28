import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0215-18 — "O museu que não podia tampar a vista" (grade 15/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a caixa suspensa, a vista do terreno, o prédio que tamparia, o museu levantado e os 74 metros livres.
 * Folha 2 (mergulho): a ficha do cliente, o pedido mais difícil na frente e os poucos imóveis que sobram. Desenho simplificado.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Museu em elevação (~700 × 330, base em 0): `on` cor dos pórticos. */
export const Masp: React.FC<{ cor?: string; po?: string }> = ({ cor = C.text, po = C.text }) => <g><rect x={-330} y={-266} width={660} height={132} {...LJ} stroke={cor} strokeWidth={11} fill={ESC} /><path d="M-330 -200 H330 M-264 -266 V-134 M-198 -266 V-134 M-132 -266 V-134 M-66 -266 V-134 M0 -266 V-134 M66 -266 V-134 M132 -266 V-134 M198 -266 V-134 M264 -266 V-134" {...LJ} stroke={cor} strokeWidth={6} />{[-1, 1].map((d) => <rect key={d} x={d * 292 - 21} y={-318} width={42} height={318} {...LJ} stroke={po} strokeWidth={10} fill={ESC} />)}<path d="M-313 -318 H313 V-290 H-313 Z" {...LJ} stroke={po} strokeWidth={10} fill={ESC} /></g>;
/** Pessoa em linha (~100 de altura, pés em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={9}><circle cy={-86} r={14} fill={ESC} /><path d="M0 -70 V-34 L-16 0 M0 -34 L16 0 M-20 -56 H20" /></g>;
/** Casinha (~110, base em 0). */
const Cz: React.FC<{ x: number; y: number; s?: number; cor?: string; o?: number }> = ({ x, y, s = 1, cor = C.text, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} {...LJ} stroke={cor} strokeWidth={9}><path d="M-50 0 V-56 L0 -104 L50 -56 V0 Z" fill={ESC} /><path d="M-12 0 V-36 H12 V0" /></g>;

/* ------------------------------------------------ 1 · o museu ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_cliente - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.a_cliente - 1.05, 0.2);
  const te = c.t_terreno - 0.4, me = c.p_setenta - 0.9, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const s1 = w(-0.4, te), s2 = w(te, me), s3 = prog(t, me, 0.25);
  const pr = prog(t, c.p_comum - 0.5, 0.35, ease.out) * (1 - prog(t, c.p_levantou - 0.45, 0.2)), lev = prog(t, c.p_levantou - 0.4, 0.5, ease.inOut), vis = prog(t, c.t_vista - 0.5, 0.6);
  const tampa = pr > 0.6, cv = tampa ? C.warn : A.hex, cot = prog(t, c.p_setenta - 0.4, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_masp, s: 1.0, e: ease.inOut }, { t: c.t_terreno, s: 1.02, e: ease.inOut }, { t: c.t_vista, s: 1.0, e: ease.inOut }, { t: c.t_arquiteta, s: 1.02, e: ease.inOut }, { t: c.t_tampar, s: 1.0, e: ease.inOut }, { t: c.p_comum, s: 1.02, e: ease.inOut }, { t: c.p_levantou, s: 1.0, e: ease.inOut }, { t: c.p_setenta, s: 1.02, e: ease.inOut }, { t: c.v_exigencia, s: 1.0, e: ease.inOut }, { t: c.v_conhecida, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {s1 > 0.01 ? <g opacity={s1}><path d="M90 700 H990" {...LJ} stroke={C.muted} strokeWidth={8} /><g transform="translate(540 700) scale(1.2)"><Masp /></g><Tt x={540} y={668} s={132} cor={A.hex} o={prog(t, c.h_pendurado - 0.35, 0.2)}>?</Tt></g> : null}
            {s2 > 0.01 ? <g opacity={s2}><path d="M90 520 H560 L700 720 H990" {...LJ} stroke={C.text} strokeWidth={11} /><Tt x={200} y={590} s={40} cor={C.muted}>avenida</Tt>{[[760, 130], [824, 190], [888, 150], [950, 210]].map(([x, h]) => <rect key={x} x={x - 26} y={720 - h} width={52} height={h} {...LJ} stroke={vis > 0.6 && !tampa ? A.hex : C.muted} strokeWidth={8} fill={ESC} />)}<Tt x={856} y={772} s={40} cor={C.muted}>centro</Tt><Gt x={170} y={516} s={1.1} />
              <path d={`M210 424 L${210 + (tampa ? 130 : 520 * vis)} ${424 + (tampa ? 30 : 124 * vis)}`} {...LJ} stroke={cv} strokeWidth={10} strokeDasharray="22 16" />
              {t > c.t_tampar - 0.4 && pr < 0.05 && lev < 0.05 ? <g opacity={prog(t, c.t_tampar - 0.4, 0.2)}><rect x={295} y={210} width={500} height={92} rx={18} {...LJ} stroke={A.hex} strokeWidth={9} fill={DS.cor.acento.deep} /><Tt x={545} y={273} s={48} cor={A.hex}>não tampar a vista</Tt></g> : null}
              {pr > 0.01 ? <g><rect x={350} y={516 - 280 * pr} width={170} height={280 * pr} {...LJ} stroke={C.warn} strokeWidth={11} fill={ESC} />{pr > 0.9 ? <path d="M390 290 H480 M390 350 H480 M390 410 H480 M390 470 H480" {...LJ} stroke={C.warn} strokeWidth={7} /> : null}</g> : null}
              {lev > 0.01 ? <g opacity={prog(t, c.p_levantou - 0.45, 0.2)}><rect x={350} y={420 - 170 * lev} width={170} height={96} {...LJ} stroke={C.text} strokeWidth={11} fill={ESC} /><path d={`M366 516 V${420 - 190 * lev} H504 V516`} {...LJ} stroke={A.hex} strokeWidth={12} /></g> : null}</g> : null}
            {s3 > 0.01 ? <g opacity={s3}><path d="M90 660 H990" {...LJ} stroke={C.muted} strokeWidth={8} /><g transform="translate(540 660) scale(1.2)"><Masp po={t > c.v_exigencia - 0.4 ? A.hex : C.text} /></g><g opacity={cot * (1 - prog(t, c.v_exigencia - 0.6, 0.25))}><path d="M216 712 H864 M216 690 V734 M864 690 V734" {...LJ} stroke={A.hex} strokeWidth={9} /><Tt x={540} y={776} s={56} cor={A.hex}>74 metros livres</Tt></g>{t > c.v_exigencia - 0.5 ? [290, 380, 470, 610, 700, 790].map((x, i) => { const v = prog(t, c.v_exigencia - 0.4 + i * 0.35, 0.25); return <g key={x} opacity={v}><Gt x={x + 10 * Math.sin(t + i)} y={656} s={1.05} cor={A.hex} /></g>; }) : null}</g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={688} s={56} cor={C.text}>a busca</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, te - 0.12, 0.2))} size={58}>POR QUE <G>PENDURADO?</G></TituloFolha>
      <TituloFolha p={prog(t, te + 0.13, 0.3) * (1 - prog(t, c.p_comum - 0.75, 0.2))} size={58}>UMA <G>CONDIÇÃO</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_comum - 0.5, 0.3) * (1 - prog(t, me - 0.1, 0.2))} size={58}>ELA <G>LEVANTOU O MUSEU</G></TituloFolha>
      <TituloFolha p={prog(t, me + 0.15, 0.3) * (1 - prog(t, c.a_cliente - 1.0, 0.2))} size={58}>A EXIGÊNCIA <G>VIROU ISTO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a busca ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_cliente - 0.45, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const des = c.d_mudar - 0.8, p1 = 1 - prog(t, des, 0.25), p2 = prog(t, des + 0.05, 0.25);
  const sobe = prog(t, c.a_busca - 0.3, 0.6, ease.inOut), fil = prog(t, c.a_dificil - 0.2, 0.6), ok = t > c.a_resto - 0.3;
  const ped: [string, number, number][] = [["3 quartos", 0, 1], ["vaga coberta", 1, 2], ["sem escada", 2, 3], ["cabe o piano", 3, 0]];
  const fica = [1, 6, 11];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_cliente, s: 1.0, e: ease.inOut }, { t: c.a_piano, s: 1.02, e: ease.inOut }, { t: c.a_escada, s: 1.0, e: ease.inOut }, { t: c.a_tirar, s: 1.02, e: ease.inOut }, { t: c.a_busca, s: 1.0, e: ease.inOut }, { t: c.a_dificil, s: 1.02, e: ease.inOut }, { t: c.a_poucos, s: 1.0, e: ease.inOut }, { t: c.a_resto, s: 1.02, e: ease.inOut }, { t: c.d_mudar, s: 1.0, e: ease.inOut }, { t: c.d_volta, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {p1 > 0.01 ? <g opacity={p1}>{ped.map(([x, a, b], i) => { const dura = (i === 3 && t > c.a_piano - 0.35) || (i === 2 && t > c.a_escada - 0.35 && t < c.a_busca - 0.3), y = 250 + 128 * (a + (b - a) * sobe); return <g key={x} transform={`translate(290 ${y})`}><rect x={-196} y={-50} width={392} height={100} rx={18} {...LJ} stroke={dura ? A.hex : C.muted} strokeWidth={dura ? 12 : 8} fill={dura ? DS.cor.acento.deep : ESC} /><Tt x={0} y={18} s={50} cor={dura ? A.hex : C.text}>{x}</Tt></g>; })}
            {Array.from({ length: 12 }, (_, i) => { const f = fica.includes(i), x = 610 + (i % 3) * 150, y = 296 + Math.floor(i / 3) * 142; return <g key={i}><Cz x={x} y={y} cor={f && fil > 0.5 ? A.hex : C.text} o={f ? 1 : 1 - 0.85 * fil} />{f && ok ? <path d={`M${x + 22} ${y - 22} l18 20 l34 -42`} {...LJ} stroke={A.hex} strokeWidth={13} opacity={prog(t, c.a_resto - 0.3 + fica.indexOf(i) * 0.25, 0.2)} /> : null}</g>; })}</g> : null}
          {p2 > 0.01 ? <g opacity={p2}><path d="M90 700 H990" {...LJ} stroke={C.muted} strokeWidth={8} /><g transform="translate(540 700) scale(1.2)"><Masp po={A.hex} /></g>{fica.map((i, n) => <Cz key={i} x={390 + n * 150} y={696} s={0.95} cor={A.hex} o={prog(t, c.d_volta - 1.2 + n * 0.2, 0.25)} />)}</g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_tirar - 0.75, 0.2))} size={58}>TODO CLIENTE <G>TEM A SUA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_tirar - 0.5, 0.3) * (1 - prog(t, c.a_poucos - 0.75, 0.2))} size={58}>COMECE <G>PELA DIFÍCIL</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_poucos - 0.5, 0.3) * (1 - prog(t, des - 0.05, 0.2))} size={58}>SOBRAM <G>POUCOS</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.2, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>O QUE <G>NÃO PODE MUDAR</G></TituloFolha>
    </div>
  );
};
