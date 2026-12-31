import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0411-18 — "A mancha que deixaram no teto" (grade 11/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: salão com o retângulo no teto; céu coberto de sujeira; limpeza e pedaço para comparar; antes × depois.
 * Folha 2 (mergulho): cano, fio e telhado; parede branca e dúvida; fotos no celular; parede aberta, nota e contato; foto no mesmo lugar; foto do antes.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const EST: [number, number][] = [[-250, -90], [-170, -150], [-90, -70], [-20, -140], [70, -60], [150, -130], [230, -40], [-200, 40], [-110, 90], [0, 40], [110, 100], [210, 70]];
const LIG = [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [7, 8], [8, 9], [9, 10], [10, 11], [2, 9]];
/** Pedaço de céu com constelações (centro em 0, 640 × 400): `k` cor, `d` 0–1 sujeira, `r` 0–1 retângulo que ficou. */
export const Ceu: React.FC<{ x: number; y: number; s?: number; k: string; d?: number; r?: number; w?: number }> = ({ x, y, s = 1, k, d = 0, r = 0, w = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g {...LJ} stroke={k}><rect x={-320} y={-200} width={640} height={400} rx={14} strokeWidth={15} fill={ESC} />{LIG.map(([a, b]) => <path key={`${a}${b}`} d={`M${EST[a][0]} ${EST[a][1]} L${EST[b][0]} ${EST[b][1]}`} strokeWidth={6} opacity={0.7} />)}{EST.map(([p, q], i) => <circle key={i} cx={p} cy={q} r={i % 3 ? 10 : 15} strokeWidth={5} fill={k} />)}</g>{d > 0.01 ? <g opacity={d}><rect x={-312 + 624 * (1 - w)} y={-192} width={Math.max(0, 624 * w)} height={384} fill={C.bg0} opacity={0.9} />{Array.from({ length: 16 }, (_, i) => { const p = -300 + i * 40; return p > -312 + 624 * (1 - w) && p < 290 ? <path key={i} d={`M${p} -186 V186`} stroke={C.muted} strokeWidth={7} strokeDasharray={`${18 + (i % 3) * 10} 16`} opacity={0.75} /> : null; })}</g> : null}{r > 0.01 ? <g opacity={r}><rect x={196} y={-176} width={92} height={62} fill={C.bg0} stroke={C.warn} strokeWidth={11} /></g> : null}</g>;
/** Pessoa (base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><circle cy={-226} r={42} fill={ESC} /><path d="M-70 0 V-96 Q-70 -156 0 -156 Q70 -156 70 -96 V0 Z" fill={ESC} /></g>;
/** Parede aberta com o cano à vista (centro em 0, 380 × 400): `k` cano. */
const Abe: React.FC<{ x: number; y: number; s?: number; k: string; b?: string }> = ({ x, y, s = 1, k, b = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ}><rect x={-190} y={-200} width={380} height={400} rx={10} stroke={b} strokeWidth={15} fill={ESC} /><path d="M-190 -110 H190 M-190 -20 H190 M-190 70 H190 M-190 150 H190 M-100 -200 V-110 M60 -200 V-110 M-30 -110 V-20 M120 -110 V-20 M-110 -20 V70 M80 -20 V70 M-40 70 V150 M130 70 V150" stroke={C.muted} strokeWidth={6} /><path d="M-60 -196 V-10 Q-60 40 -10 40 H40 Q90 40 90 90 V196" stroke={C.bg0} strokeWidth={58} /><path d="M-60 -196 V-10 Q-60 40 -10 40 H40 Q90 40 90 90 V196" stroke={k} strokeWidth={26} /></g>;
/** Celular com foto (centro em 0, 220 × 380). */
const Cel: React.FC<{ x: number; y: number; s?: number; k: string; children?: React.ReactNode }> = ({ x, y, s = 1, k, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g {...LJ} stroke={k} strokeWidth={14}><rect x={-110} y={-190} width={220} height={380} rx={28} fill={ESC} /><path d="M-26 164 H26" strokeWidth={9} /></g>{children}</g>;

/* ------------------------------------------------ 1 · a mancha ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.75;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const ceu = seg("ceu") - 0.05, lim = seg("limpeza") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q0 = w(-0.5, ceu), q1 = w(ceu, lim), q2 = w(lim, vir), q4 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const lp = prog(t, c.p_limpou - 0.5, 1.6, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_mancha, s: 1.0, e: ease.inOut }, { t: c.h_proposito, s: 1.02, e: ease.inOut }, { t: c.t_ceu, s: 1.0, e: ease.inOut }, { t: c.t_sujeira, s: 1.02, e: ease.inOut }, { t: c.p_limpou, s: 1.0, e: ease.inOut }, { t: c.p_sujo, s: 1.02, e: ease.inOut }, { t: c.p_comparar, s: 1.0, e: ease.inOut }, { t: c.v_antes, s: 1.02, e: ease.inOut }, { t: c.v_depois, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q0 > 0.01 ? <g opacity={q0}><g {...LJ} stroke={C.text} strokeWidth={16}><path d="M130 700 V420 Q130 190 540 190 Q950 190 950 420 V700 Z" fill={ESC} /><path d="M130 420 H950" strokeWidth={9} stroke={C.muted} />{[270, 540, 810].map((x) => <path key={x} d={`M${x - 62} 700 V540 Q${x - 62} 478 ${x} 478 Q${x + 62} 478 ${x + 62} 540 V700`} strokeWidth={12} />)}</g>{[[250, 350], [350, 290], [450, 340], [540, 260], [620, 330]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i % 2 ? 9 : 13} fill={A.hex} />)}<path d="M250 350 L350 290 L450 340 L540 260 L620 330" {...LJ} stroke={A.hex} strokeWidth={6} opacity={0.7} /><g opacity={li(c.h_mancha)}><rect x={716} y={286} width={104} height={70} fill={C.bg0} stroke={C.warn} strokeWidth={13} /></g>{[-1, 0, 1].map((i) => <Gt key={i} x={540 + i * 136} y={700} s={0.36} k={C.muted} />)}<g opacity={li(c.h_proposito)}><Tt x={540} y={768} s={56} cor={A.hex}>de propósito</Tt></g></g> : null}
            {q1 > 0.01 ? <g opacity={q1}><Ceu x={540} y={440} s={1.2} k={on(c.t_ceu)} d={0.95 * prog(t, c.t_sujeira - 0.5, 1.2)} /><Tt x={540} y={756} s={58} cor={li(c.t_sujeira) > 0.5 ? C.warn : on(c.t_ceu)}>{li(c.t_sujeira) > 0.5 ? "décadas de sujeira" : "céu pintado"}</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Ceu x={540} y={400} s={1.12} k={A.hex} d={lp < 1 ? 0.95 : 0} w={1 - lp} r={li(c.p_sujo)} />{lp > 0.01 && lp < 0.99 ? <g transform={`translate(${190 + 700 * lp} ${400 + 90 * Math.sin(t * 9)})`} {...LJ} stroke={C.text} strokeWidth={13}><rect x={-44} y={-34} width={88} height={68} rx={16} fill={ESC} /></g> : null}<g opacity={li(c.p_comparar)}><g {...LJ} stroke={C.text} strokeWidth={13}><rect x={690} y={656} width={64} height={90} rx={5} fill={ESC} /><rect x={330} y={666} width={104} height={70} fill={C.bg0} stroke={C.warn} /></g><Tt x={562} y={722} s={56} cor={C.text}>quase =</Tt><Tt x={850} y={722} s={48} cor={C.text}>folha</Tt></g></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><g opacity={0.3 + 0.7 * li(c.v_antes)}><Ceu x={298} y={430} s={0.62} k={C.muted} d={0.95} /><Tt x={298} y={650} s={72} cor={li(c.v_antes) > 0.5 ? C.warn : C.text}>antes</Tt></g><g opacity={0.3 + 0.7 * li(c.v_depois)}><Ceu x={782} y={430} s={0.62} k={on(c.v_depois)} /><Tt x={782} y={650} s={72} cor={on(c.v_depois)}>depois</Tt></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>e a sua</Tt><Tt x={540} y={730} s={58} cor={C.text}>reforma?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, ceu - 0.12, 0.2))} size={56}>DEIXARAM <G>UMA MANCHA</G></TituloFolha>
      <TituloFolha p={prog(t, ceu + 0.13, 0.3) * (1 - prog(t, lim - 0.12, 0.2))} size={56}>O TETO <G>ERA UM CÉU</G></TituloFolha>
      <TituloFolha p={prog(t, lim + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>LIMPARAM TUDO, <G>MENOS ISTO</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>SEM O ANTES, <G>NÃO HÁ DEPOIS</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a reforma escondida ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.35, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const bra = c.a_branca - 1.1, fot = c.a_fotos - 1.7, abe = c.a_aberta - 1.4, lug = c.a_lugar - 1.6, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, bra), q2 = w(bra, fot), q3 = w(fot, abe), q4 = w(abe, lug), q5 = w(lug, des), q6 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_cano, s: 1.0, e: ease.inOut }, { t: c.a_branca, s: 1.02, e: ease.inOut }, { t: c.a_desconfia, s: 1.0, e: ease.inOut }, { t: c.a_fotos, s: 1.02, e: ease.inOut }, { t: c.a_celular, s: 1.0, e: ease.inOut }, { t: c.a_aberta, s: 1.02, e: ease.inOut }, { t: c.a_nota, s: 1.0, e: ease.inOut }, { t: c.a_lugar, s: 1.02, e: ease.inOut }, { t: c.a_prova, s: 1.0, e: ease.inOut }, { t: c.d_foto, s: 1.02, e: ease.inOut }, { t: c.d_pintada, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><g {...LJ} stroke={C.text} strokeWidth={16}><path d="M210 700 V390 H870 V700 Z" fill={ESC} /></g><path d="M160 390 L540 190 L920 390 Z" {...LJ} stroke={on(c.a_cano + 1.0)} strokeWidth={18} fill={ESC} /><path d="M330 390 V560 Q330 600 370 600 H520 V700" {...LJ} stroke={on(c.a_cano)} strokeWidth={26} /><path d="M640 390 V470 M640 470 H760 V560 M720 560 H800 V620 H720 Z" {...LJ} stroke={on(c.a_cano + 0.5)} strokeWidth={13} /><Tt x={286} y={768} s={56} cor={on(c.a_cano)}>cano</Tt><Tt x={540} y={768} s={56} cor={on(c.a_cano + 0.5)}>fio</Tt><Tt x={794} y={768} s={56} cor={on(c.a_cano + 1.0)}>telhado</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><rect x={420} y={200} width={520} height={500} rx={8} {...LJ} stroke={C.text} strokeWidth={16} fill={li(c.a_branca) > 0.5 ? C.text : ESC} fillOpacity={li(c.a_branca) > 0.5 ? 0.9 : 1} /><path d="M130 700 H960" {...LJ} stroke={C.muted} strokeWidth={12} /><Gt x={260} y={700} s={1.12} k={al(c.a_desconfia)} /><g opacity={li(c.a_desconfia)}><Tt x={260} y={384} s={120} cor={C.warn}>?</Tt></g><Tt x={680} y={768} s={56} cor={C.text}>só uma parede</Tt></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><g opacity={0.3 + 0.7 * li(c.a_fotos)}><g {...LJ} stroke={on(c.a_fotos)} strokeWidth={14}><rect x={130} y={220} width={400} height={440} rx={10} fill={ESC} /></g><Abe x={330} y={402} s={0.78} k={on(c.a_fotos)} /><Tt x={330} y={636} s={56} cor={on(c.a_fotos)}>antes</Tt></g><g opacity={0.3 + 0.7 * li(c.a_celular)}><Cel x={760} y={450} s={1.26} k={on(c.a_celular)}>{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-82 + (i % 2) * 86} y={-104 + Math.floor(i / 2) * 82} width={76} height={70} rx={6} {...LJ} stroke={i === 3 ? A.hex : C.muted} strokeWidth={8} fill={i === 3 && li(c.a_celular) > 0.5 ? aa(0.35) : "none"} />)}<Tt x={0} y={-122} s={48} cor={C.text}>obra</Tt></Cel></g></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Abe x={330} y={420} s={1.16} k={on(c.a_aberta)} b={on(c.a_aberta)} /><g opacity={li(c.a_aberta + 0.5)}><rect x={390} y={214} width={190} height={84} rx={12} fill={A.hex} /><Tt x={485} y={274} s={50} cor={C.bg0}>data</Tt></g><g opacity={0.3 + 0.7 * li(c.a_nota)}><rect x={650} y={200} width={290} height={290} rx={14} {...LJ} stroke={on(c.a_nota)} strokeWidth={14} fill={ESC} /><Tt x={795} y={274} s={58} cor={on(c.a_nota)}>nota</Tt><path d="M696 330 H894 M696 384 H894 M696 438 H800" {...LJ} stroke={C.muted} strokeWidth={11} /></g><g opacity={0.3 + 0.7 * li(c.a_nota + 0.8)}><rect x={650} y={526} width={290} height={134} rx={14} {...LJ} stroke={on(c.a_nota + 0.8)} strokeWidth={14} fill={ESC} /><Tt x={795} y={612} s={56} cor={on(c.a_nota + 0.8)}>quem fez</Tt></g></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><rect x={150} y={200} width={780} height={470} rx={8} {...LJ} stroke={C.text} strokeWidth={15} fill={ESC} /><g opacity={1 - li(c.a_prova - 0.5)}><path d="M150 590 H930" {...LJ} stroke={C.muted} strokeWidth={9} /><Cel x={540} y={428} s={1.08} k={on(c.a_lugar)}><Abe x={0} y={-14} s={0.44} k={on(c.a_lugar)} /></Cel><path d="M250 260 h-46 v46 M830 260 h46 v46" {...LJ} stroke={on(c.a_lugar)} strokeWidth={13} /><Tt x={540} y={750} s={58} cor={on(c.a_lugar)}>no mesmo lugar</Tt></g><g opacity={li(c.a_prova - 0.2)}><Gt x={290} y={670} s={1.06} k={C.text} /><g {...LJ} stroke={A.hex} strokeWidth={14}><path d="M440 290 H880 V470 H520 L452 530 L470 470 H440 Z" fill={ESC} /></g><Tt x={660} y={362} s={56} cor={C.text}>foi o que</Tt><Tt x={660} y={432} s={56} cor={A.hex}>o dono contou</Tt><Tt x={540} y={750} s={58} cor={C.warn}>sem prova</Tt></g></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><g opacity={0.3 + 0.7 * li(c.d_foto)}><Abe x={300} y={420} s={1.0} k={on(c.d_foto)} b={on(c.d_foto)} /><Tt x={300} y={716} s={62} cor={on(c.d_foto)}>com o antes</Tt></g><g opacity={0.3 + 0.7 * li(c.d_pintada)}><rect x={590} y={220} width={380} height={400} rx={10} {...LJ} stroke={C.text} strokeWidth={15} fill={C.text} fillOpacity={0.85} /><Tt x={780} y={716} s={62} cor={al(c.d_pintada)}>só tinta</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, bra - 0.12, 0.2))} size={56}>TROCOU <G>TUDO POR DENTRO</G></TituloFolha>
      <TituloFolha p={prog(t, bra + 0.13, 0.3) * (1 - prog(t, fot - 0.12, 0.2))} size={56}>MAS SÓ SE VÊ <G>A PAREDE</G></TituloFolha>
      <TituloFolha p={prog(t, fot + 0.13, 0.3) * (1 - prog(t, abe - 0.12, 0.2))} size={56}>PEÇA <G>AS FOTOS</G></TituloFolha>
      <TituloFolha p={prog(t, abe + 0.13, 0.3) * (1 - prog(t, lug - 0.12, 0.2))} size={56}>PAREDE ABERTA <G>TEM FOTO</G></TituloFolha>
      <TituloFolha p={prog(t, lug + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={56}>MOSTRE <G>A PROVA</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>GUARDE <G>O ANTES</G></TituloFolha>
    </div>
  );
};
