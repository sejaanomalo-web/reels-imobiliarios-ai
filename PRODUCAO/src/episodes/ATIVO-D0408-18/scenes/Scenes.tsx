import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0408-18 — "Foram comprar uma cidade e levaram um território" (grade 08/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: ponto que vira território; navio até Paris; pergunta do outro lado da mesa e valor; pedido × pergunta.
 * Folha 2 (mergulho): apartamento e pergunta ao dono, vaga, móveis, terreno e outra casa com preço, ordem × fechado, matrícula e autorização, lista × conversa.
 * Mapa simplificado e desenhos ilustrativos, fora de escala.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Território simplificado (centro em 0, ~330 × 470). */
export const Ter: React.FC<{ x: number; y: number; s?: number; k: string; f?: boolean }> = ({ x, y, s = 1, k, f }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M20 232 L-24 160 L-10 76 L-92 48 L-118 -44 L-190 -138 L-164 -226 L58 -234 L92 -140 L66 -52 L112 44 L78 128 L104 216 Z" {...LJ} stroke={k} strokeWidth={17} fill={f ? A.hex : ESC} fillOpacity={f ? 0.22 : 1} />;
/** Casa pequena (base em 0, ~180 × 170). */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><path d="M-74 0 V-92 L0 -160 L74 -92 V0 Z" fill={ESC} /><path d="M-22 0 V-56 H22 V0" strokeWidth={11} /></g>;
/** Navio (centro em 0, ~220 × 210). */
const Nav: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><path d="M-110 40 H110 L78 96 H-78 Z" fill={ESC} /><path d="M0 40 V-116 M8 -108 L88 14 H8 Z M-8 -84 L-76 14 H-8 Z" fill={ESC} strokeWidth={12} /></g>;
/** Pessoa (base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><circle cy={-226} r={42} fill={ESC} /><path d="M-70 0 V-96 Q-70 -156 0 -156 Q70 -156 70 -96 V0 Z" fill={ESC} /></g>;
/** Balão (caixa a partir de x, y): `d` ponta à direita. */
const Bla: React.FC<{ x: number; y: number; w: number; h: number; k: string; d?: boolean }> = ({ x, y, w, h, k, d }) => <path d={`M${x + 24} ${y} H${x + w - 24} Q${x + w} ${y} ${x + w} ${y + 24} V${y + h - 24} Q${x + w} ${y + h} ${x + w - 24} ${y + h} ${d ? `H${x + w - 70} L${x + w - 60} ${y + h + 56} L${x + w - 140} ${y + h}` : `H${x + 140} L${x + 60} ${y + h + 56} L${x + 70} ${y + h}`} H${x + 24} Q${x} ${y + h} ${x} ${y + h - 24} V${y + 24} Q${x} ${y} ${x + 24} ${y} Z`} {...LJ} stroke={k} strokeWidth={15} fill={ESC} />;
/** Papel com título (centro em 0, 380 × 420): `n` linhas, `v` certo no pé. */
const Pap: React.FC<{ x: number; y: number; a: string; z: number; k: string; v: boolean }> = ({ x, y, a, z, k, v }) => <g><rect x={x - 200} y={y - 220} width={400} height={440} rx={18} {...LJ} stroke={k} strokeWidth={17} fill={ESC} /><Tt x={x} y={y - 124} s={z} cor={k}>{a}</Tt>{[0, 1].map((i) => <path key={i} d={`M${x - 130} ${y - 56 + i * 64} H${x + 130 - i * 90}`} {...LJ} stroke={C.muted} strokeWidth={13} />)}{v ? <path d={`M${x - 60} ${y + 128} l42 44 l84 -96`} {...LJ} stroke={A.hex} strokeWidth={24} fill="none" /> : <path d={`M${x - 110} ${y + 150} H${x + 110}`} {...LJ} stroke={C.muted} strokeWidth={11} />}</g>;

/* ------------------------------------------------ 1 · a compra ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.75;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const par = seg("paris") - 0.05, tud = seg("tudo") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q0 = w(-0.5, par), q1 = w(par, tud), q2 = w(tud, vir), q3 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const via = prog(t, c.t_orleans + 0.2, Math.max(0.6, c.t_paris - c.t_orleans - 0.1), ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_cidade, s: 1.0, e: ease.inOut }, { t: c.h_territorio, s: 1.02, e: ease.inOut }, { t: c.t_orleans, s: 1.0, e: ease.inOut }, { t: c.t_paris, s: 1.02, e: ease.inOut }, { t: c.p_tudo, s: 1.0, e: ease.inOut }, { t: c.p_milhoes, s: 1.02, e: ease.inOut }, { t: c.v_pedido, s: 1.0, e: ease.inOut }, { t: c.v_pergunta, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q0 > 0.01 ? <g opacity={q0}><g opacity={0.3 + 0.7 * li(c.h_territorio)}><Ter x={540} y={440} s={1.22} k={on(c.h_territorio)} f={li(c.h_territorio) > 0.5} /></g><circle cx={614} cy={676} r={30 + 10 * Math.abs(Math.sin(t * 3))} {...LJ} stroke={on(c.h_cidade)} strokeWidth={12} fill="none" /><circle cx={614} cy={676} r={20} fill={li(c.h_cidade) > 0.5 ? A.hex : C.text} /><g opacity={1 - li(c.h_territorio)}><Tt x={806} y={696} s={56} cor={on(c.h_cidade)}>a cidade</Tt></g></g> : null}
            {q1 > 0.01 ? <g opacity={q1}><Ter x={250} y={400} s={0.84} k={C.text} /><circle cx={300} cy={562} r={20} fill={li(c.t_orleans) > 0.5 ? A.hex : C.text} /><circle cx={300} cy={562} r={38} {...LJ} stroke={on(c.t_orleans)} strokeWidth={11} fill="none" /><Tt x={270} y={700} s={56} cor={on(c.t_orleans)}>Nova Orleans</Tt><path d="M350 556 Q600 640 852 380" {...LJ} stroke={C.muted} strokeWidth={11} strokeDasharray="26 24" /><Nav x={360 + 390 * via} y={520 - 150 * via + 70 * Math.sin(via * 3.14)} s={0.9} k={C.text} /><circle cx={880} cy={350} r={22} fill={li(c.t_paris) > 0.5 ? A.hex : C.text} /><circle cx={880} cy={350} r={42} {...LJ} stroke={on(c.t_paris)} strokeWidth={11} fill="none" /><Tt x={880} y={270} s={64} cor={on(c.t_paris)}>Paris</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Gt x={210} y={700} s={1.02} k={C.text} /><Gt x={870} y={700} s={1.02} k={on(c.p_tudo)} /><path d="M330 600 H750 M390 600 V700 M690 600 V700" {...LJ} stroke={C.text} strokeWidth={18} /><g opacity={li(c.p_tudo)}><Bla x={400} y={190} w={560} h={150} k={A.hex} d /><Tt x={680} y={290} s={74} cor={A.hex}>e por tudo?</Tt></g><g opacity={li(c.p_milhoes)}><Tt x={540} y={550} s={62} cor={A.hex}>15 milhões</Tt></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><circle cx={250} cy={440} r={26} fill={on(c.v_pedido)} /><circle cx={250} cy={440} r={56} {...LJ} stroke={on(c.v_pedido)} strokeWidth={13} fill="none" /><Tt x={250} y={730} s={64} cor={on(c.v_pedido)}>o pedido</Tt><path d="M390 440 H480 m-34 -32 l34 32 l-34 32" {...LJ} stroke={C.text} strokeWidth={17} /><Ter x={760} y={400} s={1.02} k={on(c.v_pergunta)} f={li(c.v_pergunta) > 0.5} /><Tt x={760} y={730} s={64} cor={on(c.v_pergunta)}>a pergunta</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>e o dono</Tt><Tt x={540} y={730} s={58} cor={C.text}>do imóvel?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, par - 0.12, 0.2))} size={56}>SÓ QUERIAM <G>UMA CIDADE</G></TituloFolha>
      <TituloFolha p={prog(t, par + 0.13, 0.3) * (1 - prog(t, tud - 0.12, 0.2))} size={56}>1803: <G>RUMO A PARIS</G></TituloFolha>
      <TituloFolha p={prog(t, tud + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>A OFERTA <G>VIROU OUTRA</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>O MAIOR PEDAÇO <G>APARECEU</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o que mais o dono venderia ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.35, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const ite = c.a_vaga - 0.6, ord = c.a_ordem - 3.2, doc = c.a_matricula - 1.6, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, ite), q2 = w(ite, ord), q3 = w(ord, doc), q4 = w(doc, des), q5 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const outra = c.a_terreno + 1.0;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_apartamento, s: 1.0, e: ease.inOut }, { t: c.a_venderia, s: 1.02, e: ease.inOut }, { t: c.a_vaga, s: 1.0, e: ease.inOut }, { t: c.a_moveis, s: 1.02, e: ease.inOut }, { t: c.a_terreno, s: 1.0, e: ease.inOut }, { t: c.a_preco, s: 1.02, e: ease.inOut }, { t: c.a_ordem, s: 1.0, e: ease.inOut }, { t: c.a_matricula, s: 1.02, e: ease.inOut }, { t: c.a_autorizacao, s: 1.0, e: ease.inOut }, { t: c.d_lista, s: 1.02, e: ease.inOut }, { t: c.d_conversa, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M80 720 H1000" {...LJ} stroke={C.text} strokeWidth={18} /><rect x={110} y={250} width={300} height={460} rx={8} {...LJ} stroke={C.text} strokeWidth={18} fill={ESC} />{[0, 1, 2, 3].map((r) => [0, 1].map((q) => { const u = r === 1 && q === 0; return <rect key={`${r}${q}`} x={150 + q * 124} y={290 + r * 102} width={94} height={66} rx={6} {...LJ} stroke={u ? on(c.a_apartamento) : C.muted} strokeWidth={u ? 17 : 10} fill={u && li(c.a_apartamento) > 0.5 ? A.hex : ESC} />; }))}<Gt x={800} y={710} s={1.0} k={C.text} /><g opacity={li(c.a_venderia - 0.7)}><Bla x={450} y={160} w={520} h={190} k={on(c.a_venderia)} /><Tt x={710} y={242} s={60} cor={on(c.a_venderia)}>o que mais</Tt><Tt x={710} y={314} s={60} cor={on(c.a_venderia)}>venderia?</Tt></g></g> : null}
          {q2 > 0.01 ? <g opacity={q2}>{([["vaga", c.a_vaga], ["móveis", c.a_moveis], ["terreno", c.a_terreno], ["outra casa", outra]] as [string, number][]).map(([a, k], i) => { const x = 306 + (i % 2) * 468, y = 262 + Math.floor(i / 2) * 318, cor = on(k); return <g key={a} opacity={0.35 + 0.65 * li(k)}><rect x={x - 212} y={y - 140} width={424} height={284} rx={22} {...LJ} stroke={cor} strokeWidth={16} fill={ESC} /><Tt x={x} y={y + 116} s={52} cor={cor}>{a}</Tt>{i === 0 ? <g {...LJ} stroke={cor} strokeWidth={13}><path d={`M${x - 100} ${y + 24} V${y - 26} L${x - 56} ${y - 34} L${x - 22} ${y - 84} H${x + 44} L${x + 78} ${y - 32} L${x + 104} ${y - 20} V${y + 24} Z`} fill={ESC} /><circle cx={x - 52} cy={y + 26} r={24} fill={ESC} /><circle cx={x + 56} cy={y + 26} r={24} fill={ESC} /></g> : i === 1 ? <g {...LJ} stroke={cor} strokeWidth={13}><path d={`M${x - 80} ${y - 10} V${y - 60} Q${x - 80} ${y - 84} ${x - 56} ${y - 84} H${x + 56} Q${x + 80} ${y - 84} ${x + 80} ${y - 60} V${y - 10} M${x - 112} ${y + 34} V${y - 26} H${x - 80} V${y - 4} H${x + 80} V${y - 26} H${x + 112} V${y + 34} Z M${x - 92} ${y + 34} V${y + 54} M${x + 92} ${y + 34} V${y + 54}`} fill={ESC} /></g> : i === 2 ? <path d={`M${x - 120} ${y + 40} L${x - 66} ${y - 76} H${x + 120} L${x + 72} ${y + 40} Z`} {...LJ} stroke={cor} strokeWidth={14} strokeDasharray="30 24" fill={ESC} /> : <Lar x={x} y={y + 44} s={0.82} k={cor} />}{li(c.a_preco + i * 0.12) > 0.5 ? <g><rect x={x + 92} y={y - 164} width={132} height={78} rx={14} fill={A.hex} /><Tt x={x + 158} y={y - 106} s={50} cor={C.bg0}>R$</Tt></g> : null}</g>; })}</g> : null}
          {q3 > 0.01 ? <g opacity={q3}>{([["a ordem: até 10 milhões", 250, 2 / 3, false], ["o que fecharam: 15", 520, 1, true]] as [string, number, number, boolean][]).map(([a, y, v, r], i) => { const k = r ? al(c.a_ordem) : C.text; return <g key={a}><Tt x={i ? 380 : 430} y={y - 40} s={56} cor={k}>{a}</Tt><rect x={100} y={y} width={870 * v * prog(t, ord + 0.4 + i * 0.7, 0.8, ease.inOut) + 1} height={120} rx={16} {...LJ} stroke={k} strokeWidth={17} fill={ESC} /></g>; })}<path d="M680 180 V690" {...LJ} stroke={C.muted} strokeWidth={11} strokeDasharray="24 22" opacity={li(ord + 1.3)} /></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Pap x={300} y={430} a="matrícula" z={66} k={on(c.a_matricula)} v={li(c.a_matricula) > 0.5} /><Pap x={780} y={430} a="autorização" z={60} k={on(c.a_autorizacao)} v={li(c.a_autorizacao) > 0.5} /></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><g opacity={0.35 + 0.65 * li(c.d_lista - 0.6)}><rect x={110} y={210} width={360} height={430} rx={18} {...LJ} stroke={li(c.d_lista - 0.6) > 0.5 ? C.text : C.muted} strokeWidth={17} fill={ESC} /><circle cx={180} cy={300} r={20} fill={A.hex} /><path d="M230 300 H410" {...LJ} stroke={C.text} strokeWidth={15} />{[390, 480, 570].map((y) => <path key={y} d={`M170 ${y} H410`} {...LJ} stroke={C.muted} strokeWidth={9} strokeDasharray="18 22" />)}<Tt x={290} y={730} s={62} cor={C.text}>a lista</Tt></g><g opacity={0.35 + 0.65 * li(c.d_conversa - 0.8)}><Bla x={550} y={210} w={420} h={370} k={on(c.d_conversa - 0.8)} />{[0, 1, 2, 3].map((i) => <Lar key={i} x={670 + (i % 2) * 180} y={370 + Math.floor(i / 2) * 170} s={0.74} k={on(c.d_conversa - 0.5)} />)}<Tt x={760} y={730} s={62} cor={on(c.d_conversa)}>a conversa</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, ite - 0.12, 0.2))} size={56}>PERGUNTE <G>AO DONO</G></TituloFolha>
      <TituloFolha p={prog(t, ite + 0.13, 0.3) * (1 - prog(t, ord - 0.12, 0.2))} size={56}>ANOTE <G>CADA COISA</G></TituloFolha>
      <TituloFolha p={prog(t, ord + 0.13, 0.3) * (1 - prog(t, doc - 0.12, 0.2))} size={56}>NÃO PASSE <G>DA ORDEM</G></TituloFolha>
      <TituloFolha p={prog(t, doc + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={56}>CONFIRA <G>CADA ITEM</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>PERGUNTE <G>PELO RESTO</G></TituloFolha>
    </div>
  );
};
