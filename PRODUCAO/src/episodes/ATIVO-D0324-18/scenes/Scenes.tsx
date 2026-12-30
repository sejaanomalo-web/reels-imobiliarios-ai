import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0324-18 — "O verão que parou o Parlamento" (grade 24/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: rio com cheiro e Parlamento, casas despejando no Tâmisa, cortina molhada, lei aprovada, corte da rua com o túnel, casa do vizinho com cheiro.
 * Folha 2 (mergulho): cano da casa com interrogação, rede na rua e casa sem ligação, caixa na calçada, empresa que confirma, corante no vaso, fossa com data da limpeza, linha no anúncio, cheiro × fala.
 * Pessoas em pictograma, sem retrato; prédios e documentos ilustrativos.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Pessoa (~44 × 100, base em 0): `b` braço no nariz. */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string; b?: boolean }> = ({ x, y, s = 1, cor, b }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={ESC} />{b ? <path d="M20 -46 L34 -62 L10 -82" /> : null}</g>;
/** Parlamento genérico (base em 0, ~520 × 420). */
export const Prl: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={13}><path d="M-250 0 V-170 H130 V0 Z" fill={ESC} />{[-250, -155, -60, 35, 130].map((q) => <path key={q} d={`M${q} -170 V-214 L${q} -240`} />)}{[-205, -110, -15, 80].map((q) => <path key={q} d={`M${q - 20} -30 V-104 Q${q} -138 ${q + 20} -104 V-30 Z`} strokeWidth={10} />)}<path d="M150 0 V-310 H250 V0 Z M140 -310 L200 -420 L260 -310 Z" fill={ESC} /><circle cx={200} cy={-254} r={32} /><path d="M200 -254 V-274 M200 -254 H214" strokeWidth={8} /></g>;
/** Água do rio: três linhas onduladas a partir de `y`. */
export const Rio: React.FC<{ y: number; k: string; t: number; x?: number; n?: number; w?: number }> = ({ y, k, t, x = 90, n = 3, w = 880 }) => <g {...LJ} stroke={k} strokeWidth={13}>{Array.from({ length: n }, (_, j) => <path key={j} d={`M${x} ${y + j * 46} ${Array.from({ length: Math.round(w / 110) }, () => `q 27 ${(-20 + 8 * Math.sin(t * 2 + j)).toFixed(1)} 55 0 t 55 0`).join(" ")}`} />)}</g>;
/** Linhas de cheiro subindo (base em y). */
export const Chr: React.FC<{ xs: number[]; y: number; h?: number; k: string; t: number; o?: number }> = ({ xs, y, h = 120, k, t, o = 1 }) => <g {...LJ} stroke={k} strokeWidth={13} opacity={o}>{xs.map((x, i) => { const v = 24 * Math.sin(t * 3 + i); return <path key={x} d={`M${x} ${y} q ${v} ${-h / 4} 0 ${-h / 2} q ${-v} ${-h / 4} 0 ${-h / 2}`} />; })}</g>;
/** Folha (canto em x,y; w × h) com título. */
const Dcm: React.FC<{ x: number; y: number; w: number; h: number; k: string; ti: string; sz: number; n?: number }> = ({ x, y, w, h, k, ti, sz, n = 3 }) => <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx={16} {...LJ} stroke={k} strokeWidth={14} fill={ESC} /><Tt x={w / 2} y={36 + sz} s={sz} cor={k}>{ti}</Tt>{Array.from({ length: n }, (_, i) => <path key={i} d={`M40 ${90 + sz + i * 48} H${i === n - 1 ? w * 0.6 : w - 40}`} {...LJ} stroke={C.muted} strokeWidth={11} />)}</g>;
/** Casa (base em 0, ~300 × 260). */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><path d="M-112 0 V-140 H112 V0 Z M-150 -132 L0 -256 L150 -132 Z" fill={ESC} /><path d="M-26 0 V-80 H26 V0" /></g>;
/** Cano (linha dupla) por um caminho: `p` 0–1 desenha; `f` anda o fluxo. */
const Cno: React.FC<{ d: string; k: string; f?: number; o?: number }> = ({ d, k, f, o = 1 }) => <g opacity={o}><path d={d} {...LJ} stroke={k} strokeWidth={46} /><path d={d} {...LJ} stroke={ESC} strokeWidth={22} />{f !== undefined ? <path d={d} {...LJ} stroke={k} strokeWidth={9} strokeDasharray="26 30" strokeDashoffset={-f} /> : null}</g>;
/** Chão em corte: linha da rua em `y`. */
const Cho: React.FC<{ y: number }> = ({ y }) => <path d={`M90 ${y} H970`} {...LJ} stroke={C.muted} strokeWidth={14} />;

/* ------------------------------------------------ 1 · Londres, 1858 ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.7;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const ver = seg("verao") - 0.05, cot = c.t_cortinas - 0.75, lei = seg("lei") - 0.05, tun = c.p_tuneis - 0.65, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, ver), q2 = w(ver, cot), q3 = w(cot, lei), q4 = w(lei, tun), q5 = w(tun, vir), q6 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_rio, s: 1.0, e: ease.inOut }, { t: c.h_parlamento, s: 1.02, e: ease.inOut }, { t: c.t_tamisa, s: 1.0, e: ease.inOut }, { t: c.t_cortinas, s: 1.02, e: ease.inOut }, { t: c.p_semanas, s: 1.0, e: ease.inOut }, { t: c.p_tuneis, s: 1.02, e: ease.inOut }, { t: c.v_vizinho, s: 1.0, e: ease.inOut }, { t: c.v_esperar, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Tt x={250} y={210} s={104} cor={A.hex}>1858</Tt><Prl x={600} y={560} s={1.05} k={al(c.h_parlamento)} /><path d="M90 566 H970" {...LJ} stroke={C.muted} strokeWidth={13} /><Rio y={630} k={al(c.h_rio)} t={t} /><Chr xs={[170, 270]} y={540} h={190} k={C.warn} t={t} o={0.25 + 0.75 * li(c.h_rio)} /></g> : null}
            {q2 > 0.01 ? <g opacity={q2}>{[220, 540, 860].map((x, i) => <g key={x}><Lar x={x} y={400} s={0.98} k={C.text} /><Cno d={`M${x} 420 V590`} k={C.warn} f={t * 90} o={prog(t, ver + 0.4 + i * 0.35, 0.3)} /></g>)}<Rio y={640} k={al(c.t_tamisa)} t={t} /></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><g {...LJ} stroke={C.text} strokeWidth={14}><rect x={250} y={150} width={560} height={540} rx={10} fill={ESC} /><path d="M530 150 V690 M250 410 H810" strokeWidth={10} stroke={C.muted} /><path d="M200 130 H860" strokeWidth={22} /></g>{[0, 1].map((j) => <path key={j} transform={j ? "translate(1060 0) scale(-1 1)" : undefined} d="M230 140 H470 Q440 330 400 420 Q440 560 452 710 H230 Z M300 150 Q296 420 306 700 M380 150 Q370 330 346 420" {...LJ} stroke={on(c.t_cortinas)} strokeWidth={13} fill={ESC} />)}{li(c.t_cortinas) > 0.3 ? [270, 350, 420, 650, 720, 800].map((x, i) => { const v = (t * 0.9 + i * 0.27) % 1; return <path key={x} d={`M${x} ${700 + v * 46} q -14 22 0 32 q 14 -10 0 -32 Z`} {...LJ} stroke={A.hex} strokeWidth={8} opacity={1 - v} />; }) : null}<Chr xs={[130, 920]} y={640} h={320} k={C.warn} t={t} o={0.35 + 0.65 * li(c.t_cortinas + 1.8)} /></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Dcm x={330} y={150} w={400} h={510} k={on(c.p_semanas - 0.6)} ti="lei" sz={104} n={4} /><g transform={`translate(530 580) rotate(-7) scale(${1.3 - 0.3 * li(c.p_semanas)})`} opacity={li(c.p_semanas)}><rect x={-230} y={-62} width={460} height={124} rx={16} {...LJ} stroke={A.hex} strokeWidth={14} fill={ESC} /><Tt x={0} y={24} s={70} cor={A.hex}>aprovada</Tt></g>{[160, 900].map((x) => <Gt key={x} x={x} y={660} s={2.5} cor={C.text} b />)}</g> : null}
            {q5 > 0.01 ? <g opacity={q5}>{[230, 540, 850].map((x) => <Lar key={x} x={x} y={330} s={0.82} k={C.muted} />)}<Cho y={338} /><g {...LJ} stroke={on(c.p_tuneis)} strokeWidth={17}><circle cx={540} cy={560} r={165} fill={ESC} /><circle cx={540} cy={560} r={128} strokeWidth={9} strokeDasharray="34 14" /></g><path d="M424 610 q 29 -20 58 0 t 58 0 t 58 0 t 58 0" {...LJ} stroke={on(c.p_tuneis)} strokeWidth={12} /><Tt x={220} y={590} s={58} cor={on(c.p_tuneis)}>túnel</Tt><Tt x={855} y={590} s={54} cor={on(c.p_tuneis + 0.8)} o={0.3 + 0.7 * li(c.p_tuneis + 0.8)}>em uso</Tt></g> : null}
            {q6 > 0.01 ? <g opacity={q6}><Lar x={745} y={620} s={1.3} k={al(c.v_vizinho)} /><Chr xs={[640, 745, 850]} y={250} h={130} k={C.warn} t={t} o={li(c.v_vizinho)} /><Tt x={745} y={720} s={60} cor={al(c.v_vizinho)}>vizinho</Tt><Gt x={250} y={620} s={3.4} cor={C.text} /><Tt x={250} y={720} s={60} cor={C.text} o={0.3 + 0.7 * li(c.v_esperar)}>eu espero</Tt><path d="M90 628 H970" {...LJ} stroke={C.muted} strokeWidth={13} /></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>e na sua</Tt><Tt x={540} y={730} s={58} cor={C.text}>captação?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, ver - 0.12, 0.2))} size={58}>LONDRES, <G>NO VERÃO</G></TituloFolha>
      <TituloFolha p={prog(t, ver + 0.13, 0.3) * (1 - prog(t, cot - 0.12, 0.2))} size={58}>TUDO CAÍA <G>NO RIO</G></TituloFolha>
      <TituloFolha p={prog(t, cot + 0.13, 0.3) * (1 - prog(t, lei - 0.12, 0.2))} size={58}>CORTINA <G>MOLHADA</G></TituloFolha>
      <TituloFolha p={prog(t, lei + 0.13, 0.3) * (1 - prog(t, tun - 0.12, 0.2))} size={58}>EM POUCAS <G>SEMANAS</G></TituloFolha>
      <TituloFolha p={prog(t, tun + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>DEBAIXO <G>DA CIDADE</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.05, 0.2))} size={58}>CHEIRO <G>DO VIZINHO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · para onde vai o esgoto ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.3, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const red = c.a_rede - 1.0, cai = c.a_ligada + 0.5, san = c.a_saneamento - 1.35, cor = c.a_corante - 1.0, fos = c.a_corante + 0.55, anu = c.a_anuncio - 1.5, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, red), q2 = w(red, cai), q3 = w(cai, san), q4 = w(san, cor), q5 = w(cor, fos), q6 = w(fos, anu), q7 = w(anu, des), q8 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const fal = li(c.a_ligada - 0.5) > 0.5;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_esgoto, s: 1.0, e: ease.inOut }, { t: c.a_rede, s: 1.02, e: ease.inOut }, { t: c.a_ligada, s: 1.0, e: ease.inOut }, { t: c.a_caixa, s: 1.02, e: ease.inOut }, { t: c.a_saneamento, s: 1.0, e: ease.inOut }, { t: c.a_corante, s: 1.02, e: ease.inOut }, { t: c.a_fossa, s: 1.0, e: ease.inOut }, { t: c.a_limpeza, s: 1.02, e: ease.inOut }, { t: c.a_anuncio, s: 1.0, e: ease.inOut }, { t: c.d_cheira, s: 1.02, e: ease.inOut }, { t: c.d_antes, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Lar x={400} y={430} s={1.25} k={C.text} /><Cho y={440} /><Cno d="M400 460 V620 H640" k={on(c.a_esgoto)} f={t * 90} /><Tt x={760} y={670} s={170} cor={on(c.a_esgoto)}>?</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Lar x={330} y={390} s={1.1} k={C.text} /><Cho y={400} /><Cno d="M90 660 H970" k={on(c.a_rede)} f={t * 110} /><Tt x={760} y={590} s={58} cor={on(c.a_rede)}>rede na rua</Tt><Cno d="M330 420 V500" k={fal ? C.warn : C.muted} />{fal ? <path d="M290 548 L370 606 M370 548 L290 606" {...LJ} stroke={C.warn} strokeWidth={18} /> : null}<Tt x={760} y={320} s={62} cor={C.warn} o={li(c.a_ligada - 0.2)}>sem ligação</Tt></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Lar x={290} y={390} s={1.05} k={C.text} /><Cho y={400} /><Cno d="M290 420 V540 H650 V640" k={li(c.a_caixa) > 0.5 ? A.hex : C.muted} f={t * 90} /><Cno d="M90 690 H970" k={C.muted} /><g {...LJ} stroke={on(c.a_caixa)} strokeWidth={15}><rect x={570} y={400} width={160} height={190} rx={10} fill={ESC} /><path d="M548 400 H752" strokeWidth={26} /></g><Tt x={760} y={270} s={60} cor={on(c.a_caixa)}>caixa</Tt><Tt x={760} y={340} s={60} cor={on(c.a_caixa)}>na calçada</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Gt x={250} y={680} s={4.2} cor={on(c.a_saneamento)} /><g {...LJ} stroke={on(c.a_saneamento)} strokeWidth={14}><path d="M440 170 H930 Q956 170 956 196 V420 Q956 446 930 446 H560 L480 520 L500 446 H440 Q414 446 414 420 V196 Q414 170 440 170 Z" fill={ESC} /></g><Tt x={685} y={290} s={66} cor={C.text}>está ligada</Tt><Tt x={685} y={378} s={66} cor={C.text}>na rede?</Tt><Tt x={690} y={680} s={56} cor={on(c.a_saneamento)}>empresa do esgoto</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><g {...LJ} stroke={C.text} strokeWidth={14}><rect x={160} y={180} width={110} height={190} rx={14} fill={ESC} /><path d="M200 370 H470 Q470 480 370 500 V590 H270 V500 Q200 470 200 370 Z" fill={ESC} /></g><path d={`M335 ${230 + 90 * prog(t, c.a_corante - 0.6, 0.4)} q -22 34 0 50 q 22 -16 0 -50 Z`} {...LJ} stroke={A.hex} strokeWidth={12} /><Cno d="M320 612 V690 H960" k={on(c.a_corante)} f={t * 130} /><Tt x={730} y={330} s={74} cor={on(c.a_corante)}>corante</Tt><Tt x={730} y={600} s={52} cor={C.muted}>aparece na rede?</Tt></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><Lar x={270} y={390} s={1.0} k={C.text} /><Cho y={400} /><Cno d="M270 420 V540 H470" k={C.muted} /><g {...LJ} stroke={on(c.a_fossa + 0.3)} strokeWidth={16}><rect x={480} y={470} width={290} height={230} rx={22} fill={ESC} /><path d="M590 470 V400 H660 V470 M570 396 H680" /><path d="M500 590 q 30 -20 60 0 t 60 0 t 60 0 t 60 0" strokeWidth={11} /></g><Tt x={270} y={690} s={62} cor={on(c.a_fossa + 0.3)}>fossa</Tt><g opacity={0.35 + 0.65 * li(c.a_limpeza)}><rect x={690} y={130} width={260} height={210} rx={18} {...LJ} stroke={on(c.a_limpeza)} strokeWidth={14} fill={ESC} /><path d="M690 190 H950 M750 108 V150 M890 108 V150" {...LJ} stroke={on(c.a_limpeza)} strokeWidth={13} /><Tt x={820} y={290} s={56} cor={on(c.a_limpeza)}>limpeza</Tt></g></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><rect x={210} y={120} width={660} height={620} rx={24} {...LJ} stroke={on(c.a_anuncio)} strokeWidth={15} fill={ESC} /><Lar x={540} y={420} s={0.95} k={C.text} /><path d="M270 480 H810" {...LJ} stroke={C.muted} strokeWidth={12} /><rect x={260} y={530} width={560} height={150} rx={18} {...LJ} stroke={on(c.a_anuncio)} strokeWidth={13} fill={ESC} opacity={0.4 + 0.6 * li(c.a_anuncio)} /><Tt x={540} y={628} s={56} cor={on(c.a_anuncio)} o={0.35 + 0.65 * li(c.a_anuncio)}>esgoto: ligado</Tt></g> : null}
          {q8 > 0.01 ? <g opacity={q8}><g opacity={1 - 0.5 * li(c.d_antes - 0.6)}><Lar x={290} y={600} s={1.05} k={li(c.d_cheira) > 0.5 ? C.warn : C.text} /><Chr xs={[200, 290, 380]} y={300} h={140} k={C.warn} t={t} o={0.3 + 0.7 * li(c.d_cheira)} /><Tt x={290} y={710} s={62} cor={li(c.d_cheira) > 0.5 ? C.warn : C.text}>cheirou</Tt></g><path d="M530 150 V740" {...LJ} stroke={C.muted} strokeWidth={8} /><g opacity={0.4 + 0.6 * li(c.d_antes - 0.6)}><Gt x={680} y={600} s={2.9} cor={on(c.d_antes - 0.2)} /><g {...LJ} stroke={on(c.d_antes - 0.2)} strokeWidth={13}><path d="M740 190 H930 Q950 190 950 210 V330 Q950 350 930 350 H820 L764 400 L778 350 H740 Q720 350 720 330 V210 Q720 190 740 190 Z" fill={ESC} /><path d="M764 246 H906 M764 294 H860" /></g><Tt x={770} y={710} s={62} cor={on(c.d_antes - 0.2)}>fale antes</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, red - 0.12, 0.2))} size={58}>PARA ONDE <G>VAI?</G></TituloFolha>
      <TituloFolha p={prog(t, red + 0.13, 0.3) * (1 - prog(t, cai - 0.12, 0.2))} size={58}>REDE NÃO É <G>LIGAÇÃO</G></TituloFolha>
      <TituloFolha p={prog(t, cai + 0.13, 0.3) * (1 - prog(t, san - 0.12, 0.2))} size={58}>PROCURE <G>A TAMPA</G></TituloFolha>
      <TituloFolha p={prog(t, san + 0.13, 0.3) * (1 - prog(t, cor - 0.12, 0.2))} size={58}>E CONFIRME <G>COM ELES</G></TituloFolha>
      <TituloFolha p={prog(t, cor + 0.13, 0.3) * (1 - prog(t, fos - 0.12, 0.2))} size={58}>O TESTE <G>DA COR</G></TituloFolha>
      <TituloFolha p={prog(t, fos + 0.13, 0.3) * (1 - prog(t, anu - 0.12, 0.2))} size={58}>ONDE FICA? <G>E QUANDO?</G></TituloFolha>
      <TituloFolha p={prog(t, anu + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>ESCREVA <G>A RESPOSTA</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>NÃO ESPERE <G>O CHEIRO</G></TituloFolha>
    </div>
  );
};
