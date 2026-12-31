import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0329-18 — "A casa no lote errado" (grade 29/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: quadra vista de cima, lote vazio que ganha uma casa; postes contados e casa um lote ao lado; valor, ordem do juiz e acordo; casa certa e chão de outra pessoa.
 * Folha 2 (mergulho): lotes iguais e placa que anda, poste riscado, número na folha, quatro marcos, topógrafo, frente medida, contagem desde a esquina, comprador e construtor, parede × lote.
 * Desenhos ilustrativos, fora de escala; a quadra não reproduz o bairro real.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Fileira de lotes vistos de cima: canto em 0, `n` lotes de 160 × h. `q` lote destacado, `kq` cor dele; `num` numera. */
export const Lts: React.FC<{ x: number; y: number; n?: number; h?: number; q?: number; kq?: string; num?: number; children?: React.ReactNode }> = ({ x, y, n = 5, h = 260, q = -1, kq = C.text, num = 0, children }) => <g transform={`translate(${x} ${y})`}><g {...LJ} strokeWidth={13} stroke={C.muted}>{Array.from({ length: n }, (_, i) => <rect key={i} x={i * 160} width={160} height={h} fill={ESC} />)}</g>{q >= 0 ? <rect x={q * 160} width={160} height={h} {...LJ} stroke={kq} strokeWidth={17} fill={kq === A.hex ? aa(0.14) : ESC} /> : null}{Array.from({ length: num }, (_, i) => <Tt key={i} x={i * 160 + 80} y={h - 34} s={62} cor={i === q ? kq : C.text}>{String(i + 1)}</Tt>)}{children}</g>;
/** Casa vista de cima (centro em 0, ~110 × 120): telhado em quatro águas. */
export const Tlh: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={12}><rect x={-52} y={-62} width={104} height={124} rx={4} fill={ESC} /><path d="M-52 -62 L0 -22 L52 -62 M-52 62 L0 22 L52 62 M0 -22 V22" strokeWidth={9} /></g>;
/** Rua com faixa tracejada (canto esquerdo em 0). */
const Rua: React.FC<{ y: number }> = ({ y }) => <g {...LJ} stroke={C.muted}><path d={`M90 ${y} H970 M90 ${y + 96} H970`} strokeWidth={12} /><path d={`M110 ${y + 48} H960`} strokeWidth={9} strokeDasharray="46 34" /></g>;
/** Poste de luz (base em 0, ~210 de altura). */
const Pte: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><path d="M0 0 V-210 M-46 -178 H46 M-46 -178 V-196 M46 -178 V-196" /></g>;
/** Pessoa (~44 × 100, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={ESC} /></g>;
/** Casa de frente (base em 0, 240 × 230). */
const Css: React.FC<{ x: number; y: number; s?: number; k: string; d?: boolean }> = ({ x, y, s = 1, k, d }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={13} strokeDasharray={d ? "26 20" : undefined}><path d="M-104 0 V-130 H104 V0 M-132 -124 L0 -232 L132 -124" fill={d ? "none" : ESC} /><path d="M-24 0 V-76 H24 V0" strokeWidth={10} /></g>;
/** Martelo do juiz (centro em 0). */
const Mrt: React.FC<{ x: number; y: number; s?: number; k: string; r?: number }> = ({ x, y, s = 1, k, r = -24 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><path d="M-14 40 H14 V210 H-14 Z" fill={ESC} /><rect x={-104} y={-60} width={208} height={104} rx={18} fill={ESC} /><path d="M-60 -60 V44 M60 -60 V44" strokeWidth={10} /></g>;
/** Marco de canto: estaca com cabeça (centro no canto). */
const Mco: React.FC<{ x: number; y: number; k: string }> = ({ x, y, k }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={k} strokeWidth={14}><circle r={34} fill={ESC} /><path d="M-15 0 H15 M0 -15 V15" strokeWidth={10} /></g>;
/** Aparelho no tripé (base em 0, ~250 de altura). */
const Tpe: React.FC<{ x: number; y: number; k: string }> = ({ x, y, k }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={k} strokeWidth={14}><path d="M0 -170 L-82 0 M0 -170 L82 0 M0 -170 V-10" /><rect x={-54} y={-250} width={108} height={78} rx={14} fill={ESC} /><circle cx={66} cy={-212} r={18} fill={ESC} /></g>;

/* ------------------------------------------------ 1 · a quadra e a casa ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.7;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const pos = seg("postes") - 0.05, jui = seg("juiz") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, pos), q2 = w(pos, jui), q3 = w(jui, vir), q4 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const cai = prog(t, c.h_casa - 0.45, 0.4, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_terreno, s: 1.0, e: ease.inOut }, { t: c.h_casa, s: 1.02, e: ease.inOut }, { t: c.t_errou, s: 1.0, e: ease.inOut }, { t: c.t_postes, s: 1.02, e: ease.inOut }, { t: c.p_dolares, s: 1.0, e: ease.inOut }, { t: c.p_demolir, s: 1.02, e: ease.inOut }, { t: c.p_acordo, s: 1.0, e: ease.inOut }, { t: c.v_certa, s: 1.02, e: ease.inOut }, { t: c.v_chao, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Lts x={130} y={180} h={320} q={2} kq={cai > 0.5 ? C.warn : A.hex}>{[0, 1, 3, 4].map((i) => <Tlh key={i} x={i * 160 + 80} y={150} s={0.9} k={C.muted} />)}{cai > 0.02 ? <Tlh x={400} y={150} s={1.6 - 0.62 * cai} k={C.warn} /> : null}</Lts><Rua y={540} /><Tt x={530} y={130} s={62} cor={cai > 0.5 ? C.warn : A.hex}>{cai > 0.5 ? "de quem?" : "vazio"}</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Lts x={130} y={120} h={260} q={2} kq={al(c.t_errou)}><Tlh x={400} y={130} s={0.92} k={al(c.t_errou)} /><g opacity={li(c.t_errou)}><path d="M416 236 Q480 296 552 236 m-34 -6 l34 6 l-10 34" transform="translate(0 -6)" {...LJ} stroke={A.hex} strokeWidth={13} /><rect x={500} y={40} width={120} height={150} rx={6} {...LJ} stroke={A.hex} strokeWidth={13} strokeDasharray="22 16" /></g></Lts><path d="M90 680 H970" {...LJ} stroke={C.muted} strokeWidth={13} />{[0, 1, 2, 3, 4].map((i) => { const z = c.t_postes - 0.5 + i * 0.16; return <g key={i} opacity={0.4 + 0.6 * li(z)}><Pte x={210 + i * 160} y={680} s={0.98} k={al(z)} /><Tt x={210 + i * 160} y={764} s={58} cor={al(z)}>{String(i + 1)}</Tt></g>; })}</g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Css x={310} y={560} s={1.35} k={li(c.p_demolir) > 0.5 ? C.warn : C.text} /><g opacity={li(c.p_demolir)}><path d="M130 580 L490 250" {...LJ} stroke={C.warn} strokeWidth={24} /></g><Tt x={310} y={680} s={58} cor={on(c.p_dolares)}>US$ 500 mil</Tt><g opacity={(0.25 + 0.75 * li(c.p_demolir)) * (1 - li(c.p_acordo))}><Mrt x={740} y={300} s={1.15} r={-24 + 30 * Math.max(0, Math.sin((t - c.p_demolir) * 9)) * (1 - prog(t, c.p_demolir + 0.6, 0.2))} k={al(c.p_demolir)} /><path d="M620 600 H860" {...LJ} stroke={al(c.p_demolir)} strokeWidth={22} /></g><g opacity={li(c.p_acordo)}><rect x={590} y={210} width={340} height={400} rx={14} {...LJ} stroke={A.hex} strokeWidth={14} fill={ESC} /><Tt x={760} y={310} s={68} cor={A.hex}>acordo</Tt><path d="M640 380 H880 M640 440 H880" {...LJ} stroke={C.muted} strokeWidth={11} /><path d="M650 550 q26 -56 50 -10 t50 -8 t50 -6 t60 -10" {...LJ} stroke={A.hex} strokeWidth={12} /></g></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Css x={530} y={450} s={1.4} k={on(c.v_certa)} /><rect x={210} y={466} width={640} height={130} rx={10} {...LJ} stroke={al(c.v_chao)} strokeWidth={16} fill={ESC} /><Tt x={530} y={552} s={62} cor={al(c.v_chao)}>de outra pessoa</Tt><g opacity={li(c.v_certa)} {...LJ} stroke={A.hex} strokeWidth={18}><path d="M770 220 l34 36 l72 -90" /></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>ache</Tt><Tt x={540} y={730} s={58} cor={C.text}>o lote</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, pos - 0.12, 0.2))} size={58}>UM LOTE <G>NO HAVAÍ</G></TituloFolha>
      <TituloFolha p={prog(t, pos + 0.13, 0.3) * (1 - prog(t, jui - 0.12, 0.2))} size={58}>CONTOU <G>PELOS POSTES</G></TituloFolha>
      <TituloFolha p={prog(t, jui + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>FOI PARAR <G>NO JUIZ</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.05, 0.2))} size={58}>CASA CERTA, <G>CHÃO ERRADO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · como achar o lote ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.3, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const pst = c.a_poste - 1.6, num = c.a_numero - 0.35, mco = c.a_marcos - 1.3, top = c.a_topografo - 1.35, fre = c.a_frente - 0.75, pla = c.a_planta - 1.7, con = c.a_construtor - 2.6, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, pst), q2 = w(pst, num), q3 = w(num, mco), q4 = w(mco, top), q5 = w(top, fre), q6 = w(fre, pla), q7 = w(pla, con), q8 = w(con, des), q9 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const anda = prog(t, c.a_igual + 1.3, 0.7, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_igual, s: 1.0, e: ease.inOut }, { t: c.a_poste, s: 1.02, e: ease.inOut }, { t: c.a_numero, s: 1.0, e: ease.inOut }, { t: c.a_marcos, s: 1.02, e: ease.inOut }, { t: c.a_topografo, s: 1.0, e: ease.inOut }, { t: c.a_frente, s: 1.02, e: ease.inOut }, { t: c.a_planta, s: 1.0, e: ease.inOut }, { t: c.a_construtor, s: 1.02, e: ease.inOut }, { t: c.d_parede, s: 1.0, e: ease.inOut }, { t: c.d_lote, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Lts x={130} y={330} h={280} /><g transform={`translate(${290 + 320 * anda} 330)`} {...LJ} stroke={anda > 0.05 ? C.warn : on(c.a_igual)} strokeWidth={14}><path d="M0 70 V-70" /><rect x={-110} y={-190} width={220} height={120} rx={14} fill={ESC} /></g><Tt x={290 + 320 * anda} y={221} s={54} cor={anda > 0.05 ? C.warn : on(c.a_igual)}>vende</Tt>{[0, 1, 2, 3, 4].map((i) => <Tt key={i} x={210 + i * 160} y={540} s={92} cor={on(c.a_igual)}>?</Tt>)}</g> : null}
          {q2 > 0.01 ? <g opacity={q2}><path d="M90 600 H970" {...LJ} stroke={C.muted} strokeWidth={14} />{[0, 1, 2].map((i) => <Pte key={i} x={270 + i * 260} y={600} s={1.7} k={al(c.a_poste)} />)}<path d="M160 640 L900 210" {...LJ} stroke={C.warn} strokeWidth={24} opacity={li(c.a_poste)} /></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><rect x={250} y={110} width={560} height={640} rx={14} {...LJ} stroke={C.text} strokeWidth={15} fill={ESC} /><Tt x={530} y={210} s={62} cor={C.text}>matrícula</Tt><path d="M310 260 H750" {...LJ} stroke={C.muted} strokeWidth={11} />{["lote 12", "quadra B"].map((a, i) => <g key={a} opacity={0.4 + 0.6 * li(c.a_numero + i * 0.7)}><rect x={300} y={320 + i * 190} width={460} height={150} rx={20} {...LJ} stroke={on(c.a_numero + i * 0.7)} strokeWidth={14} fill={ESC} /><Tt x={530} y={420 + i * 190} s={82} cor={on(c.a_numero + i * 0.7)}>{a}</Tt></g>)}</g> : null}
          {q4 > 0.01 ? <g opacity={q4}><rect x={270} y={190} width={520} height={440} {...LJ} stroke={C.text} strokeWidth={14} strokeDasharray="34 24" fill={ESC} />{[[270, 190], [790, 190], [790, 630], [270, 630]].map(([x, y], i) => <Mco key={i} x={x} y={y} k={on(c.a_marcos - 0.2 + i * 0.22)} />)}<Tt x={530} y={438} s={78} cor={on(c.a_marcos + 0.5)}>4 marcos</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M90 640 H970" {...LJ} stroke={C.muted} strokeWidth={14} /><Tpe x={330} y={632} k={on(c.a_topografo)} /><Gt x={190} y={632} s={2.3} cor={on(c.a_topografo)} /><path d={`M410 420 H${410 + 400 * prog(t, c.a_topografo - 0.1, 0.7)}`} {...LJ} stroke={A.hex} strokeWidth={12} strokeDasharray="30 20" /><g {...LJ} stroke={C.text} strokeWidth={14}><path d="M850 632 V330" /><path d="M850 340 H930 L900 380 L930 420 H850" fill={ESC} /></g></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><rect x={150} y={160} width={380} height={380} {...LJ} stroke={C.text} strokeWidth={14} fill={ESC} /><path d={`M150 620 H${150 + 380 * prog(t, c.a_frente - 0.4, 0.6)} M150 590 V650 M530 590 V650`} {...LJ} stroke={on(c.a_frente)} strokeWidth={13} /><Tt x={340} y={730} s={66} cor={on(c.a_frente)}>10 m</Tt><g opacity={0.35 + 0.65 * li(c.a_frente + 0.9)}><rect x={620} y={160} width={320} height={420} rx={14} {...LJ} stroke={on(c.a_frente + 0.9)} strokeWidth={14} fill={ESC} /><path d="M670 250 H890 M670 310 H890" {...LJ} stroke={C.muted} strokeWidth={11} /><Tt x={780} y={440} s={72} cor={on(c.a_frente + 0.9)}>10 m</Tt></g></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><Lts x={130} y={200} h={300} q={3} kq={on(c.a_planta)} num={Math.min(4, Math.floor(4.9 * prog(t, c.a_planta - 1.3, 1.5, ease.linear)))} /><Rua y={540} /><path d="M112 180 V690" {...LJ} stroke={A.hex} strokeWidth={20} /><Tt x={250} y={145} s={58} cor={A.hex}>esquina</Tt></g> : null}
          {q8 > 0.01 ? <g opacity={q8}><path d="M90 640 H970" {...LJ} stroke={C.muted} strokeWidth={14} /><rect x={330} y={260} width={420} height={376} {...LJ} stroke={on(c.a_construtor)} strokeWidth={14} strokeDasharray="34 24" fill={ESC} />{[[330, 260], [750, 260]].map(([x, y], i) => <Mco key={i} x={x} y={y} k={on(c.a_construtor)} />)}<Tt x={540} y={460} s={70} cor={on(c.a_construtor)}>confere?</Tt><Gt x={200} y={632} s={2.5} cor={C.text} /><Gt x={880} y={632} s={2.5} cor={on(c.a_construtor)} /><path d="M844 400 Q844 356 880 356 Q916 356 916 400 M828 402 H932" {...LJ} stroke={on(c.a_construtor)} strokeWidth={12} /></g> : null}
          {q9 > 0.01 ? <g opacity={q9}><g opacity={0.45 + 0.55 * li(c.d_parede)}><rect x={130} y={260} width={320} height={300} {...LJ} stroke={on(c.d_parede)} strokeWidth={14} fill={ESC} /><path d="M130 360 H450 M130 460 H450 M240 260 V360 M350 260 V360 M190 360 V460 M300 360 V460 M400 360 V460 M240 460 V560 M350 460 V560" {...LJ} stroke={on(c.d_parede)} strokeWidth={9} /><Tt x={290} y={680} s={62} cor={on(c.d_parede)}>parede</Tt></g><g opacity={0.45 + 0.55 * li(c.d_lote)}><Css x={760} y={500} s={1.1} k={al(c.d_lote)} /><rect x={580} y={510} width={360} height={56} rx={8} {...LJ} stroke={al(c.d_lote)} strokeWidth={14} fill={ESC} /><Tt x={760} y={680} s={62} cor={al(c.d_lote)}>lote</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, pst - 0.12, 0.2))} size={58}>QUAL <G>É O SEU?</G></TituloFolha>
      <TituloFolha p={prog(t, pst + 0.13, 0.3) * (1 - prog(t, num - 0.12, 0.2))} size={58}>NÃO CONTE <G>PELO POSTE</G></TituloFolha>
      <TituloFolha p={prog(t, num + 0.13, 0.3) * (1 - prog(t, mco - 0.12, 0.2))} size={58}>ACHE <G>O NÚMERO</G></TituloFolha>
      <TituloFolha p={prog(t, mco + 0.13, 0.3) * (1 - prog(t, top - 0.12, 0.2))} size={58}>NOS <G>QUATRO CANTOS</G></TituloFolha>
      <TituloFolha p={prog(t, top + 0.13, 0.3) * (1 - prog(t, fre - 0.12, 0.2))} size={58}>CHAME <G>O TOPÓGRAFO</G></TituloFolha>
      <TituloFolha p={prog(t, fre + 0.13, 0.3) * (1 - prog(t, pla - 0.12, 0.2))} size={58}>MEÇA <G>A FRENTE</G></TituloFolha>
      <TituloFolha p={prog(t, pla + 0.13, 0.3) * (1 - prog(t, con - 0.12, 0.2))} size={58}>CONTE <G>NA PLANTA</G></TituloFolha>
      <TituloFolha p={prog(t, con + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>REPITA <G>ANTES DA OBRA</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>ERRAR <G>O LOTE</G></TituloFolha>
    </div>
  );
};
