import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0223-18 — "O país que trocou o lado da rua" (grade 23/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a rua vista de cima, os carros trocando de lado em 1967, a parada, as placas cobertas e nenhum dia pela metade.
 * Folha 2 (mergulho): a troca da administradora do aluguel, os dois boletos, a data única, os três avisos, o recado e o boleto velho cancelado. Desenho simplificado; boletos ilustrativos.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const VERDE_P = A.hex;
/** Carro visto de cima (~170 × 84), virado para a direita (`v` −1 vira). */
const Cr: React.FC<{ x: number; y: number; v?: number; cor?: string }> = ({ x, y, v = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${v} 1)`} {...LJ} stroke={cor} strokeWidth={10}><rect x={-86} y={-42} width={172} height={84} rx={26} fill={ESC} /><path d="M28 -30 Q44 0 28 30 M-44 -28 Q-54 0 -44 28 M-30 -28 H14 M-30 28 H14" /></g>;
/** Rua vista de cima: `p` 0–1 troca de lado, `m` deslocamento, `n` carros por sentido. */
export const Rua: React.FC<{ p: number; m?: number; cor?: string }> = ({ p, m = 0, cor = C.text }) => { const yA = 360 + 180 * p, yB = 540 - 180 * p; return <g {...LJ}><path d="M60 270 H1020 M60 630 H1020" stroke={C.text} strokeWidth={13} /><path d="M70 450 H1010" stroke={C.muted} strokeWidth={9} strokeDasharray="54 40" /><Cr x={160 + m} y={yA} cor={cor} /><Cr x={560 + m} y={yA} cor={cor} /><Cr x={460 - m} y={yB} v={-1} cor={C.muted} /><Cr x={860 - m} y={yB} v={-1} cor={C.muted} /></g>; };
/** Etiqueta (~`w` × 84) com texto. */
const Et: React.FC<{ x: number; y: number; w: number; cor: string; o?: number; s?: number; children: string }> = ({ x, y, w, cor, o = 1, s = 48, children }) => o < 0.02 ? null : <g opacity={o}><rect x={x - w / 2} y={y - 42} width={w} height={84} rx={16} {...LJ} stroke={cor} strokeWidth={9} fill={ESC} /><Tt x={x} y={y + 17} s={s} cor={cor}>{children}</Tt></g>;
/** Relógio: `h`:`mi`. */
const Rl: React.FC<{ x: number; y: number; h: number; mi: number; cor?: string; s?: number }> = ({ x, y, h, mi, cor = C.text, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={10}><circle r={74} fill={ESC} /><path d="M0 0 V-52" transform={`rotate(${mi * 6})`} /><path d="M0 0 V-34" transform={`rotate(${h * 30 + mi / 2})`} strokeWidth={13} /></g>;
/** Placa de rua: `cap` 0–1 capuz. */
const Pl: React.FC<{ x: number; y: number; cap: number }> = ({ x, y, cap }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={C.text} strokeWidth={10}><path d="M0 40 V150" /><circle r={44} fill={ESC} stroke={VERDE_P} /><path d="M-20 0 H20 M4 -16 L20 0 L4 16" stroke={VERDE_P} />{cap > 0.02 ? <path d="M-56 58 L-48 -34 Q0 -84 48 -34 L56 58 Z" fill={DS.cor.fundo.superficie3} opacity={cap} /> : null}</g>;
/** Boleto (~230 × 150): `cor`, `x` riscado 0–1. */
const Bo: React.FC<{ x: number; y: number; cor: string; lab: string; r?: number; s?: number }> = ({ x, y, cor, lab, r = 0, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ}><rect x={-120} y={-80} width={240} height={160} rx={14} stroke={cor} strokeWidth={10} fill={ESC} /><path d="M-86 30 V60 M-68 30 V60 M-44 30 V60 M-30 30 V60 M-6 30 V60 M14 30 V60 M30 30 V60 M56 30 V60 M82 30 V60" stroke={cor} strokeWidth={8} /><Tt x={0} y={-8} s={52} cor={cor}>{lab}</Tt>{r > 0.02 ? <path d={`M-140 -96 L${-140 + 280 * r} ${-96 + 192 * r}`} stroke={C.warn} strokeWidth={16} /> : null}</g>;
/** Casinha em linha (~200 × 180, base em 0). */
const Ca: React.FC<{ x: number; y: number; cor?: string }> = ({ x, y, cor = C.text }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={cor} strokeWidth={11}><path d="M-90 0 V-100 L0 -180 L90 -100 V0 Z" fill={ESC} /><path d="M-24 0 V-64 H24 V0" /></g>;

/* ------------------------------------------------ 1 · a troca ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.a_administrado - 0.9;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const sue = c.t_suecia - 1.0, par = c.p_dez - 0.2, met = c.v_metade - 1.5, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, sue), q2 = w(sue, par), q3 = w(par, met), q4 = prog(t, met, 0.25);
  const pH = prog(t, c.h_lado - 0.6, 0.9, ease.inOut), pD = prog(t, c.t_direita - 0.9, 0.9, ease.inOut), cap = 1;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_domingo, s: 1.0, e: ease.inOut }, { t: c.h_lado, s: 1.02, e: ease.inOut }, { t: c.t_suecia, s: 1.0, e: ease.inOut }, { t: c.t_esquerda, s: 1.02, e: ease.inOut }, { t: c.t_cinco, s: 1.0, e: ease.inOut }, { t: c.t_direita, s: 1.02, e: ease.inOut }, { t: c.p_dez, s: 1.0, e: ease.inOut }, { t: c.p_placas, s: 1.02, e: ease.inOut }, { t: c.p_data, s: 1.0, e: ease.inOut }, { t: c.v_metade, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Rua p={pH} m={14 * Math.min(t, 6)} cor={VERDE_P} /></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Rua p={pD} m={6 * Math.max(0, t - sue)} cor={VERDE_P} /><Et x={250} y={180} w={300} cor={C.text} o={li(c.t_suecia)} s={54}>3/9/1967</Et><g opacity={li(c.t_cinco)}><Rl x={880} y={170} h={5} mi={0} cor={A.hex} s={0.95} /><Tt x={690} y={188} s={54} cor={A.hex}>5h</Tt></g><Tt x={540} y={730} s={54} cor={pD > 0.5 ? A.hex : C.text} o={li(c.t_esquerda)}>{pD > 0.5 ? "agora, pela direita" : "antes, pela esquerda"}</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Rua p={0} /><g opacity={li(c.p_dez)}><Rl x={200} y={170} h={4} mi={50} cor={C.warn} s={0.95} /><Tt x={456} y={188} s={54} cor={C.warn}>4h50: pare</Tt></g><g opacity={li(c.p_placas)}><Pl x={720} y={130} cap={cap} /><Pl x={900} y={130} cap={cap} /></g><Et x={540} y={726} w={560} cor={A.hex} o={li(c.p_data)} s={52}>data em todo canto</Et></g> : null}
            {q4 > 0.01 ? <g opacity={q4} {...LJ}><path d="M60 270 H1020 M60 630 H1020" stroke={C.text} strokeWidth={13} /><path d="M70 450 H1010" stroke={C.muted} strokeWidth={9} strokeDasharray="54 40" /><Cr x={230} y={360} cor={C.text} /><Cr x={840} y={360} v={-1} cor={C.warn} /><Cr x={840} y={540} cor={C.text} /><Cr x={230} y={540} v={-1} cor={C.warn} /><path d="M430 340 L650 560 M650 340 L430 560" stroke={C.warn} strokeWidth={22} opacity={li(c.v_metade)} /><Tt x={540} y={730} s={54} cor={C.warn}>metade de cada lado</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={660} s={50} cor={C.text}>e na troca</Tt><Tt x={540} y={724} s={50} cor={C.text}>do aluguel?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, sue - 0.12, 0.2))} size={58}>O PAÍS <G>TROCOU DE LADO</G></TituloFolha>
      <TituloFolha p={prog(t, sue + 0.13, 0.3) * (1 - prog(t, par - 0.12, 0.2))} size={58}>FOI <G>NA SUÉCIA</G></TituloFolha>
      <TituloFolha p={prog(t, par + 0.13, 0.3) * (1 - prog(t, met - 0.12, 0.2))} size={58}>TUDO <G>PAROU</G></TituloFolha>
      <TituloFolha p={prog(t, met + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>ISTO <G>NÃO EXISTIU</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a administradora ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_administrado - 1.35, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const ve = c.a_vencimento - 2.7, av = c.a_condominio - 2.4, re = c.a_recado - 0.6, ca = c.a_cancele - 0.05, da = c.d_data - 0.75, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, ve), q2 = w(ve, av), q3 = w(av, re), q4 = w(re, ca), q5 = w(ca, da), q6 = prog(t, da, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_inquilino, s: 1.0, e: ease.inOut }, { t: c.a_velho, s: 1.02, e: ease.inOut }, { t: c.a_cobranca, s: 1.0, e: ease.inOut }, { t: c.a_vencimento, s: 1.02, e: ease.inOut }, { t: c.a_condominio, s: 1.0, e: ease.inOut }, { t: c.a_seguradora, s: 1.02, e: ease.inOut }, { t: c.a_recado, s: 1.0, e: ease.inOut }, { t: c.a_golpe, s: 1.02, e: ease.inOut }, { t: c.a_cancele, s: 1.0, e: ease.inOut }, { t: c.d_data, s: 1.02, e: ease.inOut }, { t: c.d_avisado, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Ca x={540} y={420} /><Tt x={540} y={200} s={48} cor={C.text}>casa alugada</Tt><g opacity={0.3 + 0.7 * li(c.a_velho)}><path d="M440 400 L330 500" {...LJ} stroke={C.text} strokeWidth={9} strokeDasharray="20 16" /><Bo x={260} y={590} cor={C.text} lab="velho" s={1.15} /><Tt x={260} y={750} s={50} cor={C.text} o={li(c.a_velho)}>pagou este</Tt></g><g opacity={0.3 + 0.7 * li(c.a_cobranca)}><path d="M640 400 L750 500" {...LJ} stroke={C.warn} strokeWidth={9} strokeDasharray="20 16" /><Bo x={820} y={590} cor={C.warn} lab="novo" s={1.15} /><Tt x={820} y={750} s={50} cor={C.warn} o={li(c.a_cobranca)}>cobram este</Tt></g></g> : null}
          {q2 > 0.01 ? <g opacity={q2} {...LJ}><path d="M90 450 H990" stroke={C.text} strokeWidth={12} /><path d={`M120 450 H${120 + 450 * prog(t, ve + 0.4, 1.2, ease.inOut)}`} stroke={C.muted} strokeWidth={34} strokeLinecap="butt" /><Tt x={345} y={376} s={52} cor={C.text}>aviso prévio</Tt><path d="M120 480 V510 H570 V480" stroke={C.muted} strokeWidth={8} /><g opacity={li(c.a_vencimento)}><path d="M720 300 V600" stroke={A.hex} strokeWidth={14} /><circle cx={720} cy={450} r={30} fill={A.hex} stroke={VERDE_P} strokeWidth={10} /><Tt x={720} y={264} s={56} cor={A.hex}>1 data só</Tt><Tt x={720} y={672} s={50} cor={A.hex}>1º vencimento</Tt></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3} {...LJ}><circle cx={210} cy={440} r={92} stroke={A.hex} strokeWidth={13} fill={DS.cor.acento.deep} /><Tt x={210} y={458} s={50} cor={A.hex}>aviso</Tt>{["inquilino", "condomínio", "seguradora"].map((x, i) => { const k = li([c.a_condominio - 0.85, c.a_condominio, c.a_seguradora][i]), y = 230 + i * 210; return <g key={x} opacity={0.25 + 0.75 * k}><path d={`M310 ${440 + (i - 1) * 40} L${310 + 160 * Math.max(0.05, k)} ${440 + (i - 1) * 40 + (y - 440 - (i - 1) * 40) * Math.max(0.05, k)}`} stroke={A.hex} strokeWidth={12} /><Et x={735} y={y} w={450} cor={k > 0.5 ? A.hex : C.text} s={56}>{x}</Et></g>; })}</g> : null}
          {q4 > 0.01 ? <g opacity={q4} {...LJ}><rect x={110} y={200} width={420} height={330} rx={22} stroke={A.hex} strokeWidth={12} fill={ESC} /><Tt x={320} y={286} s={50} cor={C.text}>empresa antiga</Tt><Tt x={320} y={370} s={54} cor={A.hex}>“é verdade,</Tt><Tt x={320} y={440} s={54} cor={A.hex}>mudou”</Tt><path d="M260 530 L240 600 L330 530" stroke={A.hex} strokeWidth={12} fill={ESC} /><Bo x={790} y={370} cor={li(c.a_golpe - 0.45) > 0.5 ? C.warn : C.text} lab="novo" s={1.3} /><Et x={780} y={610} w={400} cor={C.warn} o={li(c.a_golpe - 0.45)} s={52}>parece golpe?</Et></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><Bo x={300} y={430} cor={C.muted} lab="velho" r={prog(t, c.a_cancele + 0.15, 0.35)} s={1.5} /><Bo x={780} y={430} cor={A.hex} lab="novo" s={1.5} /><Tt x={300} y={660} s={52} cor={C.warn}>cancelado</Tt><Tt x={780} y={660} s={52} cor={A.hex}>vale este</Tt></g> : null}
          {q6 > 0.01 ? <g opacity={q6} {...LJ}><path d="M90 480 H990" stroke={C.text} strokeWidth={12} /><path d="M770 300 V640" stroke={A.hex} strokeWidth={15} /><circle cx={770} cy={480} r={34} fill={A.hex} stroke={VERDE_P} strokeWidth={10} /><Tt x={770} y={260} s={58} cor={A.hex}>a data</Tt>{[190, 350, 510].map((x, i) => <g key={x} opacity={li(c.d_avisado - 0.6 + i * 0.25)}><path d={`M${x - 56} 330 H${x + 56} V400 H${x + 4} L${x - 22} 430 V400 H${x - 56} Z`} stroke={A.hex} strokeWidth={10} fill={ESC} /><path d={`M${x - 20} 364 l12 14 l26 -28`} stroke={A.hex} strokeWidth={9} /><circle cx={x} cy={480} r={16} fill={C.text} stroke={C.text} /></g>)}<Tt x={350} y={600} s={52} cor={C.text} o={li(c.d_avisado)}>avisos antes</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, ve - 0.12, 0.2))} size={58}>TROCA <G>PELA METADE</G></TituloFolha>
      <TituloFolha p={prog(t, ve + 0.13, 0.3) * (1 - prog(t, av - 0.12, 0.2))} size={58}>MARQUE <G>UMA VIRADA</G></TituloFolha>
      <TituloFolha p={prog(t, av + 0.13, 0.3) * (1 - prog(t, re - 0.12, 0.2))} size={58}>TODOS <G>NO MESMO DIA</G></TituloFolha>
      <TituloFolha p={prog(t, re + 0.13, 0.3) * (1 - prog(t, ca - 0.12, 0.2))} size={58}>PEÇA <G>UM RECADO</G></TituloFolha>
      <TituloFolha p={prog(t, ca + 0.13, 0.3) * (1 - prog(t, da - 0.12, 0.2))} size={58}>CANCELE <G>O VELHO</G></TituloFolha>
      <TituloFolha p={prog(t, da + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>UMA <G>DATA SÓ</G></TituloFolha>
    </div>
  );
};
