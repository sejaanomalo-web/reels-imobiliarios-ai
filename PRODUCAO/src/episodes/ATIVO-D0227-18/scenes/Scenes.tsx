import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0227-18 — "A cidade que pede licença" (grade 27/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: o casario e o pincel parado, a cidade inteira em 1933, a proteção de 1938, a rua comum com uma casa marcada.
 * Folha 2 (mergulho): a casa antiga, os três balcões, a vizinha, o anúncio reescrito, história e regra. Desenho simplificado, sem mapa real.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const VERDE_P = A.hex;
/** Casa colonial em linha (~244 × 232, base em 0): `aro` 0–1 marca de protegida. */
export const Cln: React.FC<{ x: number; y: number; s?: number; cor?: string; aro?: number }> = ({ x, y, s = 1, cor = C.text, aro = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ}><path d="M-100 0 V-180 H100 V0 Z" fill={ESC} stroke={cor} strokeWidth={11} /><path d="M-124 -180 H124 L94 -234 H-94 Z" fill={ESC} stroke={cor} strokeWidth={11} /><path d="M-52 -192 L-40 -224 M0 -192 V-224 M52 -192 L40 -224" stroke={C.muted} strokeWidth={8} /><path d="M-24 0 V-88 Q0 -108 24 -88 V0 M-80 -56 V-124 Q-62 -140 -44 -124 V-56 Z M44 -56 V-124 Q62 -140 80 -124 V-56 Z" stroke={cor} strokeWidth={10} />{aro > 0.02 ? <rect x={-146} y={-264} width={292} height={284} rx={26} stroke={A.hex} strokeWidth={13} strokeDasharray="30 20" opacity={aro} /> : null}</g>;
/** Igreja de duas torres (~260 × 300, base em 0). */
const Igj: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={11}><path d="M-120 0 V-210 Q-90 -260 -60 -210 V0 M60 0 V-210 Q90 -260 120 -210 V0" fill={ESC} /><path d="M-60 0 V-160 Q0 -230 60 -160 V0 Z" fill={ESC} /><path d="M-24 0 V-70 Q0 -92 24 -70 V0 M0 -210 V-262 M-18 -244 H18" /><circle cy={-126} r={20} /></g>;
/** Pincel parado (~150 × 150, ponta em 0). */
const Pnc: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y}) rotate(38)`} {...LJ} stroke={A.hex} strokeWidth={11}><path d="M-30 0 V-60 H30 V0 Q16 -18 0 0 Q-16 -18 -30 0 Z" fill={A.hex} /><path d="M-38 -60 H38 V-92 H-38 Z M-13 -92 V-190 Q0 -206 13 -190 V-92" fill={ESC} /></g>;
/** Ladeira com casario e igreja: `n` 0–1 traço aceso. */
export const Ldr: React.FC<{ n: number }> = ({ n }) => { const k = n > 0.5 ? VERDE_P : C.text; return <g><path d="M60 660 Q300 620 520 520 T1020 380" {...LJ} stroke={C.muted} strokeWidth={10} /><Cln x={190} y={640} s={0.95} cor={k} /><Cln x={420} y={568} s={0.95} cor={k} /><Igj x={660} y={474} s={0.95} cor={k} /><Cln x={890} y={420} s={0.9} cor={k} /></g>; };
/** Carimbo inclinado (~`w` × 130). */
const Cb2: React.FC<{ x: number; y: number; w: number; cor: string; p: number; r?: number; s?: number; children: string }> = ({ x, y, w, cor, p, r = -5, s = 78, children }) => p < 0.02 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${1.3 - 0.3 * p})`} opacity={p}><rect x={-w / 2} y={-68} width={w} height={136} rx={16} {...LJ} stroke={cor} strokeWidth={13} fill={ESC} /><Tt x={0} y={28} s={s} cor={cor}>{children}</Tt></g>;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · Ouro Preto e a sua rua ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.a_antiga - 0.3;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const cid = c.t_preto - 0.7, pro = c.p_oficial - 1.7, rua = c.v_anuncio - 3.6, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, cid), q2 = w(cid, pro), q3 = w(pro, rua), q4 = prog(t, rua, 0.25);
  const rg = prog(t, c.p_oficial - 1.3, 0.9, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_pintar, s: 1.0, e: ease.inOut }, { t: c.h_licenca, s: 1.02, e: ease.inOut }, { t: c.t_preto, s: 1.0, e: ease.inOut }, { t: c.t_inteira, s: 1.02, e: ease.inOut }, { t: c.t_monumento, s: 1.0, e: ease.inOut }, { t: c.p_oficial, s: 1.02, e: ease.inOut }, { t: c.p_autorizacao, s: 1.0, e: ease.inOut }, { t: c.v_anuncio, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><path d="M80 640 H1000" {...LJ} stroke={C.muted} strokeWidth={10} /><Cln x={370} y={640} s={2.1} /><Pnc x={560} y={430} /><g opacity={0.25 + 0.75 * li(c.h_licenca)} {...LJ}><path d="M700 250 H930 V560 H700 Z" stroke={li(c.h_licenca) > 0.5 ? A.hex : C.text} strokeWidth={12} fill={ESC} /><Tt x={815} y={340} s={54} cor={li(c.h_licenca) > 0.5 ? A.hex : C.text}>licença</Tt><path d="M740 390 H890 M740 440 H890 M740 500 H830" stroke={C.muted} strokeWidth={10} /></g><Tt x={540} y={740} s={54} cor={C.text}>até para pintar</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Ldr n={li(c.t_inteira)} /><Tt x={230} y={220} s={66} cor={C.text} o={li(c.t_preto)}>Ouro Preto</Tt><Cb2 x={790} y={640} w={330} cor={A.hex} p={li(c.t_inteira - 0.9)} s={92}>1933</Cb2><Tt x={330} y={746} s={50} cor={A.hex} o={li(c.t_monumento)}>monumento nacional</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3} {...LJ}><path d="M190 220 H890" stroke={C.muted} strokeWidth={12} /><path d={`M190 220 H${190 + 700 * rg}`} stroke={A.hex} strokeWidth={16} /><circle cx={190} cy={220} r={22} fill={C.text} stroke={C.text} strokeWidth={6} /><circle cx={890} cy={220} r={26} fill={rg > 0.95 ? A.hex : ESC} stroke={A.hex} strokeWidth={10} /><Tt x={200} y={156} s={62} cor={C.text}>1933</Tt><Tt x={880} y={156} s={62} cor={A.hex} o={prog(rg, 0.8, 0.2)}>1938</Tt><Tt x={540} y={320} s={56} cor={A.hex} o={li(c.p_oficial)}>cidade protegida</Tt><Cln x={300} y={690} s={1.2} aro={li(c.p_oficial)} /><g opacity={0.3 + 0.7 * li(c.p_autorizacao - 0.3)}><path d="M500 560 H580 M556 530 L588 560 L556 590" stroke={C.text} strokeWidth={13} /><rect x={620} y={420} width={330} height={270} rx={20} stroke={li(c.p_autorizacao) > 0.5 ? A.hex : C.text} strokeWidth={12} fill={ESC} /><Tt x={785} y={520} s={48} cor={C.text}>autorização</Tt><path d="M730 600 l38 40 l76 -84" stroke={A.hex} strokeWidth={18} opacity={li(c.p_autorizacao)} /></g><Tt x={785} y={752} s={46} cor={C.text} o={li(c.p_autorizacao)}>antes da obra</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4} {...LJ}><path d="M80 600 H1000" stroke={C.muted} strokeWidth={10} /><path d="M120 600 V400 H330 V600 M100 400 L225 300 L350 400 M190 600 V500 H260 V600" stroke={C.text} strokeWidth={11} fill={ESC} /><path d="M750 600 V330 H960 V600 Z M800 400 H840 M870 400 H910 M800 480 H840 M870 480 H910" stroke={C.text} strokeWidth={11} fill={ESC} /><Cln x={550} y={600} s={1.15} aro={li(c.v_anuncio - 1.7)} /><Tt x={540} y={720} s={58} cor={A.hex} o={li(c.v_anuncio - 1.7)}>esta é protegida?</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={660} s={54} cor={C.text}>dá para</Tt><Tt x={540} y={724} s={54} cor={C.text}>reformar?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, cid - 0.12, 0.2))} size={58}>PRECISA <G>DE LICENÇA</G></TituloFolha>
      <TituloFolha p={prog(t, cid + 0.13, 0.3) * (1 - prog(t, pro - 0.12, 0.2))} size={58}>A CIDADE <G>INTEIRA</G></TituloFolha>
      <TituloFolha p={prog(t, pro + 0.13, 0.3) * (1 - prog(t, rua - 0.12, 0.2))} size={58}>PRIMEIRO <G>O PAPEL</G></TituloFolha>
      <TituloFolha p={prog(t, rua + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>NÃO É <G>SÓ LÁ</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a casa antiga do anúncio ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_antiga - 0.75, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const lug = c.a_lugares - 1.0, viz = c.a_protegida - 1.1, an = c.a_escreva - 0.6, pr = c.d_historia - 0.8, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, lug), q2 = w(lug, viz), q3 = w(viz, an), q4 = w(an, pr), q5 = prog(t, pr, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_antiga, s: 1.0, e: ease.inOut }, { t: c.a_lugares, s: 1.02, e: ease.inOut }, { t: c.a_prefeitura, s: 1.0, e: ease.inOut }, { t: c.a_estado, s: 1.02, e: ease.inOut }, { t: c.a_iphan, s: 1.0, e: ease.inOut }, { t: c.a_protegida, s: 1.02, e: ease.inOut }, { t: c.a_vizinha, s: 1.0, e: ease.inOut }, { t: c.a_mudar, s: 1.02, e: ease.inOut }, { t: c.a_escreva, s: 1.0, e: ease.inOut }, { t: c.d_historia, s: 1.02, e: ease.inOut }, { t: c.d_regra, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M80 640 H1000" {...LJ} stroke={C.muted} strokeWidth={10} /><Cln x={400} y={640} s={2.1} cor={li(c.a_antiga) > 0.5 ? A.hex : C.text} /><Gt x={790} y={636} s={2.2} cor={C.text} /><path d="M640 270 H930 V370 H800 L770 406 L764 370 H640 Z" {...LJ} stroke={C.text} strokeWidth={11} fill={ESC} opacity={li(c.a_antiga + 1.6)} /><Tt x={785} y={338} s={48} cor={C.text} o={li(c.a_antiga + 1.6)}>derrubo?</Tt><Tt x={540} y={740} s={54} cor={C.text}>casa antiga à venda</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2} {...LJ}>{([["prefeitura", c.a_prefeitura], ["estado", c.a_estado], ["Iphan", c.a_iphan]] as [string, number][]).map(([x, k], i) => { const q = li(k), y = 210 + i * 200; return <g key={x} opacity={0.4 + 0.6 * q}><rect x={130} y={y - 76} width={820} height={152} rx={24} stroke={q > 0.5 ? A.hex : C.text} strokeWidth={12} fill={ESC} /><circle cx={214} cy={y} r={40} stroke={q > 0.5 ? A.hex : C.text} strokeWidth={10} fill={ESC} /><Tt x={214} y={y + 18} s={50} cor={q > 0.5 ? A.hex : C.text}>{String(i + 1)}</Tt><Tt x={580} y={y + 24} s={72} cor={C.text}>{x}</Tt></g>; })}</g> : null}
          {q3 > 0.01 ? <g opacity={q3} {...LJ}><path d="M80 520 H1000" stroke={C.muted} strokeWidth={10} /><Cln x={320} y={520} s={1.25} aro={li(c.a_protegida)} /><Cln x={760} y={520} s={1.25} cor={C.muted} aro={li(c.a_vizinha)} /><Tt x={320} y={156} s={54} cor={C.text}>a casa</Tt><Tt x={760} y={156} s={54} cor={C.text}>a vizinha</Tt><g opacity={0.3 + 0.7 * li(c.a_mudar - 0.4)}><path d="M170 690 l28 30 l56 -64" stroke={A.hex} strokeWidth={16} /><Tt x={372} y={712} s={56} cor={C.text}>pode</Tt><path d="M590 664 l52 52 M642 664 l-52 52" stroke={C.warn} strokeWidth={16} /><Tt x={800} y={712} s={56} cor={C.text}>não pode</Tt></g></g> : null}
          {q4 > 0.01 ? <g opacity={q4} {...LJ}><rect x={150} y={90} width={780} height={640} rx={24} stroke={C.text} strokeWidth={14} fill={ESC} /><Tt x={540} y={180} s={56} cor={C.muted}>anúncio</Tt><path d="M210 220 H870" stroke={C.muted} strokeWidth={8} /><Cln x={540} y={440} s={0.82} /><Tt x={540} y={560} s={78} cor={A.hex} o={li(c.a_escreva + 0.9)}>imóvel protegido</Tt><Tt x={540} y={660} s={54} cor={C.text} o={li(c.a_escreva + 2.0)}>reforma com autorização</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M80 660 H1000" {...LJ} stroke={C.muted} strokeWidth={10} /><Cln x={540} y={660} s={1.75} cor={A.hex} /><Tt x={215} y={196} s={62} cor={C.text} o={li(c.d_historia)}>história</Tt><Cb2 x={840} y={180} w={270} cor={A.hex} p={li(c.d_regra)} s={78}>regra</Cb2></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, lug - 0.12, 0.2))} size={58}>ANTES DE <G>DIZER QUE PODE</G></TituloFolha>
      <TituloFolha p={prog(t, lug + 0.13, 0.3) * (1 - prog(t, viz - 0.12, 0.2))} size={58}>TRÊS <G>LUGARES</G></TituloFolha>
      <TituloFolha p={prog(t, viz + 0.13, 0.3) * (1 - prog(t, an - 0.12, 0.2))} size={58}>TRÊS <G>PERGUNTAS</G></TituloFolha>
      <TituloFolha p={prog(t, an + 0.13, 0.3) * (1 - prog(t, pr - 0.12, 0.2))} size={58}>ESCREVA <G>NO ANÚNCIO</G></TituloFolha>
      <TituloFolha p={prog(t, pr + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>HISTÓRIA <G>E REGRA</G></TituloFolha>
    </div>
  );
};
