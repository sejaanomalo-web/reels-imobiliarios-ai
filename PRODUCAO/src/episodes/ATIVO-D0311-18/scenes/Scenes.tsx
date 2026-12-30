import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0311-18 — "A regra escrita em seis dias" (grade 11/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a norma e seus seis dias, o prédio em corte com a escada no meio e a fumaça subindo por ela, normas novas e código de obras de 1934 trocado em 1975.
 * Folha 2 (mergulho): piscina e porta da escada, porta que fecha sozinha e destrancada, escada livre com luz, vistoria dos bombeiros com validade, aviso antes da proposta, escolher e sair.
 * Tema com vítimas: sem pessoas em perigo na tela. Desenhos simplificados.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Escada em corte, `n` lances em zigue-zague de baixo para cima (cada lance 170 × 110). */
export const Esd: React.FC<{ x: number; y: number; n: number; s?: number; cor?: string }> = ({ x, y, n, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={11 / Math.sqrt(s)}>{Array.from({ length: n }, (_, i) => { const d = i % 2 ? -1 : 1, x0 = -85 * d; let p = `M${x0} ${-i * 110}`; for (let k = 0; k < 5; k++) p += ` v-22 h${34 * d}`; return <path key={i} d={p} />; })}</g>;
/** Prédio em corte com poço da escada no meio (600 de largura, `n` andares de 110). */
export const Pcr: React.FC<{ x: number; y: number; n?: number; s?: number; cor?: string; ce?: string }> = ({ x, y, n = 5, s = 1, cor = C.text, ce = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g {...LJ} stroke={cor} strokeWidth={13 / Math.sqrt(s)}><rect x={-300} y={-110 * n} width={600} height={110 * n} fill={ESC} />{Array.from({ length: n - 1 }, (_, i) => <path key={i} d={`M-300 ${-110 * (i + 1)} H-105 M105 ${-110 * (i + 1)} H300`} strokeWidth={9} />)}<path d={`M-105 0 V${-110 * n} M105 0 V${-110 * n}`} strokeWidth={9} />{Array.from({ length: n }, (_, i) => [-245, -165, 165, 245].map((k) => <rect key={`${i}${k}`} x={k - 24} y={-110 * i - 84} width={48} height={50} rx={5} strokeWidth={7} />))}</g><Esd x={0} y={0} n={n} cor={ce} /></g>;
/** Fumaça em linhas onduladas subindo numa coluna: `q` 0–1 altura. */
const Fmc: React.FC<{ x: number; y: number; h: number; q: number; t: number }> = ({ x, y, h, q, t }) => <g {...LJ} stroke={C.warn} strokeWidth={13}>{[-52, 0, 52].map((k, i) => { let p = `M${x + k} ${y}`; const n = Math.max(1, Math.round((h * q) / 30)); for (let j = 1; j <= n; j++) p += ` L${x + k + 20 * Math.sin(j * 0.85 + i * 1.4 - t * 3)} ${y - j * 30}`; return <path key={k} d={p} opacity={0.92 * Math.min(1, q * 4)} />; })}</g>;
/** Porta em elevação (190 × 330, base em 0) com puxador. */
const Pta: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={13 / Math.sqrt(s)}><rect x={-95} y={-330} width={190} height={330} fill={ESC} /><path d="M-66 -150 H66" strokeWidth={18 / Math.sqrt(s)} /><rect x={-40} y={-292} width={80} height={74} rx={6} strokeWidth={9 / Math.sqrt(s)} /></g>;
/** Piscina em linha (~360 × 150). */
const Psc: React.FC<{ x: number; y: number; s?: number; cor?: string; t: number }> = ({ x, y, s = 1, cor = C.text, t }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={13 / Math.sqrt(s)}><path d="M-180 0 V130 H180 V0" fill={ESC} />{[38, 82].map((k, i) => <path key={k} d={`M-150 ${k} q25 ${-18 * Math.cos(t * 2 + i)} 50 0 t50 0 t50 0 t50 0 t50 0 t50 0`} strokeWidth={9 / Math.sqrt(s)} />)}<path d="M96 30 V-70 Q96 -96 122 -96 M146 30 V-70 Q146 -96 172 -96 M96 -30 H146" /></g>;
/** Bicicleta em linha (~220 × 140). */
const Bic: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={11 / Math.sqrt(s)}><circle cx={-70} cy={-42} r={42} fill={ESC} /><circle cx={70} cy={-42} r={42} fill={ESC} /><path d="M-70 -42 L-34 -108 H40 L70 -42 M-34 -108 L4 -42 L40 -108 M-70 -42 H4 M-52 -120 H-18 M40 -108 L34 -132 H60" /></g>;
/** Xis de proibido: `p` 0–1. */
const Xiz: React.FC<{ x: number; y: number; r: number; p: number }> = ({ x, y, r, p }) => p < 0.03 ? null : <path d={`M${x - r * p} ${y - r * p} L${x + r * p} ${y + r * p} M${x + r * p} ${y - r * p} L${x - r * p} ${y + r * p}`} {...LJ} stroke={C.warn} strokeWidth={20} />;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · a norma ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.v_piscina - 1.15;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2), seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const fog = seg("fogo") - 0.05, nor = seg("norma") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, fog), q2 = w(fog, nor), q3 = prog(t, nor, 0.25);
  const dias = 6 * prog(t, c.h_regra + 0.3, Math.max(0.9, c.h_seis - c.h_regra), ease.linear), fum = prog(t, c.t_fogo - 0.2, Math.max(1.2, c.t_chamine - c.t_fogo + 0.3), ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_regra, s: 1.0, e: ease.inOut }, { t: c.h_seis, s: 1.02, e: ease.inOut }, { t: c.t_fogo, s: 1.0, e: ease.inOut }, { t: c.t_chamine, s: 1.02, e: ease.inOut }, { t: c.t_oitenta, s: 1.0, e: ease.inOut }, { t: c.p_normas, s: 1.02, e: ease.inOut }, { t: c.p_codigo, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><path d="M300 130 H700 L780 210 V560 H300 Z M700 130 V210 H780" {...LJ} stroke={C.text} strokeWidth={14} fill={ESC} /><Tt x={510} y={236} s={60} cor={C.text}>norma</Tt><path d="M360 300 H720 M360 360 H720 M360 420 H720 M360 480 H600" {...LJ} stroke={C.muted} strokeWidth={11} />{Array.from({ length: 6 }, (_, i) => { const on = dias > i + 0.3; return <g key={i}><rect x={112 + i * 146} y={610} width={122} height={122} rx={18} {...LJ} stroke={on ? A.hex : C.muted} strokeWidth={13} fill={ESC} /><Tt x={173 + i * 146} y={696} s={70} cor={on ? A.hex : C.muted}>{String(i + 1)}</Tt></g>; })}</g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Pcr x={410} y={712} s={0.98} ce={fum > 0.6 ? C.muted : C.text} />{fum > 0.02 ? <Fmc x={410} y={700} h={580} q={fum} t={t} /> : null}<path d="M100 712 H980" {...LJ} stroke={C.text} strokeWidth={13} /><Tt x={850} y={250} s={50} cor={C.text}>Joelma</Tt><Tt x={850} y={330} s={76} cor={C.text}>1974</Tt><g opacity={li(c.t_oitenta)}><path d="M750 400 H950" {...LJ} stroke={C.muted} strokeWidth={8} /><Tt x={850} y={476} s={50} cor={C.text}>mais de</Tt><Tt x={850} y={556} s={80} cor={C.text}>180</Tt><Tt x={850} y={614} s={50} cor={C.text}>mortos</Tt></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><path d="M130 420 H950" {...LJ} stroke={C.muted} strokeWidth={13} />{([[215, "1934", "código antigo", c.p_codigo - 0.4, 0], [560, "1974", "normas novas", c.p_normas, 1], [890, "1975", "", c.p_codigo - 0.2, 0]] as [number, string, string, number, number][]).map(([x, a, b, k, i]) => <g key={a} opacity={0.4 + 0.6 * li(k)}><circle cx={x} cy={420} r={i ? 34 : 26} {...LJ} stroke={li(k) > 0.5 && a !== "1934" ? A.hex : C.text} strokeWidth={14} fill={ESC} /><Tt x={x} y={350} s={70} cor={li(k) > 0.5 && a !== "1934" ? A.hex : C.text}>{a}</Tt>{b ? <Tt x={x} y={510} s={42} cor={C.text}>{b}</Tt> : <><Tt x={x} y={510} s={42} cor={C.text}>código</Tt><Tt x={x} y={560} s={42} cor={C.text}>novo</Tt></>}</g>)}<g opacity={li(c.p_normas + 0.2)}><rect x={400} y={590} width={320} height={130} rx={24} {...LJ} stroke={A.hex} strokeWidth={13} fill={ESC} /><Tt x={560} y={678} s={72} cor={A.hex}>6 dias</Tt></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={60} cor={C.text}>e hoje,</Tt><Tt x={540} y={730} s={60} cor={C.text}>na visita?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, fog - 0.12, 0.2))} size={58}>ESCRITA EM <G>SEIS DIAS</G></TituloFolha>
      <TituloFolha p={prog(t, fog + 0.13, 0.3) * (1 - prog(t, nor - 0.12, 0.2))} size={58}>A ESCADA <G>NO MEIO</G></TituloFolha>
      <TituloFolha p={prog(t, nor + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>A REGRA <G>MUDOU</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a escada do prédio ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_piscina - 1.6, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const por = seg("acao") - 0.05, liv = c.a_bicicleta - 1.55, vis = c.a_bombeiros - 2.2, avi = c.a_proposta - 1.75, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, por), q2 = w(por, liv), q3 = w(liv, vis), q4 = w(vis, avi), q5 = w(avi, des), q6 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const gira = 1 - prog(t, c.a_sozinha - 0.8, 0.8, ease.inOut), ang = (-78 * gira * Math.PI) / 180;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_piscina, s: 1.0, e: ease.inOut }, { t: c.v_escada, s: 1.02, e: ease.inOut }, { t: c.a_sozinha, s: 1.0, e: ease.inOut }, { t: c.a_destrancada, s: 1.02, e: ease.inOut }, { t: c.a_bicicleta, s: 1.0, e: ease.inOut }, { t: c.a_luz, s: 1.02, e: ease.inOut }, { t: c.a_bombeiros, s: 1.0, e: ease.inOut }, { t: c.a_validade, s: 1.02, e: ease.inOut }, { t: c.a_proposta, s: 1.0, e: ease.inOut }, { t: c.d_escolher, s: 1.02, e: ease.inOut }, { t: c.d_sair, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M100 690 H980" {...LJ} stroke={C.text} strokeWidth={13} /><Psc x={310} y={540} s={1.15} t={t} cor={li(c.v_piscina) > 0.5 && li(c.v_escada) < 0.5 ? A.hex : C.text} /><Tt x={310} y={770} s={58} cor={C.text}>a piscina</Tt>{[0, 1, 2].map((i) => <Gt key={i} x={200 + i * 92} y={404} s={1.35} cor={C.text} />)}<Pta x={780} y={684} s={1.25} cor={li(c.v_escada) > 0.5 ? A.hex : C.muted} /><Tt x={780} y={770} s={58} cor={li(c.v_escada) > 0.5 ? A.hex : C.muted}>a escada</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><path d="M100 520 H300 M700 520 H980" {...LJ} stroke={C.text} strokeWidth={24} /><path d={`M700 520 A400 400 0 0 0 ${300 + 400 * Math.cos((-78 * Math.PI) / 180)} ${520 + 400 * Math.sin((-78 * Math.PI) / 180)}`} {...LJ} stroke={C.muted} strokeWidth={8} strokeDasharray="22 20" /><path d={`M300 520 L${300 + 400 * Math.cos(ang)} ${520 + 400 * Math.sin(ang)}`} {...LJ} stroke={li(c.a_sozinha) > 0.5 ? A.hex : C.text} strokeWidth={26} /><circle cx={300} cy={520} r={20} fill={A.hex} /><Tt x={500} y={620} s={58} cor={A.hex} o={li(c.a_sozinha)}>fecha sozinha?</Tt><g opacity={li(c.a_destrancada)}><path d="M806 330 V290 Q806 244 850 244 Q884 244 892 276" {...LJ} stroke={A.hex} strokeWidth={15} /><rect x={776} y={330} width={148} height={110} rx={16} {...LJ} stroke={A.hex} strokeWidth={14} fill={ESC} /><circle cx={850} cy={384} r={13} fill={A.hex} /><Tt x={540} y={736} s={58} cor={C.text}>e está destrancada?</Tt></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><path d="M100 690 H980" {...LJ} stroke={C.text} strokeWidth={13} /><Esd x={330} y={684} n={4} s={1.18} cor={A.hex} /><Bic x={730} y={684} s={1.35} cor={li(c.a_bicicleta) > 0.5 ? C.muted : C.text} /><Xiz x={730} y={606} r={92} p={li(c.a_bicicleta)} /><g opacity={0.35 + 0.65 * li(c.a_luz)}><rect x={640} y={150} width={240} height={86} rx={18} {...LJ} stroke={li(c.a_luz) > 0.5 ? A.hex : C.muted} strokeWidth={13} fill={ESC} /><Tt x={760} y={212} s={50} cor={li(c.a_luz) > 0.5 ? A.hex : C.muted}>luz</Tt>{li(c.a_luz) > 0.5 ? <path d="M690 264 L664 330 M760 264 V338 M830 264 L856 330" {...LJ} stroke={A.hex} strokeWidth={12} /> : null}</g><Tt x={540} y={770} s={54} cor={C.text}>{li(c.a_luz) > 0.5 ? "a luz acende?" : "está livre?"}</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><path d="M230 130 H770 L850 210 V640 H230 Z M770 130 V210 H850" {...LJ} stroke={li(c.a_bombeiros) > 0.5 ? A.hex : C.text} strokeWidth={14} fill={ESC} /><Tt x={510} y={236} s={56} cor={C.text}>vistoria</Tt><Tt x={540} y={304} s={56} cor={C.text}>dos bombeiros</Tt><path d="M290 350 H790" {...LJ} stroke={C.muted} strokeWidth={9} /><Tt x={540} y={440} s={74} cor={A.hex} o={li(c.a_bombeiros)}>em dia?</Tt><g opacity={0.3 + 0.7 * li(c.a_validade)}><rect x={310} y={490} width={460} height={110} rx={20} {...LJ} stroke={li(c.a_validade) > 0.5 ? A.hex : C.muted} strokeWidth={12} /><Tt x={540} y={564} s={56} cor={C.text}>vale até quando?</Tt></g><Tt x={540} y={740} s={48} cor={C.text} o={li(c.a_validade + 0.8)}>o prazo muda por estado</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M170 420 H910" {...LJ} stroke={C.muted} strokeWidth={13} />{([[200, "venceu", 0], [540, "conte", 1], [880, "proposta", 2]] as [number, string, number][]).map(([x, a, i]) => { const cor = i === 0 ? C.warn : i === 1 ? A.hex : C.text; return <g key={a}><circle cx={x} cy={420} r={54} {...LJ} stroke={cor} strokeWidth={15} fill={ESC} />{i === 0 ? <path d={`M${x - 20} 400 L${x + 20} 440 M${x + 20} 400 L${x - 20} 440`} {...LJ} stroke={cor} strokeWidth={14} /> : i === 1 ? <path d={`M${x - 24} 422 L${x - 6} 440 L${x + 26} 402`} {...LJ} stroke={cor} strokeWidth={14} /> : <Tt x={x} y={440} s={56} cor={cor}>$</Tt>}<Tt x={x} y={320} s={58} cor={cor}>{a}</Tt></g>; })}<Tt x={540} y={540} s={52} cor={C.text}>ao comprador, antes</Tt><g opacity={li(c.a_proposta + 1.2)}><rect x={190} y={600} width={700} height={126} rx={24} {...LJ} stroke={C.warn} strokeWidth={13} fill={ESC} /><Tt x={540} y={682} s={56} cor={C.text}>a obra cai na conta</Tt></g></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><path d="M100 690 H980" {...LJ} stroke={C.text} strokeWidth={13} /><Psc x={300} y={540} s={1.15} t={t} cor={C.text} /><Tt x={300} y={330} s={62} cor={C.text} o={li(c.d_escolher)}>escolher</Tt><Esd x={730} y={684} n={3} s={1.2} cor={li(c.d_sair) > 0.5 ? A.hex : C.text} /><path d="M868 350 V640 M832 604 L868 642 L904 604" {...LJ} stroke={A.hex} strokeWidth={16} opacity={li(c.d_sair)} /><Tt x={740} y={210} s={74} cor={A.hex} o={li(c.d_sair)}>sair</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, por - 0.12, 0.2))} size={58}>O QUE SE OLHA <G>HOJE</G></TituloFolha>
      <TituloFolha p={prog(t, por + 0.13, 0.3) * (1 - prog(t, liv - 0.12, 0.2))} size={58}>ABRA <G>A PORTA</G></TituloFolha>
      <TituloFolha p={prog(t, liv + 0.13, 0.3) * (1 - prog(t, vis - 0.12, 0.2))} size={58}>OLHE <G>A ESCADA</G></TituloFolha>
      <TituloFolha p={prog(t, vis + 0.13, 0.3) * (1 - prog(t, avi - 0.12, 0.2))} size={58}>PERGUNTE <G>AO SÍNDICO</G></TituloFolha>
      <TituloFolha p={prog(t, avi + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>AVISE <G>ANTES</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>A PISCINA <G>E A ESCADA</G></TituloFolha>
    </div>
  );
};
