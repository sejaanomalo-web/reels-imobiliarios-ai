import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0302-18 — "A caixa que ninguém abre" (grade 02/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: saco por saco, caminhão → chão → navio, a caixa de McLean, o custo por tonelada (US$ 5,86 → US$ 0,16).
 * Folha 2 (mergulho): três pedem os mesmos papéis, o arquivo antigo, a caixa com cinco papéis, data no nome, link certo, caixa fechada. Navio e caixa em desenho simplificado.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Contêiner em linha (centro em 0): `w`×`h`, `on` aceso. */
export const Ctn: React.FC<{ x: number; y: number; w?: number; h?: number; on?: boolean; cor?: string }> = ({ x, y, w = 300, h = 130, on = false, cor }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={cor ?? (on ? A.hex : C.text)}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} strokeWidth={13} fill={ESC} />{Array.from({ length: Math.max(2, Math.round(w / 46)) - 1 }, (_, i, ) => <path key={i} d={`M${-w / 2 + (w / Math.max(2, Math.round(w / 46))) * (i + 1)} ${-h / 2 + 22} V${h / 2 - 22}`} strokeWidth={8} opacity={0.6} />)}</g>;
/** Navio cargueiro em linha (~620 × 200; linha d'água em 0). */
export const Nav: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ}><path d="M-320 -96 H320 L262 30 H-272 Z" stroke={C.text} strokeWidth={14} fill={ESC} /><path d="M-290 -96 V-196 H-186 V-96 M-270 -196 V-244 H-216 V-196" stroke={C.text} strokeWidth={12} fill={ESC} /><path d="M-264 -156 H-212" stroke={C.muted} strokeWidth={12} /></g>;
/** Ondas. */
const Ond: React.FC<{ y: number; t: number }> = ({ y, t }) => <path d={`M${60 - ((t * 26) % 80)} ${y} ${Array.from({ length: 13 }, () => "q20 -20 40 0 t40 0").join(" ")}`} {...LJ} stroke={C.muted} strokeWidth={9} />;
/** Saco em linha (~80 × 70). */
const Sco: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ}><path d="M-34 32 Q-48 -8 -20 -22 L-28 -38 H28 L20 -22 Q48 -8 34 32 Z" stroke={cor} strokeWidth={11} fill={ESC} /></g>;
/** Caminhão em linha (~330 × 190; chão em 0). */
const Cmh: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={C.text}><path d="M-190 -44 H120" strokeWidth={14} /><path d="M120 -44 V-150 H172 L206 -96 V-44 Z M140 -130 H164 L182 -98 H140 Z" strokeWidth={12} fill={ESC} />{[-140, -70, 150].map((k) => <circle key={k} cx={k} cy={-24} r={24} strokeWidth={11} fill={ESC} />)}</g>;
/** Papel em linha com nome. */
const Ppl: React.FC<{ x: number; y: number; s?: number; on?: boolean; cor?: string }> = ({ x, y, s = 1, on = false, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ}><path d="M-36 -46 H16 L36 -26 V46 H-36 Z" stroke={cor ?? (on ? A.hex : C.text)} strokeWidth={10} fill={ESC} /><path d="M-16 -8 H16 M-16 16 H8" stroke={C.muted} strokeWidth={8} /></g>;
/** Carimbo inclinado (~`w` × 130). */
const Cb2: React.FC<{ x: number; y: number; w: number; cor: string; p: number; r?: number; s?: number; children: string }> = ({ x, y, w, cor, p, r = -5, s = 78, children }) => p < 0.02 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${1.3 - 0.3 * p})`} opacity={p}><rect x={-w / 2} y={-68} width={w} height={136} rx={16} {...LJ} stroke={cor} strokeWidth={13} fill={ESC} /><Tt x={0} y={28} s={s} cor={cor}>{children}</Tt></g>;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · o porto ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.v_muda - 0.35;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const tir = c.t_caminhao - 0.9, mcl = c.p_caminhoes - 1.2, cus = c.p_tonelada - 1.9, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, tir), q2 = w(tir, mcl), q3 = w(mcl, cus), q4 = prog(t, cus, 0.25);
  const a1 = prog(t, c.t_caminhao - 0.2, 0.8, ease.inOut), a2 = prog(t, c.t_chao + 0.1, 0.8, ease.inOut), volta = li(c.t_chegada + 0.6);
  const sx = 210 + 330 * a1 + 330 * a2, sy = 470 - 120 * Math.sin(Math.PI * a1) - 120 * Math.sin(Math.PI * a2);
  const ice = prog(t, c.p_caixa - 0.6, 0.6, ease.inOut), anda = prog(t, c.p_caixa + 0.1, 0.9, ease.inOut), baixa = prog(t, c.p_caixa + 1.0, 0.6, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_navio, s: 1.0, e: ease.inOut }, { t: c.h_dias, s: 1.02, e: ease.inOut }, { t: c.h_saco, s: 1.0, e: ease.inOut }, { t: c.t_caminhao, s: 1.02, e: ease.inOut }, { t: c.t_chao, s: 1.0, e: ease.inOut }, { t: c.t_chegada, s: 1.02, e: ease.inOut }, { t: c.p_caminhoes, s: 1.0, e: ease.inOut }, { t: c.p_caixa, s: 1.02, e: ease.inOut }, { t: c.p_tonelada, s: 1.0, e: ease.inOut }, { t: c.p_dolares, s: 1.02, e: ease.inOut }, { t: c.p_centavos, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Ond y={700} t={t} /><g transform="translate(1320 0) scale(-1 1)"><Nav x={660} y={650} s={1.0} /></g><path d="M80 640 H290 L410 556" {...LJ} stroke={C.text} strokeWidth={13} />{[0, 1, 2].map((i) => { const k = ((t * 0.26 + i / 3) % 1); const x = 90 + 330 * k, y = 634 - (k > 0.62 ? (k - 0.62) * 220 : 0); return <g key={i} opacity={Math.min(1, k * 8, (1 - k) * 8)}><Gt x={x} y={y} s={1.0} cor={C.text} /><Sco x={x + 4} y={y - 148} s={0.8} cor={A.hex} /></g>; })}{Array.from({ length: Math.min(9, Math.floor(prog(t, 0.2, 5, ease.linear) * 10)) }, (_, i) => <Sco key={i} x={446 + (i % 5) * 84} y={516 - Math.floor(i / 5) * 68} s={0.9} />)}<Tt x={290} y={170} s={64} cor={C.text}>antes de 1956</Tt><Tt x={760} y={270} s={96} cor={C.warn} o={li(c.h_dias)}>dias</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><path d="M80 600 H700" {...LJ} stroke={C.text} strokeWidth={13} /><Cmh x={190} y={594} s={0.66} /><Ond y={660} t={t} /><Nav x={870} y={620} s={0.4} />{([["caminhão", 200], ["chão", 540], ["navio", 870]] as [string, number][]).map(([x, px], i) => <Tt key={x} x={px} y={760} s={52} cor={(i === 0 ? a1 < 0.4 : i === 1 ? a1 > 0.6 && a2 < 0.4 : a2 > 0.6) ? A.hex : C.text}>{x}</Tt>)}<Sco x={540} y={560} s={0.9} cor={C.muted} /><Sco x={sx} y={sy} s={1.5} cor={A.hex} /><path d="M250 330 Q375 210 500 330 M480 296 L502 334 L460 336" {...LJ} stroke={A.hex} strokeWidth={11} opacity={0.35 + 0.65 * a1} /><path d="M590 330 Q715 210 840 330 M820 296 L842 334 L800 336" {...LJ} stroke={A.hex} strokeWidth={11} opacity={0.35 + 0.65 * a2} /><g opacity={volta}><path d="M850 170 Q540 60 230 170 M262 134 L226 172 L274 184" {...LJ} stroke={C.warn} strokeWidth={13} /><rect x={330} y={76} width={420} height={96} rx={18} {...LJ} stroke={C.warn} strokeWidth={10} fill={ESC} /><Tt x={540} y={144} s={58} cor={C.warn}>tudo de novo</Tt></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><path d="M80 640 H470" {...LJ} stroke={C.text} strokeWidth={13} /><Ond y={710} t={t} /><Nav x={760} y={670} s={0.74} /><Cmh x={260} y={634} s={0.9} /><g opacity={ice}><path d="M170 60 V90 H900 V60 M170 74 H900" {...LJ} stroke={C.muted} strokeWidth={11} /><path d={`M${232 + 556 * anda} 80 V${490 - 260 * ice + 256 * baixa - 56}`} {...LJ} stroke={C.muted} strokeWidth={8} /></g><Ctn x={232 + 556 * anda} y={536 - 260 * ice + 256 * baixa} w={270} h={104} on={ice > 0.1} /><Tt x={600} y={420} s={58} cor={C.text} o={prog(t, mcl + 0.4, 0.3) * (1 - ice)}>Malcom McLean</Tt><Tt x={530} y={420} s={66} cor={A.hex} o={li(c.p_caixa) * (1 - prog(t, c.p_caixa + 0.9, 0.2))}>uma caixa só</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><path d="M100 700 H980" {...LJ} stroke={C.text} strokeWidth={13} /><Tt x={540} y={130} s={56} cor={C.text}>carregar 1 tonelada</Tt><path d={`M210 700 V${700 - 420 * prog(t, c.p_dolares - 1.0, 0.8, ease.out)} H430 V700`} {...LJ} stroke={C.text} strokeWidth={13} fill={ESC} /><Tt x={320} y={250} s={74} cor={C.text} o={li(c.p_dolares)}>US$ 5,86</Tt>{[0, 1, 2, 3].map((i) => <Sco key={i} x={280 + (i % 2) * 84} y={650 - Math.floor(i / 2) * 80} s={0.86} cor={C.muted} />)}<g opacity={li(c.p_centavos - 0.7)}><path d="M650 700 V688 H870 V700" {...LJ} stroke={A.hex} strokeWidth={15} fill={A.hex} /><Ctn x={760} y={450} w={230} h={96} on /><path d="M760 530 V640 M732 612 L760 644 L788 612" {...LJ} stroke={A.hex} strokeWidth={13} /></g><Tt x={760} y={330} s={86} cor={A.hex} o={li(c.p_centavos - 0.3)}>US$ 0,16</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={56} cor={C.text}>e a sua</Tt><Tt x={540} y={724} s={56} cor={C.text}>venda?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, tir - 0.12, 0.2))} size={58}>SACO <G>POR SACO</G></TituloFolha>
      <TituloFolha p={prog(t, tir + 0.13, 0.3) * (1 - prog(t, mcl - 0.12, 0.2))} size={58}>TIRA, PÕE, <G>TIRA DE NOVO</G></TituloFolha>
      <TituloFolha p={prog(t, mcl + 0.13, 0.3) * (1 - prog(t, cus - 0.12, 0.2))} size={58}>E SE FOSSE <G>UMA SÓ?</G></TituloFolha>
      <TituloFolha p={prog(t, cus + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>O CUSTO <G>DESPENCOU</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a pasta do imóvel ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_muda - 0.8, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const cel = c.a_celular - 1.1, cx = c.a_antigo + 0.55, dat = c.a_data - 1.0, lin = c.a_link - 1.7, arr = c.d_arrume - 0.55, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, cel), q2 = w(cel, cx), q3 = w(cx, dat), q4 = w(dat, lin), q5 = w(lin, arr), q6 = prog(t, arr, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const via = prog(t, c.d_fechada - 1.0, 1.6, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_muda, s: 1.0, e: ease.inOut }, { t: c.v_comprador, s: 1.02, e: ease.inOut }, { t: c.v_banco, s: 1.0, e: ease.inOut }, { t: c.v_cartorio, s: 1.02, e: ease.inOut }, { t: c.a_celular, s: 1.0, e: ease.inOut }, { t: c.a_antigo, s: 1.02, e: ease.inOut }, { t: c.a_pasta, s: 1.0, e: ease.inOut }, { t: c.a_matricula, s: 1.02, e: ease.inOut }, { t: c.a_boleto, s: 1.0, e: ease.inOut }, { t: c.a_planta, s: 1.02, e: ease.inOut }, { t: c.a_autorizacao, s: 1.0, e: ease.inOut }, { t: c.a_data, s: 1.02, e: ease.inOut }, { t: c.a_link, s: 1.0, e: ease.inOut }, { t: c.a_pessoal, s: 1.02, e: ease.inOut }, { t: c.d_arrume, s: 1.0, e: ease.inOut }, { t: c.d_fechada, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Gt x={540} y={300} s={1.7} cor={A.hex} /><Tt x={690} y={220} s={54} cor={A.hex}>você</Tt>{([["comprador", 210, c.v_comprador], ["banco", 540, c.v_banco], ["cartório", 870, c.v_cartorio]] as [string, number, number][]).map(([x, px, k]) => { const q = li(k); return <g key={x} opacity={0.35 + 0.65 * q}><path d={`M${540 + (px - 540) * 0.16} 330 L${px} 440`} {...LJ} stroke={q > 0.5 ? A.hex : C.muted} strokeWidth={10} strokeDasharray="16 16" /><rect x={px - 150} y={460} width={300} height={250} rx={22} {...LJ} stroke={q > 0.5 ? A.hex : C.text} strokeWidth={12} fill={ESC} /><Ppl x={px} y={550} s={1.25} on={q > 0.5} /><Tt x={px} y={680} s={52} cor={C.text}>{x}</Tt></g>; })}</g> : null}
          {q2 > 0.01 ? <g opacity={q2}><rect x={120} y={70} width={440} height={700} rx={48} {...LJ} stroke={C.text} strokeWidth={14} fill={ESC} /><path d="M290 112 H390" {...LJ} stroke={C.muted} strokeWidth={11} />{["matricula", "matricula 2", "scan velho", "foto doc"].map((x, i) => { const on = i === Math.floor(Math.min(2, Math.max(0, (t - cel) * 1.6))); return <g key={x}><rect x={160} y={160 + i * 144} width={360} height={118} rx={18} {...LJ} stroke={on ? A.hex : C.muted} strokeWidth={10} fill={ESC} /><Tt x={340} y={236 + i * 144} s={50} cor={C.text}>{x}</Tt></g>; })}<Gt x={800} y={766} s={2.2} cor={C.text} /><Cb2 x={770} y={250} w={350} cor={C.warn} p={li(c.a_antigo)} s={78}>antigo</Cb2></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><path d="M110 90 V770 H970 V90" {...LJ} stroke={A.hex} strokeWidth={16} /><path d="M80 90 H140 M940 90 H1000" {...LJ} stroke={A.hex} strokeWidth={16} />{([["matrícula atualizada", c.a_matricula], ["IPTU", c.a_boleto - 0.9], ["boleto do condomínio", c.a_boleto], ["planta", c.a_planta], ["autorização do dono", c.a_autorizacao]] as [string, number][]).map(([x, k], i) => { const q = prog(t, k - 0.4, 0.35, ease.out); return <g key={x} opacity={0.3 + 0.7 * q} transform={`translate(0 ${-26 * (1 - q)})`}><rect x={150} y={112 + i * 128} width={780} height={110} rx={18} {...LJ} stroke={q > 0.5 ? C.text : C.muted} strokeWidth={10} fill={ESC} /><Ppl x={220} y={167 + i * 128} s={0.82} on={q > 0.5} /><Tt x={580} y={186 + i * 128} s={56} cor={C.text}>{x}</Tt></g>; })}</g> : null}
          {q4 > 0.01 ? <g opacity={q4}><path d="M270 90 H730 L810 170 V750 H270 Z M730 90 V170 H810" {...LJ} stroke={C.text} strokeWidth={14} fill={ESC} /><path d="M340 560 H740 M340 620 H740 M340 680 H600" {...LJ} stroke={C.muted} strokeWidth={11} /><Tt x={530} y={250} s={64} cor={C.text}>matrícula</Tt><g opacity={0.35 + 0.65 * li(c.a_data)}><rect x={160} y={320} width={760} height={150} rx={26} {...LJ} stroke={A.hex} strokeWidth={14} fill={ESC} /><Tt x={540} y={422} s={84} cor={A.hex}>02-03-2027</Tt></g></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><Ctn x={260} y={250} w={320} h={190} on /><Tt x={260} y={410} s={52} cor={C.text}>a sua caixa</Tt><path d={`M440 250 H${440 + 330 * prog(t, c.a_link - 0.4, 0.6, ease.inOut)}`} {...LJ} stroke={A.hex} strokeWidth={13} strokeDasharray="22 18" /><Tt x={605} y={200} s={62} cor={A.hex} o={li(c.a_link)}>link</Tt><Gt x={880} y={390} s={1.9} cor={C.text} /><g opacity={li(c.a_link + 1.0)}><Ppl x={560} y={350} s={0.9} on /><Ppl x={660} y={350} s={0.9} on /></g><g opacity={0.35 + 0.65 * li(c.a_pessoal)}><rect x={270} y={510} width={540} height={230} rx={26} {...LJ} stroke={C.warn} strokeWidth={13} fill={ESC} /><circle cx={376} cy={596} r={38} {...LJ} stroke={C.text} strokeWidth={10} /><path d="M314 692 Q376 620 438 692" {...LJ} stroke={C.text} strokeWidth={10} /><Tt x={630} y={616} s={54} cor={C.text}>pessoal</Tt><Tt x={630} y={690} s={54} cor={C.warn} o={li(c.a_pessoal + 0.4)}>fica fora</Tt></g></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><path d="M80 640 H1000" {...LJ} stroke={C.text} strokeWidth={13} /><path d="M120 710 H960" {...LJ} stroke={C.muted} strokeWidth={9} strokeDasharray="46 34" strokeDashoffset={via * 500} /><g transform={`translate(${-90 + 150 * via} 0)`}><Cmh x={500} y={632} s={1.55} /><Ctn x={430} y={450} w={440} h={210} on /><g opacity={li(c.d_arrume)}><circle cx={430} cy={450} r={62} {...LJ} stroke={A.hex} strokeWidth={13} fill={ESC} /><path d="M400 452 L422 474 L464 426" {...LJ} stroke={A.hex} strokeWidth={17} /></g></g><Tt x={540} y={190} s={62} cor={A.hex} o={li(c.d_fechada)}>viaja fechada</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, cel - 0.12, 0.2))} size={58}>TODOS PEDEM <G>O MESMO</G></TituloFolha>
      <TituloFolha p={prog(t, cel + 0.13, 0.3) * (1 - prog(t, cx - 0.12, 0.2))} size={58}>QUAL É <G>O CERTO?</G></TituloFolha>
      <TituloFolha p={prog(t, cx + 0.13, 0.3) * (1 - prog(t, dat - 0.12, 0.2))} size={58}>CINCO PAPÉIS, <G>UMA CAIXA</G></TituloFolha>
      <TituloFolha p={prog(t, dat + 0.13, 0.3) * (1 - prog(t, lin - 0.12, 0.2))} size={58}>A DATA <G>NO NOME</G></TituloFolha>
      <TituloFolha p={prog(t, lin + 0.13, 0.3) * (1 - prog(t, arr - 0.12, 0.2))} size={58}>SÓ O <G>NECESSÁRIO</G></TituloFolha>
      <TituloFolha p={prog(t, arr + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>ARRUME <G>UMA VEZ</G></TituloFolha>
    </div>
  );
};
