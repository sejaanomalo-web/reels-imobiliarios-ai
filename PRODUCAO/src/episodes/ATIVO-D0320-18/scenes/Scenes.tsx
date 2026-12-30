import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0320-18 — "A casa que vinha com o emprego" (grade 20/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: casa ligada ao crachá, vila na serra com o trem, ferroviário que devolve a chave, chácara vista de cima com a casa do fundo acesa.
 * Folha 2 (mergulho): quatro perguntas, fica × sai, quem dá a notícia, a visita que assusta, o anúncio certo, venda × mudança.
 * Casas, trem e chácara simplificados; desenho ilustrativo.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Pessoa (~44 × 100, base em 0): `q` quepe. */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string; q?: boolean }> = ({ x, y, s = 1, cor, q }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={ESC} />{q ? <path d="M-15 -92 V-108 H15 V-92 M-22 -92 H24" fill={ESC} /> : null}</g>;
/** Casa de madeira da vila (300 × 300, base em 0): `k` cor; `tr` tracejada. */
export const Cvl: React.FC<{ x: number; y: number; s?: number; k: string; tr?: boolean }> = ({ x, y, s = 1, k, tr }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14} strokeDasharray={tr ? "26 18" : undefined}><path d="M-130 0 V-170 H130 V0 Z" fill={ESC} /><path d="M-164 -166 L0 -300 L164 -166 Z" fill={ESC} /><path d="M-130 -118 H130 M-130 -60 H-30 M40 -60 H130" stroke={tr ? k : C.muted} strokeWidth={6} /><rect x={-30} y={-96} width={64} height={96} fill={ESC} /><rect x={60} y={-128} width={46} height={50} fill={ESC} strokeWidth={9} /></g>;
/** Crachá com cordão (~190 × 260, centro em 0). */
export const Crc: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><path d="M-46 -130 L0 -190 L46 -130" /><rect x={-104} y={-130} width={208} height={260} rx={20} fill={ESC} /><circle cy={-50} r={32} /><path d="M-54 46 Q-54 -4 0 -4 Q54 -4 54 46 Z" /><path d="M-60 88 H60" strokeWidth={12} /></g>;
/** Chave (~240 de largura, argola à esquerda). */
const Chv: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={18}><circle cx={-76} r={44} fill={ESC} /><path d="M-32 0 H122 M122 0 V44 M80 0 V36" /></g>;
/** Locomotiva a vapor de lado (~300 × 180, trilho em 0). */
const Loc: React.FC<{ x: number; y: number; s?: number; k: string; t: number }> = ({ x, y, s = 1, k, t }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={12}><path d="M-140 -34 V-170 H-50 V-120 H120 Q146 -120 146 -90 V-34 Z" fill={ESC} /><path d="M80 -120 V-168 H112 V-120 M-166 -170 H-28" /><rect x={-120} y={-146} width={48} height={44} strokeWidth={9} />{[-96, -20, 60, 116].map((q) => <circle key={q} cx={q} cy={-24} r={q === 116 ? 17 : 24} fill={ESC} />)}{[0, 1, 2].map((i) => { const z = (t * 0.5 + i / 3) % 1; return <circle key={i} cx={96 - 70 * z} cy={-190 - 70 * z} r={12 + 16 * z} strokeWidth={8} opacity={1 - z} />; })}</g>;
/** Chácara vista de cima (860 × 560): `f` cor da casa do fundo; `vd` 0–1 contorno da venda. */
const Cha: React.FC<{ x: number; y: number; f: string; vd: number; g?: number }> = ({ x, y, f, vd, g = 0 }) => <g transform={`translate(${x} ${y})`} {...LJ}><rect x={-420} y={-290} width={840} height={560} rx={12} stroke={vd > 0.5 ? A.hex : C.text} strokeWidth={14} fill={ESC} /><path d="M-300 270 Q-240 90 -60 110 T220 -90" stroke={C.muted} strokeWidth={26} opacity={0.5} />{[[-340, -210], [-240, -230], [-350, -110], [-250, -130], [340, 190], [240, 214], [60, -220]].map(([a, b]) => <circle key={`${a}${b}`} cx={a} cy={b} r={34} stroke={C.muted} strokeWidth={9} />)}<g><rect x={-190} y={20} width={230} height={170} stroke={C.text} strokeWidth={13} fill={ESC} /><path d="M-190 20 L-120 105 H-30 L40 20 M-190 190 L-120 105 M40 190 L-30 105" stroke={C.text} strokeWidth={9} /></g><g><rect x={190} y={-230} width={150} height={120} stroke={f} strokeWidth={14} fill={g > 0.5 ? aa(0.28) : ESC} /><path d="M190 -230 L235 -170 H295 L340 -230 M190 -110 L235 -170 M340 -110 L295 -170" stroke={f} strokeWidth={9} /></g></g>;
/** Balão (centro em 0): `l` lado do bico. */
const Fal: React.FC<{ x: number; y: number; w: number; h: number; k: string; l?: number; children?: React.ReactNode }> = ({ x, y, w, h, k, l = -1, children }) => <g transform={`translate(${x} ${y})`}><path d={`M${-w / 2 + 28} ${-h / 2} H${w / 2 - 28} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 28} V${h / 2 - 28} Q${w / 2} ${h / 2} ${w / 2 - 28} ${h / 2} H${l * w * 0.2 + 30} L${l * w * 0.2 + l * 14} ${h / 2 + 52} L${l * w * 0.2 - 30} ${h / 2} H${-w / 2 + 28} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 28} V${-h / 2 + 28} Q${-w / 2} ${-h / 2} ${-w / 2 + 28} ${-h / 2} Z`} {...LJ} stroke={k} strokeWidth={13} fill={ESC} />{children}</g>;
/** Caixa de mudança (base em 0). */
const Cxm: React.FC<{ x: number; y: number; k: string }> = ({ x, y, k }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={k} strokeWidth={12}><rect x={-62} y={-96} width={124} height={96} fill={ESC} /><path d="M-62 -66 H62 M-14 -96 V-40 H14 V-96" strokeWidth={8} /></g>;

/* ------------------------------------------------ 1 · a vila ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.3;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const vil = seg("vila") - 0.05, chv = seg("chave") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, vil), q2 = w(vil, chv), q3 = w(chv, vir), q4 = prog(t, vir, 0.25);
  const per = prog(t, c.h_emprego + 0.95, 0.35), trem = prog(t, vil + 0.3, 4.6, ease.linear), dev = prog(t, c.p_chave - 0.5, 1.1, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_vila, s: 1.0, e: ease.inOut }, { t: c.h_emprego, s: 1.02, e: ease.inOut }, { t: c.t_paranapiacab, s: 1.0, e: ease.inOut }, { t: c.t_ferrovia, s: 1.02, e: ease.inOut }, { t: c.p_ferroviario, s: 1.0, e: ease.inOut }, { t: c.p_chave, s: 1.02, e: ease.inOut }, { t: c.v_caseiro, s: 1.0, e: ease.inOut }, { t: c.v_fundo, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><path d="M100 640 H960" {...LJ} stroke={C.text} strokeWidth={13} /><Cvl x={300} y={634} s={1.4} k={per > 0.5 ? C.warn : li(c.h_vila) > 0.5 ? A.hex : C.text} tr={per > 0.5} /><g opacity={0.35 + 0.65 * li(c.h_emprego)}><Crc x={800} y={400} s={1.25} k={per > 0.5 ? C.warn : li(c.h_emprego) > 0.5 ? A.hex : C.text} /></g><path d="M540 420 H650" {...LJ} stroke={per > 0.5 ? C.warn : A.hex} strokeWidth={20} opacity={li(c.h_emprego)} />{per > 0.03 ? <path d="M625 330 L565 510" {...LJ} stroke={C.warn} strokeWidth={20} opacity={per} /> : null}<Tt x={300} y={750} s={58} cor={per > 0.5 ? C.warn : C.text}>a casa</Tt><Tt x={800} y={750} s={58} cor={per > 0.5 ? C.warn : C.text} o={0.35 + 0.65 * li(c.h_emprego)}>o emprego</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><path d="M90 300 L260 130 L400 240 L590 90 L760 230 L870 150 L965 250" {...LJ} stroke={C.muted} strokeWidth={11} />{[190, 420, 650, 880].map((x, i) => <Cvl key={x} x={x} y={490} s={0.64} k={li(c.t_paranapiacab - 0.3 + i * 0.15) > 0.5 ? A.hex : C.text} />)}<path d="M90 494 H965" {...LJ} stroke={C.text} strokeWidth={11} /><path d="M90 724 H965" {...LJ} stroke={li(c.t_ferrovia) > 0.5 ? A.hex : C.text} strokeWidth={14} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${120 + i * 74} 726 V752`} {...LJ} stroke={C.muted} strokeWidth={11} />)}<Loc x={270 + 480 * trem} y={718} s={0.98} k={li(c.t_ferrovia) > 0.5 ? A.hex : C.text} t={t} /></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Cvl x={730} y={634} s={1.42} k={dev > 0.6 ? C.muted : C.text} /><path d="M100 640 H960" {...LJ} stroke={C.text} strokeWidth={13} /><Gt x={270} y={632} s={3.1} cor={li(c.p_ferroviario) > 0.5 ? A.hex : C.text} q /><g opacity={0.3 + 0.7 * li(c.p_chave)}><Chv x={480 + 250 * dev} y={330 + 130 * dev} s={0.86} k={li(c.p_chave) > 0.5 ? C.warn : C.text} /></g><Tt x={540} y={755} s={60} cor={C.warn} o={li(c.p_chave + 0.9)}>devolva a chave</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Cha x={530} y={400} f={li(c.v_caseiro) > 0.5 ? A.hex : C.text} g={li(c.v_fundo)} vd={li(c.v_fundo + 0.9)} /><Tt x={400} y={755} s={58} cor={C.text}>a chácara</Tt><Tt x={780} y={362} s={46} cor={li(c.v_caseiro) > 0.5 ? A.hex : C.text}>caseiro</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={60} cor={C.text}>e quem</Tt><Tt x={540} y={730} s={60} cor={C.text}>mora lá?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, vil - 0.12, 0.2))} size={58}>CASA <G>E EMPREGO</G></TituloFolha>
      <TituloFolha p={prog(t, vil + 0.13, 0.3) * (1 - prog(t, chv - 0.12, 0.2))} size={58}>PARANAPIACABA, <G>SÃO PAULO</G></TituloFolha>
      <TituloFolha p={prog(t, chv + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>NA <G>APOSENTADORIA</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.05, 0.2))} size={58}>AINDA <G>ACONTECE</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · antes da placa ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") - 0.1, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const duo = c.a_combinacao - 0.75, not = c.a_noticia - 1.45, vis = c.a_visita - 1.6, anu = c.a_anuncio - 0.6, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, duo), q2 = w(duo, not), q3 = w(not, vis), q4 = w(vis, anu), q5 = w(anu, des), q6 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_quatro, s: 1.0, e: ease.inOut }, { t: c.a_mora, s: 1.02, e: ease.inOut }, { t: c.a_registrado, s: 1.0, e: ease.inOut }, { t: c.a_sai, s: 1.02, e: ease.inOut }, { t: c.a_data, s: 1.0, e: ease.inOut }, { t: c.a_combinacao, s: 1.02, e: ease.inOut }, { t: c.a_prazo, s: 1.0, e: ease.inOut }, { t: c.a_noticia, s: 1.02, e: ease.inOut }, { t: c.a_visita, s: 1.0, e: ease.inOut }, { t: c.a_anuncio, s: 1.02, e: ease.inOut }, { t: c.d_venda, s: 1.0, e: ease.inOut }, { t: c.d_mudanca, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}>{([["quem mora aqui?", c.a_mora], ["está registrado?", c.a_registrado], ["fica ou sai?", c.a_sai], ["em que data?", c.a_data]] as [string, number][]).map(([a, k], i) => { const on = li(k) > 0.5, z = on ? A.hex : C.text; return <g key={a} transform={`translate(110 ${84 + i * 176})`} opacity={0.42 + 0.58 * li(k)}><rect width={850} height={150} rx={24} {...LJ} stroke={z} strokeWidth={14} fill={ESC} /><circle cx={104} cy={75} r={46} {...LJ} stroke={z} strokeWidth={11} /><Tt x={104} y={96} s={60} cor={z}>{String(i + 1)}</Tt><Tt x={500} y={98} s={66} cor={z}>{a}</Tt></g>; })}</g> : null}
          {q2 > 0.01 ? <g opacity={q2}><path d="M530 90 V740" {...LJ} stroke={C.muted} strokeWidth={9} /><Tt x={300} y={150} s={80} cor={li(c.a_combinacao) > 0.5 ? A.hex : C.text}>fica</Tt><Gt x={200} y={560} s={2.8} cor={li(c.a_combinacao) > 0.5 ? A.hex : C.text} /><Gt x={400} y={560} s={2.8} cor={C.text} /><path d="M262 420 H338" {...LJ} stroke={A.hex} strokeWidth={20} opacity={li(c.a_combinacao)} /><Tt x={300} y={655} s={50} cor={C.text}>combinação</Tt><Tt x={300} y={720} s={50} cor={A.hex} o={0.3 + 0.7 * li(c.a_combinacao)}>nova</Tt><g opacity={0.35 + 0.65 * li(c.a_prazo)}><Tt x={760} y={150} s={80} cor={li(c.a_prazo) > 0.5 ? C.warn : C.text}>sai</Tt><rect x={640} y={200} width={240} height={360} rx={18} {...LJ} stroke={li(c.a_prazo) > 0.5 ? A.hex : C.text} strokeWidth={14} fill={ESC} /><Tt x={760} y={290} s={58} cor={li(c.a_prazo) > 0.5 ? A.hex : C.text}>prazo</Tt><path d="M684 340 H836 M684 392 H836 M684 444 H780" {...LJ} stroke={C.muted} strokeWidth={13} /><path d="M690 516 q24 -44 44 -6 t44 -4 t50 -8" {...LJ} stroke={C.text} strokeWidth={10} opacity={li(c.a_prazo + 0.6)} /><Tt x={760} y={655} s={50} cor={C.text}>advogado</Tt><Tt x={760} y={720} s={50} cor={A.hex} o={0.3 + 0.7 * li(c.a_prazo + 1.4)}>confere</Tt></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Gt x={270} y={740} s={3.0} cor={li(c.a_noticia) > 0.5 ? A.hex : C.text} /><Gt x={790} y={740} s={3.0} cor={C.text} /><Fal x={530} y={230} w={820} h={250} k={li(c.a_noticia) > 0.5 ? A.hex : C.text}><Tt x={0} y={-14} s={70} cor={C.text}>vou vender,</Tt><Tt x={0} y={74} s={70} cor={li(c.a_noticia) > 0.5 ? A.hex : C.text}>quero te contar</Tt></Fal><Tt x={270} y={782} s={42} cor={A.hex}>dono</Tt><Tt x={790} y={782} s={42} cor={C.text}>caseiro</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><path d="M90 700 H965" {...LJ} stroke={C.text} strokeWidth={13} /><Cvl x={290} y={694} s={1.24} k={C.text} /><Gt x={530} y={694} s={2.7} cor={li(c.a_visita) > 0.5 ? C.warn : C.text} />{[745, 860].map((x, i) => <g key={x} opacity={0.35 + 0.65 * li(c.a_visita - 0.4 + i * 0.2)}><Gt x={x} y={694} s={2.5} cor={C.text} /></g>)}<g opacity={li(c.a_visita)}><Fal x={620} y={230} w={300} h={210} k={C.warn} l={-1}><Tt x={0} y={52} s={150} cor={C.warn}>?</Tt></Fal></g></g> : null}
          {q5 > 0.01 ? <g opacity={q5}>{([["casa de caseiro", true, c.a_anuncio + 1.0], ["com caseiro", false, c.a_anuncio + 1.9]] as [string, boolean, number][]).map(([a, ok, k], i) => { const on = li(k) > 0.5, z = on ? (ok ? A.hex : C.warn) : C.text; return <g key={a} transform={`translate(110 ${130 + i * 320})`} opacity={0.45 + 0.55 * li(k)}><rect width={850} height={260} rx={28} {...LJ} stroke={z} strokeWidth={15} fill={ESC} /><Tt x={350} y={84} s={42} cor={C.muted}>anúncio</Tt><Tt x={360} y={180} s={74} cor={z}>{a}</Tt><g {...LJ} stroke={z} strokeWidth={22} opacity={0.25 + 0.75 * li(k)}>{ok ? <path d="M706 132 l36 40 l64 -84" /> : <path d="M712 86 l88 88 M800 86 l-88 88" />}</g></g>; })}</g> : null}
          {q6 > 0.01 ? <g opacity={q6}><path d="M530 90 V740" {...LJ} stroke={C.muted} strokeWidth={9} /><g opacity={1 - 0.45 * li(c.d_mudanca)}><path d="M150 300 H380 L452 380 L380 460 H150 Z" {...LJ} stroke={li(c.d_venda) > 0.5 ? A.hex : C.text} strokeWidth={15} fill={ESC} /><circle cx={390} cy={380} r={12} fill={C.text} /><Tt x={272} y={402} s={62} cor={li(c.d_venda) > 0.5 ? A.hex : C.text}>venda</Tt><Tt x={300} y={680} s={58} cor={C.text}>para o dono</Tt></g><g opacity={0.4 + 0.6 * li(c.d_mudanca)}><Cvl x={700} y={560} s={0.94} k={li(c.d_mudanca) > 0.5 ? C.warn : C.text} />{[[870, 560], [870, 456], [880, 352]].map(([a, b], i) => <g key={b} opacity={0.3 + 0.7 * li(c.d_mudanca - 0.7 + i * 0.3)}><Cxm x={a} y={b} k={li(c.d_mudanca) > 0.5 ? C.warn : C.text} /></g>)}<Tt x={760} y={680} s={58} cor={li(c.d_mudanca) > 0.5 ? C.warn : C.text}>mudança</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, duo - 0.12, 0.2))} size={58}>ANTES <G>DA PLACA</G></TituloFolha>
      <TituloFolha p={prog(t, duo + 0.13, 0.3) * (1 - prog(t, not - 0.12, 0.2))} size={58}>FICA <G>OU SAI?</G></TituloFolha>
      <TituloFolha p={prog(t, not + 0.13, 0.3) * (1 - prog(t, vis - 0.12, 0.2))} size={58}>O DONO <G>CONTA PRIMEIRO</G></TituloFolha>
      <TituloFolha p={prog(t, vis + 0.13, 0.3) * (1 - prog(t, anu - 0.12, 0.2))} size={58}>NUNCA <G>PELA VISITA</G></TituloFolha>
      <TituloFolha p={prog(t, anu + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>COMO <G>ANUNCIAR</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>VENDA <G>E MUDANÇA</G></TituloFolha>
    </div>
  );
};
