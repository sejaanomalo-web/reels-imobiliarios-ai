import React from "react";
import { DS, C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0318-18 — "O prédio que gira" (grade 18/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: andares girando para lados diferentes, planta redonda com miolo fixo e relógio de uma hora, quatro reservas e três desistências, martelo do leilão, fama com visita e sem mudança.
 * Folha 2 (mergulho): anúncio curtido e agenda vazia, a atração, a primeira linha trocada, três respostas do dia a dia, surpresa guardada, prédio × casa.
 * Prédio simplificado; desenho ilustrativo.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Pessoa (~44 × 100, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={ESC} /></g>;
/** Prédio de andares redondos que giram (w 400, 8 andares de 66, topo em 0): `g` 0–1 giro aceso. */
export const Gir: React.FC<{ x: number; y: number; s?: number; t: number; g: number }> = ({ x, y, s = 1, t, g }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ}><path d="M-60 0 V-34 H60 V0" stroke={C.muted} strokeWidth={11} />{Array.from({ length: 8 }, (_, r) => { const d = r % 2 ? 1 : -1; return <g key={r} transform={`translate(0 ${r * 66})`}><rect x={-200} y={0} width={400} height={54} rx={24} stroke={C.text} strokeWidth={13} fill={ESC} />{Array.from({ length: 9 }, (_, i) => { const a = (i * Math.PI * 2) / 9 + d * t * 0.85 + r * 0.5, z = Math.cos(a); return z > 0.12 ? <rect key={i} x={176 * Math.sin(a) - 19 * z} y={15} width={38 * z} height={24} rx={4} stroke={i % 3 === 0 && g > 0.5 ? A.hex : C.muted} fill={i % 3 === 0 && g > 0.5 ? aa(0.35) : "none"} strokeWidth={7} /> : null; })}</g>; })}<path d="M-70 530 V600 H70 V530 M-250 604 H250" stroke={C.text} strokeWidth={13} fill="none" /></g>;
/** Seta curva de giro. */
const Set: React.FC<{ x: number; y: number; d: number; k: string }> = ({ x, y, d, k }) => <g transform={`translate(${x} ${y}) scale(${d} 1)`} {...LJ} stroke={k} strokeWidth={13}><path d="M-34 -40 Q46 -34 34 34 M34 34 l-26 -20 M34 34 l24 -22" /></g>;
/** Planta redonda do andar (raio 250): anel gira `a` graus; miolo parado. */
const Red: React.FC<{ x: number; y: number; s?: number; a: number }> = ({ x, y, s = 1, a }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ}><circle r={250} stroke={C.text} strokeWidth={16} fill={ESC} /><g transform={`rotate(${a})`} stroke={A.hex} strokeWidth={12}>{[0, 90, 200, 290].map((r) => <path key={r} transform={`rotate(${r})`} d="M0 -106 V-240" />)}<path transform="rotate(45)" d="M-46 -206 H46 V-146 H-46 Z" strokeWidth={9} /><path transform="rotate(145)" d="M-54 -200 H54 V-140 H-54 Z M-54 -178 H54" strokeWidth={9} /><circle cx={0} cy={-250} r={17} fill={A.hex} stroke="none" /></g><circle r={104} stroke={C.muted} strokeWidth={13} fill={DS.cor.fundo.preto} /><path d="M-58 -20 H58 V40 H-58 Z M0 -20 V40" stroke={C.muted} strokeWidth={9} /></g>;
/** Relógio de uma hora: `p` 0–1 de volta do ponteiro. */
const Hor: React.FC<{ x: number; y: number; s?: number; p: number }> = ({ x, y, s = 1, p }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ}><circle r={104} stroke={C.text} strokeWidth={14} fill={ESC} />{[0, 90, 180, 270].map((r) => <path key={r} transform={`rotate(${r})`} d="M0 -88 V-70" stroke={C.muted} strokeWidth={10} />)}<path transform={`rotate(${360 * p})`} d="M0 0 V-70" stroke={A.hex} strokeWidth={14} /><path d="M0 0 H44" stroke={C.text} strokeWidth={14} /></g>;
/** Martelo do leilão batendo: `b` ângulo. */
const Mrt: React.FC<{ x: number; y: number; b: number; k: string }> = ({ x, y, b, k }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={k} strokeWidth={15}><path d="M-190 150 H90 V200 H-190 Z" fill={ESC} /><g transform={`translate(230 120) rotate(${b})`}><path d="M0 0 L-250 -70" strokeWidth={24} /><g transform="translate(-262 -72) rotate(16)"><rect x={-58} y={-108} width={116} height={216} rx={16} fill={ESC} /><path d="M-58 -62 H58 M-58 62 H58" strokeWidth={11} /></g></g></g>;
/** Coração. */
const Hrt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 40 C-70 -10 -44 -58 -12 -46 Q-2 -42 0 -30 Q2 -42 12 -46 C44 -58 70 -10 0 40 Z" fill={k} />;
/** Anúncio (400 × 560, canto em 0): foto com o prédio, `ln` primeira linha. */
const Anc: React.FC<{ x: number; y: number; t: number; cor?: string; children?: React.ReactNode }> = ({ x, y, t, cor = C.text, children }) => <g transform={`translate(${x} ${y})`}><rect width={400} height={560} rx={26} {...LJ} stroke={cor} strokeWidth={14} fill={ESC} /><rect x={34} y={34} width={332} height={286} rx={12} {...LJ} stroke={C.muted} strokeWidth={9} fill={DS.cor.fundo.preto} /><Gir x={200} y={62} s={0.4} t={t} g={1} />{children}</g>;
/** Casa com porta e janela (base em 0): `on` 0–1. */
const Lar: React.FC<{ x: number; y: number; s?: number; on: number }> = ({ x, y, s = 1, on }) => { const k = on > 0.5 ? A.hex : C.text; return <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><path d="M-190 -250 L0 -400 L190 -250 M-155 -276 V0 H155 V-276" fill={ESC} /><path d="M-32 0 V-120 H42 V0 M-118 -200 H-50 V-130 H-118 Z M70 -200 H122 V-130 H70 Z" strokeWidth={11} /></g>; };

/* ------------------------------------------------ 1 · o prédio ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.75;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const cur = seg("curitiba") - 0.05, red = c.t_apartamento - 1.0, res = seg("reservas") - 0.45, lei = c.p_leilao - 1.35, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, cur), q2 = w(cur, red), q3 = w(red, res), q4 = w(res, lei), q5 = w(lei, vir), q6 = prog(t, vir, 0.25);
  const bate = t < c.p_leilao - 0.25 ? 34 : 34 * (1 - prog(t, c.p_leilao - 0.25, 0.18, ease.in)), sai = (i: number) => li(c.p_tres + i * 0.28);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_gira, s: 1.0, e: ease.inOut }, { t: c.h_andar, s: 1.02, e: ease.inOut }, { t: c.h_ninguem, s: 1.0, e: ease.inOut }, { t: c.t_curitiba, s: 1.02, e: ease.inOut }, { t: c.t_apartamento, s: 1.0, e: ease.inOut }, { t: c.t_volta, s: 1.02, e: ease.inOut }, { t: c.p_quatro, s: 1.0, e: ease.inOut }, { t: c.p_tres, s: 1.02, e: ease.inOut }, { t: c.p_leilao, s: 1.0, e: ease.inOut }, { t: c.v_fama, s: 1.02, e: ease.inOut }, { t: c.v_mudanca, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Gir x={540} y={110} s={0.98} t={t} g={li(c.h_gira)} /><g opacity={0.3 + 0.7 * li(c.h_andar)}>{[0, 1, 2, 3].map((r) => <Set key={r} x={r % 2 ? 825 : 255} y={180 + r * 130} d={r % 2 ? 1 : -1} k={li(c.h_andar) > 0.5 ? A.hex : C.muted} />)}</g><Tt x={540} y={770} s={58} cor={C.warn} o={li(c.h_ninguem - 0.2)}>ninguém morou nele</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Gir x={350} y={120} s={0.92} t={t} g={1} /><g opacity={0.35 + 0.65 * li(c.t_curitiba)}><path d="M790 470 C700 370 690 320 690 280 A100 100 0 0 1 890 280 C890 320 880 370 790 470 Z" {...LJ} stroke={li(c.t_curitiba) > 0.5 ? A.hex : C.text} strokeWidth={15} fill={ESC} /><circle cx={790} cy={280} r={36} {...LJ} stroke={li(c.t_curitiba) > 0.5 ? A.hex : C.text} strokeWidth={12} /></g><Tt x={790} y={570} s={64} cor={C.text}>Curitiba</Tt><Tt x={790} y={660} s={72} cor={A.hex} o={li(c.t_curitiba + 1.5)}>2004</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Red x={370} y={390} s={1.1} a={20 + 26 * (t - red)} /><g opacity={0.3 + 0.7 * li(c.t_volta)}><Hor x={840} y={310} s={1.05} p={prog(t, c.t_volta - 0.3, 2.0, ease.inOut)} /></g><Tt x={840} y={510} s={58} cor={A.hex} o={li(c.t_volta)}>1 volta</Tt><Tt x={840} y={580} s={58} cor={C.text} o={li(c.t_volta + 0.8)}>em 1 hora</Tt><Tt x={370} y={756} s={54} cor={C.text}>1 apartamento por andar</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}>{[0, 1, 2, 3].map((i) => { const f = i > 0 ? sai(i - 1) : 0, on = li(c.p_quatro + i * 0.12); return <g key={i} transform={`translate(${195 + i * 230} 0)`} opacity={(0.4 + 0.6 * on) * (1 - 0.35 * f)}><Gt x={0} y={640} s={3.1} cor={f > 0.5 ? C.warn : on > 0.5 ? A.hex : C.text} />{f > 0.03 ? <path d="M-76 340 L76 650 M76 340 L-76 650" {...LJ} stroke={C.warn} strokeWidth={18} opacity={f} /> : null}</g>; })}<Tt x={540} y={230} s={68} cor={C.text}>4 reservas</Tt><Tt x={540} y={752} s={62} cor={C.warn} o={li(c.p_tres + 0.2)}>3 voltaram atrás</Tt></g> : null}
            {q5 > 0.01 ? <g opacity={q5}><Mrt x={520} y={420} b={bate} k={li(c.p_leilao) > 0.5 ? C.warn : C.text} />{li(c.p_leilao) > 0.5 ? <path d="M250 520 l-50 -34 M240 580 h-64 M700 520 l46 -30 M710 584 h60" {...LJ} stroke={C.warn} strokeWidth={13} /> : null}<Tt x={540} y={756} s={70} cor={C.warn} o={li(c.p_leilao - 0.1)}>leilão</Tt></g> : null}
            {q6 > 0.01 ? <g opacity={q6}><Gir x={250} y={90} s={0.62} t={t} g={1} />{[0, 1, 2, 3].map((i) => <Gt key={i} x={120 + i * 92} y={660} s={1.55} cor={li(c.v_fama - 0.3 + i * 0.15) > 0.5 ? A.hex : C.text} />)}<Tt x={260} y={752} s={62} cor={li(c.v_fama) > 0.5 ? A.hex : C.text}>visita</Tt><g opacity={0.35 + 0.65 * li(c.v_mudanca - 0.4)} {...LJ} stroke={li(c.v_mudanca - 0.3) > 0.5 ? C.warn : C.text} strokeWidth={14}><path d="M580 330 H800 V600 H580 Z M800 420 H890 L950 500 V600 H800" fill={ESC} strokeDasharray="26 18" /><circle cx={660} cy={610} r={38} fill={ESC} /><circle cx={870} cy={610} r={38} fill={ESC} /></g>{li(c.v_mudanca - 0.3) > 0.03 ? <path d="M600 300 L930 650 M930 300 L600 650" {...LJ} stroke={C.warn} strokeWidth={20} opacity={li(c.v_mudanca - 0.3)} /> : null}<Tt x={770} y={752} s={62} cor={li(c.v_mudanca - 0.3) > 0.5 ? C.warn : C.text}>mudança</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={60} cor={C.text}>e o seu</Tt><Tt x={540} y={730} s={60} cor={C.text}>anúncio?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, cur - 0.12, 0.2))} size={58}>ESTE PRÉDIO <G>GIRA</G></TituloFolha>
      <TituloFolha p={prog(t, cur + 0.13, 0.3) * (1 - prog(t, red - 0.12, 0.2))} size={58}>FICA NO <G>BRASIL</G></TituloFolha>
      <TituloFolha p={prog(t, red + 0.13, 0.3) * (1 - prog(t, res - 0.12, 0.2))} size={58}>O ANDAR, <G>VISTO DE CIMA</G></TituloFolha>
      <TituloFolha p={prog(t, res + 0.13, 0.3) * (1 - prog(t, lei - 0.12, 0.2))} size={58}>QUEM <G>RESERVOU</G></TituloFolha>
      <TituloFolha p={prog(t, lei + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>DEPOIS, <G>A DÍVIDA</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.05, 0.2))} size={58}>FAMA NÃO <G>É MUDANÇA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o anúncio ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.3, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const atr = c.a_atracao - 1.3, lin = c.a_linha - 0.85, tre = c.a_condominio - 1.25, sur = c.a_surpresa - 0.1, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, atr), q2 = w(atr, lin), q3 = w(lin, tre), q4 = w(tre, sur), q5 = w(sur, des), q6 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const tro = li(c.a_linha + 1.6);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_curtido, s: 1.0, e: ease.inOut }, { t: c.a_visita, s: 1.02, e: ease.inOut }, { t: c.a_atracao, s: 1.0, e: ease.inOut }, { t: c.a_linha, s: 1.02, e: ease.inOut }, { t: c.a_condominio, s: 1.0, e: ease.inOut }, { t: c.a_carro, s: 1.02, e: ease.inOut }, { t: c.a_escola, s: 1.0, e: ease.inOut }, { t: c.a_surpresa, s: 1.02, e: ease.inOut }, { t: c.d_atencao, s: 1.0, e: ease.inOut }, { t: c.d_dono, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Anc x={105} y={100} t={t} cor={li(c.a_curtido) > 0.5 ? A.hex : C.text}>{[0, 1, 2, 3, 4].map((i) => <Hrt key={i} x={62 + i * 70} y={398} s={0.72} k={li(c.a_curtido - 0.4 + i * 0.1) > 0.5 ? A.hex : C.muted} />)}<Tt x={200} y={520} s={58} cor={C.text}>312 curtidas</Tt></Anc><g opacity={0.35 + 0.65 * li(c.a_visita)}><rect x={590} y={180} width={370} height={400} rx={22} {...LJ} stroke={li(c.a_visita) > 0.5 ? C.warn : C.text} strokeWidth={14} fill={ESC} /><path d="M590 280 H960 M680 150 V210 M870 150 V210" {...LJ} stroke={li(c.a_visita) > 0.5 ? C.warn : C.text} strokeWidth={12} />{[0, 1, 2].map((r) => <path key={r} d={`M630 ${356 + r * 76} H920`} {...LJ} stroke={C.muted} strokeWidth={10} strokeDasharray="18 16" />)}<Tt x={775} y={680} s={62} cor={li(c.a_visita) > 0.5 ? C.warn : C.text}>0 visitas</Tt></g></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><path d="M540 60 L250 640 H830 Z" fill={aa(0.13)} /><Gir x={540} y={120} s={0.82} t={t} g={1} />{[180, 900].map((x) => <path key={x} transform={`translate(${x} 260)`} d="M0 -56 L16 -18 L56 -14 L26 14 L35 54 L0 33 L-35 54 L-26 14 L-56 -14 L-16 -18 Z" {...LJ} stroke={li(c.a_atracao) > 0.5 ? A.hex : C.text} strokeWidth={12} />)}<Tt x={540} y={750} s={66} cor={li(c.a_atracao) > 0.5 ? A.hex : C.text}>a atração</Tt></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><rect x={110} y={120} width={850} height={560} rx={26} {...LJ} stroke={C.text} strokeWidth={14} fill={ESC} /><Tt x={535} y={214} s={54} cor={C.muted}>primeira linha</Tt><g opacity={1 - 0.45 * tro}><rect x={170} y={260} width={730} height={130} rx={20} {...LJ} stroke={tro > 0.5 ? C.muted : li(c.a_linha) > 0.5 ? C.warn : C.text} strokeWidth={13} /><Tt x={535} y={348} s={64} cor={C.text}>o prédio que gira!</Tt><path d="M200 326 H870" {...LJ} stroke={C.warn} strokeWidth={18} opacity={li(c.a_linha + 0.8)} /></g><g opacity={0.25 + 0.75 * tro}><rect x={170} y={440} width={730} height={130} rx={20} {...LJ} stroke={tro > 0.5 ? A.hex : C.muted} strokeWidth={13} strokeDasharray={tro > 0.5 ? undefined : "24 18"} /><Tt x={535} y={528} s={64} cor={A.hex} o={tro}>o que resolve</Tt></g><path d="M170 626 H760" {...LJ} stroke={C.muted} strokeWidth={13} /></g> : null}
          {q4 > 0.01 ? <g opacity={q4}>{([["quanto é", "o condomínio", c.a_condominio], ["onde fica", "o carro", c.a_carro], ["tempo até", "a escola", c.a_escola]] as [string, string, number][]).map(([a, b, k], i) => { const on = li(k) > 0.5, z = on ? A.hex : C.text; return <g key={b} transform={`translate(110 ${90 + i * 232})`} opacity={0.4 + 0.6 * li(k)}><rect width={850} height={200} rx={26} {...LJ} stroke={z} strokeWidth={14} fill={ESC} /><g transform="translate(130 100)" {...LJ} stroke={z} strokeWidth={12}>{i === 0 ? <path d="M-52 66 V-66 H52 V66 M-24 -36 H-6 M10 -36 H28 M-24 0 H-6 M10 0 H28 M-14 66 V34 H16 V66" /> : i === 1 ? <path d="M-74 34 V-2 L-50 -8 L-28 -46 H30 L54 -8 L76 0 V34 H56 M20 34 H-24 M-56 34 H-74 M-56 34 a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0 M22 34 a16 16 0 1 0 32 0 a16 16 0 1 0 -32 0" /> : <path d="M-66 60 V-14 L0 -58 L66 -14 V60 Z M-18 60 V18 H18 V60 M0 -58 V-88 H32" />}</g><Tt x={530} y={86} s={54} cor={C.text}>{a}</Tt><Tt x={530} y={158} s={68} cor={z}>{b}</Tt></g>; })}</g> : null}
          {q5 > 0.01 ? <g opacity={q5}><g {...LJ} stroke={A.hex} strokeWidth={15}><path d="M330 360 H750 V640 H330 Z M300 270 H780 V360 H300 Z M540 270 V640" fill={ESC} /><path d="M540 266 C440 250 400 150 460 140 C510 132 536 210 540 266 C544 210 570 132 620 140 C680 150 640 250 540 266" /></g><Tt x={540} y={750} s={60} cor={A.hex}>guarde para a visita</Tt></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><g opacity={1 - 0.45 * li(c.d_dono - 0.7)}><Gir x={280} y={130} s={0.86} t={t} g={li(c.d_atencao)} /><Tt x={280} y={752} s={58} cor={li(c.d_atencao) > 0.5 ? A.hex : C.text}>atenção</Tt></g><g opacity={0.35 + 0.65 * li(c.d_dono - 0.7)}><Lar x={745} y={650} s={0.96} on={li(c.d_dono - 0.7)} /><Tt x={745} y={752} s={54} cor={li(c.d_dono - 0.7) > 0.5 ? A.hex : C.text}>muda de dono</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, atr - 0.12, 0.2))} size={58}>CURTIDA <G>× VISITA</G></TituloFolha>
      <TituloFolha p={prog(t, atr + 0.13, 0.3) * (1 - prog(t, lin - 0.12, 0.2))} size={58}>VOCÊ <G>ESTÁ MOSTRANDO</G></TituloFolha>
      <TituloFolha p={prog(t, lin + 0.13, 0.3) * (1 - prog(t, tre - 0.12, 0.2))} size={58}>TROQUE <G>A PRIMEIRA LINHA</G></TituloFolha>
      <TituloFolha p={prog(t, tre + 0.13, 0.3) * (1 - prog(t, sur - 0.12, 0.2))} size={58}>A PARTE <G>QUE RESOLVE</G></TituloFolha>
      <TituloFolha p={prog(t, sur + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>E <G>A SURPRESA?</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>O QUE SERVE <G>FICA</G></TituloFolha>
    </div>
  );
};
