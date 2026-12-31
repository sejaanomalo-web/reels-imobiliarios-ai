import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0331-18 — "O bairro onde o sol não chegava" (grade 31/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: rua escura entre prédios colados; 33 mil pessoas; andares subindo e lâmpada ao meio-dia; parque no lugar; prédio que faz sombra no vizinho.
 * Folha 2 (mergulho): luzes acesas, meio-dia, lâmpadas apagando, página na sala, quarto, cozinha para a rua ou para o poço, janela com ar, armário, anúncio, quem dorme de dia, acesa × apagada.
 * Desenhos ilustrativos, fora de escala.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Torre com janelas (base em 0): `w` largura, `n` andares de 52, `k` linha. */
export const Tor: React.FC<{ x: number; y: number; w: number; n: number; k: string }> = ({ x, y, w, n, k }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={k} strokeWidth={11}><rect x={-w / 2} y={-n * 52} width={w} height={n * 52} fill={ESC} />{Array.from({ length: Math.floor(n) }, (_, i) => <path key={i} d={Array.from({ length: Math.max(1, Math.floor(w / 46)) }, (_, j, ) => `M${-w / 2 + (w / (Math.max(1, Math.floor(w / 46)) + 1)) * (j + 1)} ${-i * 52 - 36} v20`).join(" ")} strokeWidth={13} />)}</g>;
/** Sol (centro em 0, raio ~90). */
export const Sol: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><circle r={46} fill={ESC} />{Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return <path key={i} d={`M${66 * Math.cos(a)} ${66 * Math.sin(a)} L${90 * Math.cos(a)} ${90 * Math.sin(a)}`} />; })}</g>;
/** Lâmpada pendurada (teto em 0): `on` acesa. */
const Lam: React.FC<{ x: number; y: number; s?: number; k: string; on?: boolean }> = ({ x, y, s = 1, k, on }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={12}><path d="M0 0 V56" />{on ? <path d="M-34 104 L-130 250 H130 L34 104 Z" fill={aa(0.16)} stroke="none" /> : null}<path d="M-44 104 Q-44 56 0 56 Q44 56 44 104 Z" fill={on ? k : ESC} /></g>;
/** Janela (canto em 0): `k` moldura, `on` com luz do dia. */
const Jan: React.FC<{ x: number; y: number; w: number; h: number; k: string; on?: boolean }> = ({ x, y, w, h, k, on }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={k} strokeWidth={13}><rect width={w} height={h} rx={8} fill={on ? aa(0.2) : ESC} /><path d={`M${w / 2} 0 V${h} M0 ${h / 2} H${w}`} strokeWidth={10} /></g>;
/** Cama de lado (base em 0, 340 × 170). */
const Cma: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={13}><path d="M-170 0 V-170 M-170 -40 H170 V0" /><path d="M-160 -44 V-86 H170 V-44" fill={ESC} /><rect x={-150} y={-122} width={90} height={38} rx={14} fill={ESC} /></g>;
/** Árvore (base em 0). */
const Arv: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={12}><path d="M0 0 V-90" /><circle cy={-140} r={62} fill={ESC} /></g>;
/** Pessoa (~44 × 100, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={ESC} /></g>;
/** Corte do apartamento em quatro cômodos (880 × 560, canto em 0): `n` quantas lâmpadas ainda acesas. */
const Apt: React.FC<{ x: number; y: number; n: number }> = ({ x, y, n }) => <g transform={`translate(${x} ${y})`}><rect width={880} height={560} {...LJ} stroke={C.text} strokeWidth={16} fill={ESC} /><path d="M440 0 V560 M0 280 H880" {...LJ} stroke={C.text} strokeWidth={14} />{["sala", "quarto", "cozinha", "banheiro"].map((a, i) => <g key={a} transform={`translate(${220 + (i % 2) * 440} ${Math.floor(i / 2) * 280})`}><Lam x={0} y={8} s={0.92} k={n > i ? A.hex : C.muted} on={n > i} /><Tt x={0} y={256} s={50} cor={n > i ? C.text : C.muted}>{a}</Tt></g>)}</g>;

/* ------------------------------------------------ 1 · o bairro sem sol ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.7;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const kow = seg("kowloon") - 0.05, and = seg("andares") - 0.05, par = c.p_parque - 2.6, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, kow), q2 = w(kow, and), q3 = w(and, par), q4 = w(par, vir), q5 = prog(t, vir, 0.25);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const H = [7, 9, 8, 10, 7, 9, 8];
  const sobe = prog(t, c.p_subiram - 0.4, 1.5, ease.inOut), gente = prog(t, c.t_kowloon + 0.8, 2.4, ease.linear), novo = prog(t, vir + 0.2, 1.1, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_bairro, s: 1.0, e: ease.inOut }, { t: c.h_sol, s: 1.02, e: ease.inOut }, { t: c.t_kowloon, s: 1.0, e: ease.inOut }, { t: c.t_colados, s: 1.02, e: ease.inOut }, { t: c.p_subiram, s: 1.0, e: ease.inOut }, { t: c.p_lampada, s: 1.02, e: ease.inOut }, { t: c.p_parque, s: 1.0, e: ease.inOut }, { t: c.v_vizinho, s: 1.02, e: ease.inOut }, { t: c.v_embaixo, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Sol x={530} y={130} s={0.95} k={A.hex} /><path d={`M530 230 V${250 + 210 * li(c.h_bairro - 0.4)}`} {...LJ} stroke={A.hex} strokeWidth={18} strokeDasharray="34 26" /><Tor x={260} y={740} w={360} n={11} k={C.text} /><Tor x={800} y={740} w={360} n={11} k={C.text} /><path d="M90 744 H970" {...LJ} stroke={C.muted} strokeWidth={13} /><path d="M476 480 L584 588 M584 480 L476 588" {...LJ} stroke={C.warn} strokeWidth={22} opacity={li(c.h_sol)} /><Gt x={530} y={738} s={1.2} cor={al(c.h_sol)} /></g> : null}
            {q2 > 0.01 ? <g opacity={q2}>{H.map((n, i) => { const vao = 26 * (1 - prog(t, c.t_colados - 0.6, 0.6, ease.inOut)); return <Tor key={i} x={530 + (i - 3) * (118 + vao)} y={640} w={118} n={n} k={li(c.t_colados) > 0.5 ? A.hex : C.text} />; })}{Array.from({ length: 26 }, (_, i) => <circle key={i} cx={130 + i * 32} cy={672} r={11} fill={gente * 26 > i ? A.hex : C.muted} />)}<Tt x={530} y={760} s={66} cor={A.hex} o={li(c.t_kowloon + 1.4)}>33 mil pessoas</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Tor x={250} y={740} w={340} n={3 + 9 * sobe} k={C.text} /><Tor x={810} y={740} w={340} n={3 + 9 * sobe} k={C.text} /><path d="M90 744 H970" {...LJ} stroke={C.muted} strokeWidth={13} /><path d="M430 420 H630" {...LJ} stroke={C.muted} strokeWidth={10} opacity={li(c.p_lampada - 0.5)} /><g opacity={li(c.p_lampada - 0.5)}><Lam x={530} y={424} s={0.86} k={li(c.p_lampada) > 0.5 ? A.hex : C.muted} on={li(c.p_lampada) > 0.5} /></g><Gt x={530} y={738} s={1.2} cor={C.text} /></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><g opacity={1 - li(c.p_parque - 0.7)}>{H.map((n, i) => <Tor key={i} x={530 + (i - 3) * 118} y={700} w={118} n={Math.max(0.4, n * (1 - prog(t, par + 0.3, 1.3, ease.in)))} k={C.warn} />)}</g><g opacity={li(c.p_parque - 0.4)}><Sol x={530} y={200} s={1.05} k={A.hex} />{[170, 350, 720, 890].map((x, i) => <Arv key={x} x={x} y={690} s={1.25 + (i % 2) * 0.25} k={i % 2 ? A.hex : C.text} />)}<path d="M400 696 Q530 600 660 696" {...LJ} stroke={C.text} strokeWidth={13} /></g><path d="M90 700 H970" {...LJ} stroke={C.muted} strokeWidth={13} /></g> : null}
            {q5 > 0.01 ? <g opacity={q5}><Sol x={150} y={150} s={0.95} k={A.hex} /><path d={`M${420} ${740 - 12 * 52 * novo} L960 ${740 - 40} V740 H420 Z`} fill={C.muted} opacity={0.3 * novo} /><Tor x={330} y={740} w={250} n={Math.max(0.5, 11 * novo)} k={C.text} /><Tor x={770} y={740} w={250} n={6} k={al(c.v_vizinho)} /><rect x={650} y={650} width={240} height={86} {...LJ} stroke={C.warn} strokeWidth={18} fill="none" opacity={li(c.v_embaixo)} /><Tt x={770} y={390} s={62} cor={C.warn} o={li(c.v_embaixo)}>sem sol</Tt><path d="M90 744 H970" {...LJ} stroke={C.muted} strokeWidth={13} /></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>apague</Tt><Tt x={540} y={730} s={58} cor={C.text}>as luzes</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, kow - 0.12, 0.2))} size={58}>O SOL <G>NÃO CHEGAVA</G></TituloFolha>
      <TituloFolha p={prog(t, kow + 0.13, 0.3) * (1 - prog(t, and - 0.12, 0.2))} size={58}>PRÉDIOS <G>COLADOS</G></TituloFolha>
      <TituloFolha p={prog(t, and + 0.13, 0.3) * (1 - prog(t, par - 0.12, 0.2))} size={58}>LÂMPADA <G>AO MEIO-DIA</G></TituloFolha>
      <TituloFolha p={prog(t, par + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>HOJE É <G>UM PARQUE</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.05, 0.2))} size={58}>UM TIROU <G>DO OUTRO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o teste da luz apagada ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.3, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const mei = c.a_apague - 2.1, apa = c.a_apague - 0.75, pag = c.a_pagina - 0.75, qua = c.a_quarto - 0.55, poc = c.a_poco - 2.1, arr = c.a_ar - 0.95, arm = c.a_armario - 0.55, anu = c.a_anuncio - 0.85, dor = c.a_dorme - 0.75, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, mei), q2 = w(mei, apa), q3 = w(apa, pag), q4 = w(pag, qua), q5 = w(qua, poc), q6 = w(poc, arr), q7 = w(arr, arm), q8 = w(arm, anu), q9 = w(anu, dor), q10 = w(dor, des), q11 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_acende, s: 1.0, e: ease.inOut }, { t: c.a_apague, s: 1.02, e: ease.inOut }, { t: c.a_pagina, s: 1.0, e: ease.inOut }, { t: c.a_quarto, s: 1.02, e: ease.inOut }, { t: c.a_poco, s: 1.0, e: ease.inOut }, { t: c.a_ar, s: 1.02, e: ease.inOut }, { t: c.a_armario, s: 1.0, e: ease.inOut }, { t: c.a_anuncio, s: 1.02, e: ease.inOut }, { t: c.a_dorme, s: 1.0, e: ease.inOut }, { t: c.d_acesa, s: 1.02, e: ease.inOut }, { t: c.d_apagada, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Apt x={90} y={150} n={Math.floor(4.2 * prog(t, c.a_acende - 0.9, 1.1, ease.linear))} /></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Sol x={250} y={420} s={1.6} k={A.hex} /><circle cx={720} cy={420} r={220} {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} /><path d="M720 420 V260 M720 420 V300" {...LJ} stroke={A.hex} strokeWidth={22} /><circle cx={720} cy={420} r={16} fill={A.hex} />{[0, 1, 2, 3].map((i) => <path key={i} d="M0 -196 V-168" transform={`translate(720 420) rotate(${i * 90})`} {...LJ} stroke={C.text} strokeWidth={14} />)}<Tt x={530} y={740} s={74} cor={A.hex}>ao meio-dia</Tt></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Apt x={90} y={150} n={4 - Math.floor(4.2 * prog(t, c.a_apague - 0.2, 1.6, ease.linear))} /></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Jan x={150} y={130} w={300} h={330} k={on(c.a_pagina)} on={li(c.a_pagina) > 0.5} /><path d="M150 480 L560 740 H820 L450 480 Z" fill={aa(0.13)} opacity={li(c.a_pagina)} /><g transform="translate(730 560)" {...LJ} stroke={on(c.a_pagina)} strokeWidth={14}><path d="M0 -80 Q-90 -130 -190 -90 V110 Q-90 70 0 120 Q90 70 190 110 V-90 Q90 -130 0 -80 Z" fill={ESC} /><path d="M0 -80 V120" />{[0, 1, 2].map((i) => <path key={i} d={`M-150 ${-46 + i * 46} Q-90 ${-66 + i * 46} -38 ${-40 + i * 46} M150 ${-46 + i * 46} Q90 ${-66 + i * 46} 38 ${-40 + i * 46}`} strokeWidth={9} stroke={C.muted} />)}</g><Tt x={730} y={340} s={72} cor={on(c.a_pagina)}>na sala</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><rect x={120} y={120} width={820} height={600} {...LJ} stroke={C.text} strokeWidth={16} fill={ESC} /><Lam x={700} y={128} s={1.1} k={C.muted} /><Jan x={190} y={210} w={200} h={210} k={al(c.a_quarto + 0.3)} /><Cma x={600} y={700} s={1.35} k={C.text} /><Tt x={530} y={440} s={150} cor={C.warn} o={li(c.a_quarto + 0.3)}>?</Tt></g> : null}
          {q6 > 0.01 ? <g opacity={q6}>{["rua", "poço"].map((a, i) => { const k = i ? c.a_poco : c.a_poco - 0.9; return <g key={a} transform={`translate(${290 + i * 480} 0)`} opacity={0.35 + 0.65 * li(k)}><rect x={-200} y={130} width={400} height={460} {...LJ} stroke={i ? al(k) : on(k)} strokeWidth={15} fill={ESC} />{i ? <><path d="M-110 130 V590 M110 130 V590" {...LJ} stroke={C.muted} strokeWidth={11} />{[190, 330, 470].map((y) => <g key={y}><rect x={-176} y={y} width={44} height={60} {...LJ} stroke={C.muted} strokeWidth={9} /><rect x={132} y={y} width={44} height={60} {...LJ} stroke={C.muted} strokeWidth={9} /></g>)}<path d="M0 160 V300 m-24 -28 l24 28 l24 -28" {...LJ} stroke={C.warn} strokeWidth={14} opacity={li(k)} /></> : <><Sol x={90} y={230} s={0.8} k={on(k)} /><Jan x={-150} y={330} w={300} h={200} k={on(k)} on={li(k) > 0.5} /></>}<Tt x={0} y={700} s={84} cor={i ? al(k) : on(k)}>{a}</Tt></g>; })}</g> : null}
          {q7 > 0.01 ? <g opacity={q7}><rect x={340} y={130} width={380} height={480} {...LJ} stroke={C.text} strokeWidth={16} fill={ESC} /><path d="M340 130 L230 180 V660 L340 610 M720 130 L830 180 V660 L720 610" {...LJ} stroke={on(c.a_ar)} strokeWidth={15} fill={ESC} />{[0, 1, 2].map((i) => <path key={i} d={`M${390 + 30 * Math.sin(t * 3 + i)} ${240 + i * 130} q50 -46 100 0 t100 0 t60 -10`} {...LJ} stroke={on(c.a_ar)} strokeWidth={15} opacity={0.3 + 0.7 * li(c.a_ar)} />)}<Tt x={530} y={748} s={72} cor={on(c.a_ar)}>passa ar?</Tt></g> : null}
          {q8 > 0.01 ? <g opacity={q8}><rect x={330} y={120} width={400} height={540} {...LJ} stroke={C.text} strokeWidth={16} fill={ESC} /><path d="M330 120 L220 170 V710 L330 660 M730 120 L840 170 V710 L730 660" {...LJ} stroke={C.text} strokeWidth={15} fill={ESC} /><path d="M350 230 H710 M350 480 H710" {...LJ} stroke={C.muted} strokeWidth={12} />{[0, 1, 2].map((i) => <path key={i} d={`M${440 + i * 90} 450 q-30 -36 0 -72 t0 -72`} {...LJ} stroke={al(c.a_armario)} strokeWidth={15} />)}<Tt x={530} y={600} s={60} cor={al(c.a_armario)}>cheiro?</Tt></g> : null}
          {q9 > 0.01 ? <g opacity={q9}><rect x={130} y={110} width={800} height={620} rx={16} {...LJ} stroke={C.text} strokeWidth={16} fill={ESC} /><Tt x={530} y={210} s={74} cor={C.text}>anúncio</Tt><path d="M180 250 H880" {...LJ} stroke={C.muted} strokeWidth={11} />{[["é claro", "sala"], ["pede lâmpada", "quarto"]].map(([a, b], i) => { const k = c.a_anuncio + 0.7 + i * 1.0; return <g key={a} opacity={0.3 + 0.7 * li(k)}>{i ? <Lam x={250} y={528} s={0.86} k={al(k)} /> : <Sol x={250} y={390} s={0.8} k={on(k)} />}<Tt x={620} y={380 + i * 210} s={64} cor={i ? al(k) : on(k)}>{a}</Tt><Tt x={620} y={450 + i * 210} s={56} cor={C.text}>{b}</Tt></g>; })}</g> : null}
          {q10 > 0.01 ? <g opacity={q10}><rect x={120} y={120} width={820} height={600} {...LJ} stroke={C.text} strokeWidth={16} fill={ESC} /><Sol x={270} y={270} s={0.9} k={C.muted} /><Jan x={180} y={180} w={190} h={190} k={C.text} /><Cma x={600} y={690} s={1.5} k={on(c.a_dorme)} />{[0, 1, 2].map((i) => <Tt key={i} x={560 + i * 90} y={470 - i * 80 - 8 * Math.sin(t * 3 + i)} s={70 + i * 24} cor={A.hex} o={li(c.a_dorme + i * 0.18)}>z</Tt>)}</g> : null}
          {q11 > 0.01 ? <g opacity={q11}>{["acesa", "apagada"].map((a, i) => { const k = i ? c.d_apagada : c.d_acesa; return <g key={a} transform={`translate(${290 + i * 480} 0)`} opacity={0.4 + 0.6 * li(k)}><rect x={-210} y={120} width={420} height={480} {...LJ} stroke={i ? on(k) : C.text} strokeWidth={16} fill={ESC} /><Lam x={0} y={128} s={i ? 0.8 : 1.4} k={i ? C.muted : C.text} on={!i} />{i ? <><Jan x={-130} y={310} w={260} h={220} k={on(k)} on={li(k) > 0.5} /></> : null}<Tt x={0} y={710} s={76} cor={i ? on(k) : C.text}>{a}</Tt></g>; })}</g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, mei - 0.12, 0.2))} size={58}>ALGUÉM <G>ACENDEU TUDO</G></TituloFolha>
      <TituloFolha p={prog(t, mei + 0.13, 0.3) * (1 - prog(t, apa - 0.12, 0.2))} size={58}>CHEGUE <G>COM O SOL</G></TituloFolha>
      <TituloFolha p={prog(t, apa + 0.13, 0.3) * (1 - prog(t, pag - 0.12, 0.2))} size={58}>APAGUE <G>UMA POR UMA</G></TituloFolha>
      <TituloFolha p={prog(t, pag + 0.13, 0.3) * (1 - prog(t, qua - 0.12, 0.2))} size={58}>DÁ PARA LER <G>UMA PÁGINA?</G></TituloFolha>
      <TituloFolha p={prog(t, qua + 0.13, 0.3) * (1 - prog(t, poc - 0.12, 0.2))} size={58}>E <G>NO QUARTO?</G></TituloFolha>
      <TituloFolha p={prog(t, poc + 0.13, 0.3) * (1 - prog(t, arr - 0.12, 0.2))} size={58}>A COZINHA <G>ABRE PARA ONDE?</G></TituloFolha>
      <TituloFolha p={prog(t, arr + 0.13, 0.3) * (1 - prog(t, arm - 0.12, 0.2))} size={58}>ABRA <G>A JANELA</G></TituloFolha>
      <TituloFolha p={prog(t, arm + 0.13, 0.3) * (1 - prog(t, anu - 0.12, 0.2))} size={58}>CHEIRE <G>O ARMÁRIO</G></TituloFolha>
      <TituloFolha p={prog(t, anu + 0.13, 0.3) * (1 - prog(t, dor - 0.12, 0.2))} size={58}>ESCREVA <G>NO ANÚNCIO</G></TituloFolha>
      <TituloFolha p={prog(t, dor + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>TEM QUEM <G>PREFIRA ESCURO</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>APAGADA, <G>MOSTRA A CASA</G></TituloFolha>
    </div>
  );
};
