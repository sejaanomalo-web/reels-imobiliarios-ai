import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0220-18 — "Os arcos que trocaram a água pelo bonde" (grade 20/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: os arcos em elevação, a água do morro ao centro, o topo vazio, o bonde de 1896.
 * Folha 2 (mergulho): a casa parada, três usos possíveis, a consulta na prefeitura, outro anúncio e outra pessoa entrando. Desenho simplificado, fora de escala.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const VERDE_P = A.hex;
/** Arcos em duas fileiras (x 110–970, topo em 380, chão em 700): `ag` 0–1 água no topo, `tr` 0–1 trilho, `bo` 0–1 bonde atravessando. */
export const Arcos: React.FC<{ t: number; ag?: number; tr?: number; bo?: number }> = ({ t, ag = 0, tr = 0, bo = -1 }) => <g {...LJ}><path d="M100 380 H980 M100 412 H980 M100 548 H980 M90 700 H990" stroke={C.text} strokeWidth={10} />{Array.from({ length: 7 }, (_, i) => { const x = 110 + i * 124; return <g key={i} stroke={C.text} strokeWidth={9}><path d={`M${x + 14} 548 V484 Q${x + 62} 398 ${x + 110} 484 V548`} fill={ESC} /><path d={`M${x + 14} 700 V634 Q${x + 62} 548 ${x + 110} 634 V700`} fill={ESC} /></g>; })}{ag > 0.01 ? <path d="M100 360 H980" stroke={VERDE_P} strokeWidth={17} strokeDasharray="52 26" strokeDashoffset={-t * 120} opacity={ag} /> : null}{tr > 0.01 ? <path d={`M100 366 H${100 + 880 * tr}`} stroke={C.muted} strokeWidth={11} strokeDasharray="14 12" /> : null}{bo >= 0 ? <g transform={`translate(${170 + 740 * bo} 356)`}><path d="M-86 -14 V-96 H86 V-14 Z M-102 -96 H102 M-40 -96 V-14 M4 -96 V-14 M46 -96 V-14 M-86 -46 H86" stroke={VERDE_P} strokeWidth={10} fill={ESC} /><circle cx={-48} cy={-8} r={13} stroke={VERDE_P} strokeWidth={9} fill={ESC} /><circle cx={48} cy={-8} r={13} stroke={VERDE_P} strokeWidth={9} fill={ESC} /></g> : null}</g>;
/** Pessoa em linha (~100 de altura, pés em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={9}><circle cy={-86} r={14} fill={ESC} /><path d="M0 -70 V-34 L-16 0 M0 -34 L16 0 M-20 -46 L0 -60 L20 -46" /></g>;
/** Etiqueta (~`w` × 84) com texto. */
const Et: React.FC<{ x: number; y: number; w: number; cor: string; o?: number; s?: number; children: string }> = ({ x, y, w, cor, o = 1, s = 48, children }) => o < 0.02 ? null : <g opacity={o}><rect x={x - w / 2} y={y - 42} width={w} height={84} rx={16} {...LJ} stroke={cor} strokeWidth={9} fill={ESC} /><Tt x={x} y={y + 17} s={s} cor={cor}>{children}</Tt></g>;
/** Casa parada (~400 × 400, chão em 0): `v` 0–1 acesa. */
const Vel: React.FC<{ v?: number }> = ({ v = 0 }) => { const cor = v > 0.5 ? A.hex : C.text; return <g {...LJ} stroke={cor} strokeWidth={11}><path d="M-190 0 V-230 H190 V0" /><path d="M-226 -224 L0 -390 L226 -224 Z" fill={ESC} /><rect x={-142} y={-172} width={88} height={86} /><rect x={54} y={-172} width={88} height={86} /><path d="M-98 -172 V-86 M98 -172 V-86" strokeWidth={8} /><path d="M-38 0 V-136 H38 V0" fill={v > 0.5 ? DS.cor.acento.deep : ESC} /></g>; };

/* ------------------------------------------------ 1 · os arcos ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.a_casa + 0.95;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const rio = c.t_lapa - 1.5, sem = c.p_caminhos - 2.4, fic = c.v_ficaram - 0.8, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const s1 = w(-0.4, rio), s2 = w(rio, sem), s3 = w(sem, fic), s4 = prog(t, fic, 0.25), tr1 = prog(t, c.h_bonde - 0.8, 0.4), pi = 0.55 + 0.45 * Math.sin(t * 5);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_agua, s: 1.0, e: ease.inOut }, { t: c.h_bonde, s: 1.02, e: ease.inOut }, { t: c.t_lapa, s: 1.0, e: ease.inOut }, { t: c.t_cinquenta, s: 1.02, e: ease.inOut }, { t: c.t_morro, s: 1.0, e: ease.inOut }, { t: c.t_centro, s: 1.02, e: ease.inOut }, { t: c.p_caminhos, s: 1.0, e: ease.inOut }, { t: c.p_ponte, s: 1.02, e: ease.inOut }, { t: c.v_ficaram, s: 1.0, e: ease.inOut }, { t: c.v_cima, s: 1.02, e: ease.inOut }, { t: c.v_bonde, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {s1 > 0.01 ? <g opacity={s1}><Arcos t={t} ag={1 - tr1} tr={tr1} bo={t > c.h_bonde - 0.6 ? prog(t, c.h_bonde - 0.6, 1.6, ease.inOut) : -1} /><Et x={540} y={250} w={420} cor={A.hex} o={1 - tr1}>antes: água</Et></g> : null}
            {s2 > 0.01 ? <g opacity={s2}><Arcos t={t} ag={prog(t, c.t_morro - 0.6, 0.4)} /><path d="M70 700 Q84 380 176 318 Q262 380 276 700 Z" {...LJ} stroke={C.text} strokeWidth={10} fill="#0A0D13" /><path d="M820 700 V450 H900 V360 H990 V700 Z" {...LJ} stroke={C.text} strokeWidth={10} fill="#0A0D13" /><path d="M850 510 H872 M850 580 H872 M930 430 H960 M930 510 H960 M930 590 H960" {...LJ} stroke={C.muted} strokeWidth={14} /><Et x={540} y={250} w={560} cor={C.text} o={prog(t, c.t_cinquenta - 1.0, 0.25)}>por volta de 1750</Et><Tt x={190} y={776} s={52} cor={A.hex} o={prog(t, c.t_morro - 0.4, 0.25)}>morro</Tt><Tt x={890} y={776} s={52} cor={A.hex} o={prog(t, c.t_centro - 0.4, 0.25)}>centro</Tt></g> : null}
            {s3 > 0.01 ? <g opacity={s3}><Arcos t={t} ag={1 - prog(t, sem + 0.3, 0.5)} /><path d="M120 344 H960" {...LJ} stroke={C.warn} strokeWidth={9} strokeDasharray="22 22" opacity={prog(t, c.p_caminhos - 0.4, 0.3) * (0.5 + 0.5 * pi)} /><Et x={540} y={250} w={520} cor={C.warn} o={prog(t, c.p_ponte - 0.5, 0.25)}>ponte sem serviço</Et></g> : null}
            {s4 > 0.01 ? <g opacity={s4}><Arcos t={t} tr={prog(t, c.v_cima - 0.6, 0.8)} bo={t > c.v_bonde - 1.2 ? prog(t, c.v_bonde - 1.2, 1.8, ease.inOut) : -1} /><Et x={540} y={210} w={300} cor={A.hex} o={prog(t, c.v_cima + 0.5, 0.25)}>em 1896</Et></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={688} s={56} cor={C.text}>a casa</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, rio - 0.12, 0.2))} size={58}>O QUE PASSA <G>POR CIMA?</G></TituloFolha>
      <TituloFolha p={prog(t, rio + 0.13, 0.3) * (1 - prog(t, sem - 0.12, 0.2))} size={58}>RIO, <G>ARCOS DA LAPA</G></TituloFolha>
      <TituloFolha p={prog(t, sem + 0.13, 0.3) * (1 - prog(t, fic - 0.12, 0.2))} size={58}>A ÁGUA <G>FOI EMBORA</G></TituloFolha>
      <TituloFolha p={prog(t, fic + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>OS ARCOS <G>FICARAM</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a casa ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_casa + 0.5, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const us = c.a_mais - 1.8, pr = c.a_prefeitura - 1.9, an = c.a_anuncio - 1.1, ca = c.d_mesmo - 1.2, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, us), q2 = w(us, pr), q3 = w(pr, an), q4 = w(an, ca), q5 = prog(t, ca, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3), en = prog(t, c.d_passa - 0.9, 1.0, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_moradia, s: 1.0, e: ease.inOut }, { t: c.a_mais, s: 1.02, e: ease.inOut }, { t: c.a_consultorio, s: 1.0, e: ease.inOut }, { t: c.a_musica, s: 1.02, e: ease.inOut }, { t: c.a_escritorio, s: 1.0, e: ease.inOut }, { t: c.a_prefeitura, s: 1.02, e: ease.inOut }, { t: c.a_anuncio, s: 1.0, e: ease.inOut }, { t: c.a_publico, s: 1.02, e: ease.inOut }, { t: c.d_mesmo, s: 1.0, e: ease.inOut }, { t: c.d_passa, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M90 720 H990" {...LJ} stroke={C.muted} strokeWidth={9} /><g transform="translate(340 716) scale(1.1)"><Vel /></g><path d="M760 716 V500" {...LJ} stroke={C.text} strokeWidth={11} /><Et x={780} y={440} w={340} cor={C.warn} s={54}>à venda</Et><Et x={780} y={560} w={340} cor={C.warn} o={li(c.a_moradia)}>há meses</Et></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><path d="M90 720 H990" {...LJ} stroke={C.muted} strokeWidth={9} /><g transform="translate(290 716) scale(0.92)"><Vel v={li(c.a_consultorio)} /></g>{([["consultório?", c.a_consultorio], ["escola de música?", c.a_musica - 0.5], ["escritório?", c.a_escritorio]] as [string, number][]).map(([x, k], i) => { const a = li(k); return <g key={x} opacity={prog(t, us + 0.2 + i * 0.15, 0.25)}><path d={`M480 ${500 + i * 20} L510 ${330 + i * 150}`} {...LJ} stroke={a > 0.5 ? A.hex : C.muted} strokeWidth={8} /><rect x={510} y={274 + i * 150} width={450} height={112} rx={20} {...LJ} stroke={a > 0.5 ? A.hex : C.muted} strokeWidth={10} fill={a > 0.5 ? DS.cor.acento.deep : ESC} /><Tt x={735} y={347 + i * 150} s={48} cor={C.text} o={a}>{x}</Tt>{a < 0.5 ? <Tt x={735} y={349 + i * 150} s={56} cor={C.muted} o={1 - a}>?</Tt> : null}</g>; })}</g> : null}
          {q3 > 0.01 ? <g opacity={q3}><g {...LJ} stroke={C.text} strokeWidth={11}><path d="M130 716 H510 M150 716 V480 H490 V716 M120 480 L320 340 L520 480 Z" fill={ESC} /><path d="M210 716 V520 M290 716 V520 M350 716 V520 M430 716 V520" /></g><Tt x={320} y={776} s={50} cor={C.text}>prefeitura</Tt><g opacity={li(c.a_prefeitura)}><path d="M600 260 H930 V700 H600 Z" {...LJ} stroke={A.hex} strokeWidth={11} fill={DS.cor.acento.deep} /><Tt x={765} y={350} s={52} cor={C.text}>esta rua</Tt><Tt x={765} y={416} s={52} cor={C.text}>permite?</Tt><path d="M690 570 L748 630 L852 510" {...LJ} stroke={A.hex} strokeWidth={24} opacity={prog(t, c.a_prefeitura + 0.9, 0.25)} /></g></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><g opacity={0.5}><rect x={120} y={260} width={330} height={440} rx={20} {...LJ} stroke={C.muted} strokeWidth={10} fill={ESC} /><g transform="translate(285 520) scale(0.5)"><Vel /></g><Tt x={285} y={610} s={48} cor={C.text}>3 quartos</Tt></g><path d="M476 480 H580 M550 446 L584 480 L550 514" {...LJ} stroke={A.hex} strokeWidth={14} /><g opacity={li(c.a_anuncio)}><rect x={610} y={230} width={360} height={490} rx={20} {...LJ} stroke={A.hex} strokeWidth={12} fill={DS.cor.acento.deep} /><g transform="translate(790 500) scale(0.52)"><Vel v={1} /></g><Tt x={790} y={590} s={48} cor={C.text}>consultório</Tt><Tt x={790} y={666} s={46} cor={A.hex} o={li(c.a_publico)}>para dentista</Tt></g></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M90 720 H990" {...LJ} stroke={C.muted} strokeWidth={9} /><g transform="translate(540 716) scale(1.15)"><Vel v={en} /></g><g opacity={1 - prog(t, c.d_passa - 0.9, 0.3)}><Gt x={230} y={716} s={2.0} cor={C.muted} /></g><Gt x={960 - 420 * en} y={716} s={1.35} cor={A.hex} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, us - 0.12, 0.2))} size={58}>COMO CASA, <G>PARADA</G></TituloFolha>
      <TituloFolha p={prog(t, us + 0.13, 0.3) * (1 - prog(t, pr - 0.12, 0.2))} size={58}>SERVE <G>PARA O QUE MAIS?</G></TituloFolha>
      <TituloFolha p={prog(t, pr + 0.13, 0.3) * (1 - prog(t, an - 0.12, 0.2))} size={58}>CONFIRME <G>ANTES</G></TituloFolha>
      <TituloFolha p={prog(t, an + 0.13, 0.3) * (1 - prog(t, ca - 0.12, 0.2))} size={58}>OUTRO <G>ANÚNCIO</G></TituloFolha>
      <TituloFolha p={prog(t, ca + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>MUDA <G>QUEM PASSA</G></TituloFolha>
    </div>
  );
};
