import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0218-18 — "O elevador que fica na rua" (grade 18/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a torre fora do prédio, a encosta em corte, o mapa que cola as duas partes, a ladeira e o elevador de 1873, o mapa contra o perfil.
 * Folha 2 (mergulho): 300 metros no anúncio, ida e volta a pé com dois tempos, quem agradece, e a rua plana só no mapa. Desenho simplificado.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const VERDE_P = A.hex;
/** Encosta em corte (chão baixo y 740, alto y 300): `el` 0–1 torre desenhada, `cab` 0–1 cabine subindo. */
export const Enc: React.FC<{ el?: number; cab?: number; on?: boolean }> = ({ el = 0, cab = 0, on = false }) => <g {...LJ}><path d="M80 740 H520 L560 600 L548 470 L600 300 H1000" stroke={C.text} strokeWidth={11} /><path d="M600 690 L640 650 M640 720 L700 660 M650 560 L700 510 M690 620 L760 550 M660 430 L720 370 M750 480 L820 410" stroke={C.muted} strokeWidth={6} />{el > 0.01 ? <g><path d={`M360 740 V${740 - 480 * el} M440 740 V${740 - 480 * el}`} stroke={on ? VERDE_P : C.text} strokeWidth={12} />{el > 0.95 ? <g stroke={on ? VERDE_P : C.text} strokeWidth={12}><path d="M340 260 H460" /><path d="M440 300 H600 M440 340 H588" /><path d="M480 300 V340 M520 300 V340 M560 300 V340" strokeWidth={7} /></g> : null}<rect x={372} y={660 - 330 * cab} width={56} height={74} rx={8} stroke={VERDE_P} strokeWidth={9} fill={aa(0.35)} /></g> : null}</g>;
/** Pessoa em linha (~100 de altura, pés em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={9}><circle cy={-86} r={14} fill={ESC} /><path d="M0 -70 V-34 L-16 0 M0 -34 L16 0 M-20 -46 L0 -60 L20 -46" /></g>;
/** Etiqueta (~`w` × 84) com texto. */
const Et: React.FC<{ x: number; y: number; w: number; cor: string; o?: number; s?: number; children: string }> = ({ x, y, w, cor, o = 1, s = 48, children }) => o < 0.02 ? null : <g opacity={o}><rect x={x - w / 2} y={y - 42} width={w} height={84} rx={16} {...LJ} stroke={cor} strokeWidth={9} fill={ESC} /><Tt x={x} y={y + 17} s={s} cor={cor}>{children}</Tt></g>;
/** Mapa visto de cima com dois pontos colados. */
const Mp: React.FC<{ a: string; b: string; s?: number }> = ({ a, b, s = 1 }) => <g transform={`scale(${s})`} {...LJ}><rect x={-400} y={-230} width={800} height={460} rx={24} stroke={C.text} strokeWidth={10} fill={ESC} /><path d="M-400 -90 H400 M-400 90 H400 M-240 -230 V230 M0 -230 V230 M240 -230 V230" stroke={C.muted} strokeWidth={6} /><path d="M-96 0 H96" stroke={VERDE_P} strokeWidth={13} strokeDasharray="4 28" />{[-120, 120].map((x) => <circle key={x} cx={x} r={30} stroke={VERDE_P} strokeWidth={12} fill={DS.cor.acento.deep} />)}<Et x={-206} y={-130} w={250} cor={C.text} s={46}>{a}</Et><Et x={206} y={130} w={250} cor={C.text} s={46}>{b}</Et></g>;
/** Rua em perfil: casa no alto (x 170), mercado embaixo (x 910). */
const LAD = "M100 330 H250 L830 690 H990";
const pt = (p: number): [number, number] => p < 0.12 ? [180 + 583 * p, 330] : p > 0.88 ? [830 + 583 * (p - 0.88), 690] : [250 + 580 * (p - 0.12) / 0.76, 330 + 360 * (p - 0.12) / 0.76];
const Rua: React.FC<{ cor?: string }> = ({ cor = C.text }) => <g {...LJ}><path d={LAD} stroke={cor} strokeWidth={13} /><path d="M100 326 V246 L160 196 L220 246 V326" stroke={C.text} strokeWidth={10} fill={ESC} /><path d="M860 686 V600 H990 V686 M848 600 H1000" stroke={C.text} strokeWidth={10} fill={ESC} /></g>;

/* ------------------------------------------------ 1 · o elevador ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.a_anuncio + 0.7;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const an = c.t_andares - 0.9, ma = c.p_coladas - 1.5, la = c.p_ladeira - 0.55, el = c.p_lacerda - 3.0, ds = c.v_distancia - 0.9, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const s1 = w(-0.4, an), s2 = w(an, ma), s3 = w(ma, la), s4 = w(la, el), s5 = w(el, ds), s6 = prog(t, ds, 0.25), cota = prog(t, c.t_paredao - 0.3, 0.4);
  const zig = prog(t, c.p_ladeira - 0.4, 1.6, ease.inOut), sub = prog(t, c.v_subida - 0.5, 0.4, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_elevador, s: 1.0, e: ease.inOut }, { t: c.h_rua, s: 1.02, e: ease.inOut }, { t: c.t_andares, s: 1.0, e: ease.inOut }, { t: c.t_porto, s: 1.02, e: ease.inOut }, { t: c.t_governo, s: 1.0, e: ease.inOut }, { t: c.t_paredao, s: 1.02, e: ease.inOut }, { t: c.p_coladas, s: 1.0, e: ease.inOut }, { t: c.p_ladeira, s: 1.02, e: ease.inOut }, { t: c.p_lacerda, s: 1.0, e: ease.inOut }, { t: c.p_segundos, s: 1.02, e: ease.inOut }, { t: c.v_distancia, s: 1.0, e: ease.inOut }, { t: c.v_subida, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {s1 > 0.01 ? <g opacity={s1}><Enc el={0.4 + 0.6 * prog(t, 0.0, 0.8, ease.out)} on cab={0.5 - 0.5 * Math.cos(t * 1.5)} /><Gt x={200} y={736} s={1.3} /><Gt x={270} y={736} s={1.3} /><Gt x={760} y={296} s={1.3} cor={A.hex} /><Et x={230} y={440} w={250} cor={A.hex} o={prog(t, c.h_rua - 0.3, 0.25)}>na rua</Et></g> : null}
            {s2 > 0.01 ? <g opacity={s2}><Enc /><g opacity={prog(t, c.t_porto - 0.3, 0.25)}><path d="M130 690 H330 L296 736 H164 Z M230 690 V600 L300 670" {...LJ} stroke={A.hex} strokeWidth={10} fill={ESC} /><Et x={230} y={540} w={250} cor={A.hex}>porto</Et></g><g opacity={prog(t, c.t_governo - 0.3, 0.25)}><path d="M740 296 V220 H920 V296 M720 220 L830 166 L940 220 Z M780 296 V232 M830 296 V232 M880 296 V232" {...LJ} stroke={A.hex} strokeWidth={9} fill={ESC} /><Et x={850} y={380} w={280} cor={A.hex}>governo</Et></g><g opacity={cota}><path d={`M460 736 V${736 - 432 * cota} M430 736 H490 M430 304 H490`} {...LJ} stroke={C.warn} strokeWidth={10} /><Et x={300} y={300} w={300} cor={C.warn}>+ de 60 m</Et></g></g> : null}
            {s3 > 0.01 ? <g opacity={s3}><g transform="translate(540 470)"><Mp a="porto" b="governo" /></g></g> : null}
            {s4 > 0.01 ? <g opacity={s4}><Enc /><path d="M200 700 L500 640 L250 560 L540 480 L330 400 L590 330 L700 270" pathLength={1} {...LJ} stroke={C.warn} strokeWidth={13} strokeDasharray={`${zig} 1`} /><Gt x={200} y={736} s={1.3} /><Et x={820} y={420} w={280} cor={C.warn} o={prog(t, c.p_ladeira, 0.25)}>ladeira</Et></g> : null}
            {s5 > 0.01 ? <g opacity={s5}><Enc el={prog(t, el + 0.1, 1.0, ease.out)} on cab={prog(t, c.p_segundos - 0.6, 0.9, ease.inOut)} /><Tt x={210} y={300} s={92} cor={A.hex} o={prog(t, el + 0.2, 0.3)}>1873</Tt><Et x={800} y={420} w={330} cor={C.text} o={prog(t, c.p_lacerda - 0.4, 0.25)}>Lacerda</Et><Et x={800} y={540} w={330} cor={A.hex} o={prog(t, c.p_segundos - 0.3, 0.25)}>segundos</Et></g> : null}
            {s6 > 0.01 ? <g opacity={s6}><g opacity={1 - sub} transform="translate(540 470)"><Mp a="você" b="mercado" /></g><g opacity={sub}><Rua cor={C.warn} /><Et x={690} y={330} w={400} cor={C.warn}>e a subida?</Et></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={688} s={56} cor={C.text}>o anúncio</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, an - 0.12, 0.2))} size={58}>UM ELEVADOR <G>NA RUA</G></TituloFolha>
      <TituloFolha p={prog(t, an + 0.13, 0.3) * (1 - prog(t, ma - 0.12, 0.2))} size={58}>CIDADE DE <G>DOIS ANDARES</G></TituloFolha>
      <TituloFolha p={prog(t, ma + 0.13, 0.3) * (1 - prog(t, la - 0.12, 0.2))} size={58}>NO MAPA, <G>COLADAS</G></TituloFolha>
      <TituloFolha p={prog(t, la + 0.13, 0.3) * (1 - prog(t, el - 0.12, 0.2))} size={58}>A PÉ, <G>LADEIRA</G></TituloFolha>
      <TituloFolha p={prog(t, el + 0.13, 0.3) * (1 - prog(t, ds - 0.12, 0.2))} size={58}>ELEVADOR <G>LACERDA</G></TituloFolha>
      <TituloFolha p={prog(t, ds + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>O QUE O MAPA <G>ESCONDE</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · ida e volta ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_anuncio + 0.25, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const vv = c.a_mercado + 0.75, qa = c.a_bebe - 1.0, des = c.d_plana - 1.1, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, vv), q2 = w(vv, qa), q3 = w(qa, des), q4 = prog(t, des, 0.25);
  const ida = prog(t, c.a_volte - 0.9, 1.5, ease.inOut), vol = prog(t, c.a_volte + 0.8, 1.9, ease.inOut), [gx, gy] = pt(ida - vol);
  const jo = prog(t, c.a_joelho - 0.5, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_mercado, s: 1.0, e: ease.inOut }, { t: c.a_volte, s: 1.02, e: ease.inOut }, { t: c.a_tempos, s: 1.0, e: ease.inOut }, { t: c.a_descer, s: 1.02, e: ease.inOut }, { t: c.a_subir, s: 1.0, e: ease.inOut }, { t: c.a_bebe, s: 1.02, e: ease.inOut }, { t: c.a_joelho, s: 1.0, e: ease.inOut }, { t: c.d_plana, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><rect x={150} y={230} width={780} height={480} rx={26} {...LJ} stroke={C.text} strokeWidth={10} fill={ESC} /><Tt x={540} y={318} s={50} cor={C.muted}>no anúncio</Tt><rect x={200} y={370} width={680} height={150} rx={22} {...LJ} stroke={A.hex} strokeWidth={10} fill={DS.cor.acento.deep} /><Tt x={540} y={466} s={60} cor={A.hex}>300 m do mercado</Tt><Tt x={540} y={630} s={66} cor={C.warn} o={prog(t, c.a_mercado + 0.1, 0.25)}>de ladeira?</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Rua /><Gt x={gx} y={gy - 8} s={1.5} cor={A.hex} /><Et x={720} y={270} w={420} cor={A.hex} o={prog(t, c.a_descer - 1.0, 0.25)}>descer: 5 min</Et><Et x={720} y={382} w={420} cor={C.warn} o={prog(t, c.a_subir - 0.6, 0.25)}>subir: 9 min</Et></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Rua /><g transform="translate(440 440) rotate(32)" {...LJ} stroke={A.hex} strokeWidth={10}><path d="M-60 -74 H30 Q30 -20 -20 -20 H-60 Z" fill={ESC} /><path d="M30 -74 L76 -116" /><circle cx={-44} cy={-10} r={16} fill={ESC} /><circle cx={6} cy={-10} r={16} fill={ESC} /></g><Et x={720} y={270} w={420} cor={A.hex}>carrinho de bebê</Et><g opacity={jo}><Gt x={660} y={576} s={1.5} cor={A.hex} /><path d="M700 580 V520 Q700 500 684 504" {...LJ} stroke={A.hex} strokeWidth={10} /><Et x={300} y={620} w={340} cor={A.hex}>joelho ruim</Et></g></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><g transform="translate(290 460) scale(0.5)"><Mp a="você" b="mercado" /></g><Tt x={290} y={680} s={54} cor={C.text}>no mapa</Tt><path d="M540 270 V700" {...LJ} stroke={C.muted} strokeWidth={8} /><g transform="translate(546 245) scale(0.44)"><Rua cor={A.hex} /></g><Tt x={790} y={680} s={54} cor={A.hex}>a pé</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, vv - 0.12, 0.2))} size={58}>O ANÚNCIO <G>ESCONDE TAMBÉM</G></TituloFolha>
      <TituloFolha p={prog(t, vv + 0.13, 0.3) * (1 - prog(t, qa - 0.12, 0.2))} size={58}>VÁ E VOLTE <G>A PÉ</G></TituloFolha>
      <TituloFolha p={prog(t, qa + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>TEM QUEM <G>AGRADEÇA</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>NO MAPA, <G>TUDO É PLANO</G></TituloFolha>
    </div>
  );
};
