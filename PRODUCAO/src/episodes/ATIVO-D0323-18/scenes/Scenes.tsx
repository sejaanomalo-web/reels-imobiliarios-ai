import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0323-18 — "A corrida do meio-dia" (grade 23/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: linha de largada e lotes, relógio ao meio-dia com cavalo e carroça, estaca no lote, gente escondida no mato, duas estacas no mesmo lote, estaca × chave.
 * Folha 2 (mergulho): escritura entrando no registro, mesma casa com dois compradores, três tarefas, quem leva ao cartório, protocolo e lugar na fila, matrícula nova no calendário, exigência com prazo, cavalo × cartório.
 * Pessoas em pictograma, sem retrato; documentos e números ilustrativos.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Pessoa (~44 × 100, base em 0): `b` braço erguido. */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string; b?: boolean }> = ({ x, y, s = 1, cor, b }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={ESC} />{b ? <path d="M20 -50 L36 -92" /> : null}</g>;
/** Cavalo correndo com cavaleiro (~260 × 230, base em 0): `f` fase da corrida. */
export const Cav: React.FC<{ x: number; y: number; s?: number; k: string; f: number }> = ({ x, y, s = 1, k, f }) => { const q = 26 * Math.sin(f); return <g transform={`translate(${x} ${y - 7 * Math.abs(Math.sin(f))}) scale(${s})`} {...LJ} stroke={k} strokeWidth={10}><path d={`M-62 -72 L${-96 - q} -34 L${-116 - q} 0 M-44 -66 L${-52 + q} -30 L${-74 + q} 0 M48 -66 L${66 + q} -34 L${100 + q} -6 M64 -74 L${92 - q} -40 L${112 - q} -8`} /><path d="M-84 -116 Q-40 -132 36 -122 L78 -178 L92 -196 L98 -176 L134 -150 L126 -132 L98 -138 L76 -72 Q20 -56 -58 -64 Q-90 -76 -84 -116 Z" fill={ESC} /><path d="M-86 -112 Q-124 -112 -140 -76" /><circle cx={6} cy={-222} r={19} fill={ESC} /><path d="M-32 -232 H44 M-14 -240 L-8 -260 H20 L26 -240" /><path d="M-14 -122 L-8 -192 L18 -192 L26 -122 M14 -174 L58 -152 M12 -122 L30 -84" /></g>; };
/** Carroça coberta (~230 × 170, base em 0): `r` gira a roda. */
const Crr: React.FC<{ x: number; y: number; s?: number; k: string; r: number }> = ({ x, y, s = 1, k, r }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={10}><path d="M-100 -76 Q-112 -176 -4 -176 Q104 -176 92 -76 Z M-52 -168 V-76 M-2 -176 V-76 M48 -168 V-76" fill={ESC} /><path d="M-110 -76 H104 L92 -42 H-98 Z M104 -60 H160" fill={ESC} />{[-62, 60].map((q) => <g key={q} transform={`translate(${q} -34) rotate(${r})`}><circle r={34} fill={ESC} /><path d="M-34 0 H34 M0 -34 V34" strokeWidth={7} /></g>)}</g>;
/** Estaca com bandeirola (ponta em 0, altura ~230). */
export const Etc: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={13}><path d="M-13 -40 V-230 H13 V-40 L0 0 Z" fill={ESC} /><path d="M13 -222 H112 L88 -188 L112 -154 H13" fill={ESC} /></g>;
/** Relógio (centro em 0): `h` hora e `m` minuto em volta 0–1. */
const Rel: React.FC<{ x: number; y: number; r: number; m: number; h: number; k: string }> = ({ x, y, r, m, h, k }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={k} strokeWidth={13}><circle r={r} fill={ESC} />{[0, 90, 180, 270].map((g) => <path key={g} transform={`rotate(${g})`} d={`M0 ${-r + 8} V${-r + 28}`} />)}<path d={`M0 0 V${-r * 0.7}`} transform={`rotate(${m * 360})`} /><path d={`M0 0 V${-r * 0.46}`} transform={`rotate(${h * 360})`} strokeWidth={18} /></g>;
/** Folha (canto em x,y; w × h) com título. */
const Dcm: React.FC<{ x: number; y: number; w: number; h: number; k: string; ti: string; sz: number; n?: number }> = ({ x, y, w, h, k, ti, sz, n = 3 }) => <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx={16} {...LJ} stroke={k} strokeWidth={14} fill={ESC} /><Tt x={w / 2} y={36 + sz} s={sz} cor={k}>{ti}</Tt>{Array.from({ length: n }, (_, i) => <path key={i} d={`M40 ${90 + sz + i * 48} H${i === n - 1 ? w * 0.6 : w - 40}`} {...LJ} stroke={C.muted} strokeWidth={11} />)}</g>;
/** Prédio do cartório (base em 0, ~340 × 330). */
const Crt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><path d="M-160 0 V-210 H160 V0 Z M-184 -210 L0 -318 L184 -210 Z" fill={ESC} /><path d="M-40 0 V-110 H40 V0 M-104 -160 V-60 M104 -160 V-60" /></g>;
/** Casa (base em 0, ~300 × 260). */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><path d="M-112 0 V-140 H112 V0 Z M-150 -132 L0 -256 L150 -132 Z" fill={ESC} /><path d="M-26 0 V-80 H26 V0" /></g>;
/** Chave (centro em 0, ~260 de largura). */
const Chv: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><circle cx={-84} r={56} fill={ESC} /><circle cx={-84} r={18} /><path d="M-28 0 H140 V44 M88 0 V36" /></g>;
/** Mato: tufos numa faixa. */
const Mto: React.FC<{ y: number; n: number; k: string; h: number; d: number; t: number }> = ({ y, n, k, h, d, t }) => <g {...LJ} stroke={k} strokeWidth={12}>{Array.from({ length: n }, (_, i) => { const x = 110 + d + i * (850 / n), v = 5 * Math.sin(t * 1.6 + i); return <path key={i} d={`M${x} ${y} Q${x - 10} ${y - h * 0.6} ${x - 34 + v} ${y - h} M${x + 16} ${y} V${y - h * 1.15} M${x + 32} ${y} Q${x + 42} ${y - h * 0.6} ${x + 66 + v} ${y - h * 0.92}`} />; })}</g>;
/** Seta reta de (a,b) a (c,d). */
const Set: React.FC<{ a: number; b: number; c: number; d: number; k: string; o?: number }> = ({ a, b, c, d, k, o = 1 }) => { const g = Math.atan2(d - b, c - a), p = (z: number) => `${c - 30 * Math.cos(g + z)} ${d - 30 * Math.sin(g + z)}`; return <path d={`M${a} ${b} L${c} ${d} M${p(0.6)} L${c} ${d} L${p(-0.6)}`} {...LJ} stroke={k} strokeWidth={13} opacity={o} />; };

/* ------------------------------------------------ 1 · Oklahoma, 1889 ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.7;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const cor = seg("corrida") - 0.05, eta = c.t_estaca - 1.35, esc = seg("disputa") - 0.05, dis = c.p_escondida + 1.0, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, cor), q2 = w(cor, eta), q3 = w(eta, esc), q4 = w(esc, dis), q5 = w(dis, vir), q6 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const tiro = li(c.h_tiro), anda = prog(t, c.t_cavalos - 1.0, 2.0, ease.linear);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_tiro, s: 1.0, e: ease.inOut }, { t: c.h_terra, s: 1.02, e: ease.inOut }, { t: c.t_oklahoma, s: 1.0, e: ease.inOut }, { t: c.t_cavalos, s: 1.02, e: ease.inOut }, { t: c.t_estaca, s: 1.0, e: ease.inOut }, { t: c.p_escondida, s: 1.02, e: ease.inOut }, { t: c.p_disputa, s: 1.0, e: ease.inOut }, { t: c.v_dono, s: 1.02, e: ease.inOut }, { t: c.v_mao, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}>{Array.from({ length: 15 }, (_, i) => { const a = i % 5, j = Math.floor(i / 5); return <Gt key={i} x={118 + a * 72 + (j % 2) * 20 + 26 * tiro} y={330 + j * 190} s={1.55} cor={i % 7 === 3 ? A.hex : C.text} b={tiro > 0.5 && i % 3 === 0} />; })}<path d="M500 110 V750" {...LJ} stroke={on(c.h_tiro)} strokeWidth={17} strokeDasharray="34 26" />{Array.from({ length: 9 }, (_, i) => { const z = prog(t, c.h_terra - 1.3 + i * 0.12, 0.2); return <rect key={i} x={560 + (i % 3) * 136} y={190 + Math.floor(i / 3) * 184} width={118} height={162} rx={8} {...LJ} stroke={z > 0.5 ? A.hex : C.muted} strokeWidth={12} fill={ESC} opacity={0.4 + 0.6 * z} />; })}<g transform="translate(500 90)" opacity={tiro} {...LJ} stroke={A.hex} strokeWidth={13}>{[0, 45, 90, 135, 180, 225, 270, 315].map((g) => <path key={g} transform={`rotate(${g})`} d="M0 -26 V-56" />)}</g></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Tt x={690} y={190} s={76} cor={on(c.t_oklahoma)}>Oklahoma</Tt><Tt x={690} y={300} s={104} cor={on(c.t_oklahoma)}>1889</Tt><Rel x={250} y={240} r={130} m={-0.12 + 0.12 * prog(t, c.t_cavalos - 1.8, 0.8)} h={-0.01 + 0.01 * prog(t, c.t_cavalos - 1.8, 0.8)} k={on(c.t_cavalos - 1.0)} /><Cav x={640 + 130 * anda} y={720} s={1.12} k={on(c.t_cavalos)} f={t > c.t_cavalos - 1.0 ? t * 11 : 0.6} /><Crr x={250 + 90 * anda} y={724} s={1.12} k={C.text} r={anda * 300} /><path d="M90 736 H970" {...LJ} stroke={C.muted} strokeWidth={13} />{t > c.t_cavalos - 0.6 ? [0, 1, 2].map((i) => <path key={i} d={`M${430 + i * 14} ${600 + i * 40} h-54`} {...LJ} stroke={C.muted} strokeWidth={11} opacity={0.5 + 0.5 * Math.sin(t * 9 + i)} />) : null}</g> : null}
            {q3 > 0.01 ? <g opacity={q3}><path d="M150 700 L330 420 H760 L930 700 Z" {...LJ} stroke={li(c.t_estaca) > 0.5 ? A.hex : C.text} strokeWidth={15} fill={ESC} /><path d="M240 560 H846 M545 420 V700" {...LJ} stroke={C.muted} strokeWidth={7} strokeDasharray="18 18" /><Etc x={540} y={570 - 190 * (1 - prog(t, c.t_estaca - 0.35, 0.35, ease.out))} s={1.55} k={on(c.t_estaca)} /><Gt x={250} y={690} s={2.0} cor={C.text} b /></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Mto y={650} n={7} k={C.muted} h={240} d={20} t={t} />{[250, 540, 820].map((x, i) => <Gt key={x} x={x} y={700 - 26 * li(c.p_escondida + i * 0.12)} s={2.5} cor={li(c.p_escondida) > 0.5 ? C.warn : C.text} />)}<Mto y={760} n={9} k={C.text} h={170} d={0} t={t + 1} /><path d="M90 766 H970" {...LJ} stroke={C.muted} strokeWidth={13} /></g> : null}
            {q5 > 0.01 ? <g opacity={q5}><path d="M150 620 L300 380 H780 L930 620 Z" {...LJ} stroke={li(c.p_disputa) > 0.5 ? C.warn : C.text} strokeWidth={15} fill={ESC} /><Etc x={420} y={520} s={1.3} k={C.text} /><g transform="translate(680 520) scale(-1 1)"><Etc x={0} y={0} s={1.3} k={on(c.p_disputa - 1.6) === A.hex ? C.warn : C.text} /></g><Gt x={250} y={600} s={1.8} cor={C.text} b /><Gt x={830} y={600} s={1.8} cor={C.warn} b /><Tt x={540} y={740} s={84} cor={li(c.p_disputa - 1.2) > 0.5 ? C.warn : C.muted}>≈ 5 mil lotes</Tt></g> : null}
            {q6 > 0.01 ? <g opacity={q6}><Etc x={270} y={600} s={1.75} k={li(c.v_dono) > 0.5 ? C.warn : C.text} /><Tt x={290} y={720} s={64} cor={li(c.v_dono) > 0.5 ? C.warn : C.text}>estaca</Tt><path d="M530 150 V740" {...LJ} stroke={C.muted} strokeWidth={8} /><g opacity={0.45 + 0.55 * li(c.v_mao - 0.4)}><Chv x={755} y={420} s={1.35} k={li(c.v_mao - 0.2) > 0.5 ? C.warn : C.text} /><Tt x={760} y={720} s={64} cor={li(c.v_mao - 0.2) > 0.5 ? C.warn : C.text}>chave</Tt></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>e no</Tt><Tt x={540} y={730} s={58} cor={C.text}>Brasil?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, cor - 0.12, 0.2))} size={58}>TODOS À <G>ESPERA DO TIRO</G></TituloFolha>
      <TituloFolha p={prog(t, cor + 0.13, 0.3) * (1 - prog(t, eta - 0.12, 0.2))} size={58}>AO <G>MEIO-DIA</G></TituloFolha>
      <TituloFolha p={prog(t, eta + 0.13, 0.3) * (1 - prog(t, esc - 0.12, 0.2))} size={58}>CHEGOU? <G>ESTACA</G></TituloFolha>
      <TituloFolha p={prog(t, esc + 0.13, 0.3) * (1 - prog(t, dis - 0.12, 0.2))} size={58}>JÁ TINHA <G>GENTE LÁ</G></TituloFolha>
      <TituloFolha p={prog(t, dis + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>TRÊS ANOS <G>DEPOIS</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.05, 0.2))} size={58}>NÃO FAZ <G>O DONO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a corrida até o cartório ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.3, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const dua = c.a_duas - 1.3, tar = c.a_assinatura - 0.75, lev = c.a_cartorio - 1.7, pro = c.a_protocolo - 0.75, mat = c.a_matricula - 1.35, exi = c.a_exigencia - 0.7, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, dua), q2 = w(dua, tar), q3 = w(tar, lev), q4 = w(lev, pro), q5 = w(pro, mat), q6 = w(mat, exi), q7 = w(exi, des), q8 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_registro, s: 1.0, e: ease.inOut }, { t: c.a_duas, s: 1.02, e: ease.inOut }, { t: c.a_primeiro, s: 1.0, e: ease.inOut }, { t: c.a_assinatura, s: 1.02, e: ease.inOut }, { t: c.a_cartorio, s: 1.0, e: ease.inOut }, { t: c.a_protocolo, s: 1.02, e: ease.inOut }, { t: c.a_fila, s: 1.0, e: ease.inOut }, { t: c.a_matricula, s: 1.02, e: ease.inOut }, { t: c.a_exigencia, s: 1.0, e: ease.inOut }, { t: c.a_prazo, s: 1.02, e: ease.inOut }, { t: c.d_cavalo, s: 1.0, e: ease.inOut }, { t: c.d_cartorio, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Dcm x={110 + 90 * prog(t, c.a_registro - 0.7, 0.7, ease.inOut)} y={230} w={350} h={420} k={on(c.a_registro)} ti="escritura" sz={62} /><Set a={575} b={440} c={640} d={440} k={A.hex} o={li(c.a_registro - 0.5)} /><Crt x={790} y={650} s={0.92} k={on(c.a_registro)} /><Tt x={790} y={740} s={60} cor={on(c.a_registro)}>registro</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Lar x={535} y={440} s={1.1} k={C.text} />{([[200, "1º", c.a_primeiro], [870, "2º", 9999]] as [number, string, number][]).map(([x, a, k], i) => { const z = li(k) > 0.5 ? A.hex : C.text; return <g key={a} opacity={i === 1 ? 1 - 0.55 * li(c.a_primeiro) : 1}><Gt x={x} y={520} s={2.7} cor={z} /><rect x={x - 100} y={560} width={200} height={150} rx={16} {...LJ} stroke={z} strokeWidth={14} fill={ESC} /><Tt x={x} y={664} s={82} cor={z} o={0.25 + 0.75 * li(c.a_primeiro - 0.5)}>{a}</Tt></g>; })}{[-1, 1].map((l) => <Set key={l} a={535 + l * 200} b={360} c={535 + l * 262} d={360} k={C.muted} o={li(c.a_duas)} />)}<Tt x={535} y={650} s={56} cor={on(c.a_primeiro)} o={0.3 + 0.7 * li(c.a_primeiro)}>entrou antes</Tt></g> : null}
          {q3 > 0.01 ? <g opacity={q3}>{["quem leva?", "protocolo", "matrícula nova"].map((a, i) => { const k = c.a_assinatura + 0.15 + i * 0.3, z = on(k); return <g key={a} transform={`translate(110 ${110 + i * 220})`} opacity={0.42 + 0.58 * li(k)}><rect width={850} height={186} rx={26} {...LJ} stroke={z} strokeWidth={14} fill={ESC} /><circle cx={112} cy={93} r={54} {...LJ} stroke={z} strokeWidth={12} /><Tt x={112} y={116} s={64} cor={z}>{String(i + 1)}</Tt><Tt x={500} y={118} s={74} cor={z}>{a}</Tt></g>; })}</g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Gt x={210 + 170 * prog(t, lev + 0.2, 1.6, ease.inOut)} y={740} s={3.3} cor={A.hex} /><g transform={`translate(${320 + 170 * prog(t, lev + 0.2, 1.6, ease.inOut)} 520)`}><rect x={-46} y={-60} width={92} height={120} rx={8} {...LJ} stroke={A.hex} strokeWidth={12} fill={ESC} /><path d="M-20 -24 H20 M-20 6 H20" {...LJ} stroke={A.hex} strokeWidth={9} /></g><Crt x={770} y={740} s={1.15} k={on(c.a_cartorio)} /><Tt x={770} y={340} s={62} cor={on(c.a_cartorio)}>cartório</Tt><path d="M90 746 H970" {...LJ} stroke={C.muted} strokeWidth={13} /></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><g {...LJ} stroke={on(c.a_protocolo)} strokeWidth={15}><path d="M190 110 H880 V200 Q836 220 880 240 V330 H190 V240 Q234 220 190 200 Z" fill={ESC} /></g><Tt x={535} y={196} s={56} cor={on(c.a_protocolo)}>protocolo</Tt><Tt x={535} y={290} s={80} cor={on(c.a_protocolo)}>nº 1.274</Tt>{[0, 1, 2, 3, 4].map((i) => <g key={i}><Gt x={175 + i * 180} y={660} s={2.2} cor={i === 1 ? on(c.a_fila) : C.muted} /></g>)}<path d="M90 670 H970" {...LJ} stroke={C.muted} strokeWidth={12} /><Tt x={355} y={750} s={58} cor={on(c.a_fila)} o={0.3 + 0.7 * li(c.a_fila)}>seu lugar</Tt></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><g {...LJ} stroke={C.text} strokeWidth={15}><rect x={110} y={200} width={360} height={440} rx={24} fill={ESC} /><path d="M110 310 H470 M200 170 V236 M380 170 V236" /></g>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={146 + (i % 4) * 76} y={350 + Math.floor(i / 4) * 90} width={58} height={62} rx={8} fill={i === 9 && li(c.a_matricula - 0.6) > 0.5 ? A.hex : C.line} />)}<Set a={495} b={420} c={565} d={420} k={A.hex} o={li(c.a_matricula - 0.3)} /><Dcm x={600} y={200} w={350} h={440} k={on(c.a_matricula)} ti="matrícula" sz={62} /><Tt x={775} y={600} s={56} cor={on(c.a_matricula)}>novo dono</Tt></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><Dcm x={120} y={170} w={420} h={480} k={li(c.a_exigencia) > 0.5 ? C.warn : C.text} ti="exigência" sz={70} n={4} /><Set a={330} b={760} c={210} d={760} k={C.warn} o={li(c.a_exigencia)} /><g opacity={0.4 + 0.6 * li(c.a_prazo - 0.9)}><Rel x={770} y={400} r={165} m={0.75 * prog(t, c.a_exigencia + 0.6, 1.8, ease.linear)} h={0.1 + 0.16 * prog(t, c.a_exigencia + 0.6, 1.8, ease.linear)} k={on(c.a_prazo)} /><Tt x={770} y={690} s={66} cor={on(c.a_prazo)}>tem prazo</Tt></g></g> : null}
          {q8 > 0.01 ? <g opacity={q8}><g opacity={1 - 0.5 * li(c.d_cartorio - 0.8)}><Cav x={275} y={560} s={1.25} k={on(c.d_cavalo)} f={t * 11} /><path d="M90 578 H480" {...LJ} stroke={C.muted} strokeWidth={12} /><Tt x={285} y={690} s={64} cor={on(c.d_cavalo)}>lá</Tt></g><path d="M530 150 V740" {...LJ} stroke={C.muted} strokeWidth={8} /><g opacity={0.4 + 0.6 * li(c.d_cartorio - 0.8)}><Crt x={770} y={572} s={0.95} k={on(c.d_cartorio - 0.3)} /><Gt x={615} y={572} s={1.7} cor={on(c.d_cartorio - 0.3)} /><path d="M580 578 H970" {...LJ} stroke={C.muted} strokeWidth={12} /><Tt x={770} y={690} s={64} cor={on(c.d_cartorio - 0.3)}>aqui</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, dua - 0.12, 0.2))} size={58}>QUANDO ELE <G>VIRA DONO</G></TituloFolha>
      <TituloFolha p={prog(t, dua + 0.13, 0.3) * (1 - prog(t, tar - 0.12, 0.2))} size={58}>VENDIDA <G>DUAS VEZES</G></TituloFolha>
      <TituloFolha p={prog(t, tar + 0.13, 0.3) * (1 - prog(t, lev - 0.12, 0.2))} size={58}>NO DIA <G>DE ASSINAR</G></TituloFolha>
      <TituloFolha p={prog(t, lev + 0.13, 0.3) * (1 - prog(t, pro - 0.12, 0.2))} size={58}>1 · QUEM <G>LEVA O PAPEL</G></TituloFolha>
      <TituloFolha p={prog(t, pro + 0.13, 0.3) * (1 - prog(t, mat - 0.12, 0.2))} size={58}>2 · O NÚMERO <G>DA FILA</G></TituloFolha>
      <TituloFolha p={prog(t, mat + 0.13, 0.3) * (1 - prog(t, exi - 0.12, 0.2))} size={58}>3 · O DIA <G>DE CONFERIR</G></TituloFolha>
      <TituloFolha p={prog(t, exi + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>VOLTOU? <G>RESOLVA LOGO</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>AS DUAS <G>CORRIDAS</G></TituloFolha>
    </div>
  );
};
