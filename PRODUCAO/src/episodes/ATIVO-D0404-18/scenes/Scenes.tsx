import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0404-18 — "O prédio que derreteu um carro" (grade 04/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: prédio curvo, sol e feixe no carro; fachada juntando os raios num ponto; hotel de Las Vegas em 2010 com o mesmo feixe; do prédio anterior para o novo.
 * Folha 2 (mergulho): desenho da planta, último prédio entregue, conversa com morador, três perguntas, garagem e teto, o que mudou, resposta para o cliente, desenho × prédio pronto.
 * Desenhos ilustrativos, fora de escala.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Prédio de fachada curva virada para a direita (base em 0, ~300 × 600). */
const Trr: React.FC<{ x: number; y: number; s?: number; k: string; f?: string }> = ({ x, y, s = 1, k, f = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ}><path d="M-170 0 V-600 H140 Q10 -300 110 0 Z" stroke={f} strokeWidth={16} fill={ESC} /><path d="M-140 -500 H72 M-140 -400 H34 M-140 -300 H22 M-140 -200 H34 M-140 -100 H62" stroke={C.muted} strokeWidth={11} /><path d="M140 -600 Q10 -300 110 0" stroke={k} strokeWidth={24} /></g>;
/** Carro de lado (base em 0, ~250 × 110): `d` derretimento 0–1. */
const Cro: React.FC<{ x: number; y: number; s?: number; k: string; d?: number }> = ({ x, y, s = 1, k, d = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={13}><path d={`M-125 -24 V-62 L-76 -70 Q-46 -116 -14 -${116 - 26 * d} Q${20 + 10 * d} -${112 - 44 * d} 52 -${72 - 16 * d} L118 -${60 - 14 * d} Q128 -56 128 -24 Z`} fill={ESC} /><circle cx={-70} cy={-20} r={22} fill={ESC} /><circle cx={74} cy={-20} r={22} fill={ESC} />{d > 0.3 ? <path d={`M20 -60 q-8 ${30 * d} 0 ${44 * d} M52 -52 q-8 ${22 * d} 0 ${34 * d}`} /> : null}</g>;
/** Sol (centro em 0, raio ~58). */
const Sol: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={13}><circle r={42} fill={ESC} />{Array.from({ length: 8 }, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -62 V-86" />)}</g>;
/** Prédio, sol e feixe no carro: `r` raios 0–1, `d` derretimento 0–1. */
export const Crv: React.FC<{ r: number; d: number; k: string }> = ({ r, d, k }) => <g><path d="M80 712 H1000" {...LJ} stroke={C.text} strokeWidth={18} /><Trr x={270} y={700} k={k} /><Sol x={870} y={170} s={1.2} k={C.text} />{[[780, 196, 352, 260], [790, 226, 298, 390], [806, 252, 300, 500]].map(([a, b, x, y]) => <g key={y} {...LJ} strokeWidth={13}><path d={`M${a} ${b} L${x} ${y}`} stroke={C.muted} pathLength={1} strokeDasharray={`${Math.min(1, r * 2)} 2`} /><path d={`M${x} ${y} L730 606`} stroke={C.warn} pathLength={1} strokeDasharray={`${Math.max(0, r * 2 - 1)} 2`} opacity={r > 0.5 ? 1 : 0} /></g>)}<Cro x={760} y={700} s={1.16} k={d > 0.05 ? C.warn : C.text} d={d} /></g>;
/** Prédio reto (base em 0, 280 × 520): `t` tracejado (só desenho). */
const Prd: React.FC<{ x: number; y: number; s?: number; k: string; t?: boolean }> = ({ x, y, s = 1, k, t }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15} strokeDasharray={t ? "30 24" : undefined}><rect x={-140} y={-520} width={280} height={520} fill={ESC} />{[0, 1, 2, 3].map((r) => [-62, 62].map((q) => <rect key={`${r}${q}`} x={q - 34} y={-470 + r * 108} width={68} height={62} strokeWidth={11} strokeDasharray={t ? "16 14" : undefined} />))}<path d="M-28 0 V-60 H28 V0" strokeWidth={12} strokeDasharray={t ? "16 14" : undefined} /></g>;
/** Pessoa (~44 × 100, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={ESC} /></g>;
/** Balão de fala (canto em 0): `e` ponta à direita. */
const Bla: React.FC<{ x: number; y: number; w: number; h: number; k: string; e?: boolean }> = ({ x, y, w, h, k, e }) => <path transform={`translate(${x} ${y})`} d={`M36 0 H${w - 36} Q${w} 0 ${w} 36 V${h - 36} Q${w} ${h} ${w - 36} ${h} ${e ? `H${w - 90} L${w - 120} ${h + 64} L${w - 180} ${h}` : `H180 L120 ${h + 64} L90 ${h}`} H36 Q0 ${h} 0 ${h - 36} V36 Q0 0 36 0 Z`} {...LJ} stroke={k} strokeWidth={15} fill={ESC} />;

/* ------------------------------------------------ 1 · o prédio curvo ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.75;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const cur = seg("curva") - 0.05, hot = seg("hotel") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, cur), q2 = w(cur, hot), q3 = w(hot, vir), q4 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const foco = prog(t, c.t_sol - 0.5, 0.8, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_predio, s: 1.0, e: ease.inOut }, { t: c.h_carro, s: 1.02, e: ease.inOut }, { t: c.t_curva, s: 1.0, e: ease.inOut }, { t: c.t_sol, s: 1.02, e: ease.inOut }, { t: c.p_hotel, s: 1.0, e: ease.inOut }, { t: c.p_mesmo, s: 1.02, e: ease.inOut }, { t: c.v_aviso, s: 1.0, e: ease.inOut }, { t: c.v_anterior, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Crv r={prog(t, c.h_predio - 0.2, 1.5, ease.inOut)} d={prog(t, c.h_carro - 0.3, 0.9, ease.out)} k={on(c.h_predio)} /></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><path d="M250 100 Q40 410 250 720" {...LJ} stroke={on(c.t_curva)} strokeWidth={30} />{[180, 290, 410, 530, 640].map((y, i) => { const x = [202, 158, 145, 158, 202][i]; return <g key={y} {...LJ} strokeWidth={13}><path d={`M960 ${y} H${x + 20}`} stroke={C.muted} pathLength={1} strokeDasharray={`${prog(t, c.t_curva, 0.9, ease.out)} 2`} /><path d={`M${x + 20} ${y} L640 410`} stroke={C.warn} pathLength={1} strokeDasharray={`${foco} 2`} opacity={foco > 0.02 ? 1 : 0} /></g>; })}<circle cx={640} cy={410} r={34 * li(c.t_sol + 0.4) * (1 + 0.1 * Math.sin(t * 9))} {...LJ} stroke={C.warn} strokeWidth={16} fill={ESC} /><g opacity={li(c.t_sol + 0.25)}><Tt x={640} y={752} s={70} cor={C.warn}>um ponto só</Tt></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><path d="M80 662 H1000" {...LJ} stroke={C.text} strokeWidth={18} /><Trr x={270} y={652} s={0.84} k={on(c.p_hotel)} />{[[340, 270], [294, 380], [300, 480]].map(([x, y]) => <path key={y} d={`M${x} ${y} L730 600`} {...LJ} stroke={C.warn} strokeWidth={13} pathLength={1} strokeDasharray={`${prog(t, c.p_hotel + 0.2, 0.8, ease.out)} 2`} opacity={li(c.p_hotel + 0.3)} />)}<path d="M560 662 V716 H960 V662" {...LJ} stroke={C.text} strokeWidth={15} /><path d="M590 690 q30 -18 60 0 t60 0 t60 0 t60 0 t60 0" {...LJ} stroke={C.muted} strokeWidth={11} /><Gt x={870} y={652} s={1.7} cor={al(c.p_hotel + 0.9)} /><Tt x={735} y={170} s={70} cor={C.text}>Las Vegas</Tt><Tt x={735} y={270} s={92} cor={on(c.p_hotel)}>2010</Tt><g opacity={li(c.p_mesmo)}><Tt x={735} y={390} s={54} cor={A.hex}>mesmo arquiteto</Tt></g></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><path d="M80 632 H1000" {...LJ} stroke={C.text} strokeWidth={18} /><Trr x={270} y={622} s={0.78} k={al(c.v_aviso)} f={al(c.v_aviso)} /><g opacity={0.55}><Trr x={820} y={622} s={0.78} k={C.text} /></g><path d="M440 380 H630 m-46 -44 l48 44 l-48 44" {...LJ} stroke={on(c.v_anterior - 0.7)} strokeWidth={20} /><g opacity={li(c.v_aviso)}><Tt x={534} y={310} s={64} cor={C.warn}>aviso</Tt></g><Tt x={260} y={726} s={80} cor={al(c.v_aviso)}>2010</Tt><Tt x={810} y={726} s={80} cor={C.text}>2013</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>na sua</Tt><Tt x={540} y={730} s={58} cor={C.text}>venda</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, cur - 0.12, 0.2))} size={56}>DERRETEU <G>UM CARRO</G></TituloFolha>
      <TituloFolha p={prog(t, cur + 0.13, 0.3) * (1 - prog(t, hot - 0.12, 0.2))} size={56}>JUNTOU O SOL <G>NUM PONTO</G></TituloFolha>
      <TituloFolha p={prog(t, hot + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>ANTES, <G>NUM HOTEL</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>O AVISO <G>JÁ EXISTIA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o prédio anterior ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.35, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const ult = c.a_ultimo - 1.5, mor = c.a_mora - 1.4, per = c.a_prazo - 1.1, gar = c.a_garagem - 0.7, mud = c.a_garagem + 1.6, cli = c.a_cliente - 1.6, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, ult), q2 = w(ult, mor), q3 = w(mor, per), q4 = w(per, gar), q5 = w(gar, mud), q6 = w(mud, cli), q7 = w(cli, des), q8 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_desenho, s: 1.0, e: ease.inOut }, { t: c.a_ultimo, s: 1.02, e: ease.inOut }, { t: c.a_mora, s: 1.0, e: ease.inOut }, { t: c.a_prazo, s: 1.02, e: ease.inOut }, { t: c.a_quebrou, s: 1.0, e: ease.inOut }, { t: c.a_resolveu, s: 1.02, e: ease.inOut }, { t: c.a_garagem, s: 1.0, e: ease.inOut }, { t: c.a_mudou, s: 1.02, e: ease.inOut }, { t: c.a_cliente, s: 1.0, e: ease.inOut }, { t: c.d_desenho, s: 1.02, e: ease.inOut }, { t: c.d_resposta, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M120 720 H960" {...LJ} stroke={C.muted} strokeWidth={16} /><Prd x={400} y={712} s={1.1} k={C.muted} t /><g opacity={li(c.a_desenho)}><Tt x={760} y={390} s={78} cor={C.text}>só um</Tt><Tt x={760} y={480} s={78} cor={C.text}>desenho</Tt></g></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><path d="M120 720 H960" {...LJ} stroke={C.text} strokeWidth={18} /><Prd x={680} y={710} s={1.14} k={on(c.a_ultimo)} /><Gt x={250 + 110 * prog(t, c.a_ultimo - 0.8, 1.4, ease.inOut)} y={710} s={2.3} cor={A.hex} /><g opacity={li(c.a_ultimo + 0.8)}><Tt x={300} y={240} s={76} cor={C.text}>já foi</Tt><Tt x={300} y={330} s={76} cor={A.hex}>entregue</Tt></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Gt x={260} y={740} s={3} cor={A.hex} /><Gt x={810} y={740} s={3} cor={on(c.a_mora)} /><g opacity={li(c.a_mora - 0.6)}><Bla x={100} y={110} w={440} h={230} k={A.hex} /><Tt x={320} y={208} s={62} cor={A.hex}>como é</Tt><Tt x={320} y={288} s={62} cor={A.hex}>morar aqui?</Tt></g></g> : null}
          {q4 > 0.01 ? <g opacity={q4}>{([["no prazo?", c.a_prazo], ["o que quebrou?", c.a_quebrou], ["resolveram?", c.a_resolveu]] as [string, number][]).map(([a, k], i) => <g key={a} opacity={0.3 + 0.7 * li(k)}><rect x={120} y={90 + i * 222} width={820} height={186} rx={28} {...LJ} stroke={on(k)} strokeWidth={17} fill={ESC} /><Tt x={210} y={218 + i * 222} s={100} cor={on(k)}>{String(i + 1)}</Tt><Tt x={580} y={210 + i * 222} s={80} cor={C.text}>{a}</Tt></g>)}</g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M110 150 H970 V710 H110 Z M330 160 V700 M750 160 V700" {...LJ} stroke={C.text} strokeWidth={18} /><Cro x={540} y={698} s={1.4} k={on(c.a_garagem)} /><g opacity={li(c.a_garagem + 0.6)}><path d="M430 160 l46 56 l-34 46 l58 60 l-20 44" {...LJ} stroke={C.warn} strokeWidth={16} pathLength={1} strokeDasharray={`${prog(t, c.a_garagem + 0.3, 0.6)} 2`} /><path d="M660 330 q-26 40 0 60 q26 -20 0 -60" {...LJ} stroke={C.warn} strokeWidth={13} fill={ESC} transform={`translate(0 ${-120 + 200 * ((t * 0.9) % 1)})`} opacity={1 - ((t * 0.9) % 1)} /></g></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><path d="M100 720 H980" {...LJ} stroke={C.text} strokeWidth={17} /><Prd x={270} y={712} s={0.86} k={C.text} /><path d="M330 420 l36 42 l-26 34 l40 44" {...LJ} stroke={C.warn} strokeWidth={18} /><path d="M450 560 H620 m-42 -40 l44 40 l-44 40" {...LJ} stroke={C.muted} strokeWidth={18} /><Prd x={800} y={712} s={0.86} k={on(c.a_mudou)} t /><g opacity={li(c.a_mudou - 0.3)}><Bla x={300} y={50} w={480} h={158} k={A.hex} e /><Tt x={540} y={152} s={64} cor={A.hex}>o que mudou?</Tt></g></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><Gt x={230} y={740} s={3} cor={A.hex} /><Gt x={850} y={740} s={3} cor={on(c.a_cliente)} /><g transform={`translate(${-150 + 150 * prog(t, c.a_cliente - 0.8, 0.8, ease.inOut)} 0)`}><rect x={390} y={150} width={300} height={400} rx={22} {...LJ} stroke={A.hex} strokeWidth={17} fill={ESC} /><Tt x={540} y={256} s={54} cor={A.hex}>resposta</Tt><path d="M440 320 H640 M440 390 H640 M440 460 H570" {...LJ} stroke={C.muted} strokeWidth={15} /></g><g opacity={li(c.a_cliente + 0.6)}><Tt x={540} y={680} s={64} cor={C.text}>boa ou ruim</Tt></g></g> : null}
          {q8 > 0.01 ? <g opacity={q8}><path d="M100 720 H980" {...LJ} stroke={C.text} strokeWidth={17} /><g opacity={li(c.d_resposta - 1.0) > 0.5 ? 0.45 : 1}><Prd x={290} y={712} s={1.02} k={C.text} t /><Tt x={290} y={130} s={110} cor={C.muted} o={li(c.d_desenho)}>?</Tt></g><g opacity={0.35 + 0.65 * li(c.d_resposta - 0.9)}><Prd x={770} y={712} s={1.02} k={on(c.d_resposta - 0.9)} /><g opacity={li(c.d_resposta - 0.2)}><circle cx={770} cy={106} r={52} {...LJ} stroke={A.hex} strokeWidth={17} fill={ESC} /><path d="M746 108 l18 20 l32 -40" {...LJ} stroke={A.hex} strokeWidth={17} /></g></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, ult - 0.12, 0.2))} size={56}>NA PLANTA, <G>SÓ DESENHO</G></TituloFolha>
      <TituloFolha p={prog(t, ult + 0.13, 0.3) * (1 - prog(t, mor - 0.12, 0.2))} size={56}>VISITE <G>O ÚLTIMO ENTREGUE</G></TituloFolha>
      <TituloFolha p={prog(t, mor + 0.13, 0.3) * (1 - prog(t, per - 0.12, 0.2))} size={56}>FALE COM <G>QUEM MORA</G></TituloFolha>
      <TituloFolha p={prog(t, per + 0.13, 0.3) * (1 - prog(t, gar - 0.12, 0.2))} size={56}>FAÇA <G>TRÊS PERGUNTAS</G></TituloFolha>
      <TituloFolha p={prog(t, gar + 0.13, 0.3) * (1 - prog(t, mud - 0.12, 0.2))} size={56}>OLHE A GARAGEM <G>E O TETO</G></TituloFolha>
      <TituloFolha p={prog(t, mud + 0.13, 0.3) * (1 - prog(t, cli - 0.12, 0.2))} size={56}>PERGUNTE À <G>CONSTRUTORA</G></TituloFolha>
      <TituloFolha p={prog(t, cli + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={56}>LEVE A RESPOSTA <G>AO CLIENTE</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>O ANTERIOR <G>RESPONDE</G></TituloFolha>
    </div>
  );
};
