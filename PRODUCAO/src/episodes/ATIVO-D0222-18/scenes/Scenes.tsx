import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0222-18 — "O teatro dentro do buraco" (grade 22/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a pedreira escavada, o lago, a estrutura de tubos em 75 dias e o projeto que usou o buraco.
 * Folha 2 (mergulho): terreno em declive visto da rua, três medidas, o desenho com garagem na rua e andar embaixo, o engenheiro, o buraco que vira andar. Desenho simplificado, fora de escala.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const VERDE_P = A.hex;
/** Pedreira em corte com o teatro: `cv` 0–1 escavada, `lg` lago, `tb` 0–1 tubos montados, `ct` 0–1 contorno aceso. */
export const Ped: React.FC<{ cv: number; lg?: number; tb?: number; ct?: number }> = ({ cv, lg = 0, tb = 0, ct = 0 }) => { const f = 300 + 380 * cv, cor = ct > 0.5 ? VERDE_P : C.text, meio = (300 + f) / 2; return <g {...LJ}><path d={`M70 300 H210 L232 ${300 + (meio - 300) * 0.5} H262 L286 ${meio} H312 L336 ${f} H744 L768 ${meio} H794 L818 ${300 + (meio - 300) * 0.5} H848 L870 300 H1010`} stroke={cor} strokeWidth={ct > 0.5 ? 15 : 12} />{cv > 0.6 ? <path d="M120 350 l34 34 M180 420 l30 30 M130 470 l40 40 M940 350 l-34 34 M890 430 l-30 30 M950 480 l-40 40" stroke={C.muted} strokeWidth={7} /> : null}{lg > 0.02 ? <g opacity={lg}><path d="M340 636 Q390 618 440 636 T540 636 T640 636 T740 636" stroke={C.text} strokeWidth={9} /><path d="M370 662 Q410 648 450 662 T530 662 T610 662 T690 662" stroke={C.muted} strokeWidth={7} /></g> : null}{tb > 0.02 ? <g stroke={VERDE_P}><g clipPath="url(#pedtb)"><path d="M392 610 V470 Q392 380 540 350 Q688 380 688 470 V610 Z" strokeWidth={12} fill={ESC} /><path d="M392 520 H688 M392 470 H688 M466 610 V388 M540 610 V350 M614 610 V388 M392 610 L466 520 L540 610 L614 520 L688 610 M392 470 L466 388 M688 470 L614 388" strokeWidth={7} /><path d="M430 610 V668 M650 610 V668 M540 610 V668" strokeWidth={13} /></g><clipPath id="pedtb"><rect x={370} y={676 - 346 * tb} width={340} height={346 * tb} /></clipPath></g> : null}</g>; };
/** Pessoa em linha (~100 de altura, pés em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={9}><circle cy={-86} r={14} fill={ESC} /><path d="M0 -70 V-34 L-16 0 M0 -34 L16 0 M-20 -46 L0 -60 L20 -46" /></g>;
/** Etiqueta (~`w` × 84) com texto. */
const Et: React.FC<{ x: number; y: number; w: number; cor: string; o?: number; s?: number; children: string }> = ({ x, y, w, cor, o = 1, s = 48, children }) => o < 0.02 ? null : <g opacity={o}><rect x={x - w / 2} y={y - 42} width={w} height={84} rx={16} {...LJ} stroke={cor} strokeWidth={9} fill={ESC} /><Tt x={x} y={y + 17} s={s} cor={cor}>{children}</Tt></g>;
/** Terreno em declive: rua à esquerda (y 330) descendo até y 690. */
const Decl: React.FC<{ cor?: string }> = ({ cor = C.text }) => <g {...LJ}><path d="M70 330 H330 L900 690 H1010" stroke={cor} strokeWidth={13} /><path d="M100 366 H300 M130 396 H270" stroke={C.muted} strokeWidth={8} /></g>;
/** Casa no declive: `g` 0–1 garagem, `a` 0–1 andar de baixo. */
const Cas: React.FC<{ g: number; a: number }> = ({ g, a }) => <g {...LJ}>{g > 0.02 ? <g opacity={g}><path d="M340 330 V200 H640 V330 Z" stroke={C.text} strokeWidth={12} fill={ESC} /><path d="M320 200 H664" stroke={C.text} strokeWidth={14} /><path d="M366 330 V250 H470 V330 M366 276 H470 M366 302 H470" stroke={C.text} strokeWidth={8} /><path d="M520 246 H606 V300 H520 Z" stroke={C.muted} strokeWidth={8} /></g> : null}{a > 0.02 ? <g opacity={a} stroke={VERDE_P}><path d="M392 344 V372 M392 372 L640 528 M640 344 V480 M340 344 H640" strokeWidth={0} /><path d="M420 340 H660 V470 H545" strokeWidth={13} fill={DS.cor.acento.deep} /><path d="M545 470 L420 388 V340" strokeWidth={13} fill="none" /><path d="M570 372 H640 V440 H570 Z" strokeWidth={8} /><path d="M646 470 V528 M570 470 V482" strokeWidth={11} /></g> : null}</g>;
/** Cota com setas entre dois pontos verticais. */
const Cv: React.FC<{ x: number; y1: number; y2: number; p: number; cor: string }> = ({ x, y1, y2, p, cor }) => p < 0.02 ? null : <g {...LJ} stroke={cor} strokeWidth={10}><path d={`M${x} ${y1} V${y1 + (y2 - y1) * p} M${x - 24} ${y1} H${x + 24} M${x - 24} ${y1 + (y2 - y1) * p} H${x + 24}`} /></g>;

/* ------------------------------------------------ 1 · a pedreira ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.a_declive - 0.8;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const nom = c.t_arame - 1.0, tub = c.p_noventa - 2.2, vir = c.v_tampar - 1.1, li = (k: number) => prog(t, k - 0.35, 0.3);
  const a2 = t > nom && t < tub, a4 = t > vir;
  const tb = t < nom ? prog(t, c.h_teatro - 0.7, 0.6) * (1 - prog(t, nom - 0.3, 0.3)) : t < tub ? 0 : prog(t, c.p_tubos - 1.2, 2.2, ease.linear);
  const cv = t < nom ? prog(t, 0.1, Math.max(1.2, c.h_buraco - 0.2), ease.inOut) : 1;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_buraco, s: 1.0, e: ease.inOut }, { t: c.h_teatro, s: 1.02, e: ease.inOut }, { t: c.t_arame, s: 1.0, e: ease.inOut }, { t: c.t_pedreira, s: 1.02, e: ease.inOut }, { t: c.t_lago, s: 1.0, e: ease.inOut }, { t: c.p_noventa, s: 1.02, e: ease.inOut }, { t: c.p_tubos, s: 1.0, e: ease.inOut }, { t: c.p_setenta, s: 1.02, e: ease.inOut }, { t: c.p_pessoas, s: 1.0, e: ease.inOut }, { t: c.v_tampar, s: 1.02, e: ease.inOut }, { t: c.v_usou, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            <Ped cv={cv} lg={t < nom ? 0 : li(c.t_lago)} tb={tb} ct={a4 ? li(c.v_usou) : 0} />
            {t < nom && cv < 0.98 ? <g {...LJ} stroke={C.text} strokeWidth={10} opacity={0.9}><path d={`M480 ${270 + 380 * cv} l60 -50 l60 50 M540 ${220 + 380 * cv} v-90 M514 ${156 + 380 * cv} l26 -28 l26 28`} /></g> : null}
            {a2 ? <><Et x={540} y={430} w={430} cor={C.text} o={li(c.t_pedreira)} s={50}>pedreira vazia</Et><Tt x={540} y={748} s={52} cor={C.text} o={li(c.t_lago)}>lago no fundo</Tt></> : null}
            {t > tub && t < vir ? <><Et x={250} y={220} w={260} cor={C.text} o={li(c.p_noventa)} s={56}>1992</Et><Et x={800} y={220} w={330} cor={A.hex} o={li(c.p_setenta + 0.4)} s={56}>75 dias</Et><Tt x={540} y={760} s={52} cor={C.text} o={li(c.p_pessoas - 0.6)}>mais de 1.500 pessoas</Tt></> : null}
            {a4 ? <g {...LJ} opacity={prog(t, vir + 0.1, 0.25) * (1 - li(c.v_usou - 0.2))}><path d="M210 300 H870" stroke={C.warn} strokeWidth={14} strokeDasharray="34 24" /><path d="M500 260 L580 340 M580 260 L500 340" stroke={C.warn} strokeWidth={17} opacity={li(c.v_tampar)} /></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={660} s={50} cor={C.text}>e o terreno</Tt><Tt x={540} y={724} s={50} cor={C.text}>que desce?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, nom - 0.12, 0.2))} size={58}>TIRARAM <G>PEDRA DAQUI</G></TituloFolha>
      <TituloFolha p={prog(t, nom + 0.13, 0.3) * (1 - prog(t, tub - 0.12, 0.2))} size={58}>ÓPERA <G>DE ARAME</G></TituloFolha>
      <TituloFolha p={prog(t, tub + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>TUBOS <G>DE AÇO</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>USARAM <G>O BURACO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o declive ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_declive - 1.25, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const tr = c.a_tres - 1.0, de = c.a_desenho - 1.5, cu = c.a_custar - 1.9, bu = c.d_buraco - 1.1, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, tr), q2 = w(tr, de), q3 = w(de, cu), q4 = w(cu, bu), q5 = prog(t, bu, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3), des = li(c.a_desiste);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_desiste, s: 1.0, e: ease.inOut }, { t: c.a_tres, s: 1.02, e: ease.inOut }, { t: c.a_metros, s: 1.0, e: ease.inOut }, { t: c.a_esgoto, s: 1.02, e: ease.inOut }, { t: c.a_vizinho, s: 1.0, e: ease.inOut }, { t: c.a_desenho, s: 1.02, e: ease.inOut }, { t: c.a_garagem, s: 1.0, e: ease.inOut }, { t: c.a_andar, s: 1.02, e: ease.inOut }, { t: c.a_custar, s: 1.0, e: ease.inOut }, { t: c.a_engenheiro, s: 1.02, e: ease.inOut }, { t: c.d_buraco, s: 1.0, e: ease.inOut }, { t: c.d_andar, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Decl /><Gt x={230} y={326} s={1.5} cor={des > 0.5 ? C.warn : C.text} /><path d="M270 250 L720 520" {...LJ} stroke={des > 0.5 ? C.warn : C.muted} strokeWidth={9} strokeDasharray="26 20" /><Et x={730} y={300} w={420} cor={C.warn} o={des} s={52}>é um buraco!</Et><Tt x={190} y={450} s={46} cor={C.text}>rua</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Decl cor={C.muted} /><path d="M330 330 H940" {...LJ} stroke={C.muted} strokeWidth={6} strokeDasharray="18 16" /><Cv x={930} y1={336} y2={684} p={prog(t, c.a_metros - 0.5, 0.5, ease.inOut)} cor={A.hex} /><Et x={770} y={420} w={260} cor={A.hex} o={li(c.a_metros)} s={48}>1 descida</Et>
              <g opacity={li(c.a_esgoto)} {...LJ}><circle cx={190} cy={426} r={36} stroke={C.warn} strokeWidth={12} fill={ESC} /><Tt x={200} y={526} s={48} cor={C.warn}>2 esgoto</Tt><path d="M226 426 H470" stroke={C.warn} strokeWidth={9} strokeDasharray="20 16" /></g>
              <g opacity={li(c.a_vizinho)} {...LJ}><path d="M470 640 V540 L560 474 L650 540 V640 Z M536 640 V580 H584 V640" stroke={C.text} strokeWidth={11} fill={ESC} /><Tt x={560} y={706} s={48} cor={C.text}>3 vizinho</Tt></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Decl /><Cas g={0.35 * li(c.a_desenho - 0.8) + 0.65 * li(c.a_garagem - 0.2)} a={li(c.a_andar)} /><Tt x={490} y={170} s={48} cor={C.text} o={li(c.a_garagem)}>garagem na rua</Tt><g opacity={li(c.a_andar + 0.4)}><path d="M680 410 H900 M868 384 L902 410 L868 436" {...LJ} stroke={A.hex} strokeWidth={12} strokeDasharray="none" /><Tt x={800} y={350} s={52} cor={A.hex}>vista</Tt></g><Tt x={330} y={600} s={48} cor={A.hex} o={li(c.a_andar)}>andar embaixo</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><g opacity={0.45}><Decl /><Cas g={1} a={1} /></g><Et x={740} y={118} w={440} cor={C.warn} o={li(c.a_custar)} s={48}>obra custa mais</Et><g opacity={li(c.a_engenheiro - 0.4)}><Gt x={820} y={640} s={2.4} cor={A.hex} /><path d="M782 408 Q790 372 820 372 Q850 372 858 408 Z M768 410 H872" {...LJ} stroke={A.hex} strokeWidth={9} fill={ESC} /><Et x={345} y={690} w={480} cor={A.hex} s={46}>engenheiro antes</Et></g></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M540 190 V720" {...LJ} stroke={C.muted} strokeWidth={7} strokeDasharray="18 18" /><g opacity={li(c.d_buraco)}><path d="M80 320 H170 L250 600 H390 L450 320 H500" {...LJ} stroke={C.warn} strokeWidth={13} /><Tt x={290} y={720} s={54} cor={C.warn}>buraco</Tt></g><g opacity={0.2 + 0.8 * li(c.d_andar)} {...LJ}><path d="M590 320 H650 L730 600 H870 L930 320 H990" stroke={C.muted} strokeWidth={9} /><path d="M676 320 V210 H900 V320 Z" stroke={C.text} strokeWidth={12} fill={ESC} /><path d="M690 330 H894 V560 H744 Z" stroke={VERDE_P} strokeWidth={13} fill={DS.cor.acento.deep} /><path d="M770 400 H850 V490 H770 Z" stroke={VERDE_P} strokeWidth={9} /><Tt x={795} y={720} s={54} cor={A.hex}>andar</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, tr - 0.12, 0.2))} size={58}>VISTO <G>DA RUA</G></TituloFolha>
      <TituloFolha p={prog(t, tr + 0.13, 0.3) * (1 - prog(t, de - 0.12, 0.2))} size={58}>DESCUBRA <G>TRÊS COISAS</G></TituloFolha>
      <TituloFolha p={prog(t, de + 0.13, 0.3) * (1 - prog(t, cu - 0.12, 0.2))} size={58}>LEVE <G>UM DESENHO</G></TituloFolha>
      <TituloFolha p={prog(t, cu + 0.13, 0.3) * (1 - prog(t, bu - 0.12, 0.2))} size={58}>AVISE <G>ANTES</G></TituloFolha>
      <TituloFolha p={prog(t, bu + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>BURACO <G>OU ANDAR?</G></TituloFolha>
    </div>
  );
};
