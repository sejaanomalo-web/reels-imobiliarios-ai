import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0328-18 — "As cabeças que têm corpo" (grade 28/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: estátua em corte com o corpo debaixo da terra, navio chegando num domingo de 1722, encosta que desce e cobre três estátuas, lote à venda com o que não se vê embaixo.
 * Folha 2 (mergulho): lote em corte, tampa de ferro e cano, faixa sem obra, resposta escrita da companhia de água, matrícula com a palavra servidão, fundação e fossa, desenho do lote marcado, casa sobre o corte.
 * Estátuas em traço original, sem reproduzir peça específica; desenhos ilustrativos, fora de escala.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Estátua (queixo em 0): cabeça para cima (~270) e corpo para baixo (~290). `kb` corpo; `b` opacidade do corpo. */
export const Moa: React.FC<{ x: number; y: number; s?: number; k: string; kb?: string; b?: number }> = ({ x, y, s = 1, k, kb = C.muted, b = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} strokeWidth={13}>{b > 0.01 ? <g stroke={kb} opacity={b}><path d="M-74 14 Q-136 40 -136 110 V290 H136 V110 Q136 40 74 14" fill={ESC} /><path d="M-96 120 V226 Q-66 250 -28 238 M96 120 V226 Q66 250 28 238" strokeWidth={10} /></g> : null}<g stroke={k}><path d="M-72 -262 H72 Q88 -262 86 -236 L94 -130 L74 -14 Q0 26 -74 -14 L-94 -130 L-86 -236 Q-88 -262 -72 -262 Z" fill={ESC} /><path d="M-88 -186 H88" /><path d="M-14 -180 L-24 -92 H24 L14 -180" strokeWidth={10} /><path d="M-32 -50 H32" /><path d="M-62 -154 h22 M40 -154 h22" strokeWidth={10} /></g></g>;
/** Pessoa (~44 × 100, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={ESC} /></g>;
/** Navio à vela (base em 0, ~280 × 280). */
const Nav: React.FC<{ x: number; y: number; s?: number; k: string; t: number }> = ({ x, y, s = 1, k, t }) => <g transform={`translate(${x} ${y + 6 * Math.sin(t * 1.6)}) rotate(${2 * Math.sin(t * 1.2)}) scale(${s})`} {...LJ} stroke={k} strokeWidth={13}><path d="M-140 -60 H140 L100 0 H-104 Z" fill={ESC} /><path d="M-50 -60 V-290 M60 -60 V-250" /><path d="M-114 -100 Q-50 -130 14 -100 V-260 Q-50 -290 -114 -260 Z M22 -100 Q66 -124 112 -100 V-220 Q66 -244 22 -220 Z" fill={ESC} /></g>;
/** Casa de frente (base em 0, 240 × 230). */
const Css: React.FC<{ x: number; y: number; s?: number; k: string; d?: boolean }> = ({ x, y, s = 1, k, d }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={13} strokeDasharray={d ? "26 20" : undefined}><path d="M-104 0 V-130 H104 V0 M-132 -124 L0 -232 L132 -124" fill={d ? "none" : ESC} /><path d="M-24 0 V-76 H24 V0" strokeWidth={10} /></g>;
/** Cano em corte: linha dupla de `a` até `b` na altura `y`, com água correndo. */
const Can: React.FC<{ a: number; b: number; y: number; k: string; t: number }> = ({ a, b, y, k, t }) => <g {...LJ} stroke={k}><path d={`M${a} ${y - 34} H${b} M${a} ${y + 34} H${b}`} strokeWidth={14} /><path d={`M${a + 20} ${y} H${b}`} strokeWidth={11} strokeDasharray="44 30" strokeDashoffset={-t * 120} /></g>;
/** Tampa de ferro com poço até o cano (topo em y). */
const Tmp: React.FC<{ x: number; y: number; h: number; k: string }> = ({ x, y, h, k }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={k}><path d={`M-52 0 V${h} M52 0 V${h}`} strokeWidth={12} strokeDasharray="22 16" /><path d="M-74 0 H74" strokeWidth={30} /></g>;
/** Folha escrita (canto em 0). */
const Fol: React.FC<{ x: number; y: number; w: number; h: number; k: string; n?: number }> = ({ x, y, w, h, k, n = 4 }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={k} strokeWidth={13}><rect width={w} height={h} rx={14} fill={ESC} />{Array.from({ length: n }, (_, i) => <path key={i} d={`M36 ${(h / (n + 1)) * (i + 1)} H${w - (i === n - 1 ? 120 : 36)}`} strokeWidth={10} stroke={C.muted} />)}</g>;
/** Chão do corte: linha em `y` com terra pontilhada embaixo. */
const Cho: React.FC<{ y: number; a?: number; b?: number; k?: string }> = ({ y, a = 90, b = 970, k = C.muted }) => <g {...LJ} stroke={k}><path d={`M${a} ${y} H${b}`} strokeWidth={15} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M${a + 40 + i * 116} ${y + 38 + (i % 3) * 62} h26`} strokeWidth={9} opacity={0.5} />)}</g>;

/* ------------------------------------------------ 1 · as estátuas e o lote ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.7;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const ilh = seg("ilha") - 0.05, ter = seg("terra") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, ilh), q2 = w(ilh, ter), q3 = w(ter, vir), q4 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const sob = prog(t, c.p_cobriu - 1.0, 1.4, ease.inOut);
  const top = (x: number) => 700 - 0.12 * (x - 90) - sob * (270 - 0.02 * (x - 90));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_cabecas, s: 1.0, e: ease.inOut }, { t: c.h_corpo, s: 1.02, e: ease.inOut }, { t: c.t_holandes, s: 1.0, e: ease.inOut }, { t: c.t_pascoa, s: 1.02, e: ease.inOut }, { t: c.p_montanha, s: 1.0, e: ease.inOut }, { t: c.p_cobriu, s: 1.02, e: ease.inOut }, { t: c.p_rosto, s: 1.0, e: ease.inOut }, { t: c.v_terreno, s: 1.02, e: ease.inOut }, { t: c.v_cima, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Moa x={530} y={400} s={1.12} k={on(c.h_cabecas)} kb={A.hex} b={li(c.h_corpo - 0.2)} /><Cho y={420} /></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Nav x={300 + 40 * prog(t, ilh, 3.5, ease.linear)} y={560} s={1.2} k={on(c.t_holandes)} t={t} /><path d="M90 580 q40 -30 80 0 t80 0 t80 0 t80 0 t80 0 t80 0" {...LJ} stroke={C.muted} strokeWidth={13} /><path d="M590 590 Q660 470 780 460 Q900 470 970 590 Z" {...LJ} stroke={on(c.t_pascoa)} strokeWidth={14} fill={ESC} /><Moa x={780} y={450} s={0.6} k={on(c.t_pascoa)} b={0} /><Tt x={530} y={730} s={62} cor={on(c.t_pascoa)} o={0.35 + 0.65 * li(c.t_pascoa)}>domingo de Páscoa</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}>{[220, 500, 780].map((x) => <Moa key={x} x={x} y={410 - 0.1 * (x - 90)} s={0.88} k={on(c.p_rosto)} kb={C.text} b={1 - 0.78 * sob} />)}<path d={`M90 ${top(90)} Q400 ${top(400) + 14} 970 ${top(970)}`} {...LJ} stroke={li(c.p_cobriu) > 0.5 ? C.warn : on(c.p_montanha)} strokeWidth={17} />{[160, 330, 610, 890].map((x, i) => <path key={x} d={`M${x} ${top(x) + 44 + (i % 2) * 40} h30`} {...LJ} stroke={C.muted} strokeWidth={9} opacity={sob} />)}</g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Cho y={400} k={on(c.v_terreno)} /><g {...LJ} stroke={on(c.v_terreno)} strokeWidth={14}><path d="M300 400 V280" /><rect x={170} y={150} width={280} height={130} rx={16} fill={ESC} /></g><Tt x={310} y={235} s={60} cor={on(c.v_terreno)}>vende</Tt><Css x={740} y={394} s={0.98} k={C.muted} d /><Tt x={530} y={650} s={200} cor={li(c.v_cima - 0.5) > 0.5 ? C.warn : C.muted}>?</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>olhe</Tt><Tt x={540} y={730} s={58} cor={C.text}>embaixo</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, ilh - 0.12, 0.2))} size={58}>ELAS <G>TÊM CORPO</G></TituloFolha>
      <TituloFolha p={prog(t, ilh + 0.13, 0.3) * (1 - prog(t, ter - 0.12, 0.2))} size={58}>O NOME, <G>EM 1722</G></TituloFolha>
      <TituloFolha p={prog(t, ter + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>A TERRA <G>DESCEU</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.05, 0.2))} size={58}>TERRENO <G>TAMBÉM É ASSIM</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o que está embaixo ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.3, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const tam = c.a_tampa - 0.55, con = c.a_construir - 1.9, com = c.a_companhia - 0.5, ser = c.a_servidao - 2.3, fun = c.a_fundacao - 1.7, dsn = c.a_desenho - 1.5, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, tam), q2 = w(tam, con), q3 = w(con, com), q4 = w(com, ser), q5 = w(ser, fun), q6 = w(fun, dsn), q7 = w(dsn, des), q8 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_embaixo, s: 1.0, e: ease.inOut }, { t: c.a_tampa, s: 1.02, e: ease.inOut }, { t: c.a_cano, s: 1.0, e: ease.inOut }, { t: c.a_construir, s: 1.02, e: ease.inOut }, { t: c.a_companhia, s: 1.0, e: ease.inOut }, { t: c.a_escrito, s: 1.02, e: ease.inOut }, { t: c.a_servidao, s: 1.0, e: ease.inOut }, { t: c.a_fundacao, s: 1.02, e: ease.inOut }, { t: c.a_desenho, s: 1.0, e: ease.inOut }, { t: c.d_foto, s: 1.02, e: ease.inOut }, { t: c.d_corpo, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Cho y={330} k={C.text} /><g {...LJ} stroke={C.text} strokeWidth={14}><path d="M300 330 V240" /><rect x={190} y={130} width={220} height={110} rx={14} fill={ESC} /></g><Tt x={300} y={204} s={54} cor={C.text}>lote</Tt><rect x={120} y={380} width={820} height={330} rx={18} {...LJ} stroke={on(c.a_embaixo)} strokeWidth={15} strokeDasharray="34 24" fill={aa(0.1 * li(c.a_embaixo))} /><Tt x={530} y={605} s={170} cor={on(c.a_embaixo)}>?</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Cho y={330} k={C.text} /><Tmp x={360} y={330} h={196} k={on(c.a_tampa)} /><Tt x={360} y={250} s={62} cor={on(c.a_tampa)}>tampa</Tt><g opacity={0.25 + 0.75 * li(c.a_cano)}><Can a={90} b={970} y={580} k={on(c.a_cano)} t={t} /><Tt x={700} y={720} s={62} cor={on(c.a_cano)}>cano da rua</Tt></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Cho y={430} k={C.text} /><Can a={90} b={970} y={620} k={A.hex} t={t} /><Css x={530} y={422} s={1.2} k={al(c.a_construir)} d /><path d="M340 440 L720 130" {...LJ} stroke={C.warn} strokeWidth={24} opacity={li(c.a_construir)} /><path d="M330 470 V560 M730 470 V560" {...LJ} stroke={al(c.a_construir)} strokeWidth={13} strokeDasharray="20 16" /></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><g transform="translate(290 380)" {...LJ} stroke={on(c.a_companhia)} strokeWidth={16}><path d="M0 -190 Q-140 20 -130 90 Q-116 200 0 200 Q116 200 130 90 Q140 20 0 -190 Z" fill={ESC} /><path d="M-66 96 Q-58 144 -10 148" strokeWidth={12} /></g><Tt x={290} y={690} s={58} cor={on(c.a_companhia)}>companhia</Tt><g opacity={0.4 + 0.6 * li(c.a_escrito)}><Fol x={560} y={190} w={380} h={420} k={on(c.a_escrito)} n={5} /><circle cx={860} cy={550} r={56} {...LJ} stroke={on(c.a_escrito)} strokeWidth={13} fill={ESC} /><path d="M834 552 l18 20 l34 -44" {...LJ} stroke={on(c.a_escrito)} strokeWidth={14} /><Tt x={750} y={690} s={58} cor={on(c.a_escrito)}>por escrito</Tt></g></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><Fol x={220} y={120} w={620} h={620} k={C.text} n={7} /><rect x={270} y={380} width={520} height={130} rx={18} {...LJ} stroke={on(c.a_servidao)} strokeWidth={14} fill={ESC} /><Tt x={530} y={470} s={86} cor={on(c.a_servidao)}>servidão</Tt></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><Cho y={330} k={C.text} /><Css x={330} y={322} s={0.9} k={C.muted} d /><g opacity={0.4 + 0.6 * li(c.a_fundacao)}><path d="M200 340 V480 H270 V400 H390 V480 H460 V340" {...LJ} stroke={on(c.a_fundacao)} strokeWidth={16} fill={ESC} /><Tt x={330} y={590} s={62} cor={on(c.a_fundacao)}>fundação</Tt></g><g opacity={0.4 + 0.6 * li(c.a_fundacao + 0.7)}><circle cx={760} cy={470} r={104} {...LJ} stroke={on(c.a_fundacao + 0.7)} strokeWidth={16} fill={ESC} /><path d="M672 500 q22 -20 44 0 t44 0 t44 0 t44 0" {...LJ} stroke={on(c.a_fundacao + 0.7)} strokeWidth={11} /><Tt x={760} y={660} s={62} cor={on(c.a_fundacao + 0.7)}>fossa</Tt></g></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><rect x={230} y={130} width={600} height={560} rx={8} {...LJ} stroke={C.text} strokeWidth={16} fill={ESC} /><g opacity={li(c.a_desenho)}><path d="M640 130 V690 M750 130 V690" {...LJ} stroke={A.hex} strokeWidth={13} strokeDasharray="30 22" /><rect x={640} y={130} width={110} height={560} fill={aa(0.22)} /></g><rect x={300} y={250} width={270} height={300} rx={8} {...LJ} stroke={on(c.a_desenho + 1.0)} strokeWidth={14} fill={ESC} /><Tt x={435} y={422} s={70} cor={on(c.a_desenho + 1.0)}>casa</Tt><path d="M230 750 H830 M230 730 V770 M830 730 V770" {...LJ} stroke={C.muted} strokeWidth={10} /></g> : null}
          {q8 > 0.01 ? <g opacity={q8}><Cho y={400} k={li(c.d_corpo) > 0.5 ? A.hex : C.text} /><Moa x={250} y={392} s={0.82} k={on(c.d_foto)} kb={A.hex} b={0.3 + 0.7 * li(c.d_corpo)} /><g opacity={li(c.d_foto - 0.2) * (1 - li(c.d_corpo - 0.4))} {...LJ} stroke={A.hex} strokeWidth={13}><path d="M120 250 V150 H200 M380 250 V150 H300" /></g><Css x={720} y={392} s={1.12} k={on(c.d_corpo)} /><g opacity={0.3 + 0.7 * li(c.d_corpo)}><path d="M604 412 V500 H660 V450 H780 V500 H836 V412" {...LJ} stroke={on(c.d_corpo)} strokeWidth={14} fill={ESC} /><Can a={470} b={970} y={610} k={on(c.d_corpo)} t={t} /></g><Gt x={905} y={392} s={1.3} cor={C.text} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, tam - 0.12, 0.2))} size={58}>VAI VENDER <G>UM LOTE?</G></TituloFolha>
      <TituloFolha p={prog(t, tam + 0.13, 0.3) * (1 - prog(t, con - 0.12, 0.2))} size={58}>PROCURE <G>A TAMPA</G></TituloFolha>
      <TituloFolha p={prog(t, con + 0.13, 0.3) * (1 - prog(t, com - 0.12, 0.2))} size={58}>EM CIMA, <G>SEM OBRA</G></TituloFolha>
      <TituloFolha p={prog(t, com + 0.13, 0.3) * (1 - prog(t, ser - 0.12, 0.2))} size={58}>PASSA REDE <G>NESTE LOTE?</G></TituloFolha>
      <TituloFolha p={prog(t, ser + 0.13, 0.3) * (1 - prog(t, fun - 0.12, 0.2))} size={58}>LEIA <G>A MATRÍCULA</G></TituloFolha>
      <TituloFolha p={prog(t, fun + 0.13, 0.3) * (1 - prog(t, dsn - 0.12, 0.2))} size={58}>JÁ TEVE <G>CASA ALI?</G></TituloFolha>
      <TituloFolha p={prog(t, dsn + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>MARQUE <G>NO DESENHO</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>A CASA FICA <G>EM CIMA</G></TituloFolha>
    </div>
  );
};
