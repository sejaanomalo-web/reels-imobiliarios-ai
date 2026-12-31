import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0106-08 — "A taxa de dezembro" (grade 06/01/2027 · 08h · AGORA · Planta técnica v2).
 * Folha 1: crédito aprovado e contrato em branco, 10% que vira 9%, a fatia de mil em cem mil, a conta de dezembro.
 * Folha 2 (mergulho): quem não assinou, a pergunta por escrito, duas simulações, assina sabendo, aprovado × conferido.
 * Fonte: resolução 1.171 do Conselho Curador do FGTS, em vigor em 04/01/2027. Conta de mil reais aproximada.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Calendário (300 × 320, centro em 0): mês em cima e palavra embaixo; `k` 0–1 acende. */
export const Cal: React.FC<{ x: number; y: number; s?: number; mes: string; pal?: string; k?: number; cor?: string }> = ({ x, y, s = 1, mes, pal, k = 1, cor = A.hex }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-160} y={-160} width={320} height={330} rx={24} {...LJ} stroke={k > 0.5 ? cor : C.text} strokeWidth={13} fill={ESC} /><path d="M-160 -72 H160 M-80 -196 V-134 M80 -196 V-134" {...LJ} stroke={k > 0.5 ? cor : C.text} strokeWidth={12} /><Tt x={0} y={66} s={112} cor={C.text}>{mes}</Tt>{pal ? <Tt x={0} y={138} s={50} cor={cor} o={k}>{pal}</Tt> : null}</g>;
/** Contrato (300 × 400, centro em 0): `k` 0–1 desenha a assinatura; `r` a taxa em aberto. */
export const Ctt: React.FC<{ x: number; y: number; s?: number; k?: number; r?: string; cor?: string }> = ({ x, y, s = 1, k = 0, r = "taxa: ?", cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-160 -210 H110 L160 -160 V210 H-160 Z" {...LJ} stroke={cor} strokeWidth={13} fill={ESC} /><Tt x={-8} y={-126} s={54} cor={C.text}>contrato</Tt><path d="M-112 -84 H112" {...LJ} stroke={C.muted} strokeWidth={9} /><Tt x={0} y={10} s={62} cor={r.includes("?") ? C.warn : A.hex}>{r}</Tt><path d="M-112 150 H112" {...LJ} stroke={C.text} strokeWidth={9} /><path d="M-90 134 Q-60 70 -36 124 Q-14 160 6 104 Q24 80 40 126 Q60 150 96 108" {...LJ} stroke={A.hex} strokeWidth={11} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} opacity={k > 0.02 ? 1 : 0} /></g>;
/** Folha com título em cima (300 × 380, centro em 0). */
const Fol: React.FC<{ x: number; y: number; l?: number; h?: number; cor: string; tit: string; children?: React.ReactNode }> = ({ x, y, l = 390, h = 440, cor, tit, children }) => <g transform={`translate(${x} ${y})`}><path d={`M${-l / 2} ${-h / 2} H${l / 2 - 50} L${l / 2} ${-h / 2 + 50} V${h / 2} H${-l / 2} Z`} {...LJ} stroke={cor} strokeWidth={13} fill={ESC} /><Tt x={-8} y={-h / 2 + 86} s={60} cor={C.text}>{tit}</Tt>{children}</g>;
/** Banco de frente (300 × 270; base em 0). */
const Bnc: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={12}><path d="M-160 -180 L0 -274 L160 -180 Z M-160 0 H160 M-140 -34 H140" fill={ESC} />{[-100, -34, 34, 100].map((k) => <path key={k} d={`M${k} -176 V-38`} />)}</g>;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · a regra nova ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.7;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const reg = seg("regra") - 0.05, con = seg("conta") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, reg), q2 = w(reg, con), q3 = w(con, vir), q4 = prog(t, vir, 0.25);
  const nv = li(c.t_nove), bx = li(c.t_baixou);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_dezembro, s: 1.0, e: ease.inOut }, { t: c.h_assinar, s: 1.02, e: ease.inOut }, { t: c.h_taxa, s: 1.0, e: ease.inOut }, { t: c.t_segunda, s: 1.02, e: ease.inOut }, { t: c.t_menores, s: 1.0, e: ease.inOut }, { t: c.t_dez, s: 1.02, e: ease.inOut }, { t: c.t_nove, s: 1.0, e: ease.inOut }, { t: c.t_baixou, s: 1.02, e: ease.inOut }, { t: c.p_cem, s: 1.0, e: ease.inOut }, { t: c.p_ano, s: 1.02, e: ease.inOut }, { t: c.v_conta, s: 1.0, e: ease.inOut }, { t: c.v_presuma, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Cal x={290} y={420} s={1.15} mes="DEZ" pal="aprovado" k={li(c.h_dezembro)} /><g opacity={0.4 + 0.6 * li(c.h_assinar)}><Ctt x={760} y={410} s={1.12} r={li(c.h_taxa) > 0.3 ? "taxa: ?" : ""} /></g><Tt x={540} y={756} s={62} cor={C.warn} o={li(c.h_taxa)}>qual delas vale?</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Tt x={540} y={200} s={54} cor={C.text} o={li(c.t_segunda)}>desde 4 de janeiro</Tt><g opacity={1 - prog(t, c.t_dez - 0.7, 0.25)}><rect x={150} y={270} width={780} height={250} rx={26} {...LJ} stroke={C.text} strokeWidth={13} fill={ESC} /><Tt x={540} y={374} s={80} cor={C.text}>Minha Casa,</Tt><Tt x={540} y={472} s={80} cor={C.text}>Minha Vida</Tt><Tt x={540} y={650} s={84} cor={A.hex} o={li(c.t_menores)}>juros menores</Tt></g><g opacity={li(c.t_dez)}><Tt x={270} y={430} s={170} cor={nv > 0.5 ? C.muted : C.text}>10%</Tt></g><path d="M120 380 L420 380" {...LJ} stroke={C.warn} strokeWidth={14} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - nv} opacity={nv > 0.02 ? 1 : 0} /><path d="M478 376 H590 M556 340 L594 376 L556 412" {...LJ} stroke={A.hex} strokeWidth={14} opacity={nv} /><Tt x={790} y={440} s={210} cor={A.hex} o={nv}>9%</Tt><g opacity={li(c.t_nove + 1.6)}><rect x={150} y={500} width={780} height={96} rx={18} {...LJ} stroke={A.hex} strokeWidth={10} fill={ESC} /><Tt x={540} y={566} s={50} cor={C.text}>renda de 9.600 a 11.600</Tt></g><g opacity={bx}><rect x={150} y={630} width={780} height={96} rx={18} {...LJ} stroke={A.hex} strokeWidth={10} fill={aa(0.14)} /><Tt x={540} y={696} s={50} cor={C.text}>5 mil a 7.600: baixou</Tt></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Tt x={540} y={210} s={62} cor={C.text}>dívida</Tt><Tt x={540} y={326} s={118} cor={A.hex} o={li(c.p_cem)}>R$ 100 mil</Tt><rect x={110} y={400} width={860 * prog(t, con, 0.7, ease.inOut)} height={120} rx={14} {...LJ} stroke={A.hex} strokeWidth={13} fill={aa(0.18)} /><g opacity={li(c.p_ano)}><rect x={944} y={400} width={26} height={120} rx={6} fill={A.hex} stroke={A.hex} strokeWidth={8} /><path d="M957 548 V606 H880" {...LJ} stroke={A.hex} strokeWidth={11} /><Tt x={600} y={650} s={90} cor={A.hex}>uns R$ 1.000</Tt><Tt x={600} y={732} s={54} cor={C.text}>por ano, no começo</Tt></g></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Fol x={330} y={420} l={440} h={520} cor={C.text} tit="simulação"><path d="M-150 -140 H150" {...LJ} stroke={C.muted} strokeWidth={9} /><Tt x={0} y={-50} s={54} cor={C.warn} o={li(c.v_conta)}>dezembro</Tt><Tt x={0} y={96} s={130} cor={C.warn} o={li(c.v_conta)}>10%</Tt><path d="M-150 160 H150 M-150 204 H60" {...LJ} stroke={C.muted} strokeWidth={9} /></Fol><g opacity={li(c.v_presuma - 0.7)}><path d="M770 250 A120 120 0 1 1 676 296" {...LJ} stroke={C.text} strokeWidth={15} /><path d="M724 236 L772 250 L756 298" {...LJ} stroke={C.text} strokeWidth={15} /><Tt x={785} y={580} s={46} cor={C.text}>muda sozinha?</Tt><path d="M664 260 L876 466" {...LJ} stroke={C.warn} strokeWidth={17} opacity={li(c.v_presuma)} /></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={60} cor={C.text}>quem ainda</Tt><Tt x={540} y={730} s={60} cor={C.text}>vai assinar?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, reg - 0.12, 0.2))} size={58}>QUAL <G>TAXA VALE?</G></TituloFolha>
      <TituloFolha p={prog(t, reg + 0.13, 0.3) * (1 - prog(t, con - 0.12, 0.2))} size={58}>A REGRA <G>MUDOU</G></TituloFolha>
      <TituloFolha p={prog(t, con + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>QUANTO <G>PESA?</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>A CONTA <G>É ANTIGA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a pergunta ao banco ------------------------------------------------ */
const LIN: [string, boolean][] = [["cliente 1", true], ["cliente 2", false], ["cliente 3", true], ["cliente 4", false]];
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.25, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const per = c.a_escrito - 1.2, sim = c.a_nova - 0.9, ass = c.a_sabendo - 1.9, des = c.d_dezembro - 0.75, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, per), q2 = w(per, sim), q3 = w(sim, ass), q4 = w(ass, des), q5 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const as = li(c.a_assinou), la = li(c.a_lado), mu = li(c.a_mudou);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_assinou, s: 1.0, e: ease.inOut }, { t: c.a_escrito, s: 1.02, e: ease.inOut }, { t: c.a_nova, s: 1.0, e: ease.inOut }, { t: c.a_lado, s: 1.02, e: ease.inOut }, { t: c.a_mudou, s: 1.0, e: ease.inOut }, { t: c.a_sabendo, s: 1.02, e: ease.inOut }, { t: c.d_dezembro, s: 1.0, e: ease.inOut }, { t: c.d_janeiro, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Tt x={760} y={156} s={46} cor={C.muted}>assinou?</Tt>{LIN.map(([n, f], i) => <g key={n} transform={`translate(0 ${240 + i * 146})`} opacity={f ? 1 - 0.65 * as : 1}><rect x={110} y={-58} width={860} height={118} rx={20} {...LJ} stroke={!f && as > 0.5 ? A.hex : C.text} strokeWidth={11} fill={ESC} /><Tt x={330} y={18} s={54} cor={C.text}>{n}</Tt><Tt x={760} y={18} s={54} cor={f ? C.text : A.hex} o={as}>{f ? "sim" : "ainda não"}</Tt></g>)}</g> : null}
          {q2 > 0.01 ? <g opacity={q2}><rect x={110} y={140} width={860} height={250} rx={36} {...LJ} stroke={li(c.a_escrito) > 0.5 ? A.hex : C.text} strokeWidth={13} fill={ESC} /><Tt x={540} y={246} s={64} cor={C.text}>qual taxa entra</Tt><Tt x={540} y={330} s={64} cor={A.hex}>neste contrato?</Tt><path d="M690 392 L740 452 L770 392" {...LJ} stroke={li(c.a_escrito) > 0.5 ? A.hex : C.text} strokeWidth={13} /><path d="M90 744 H990" {...LJ} stroke={C.text} strokeWidth={12} /><Bnc x={740} y={738} s={0.95} cor={C.text} /><Gt x={300} y={738} s={2.4} cor={A.hex} /></g> : null}
          {q3 > 0.01 ? <g opacity={q3}>{([["dezembro", "10%", C.muted, 0], ["hoje", "?", A.hex, 1]] as [string, string, string, number][]).map(([a, b, cr, i]) => { const r = i ? li(c.a_nova) : 1, tx = i ? (mu > 0.5 ? "9%" : b) : b; return <g key={a} opacity={0.25 + 0.75 * r}><Fol x={i ? 780 - 10 * la : 300 + 10 * la} y={420} l={420} h={560} cor={i ? A.hex : C.text} tit={a}><path d="M-150 -156 H150" {...LJ} stroke={C.muted} strokeWidth={9} /><Tt x={0} y={-90} s={42} cor={C.muted}>taxa</Tt><Tt x={0} y={26} s={116} cor={cr}>{tx}</Tt><g opacity={la}><rect x={-160} y={70} width={320} height={76} rx={14} {...LJ} stroke={cr} strokeWidth={8} /><Tt x={0} y={122} s={44} cor={C.text}>parcela</Tt><rect x={-160} y={166} width={320} height={76} rx={14} {...LJ} stroke={cr} strokeWidth={8} /><Tt x={0} y={218} s={44} cor={C.text}>custo total</Tt></g></Fol></g>; })}</g> : null}
          {q4 > 0.01 ? <g opacity={q4}><path d="M90 720 H990" {...LJ} stroke={C.text} strokeWidth={12} /><Gt x={290} y={714} s={4.2} cor={li(c.a_sabendo) > 0.5 ? A.hex : C.text} /><Ctt x={740} y={440} s={1.2} k={prog(t, c.a_sabendo - 0.6, 0.6)} r="taxa: ok" cor={li(c.a_sabendo) > 0.5 ? A.hex : C.text} /></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><Cal x={290} y={430} s={1.2} mes="DEZ" pal="aprovado" cor={C.muted} k={li(c.d_dezembro)} /><path d="M506 440 H574 M546 410 L578 440 L546 470" {...LJ} stroke={C.text} strokeWidth={13} opacity={li(c.d_janeiro)} /><g opacity={0.25 + 0.75 * li(c.d_janeiro)}><Cal x={790} y={430} s={1.2} mes="JAN" pal="conferido" k={li(c.d_janeiro)} /></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, per - 0.12, 0.2))} size={58}>QUEM <G>NÃO ASSINOU</G></TituloFolha>
      <TituloFolha p={prog(t, per + 0.13, 0.3) * (1 - prog(t, sim - 0.12, 0.2))} size={58}>PERGUNTE <G>POR ESCRITO</G></TituloFolha>
      <TituloFolha p={prog(t, sim + 0.13, 0.3) * (1 - prog(t, ass - 0.12, 0.2))} size={58}>AS DUAS <G>LADO A LADO</G></TituloFolha>
      <TituloFolha p={prog(t, ass + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>ELE ASSINA <G>SABENDO</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>APROVADO <G>E CONFERIDO</G></TituloFolha>
    </div>
  );
};
