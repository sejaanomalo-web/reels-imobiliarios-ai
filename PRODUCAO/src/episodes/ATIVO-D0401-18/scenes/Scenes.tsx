import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0401-18 — "A árvore de espaguete" (grade 01/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: televisão com a árvore de fios; colheita e varal ao sol; mesa do programa de notícias; telefone; vaso com fios; pergunta que conta.
 * Folha 2 (mergulho): pergunta da piscina, prédio sem piscina, não rir, onde você viu, prédio vizinho, resposta em duas partes, troca da foto, conferência antes da visita, pergunta × pista.
 * Desenhos ilustrativos, fora de escala.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Árvore com fios (base em 0, ~420 × 520): `n` 0–1 fios à mostra, `k` cor dos fios. */
export const Arf: React.FC<{ x: number; y: number; s?: number; k: string; n?: number }> = ({ x, y, s = 1, k, n = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={C.text} strokeWidth={14}><path d="M0 0 V-330 M0 -190 L-120 -330 M0 -230 L120 -350" /><path d="M-200 -350 Q-230 -440 -140 -456 Q-110 -540 -10 -520 Q90 -550 132 -466 Q222 -450 200 -350 Q100 -316 0 -330 Q-100 -316 -200 -350 Z" fill={ESC} />{Array.from({ length: 9 }, (_, i) => { const px = -176 + i * 44; return <path key={i} d={`M${px} -338 q${i % 2 ? 12 : -12} ${46 * n} 0 ${92 * n} t0 ${(58 + (i % 3) * 26) * n}`} stroke={k} strokeWidth={13} opacity={n > 0.02 ? 1 : 0} />; })}</g>;
/** Televisão antiga (centro em 0, 760 × 560). */
export const Tvv: React.FC<{ x: number; y: number; s?: number; k: string; children?: React.ReactNode }> = ({ x, y, s = 1, k, children }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><path d="M-120 -290 L-190 -380 M120 -290 L190 -380 M-220 290 L-260 350 M220 290 L260 350" /><rect x={-390} y={-290} width={780} height={580} rx={50} fill={ESC} /><rect x={-340} y={-240} width={540} height={480} rx={60} fill={ESC} strokeWidth={12} /><circle cx={290} cy={-140} r={42} /><circle cx={290} cy={-10} r={42} /><path d="M250 110 H330 M250 150 H330 M250 190 H330" strokeWidth={11} />{children}</g>;
/** Pessoa (~44 × 100, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={5}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0 Z" fill={ESC} /></g>;
/** Sol (centro em 0, raio ~90). */
const Sol: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><circle r={46} fill={ESC} />{Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return <path key={i} d={`M${66 * Math.cos(a)} ${66 * Math.sin(a)} L${90 * Math.cos(a)} ${90 * Math.sin(a)}`} />; })}</g>;
/** Prédio com janelas (base em 0): `p` com piscina na frente. */
const Prd: React.FC<{ x: number; y: number; w: number; h: number; k: string; p?: string }> = ({ x, y, w, h, k, p }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={k} strokeWidth={14}><rect x={-w / 2} y={-h} width={w} height={h} fill={ESC} />{Array.from({ length: Math.floor((h - 60) / 90) }, (_, i) => <path key={i} d={`M${-w * 0.26} ${-h + 60 + i * 90} v36 M0 ${-h + 60 + i * 90} v36 M${w * 0.26} ${-h + 60 + i * 90} v36`} strokeWidth={15} />)}{p ? <path d={`M${-w * 0.62} 34 q28 -26 56 0 t56 0 t56 0 t56 0 M${-w * 0.62} 74 q28 -26 56 0 t56 0 t56 0 t56 0`} stroke={p} strokeWidth={14} /> : null}</g>;
/** Balão de fala (canto em 0): `k` contorno. */
const Bla: React.FC<{ x: number; y: number; w: number; h: number; k: string; e?: boolean }> = ({ x, y, w, h, k, e }) => <path transform={`translate(${x} ${y})`} d={`M36 0 H${w - 36} Q${w} 0 ${w} 36 V${h - 36} Q${w} ${h} ${w - 36} ${h} ${e ? `H${w - 120} L${w - 150} ${h + 74} L${w - 220} ${h}` : `H220 L150 ${h + 74} L120 ${h}`} H36 Q0 ${h} 0 ${h - 36} V36 Q0 0 36 0 Z`} {...LJ} stroke={k} strokeWidth={15} fill={ESC} />;

/* ------------------------------------------------ 1 · a colheita ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.75;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const col = seg("colheita") - 0.05, not = c.t_noticias - 2.3, lig = seg("ligou") - 0.05, pla = c.p_plantar - 0.95, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, col), q2 = w(col, not), q3 = w(not, lig), q4 = w(lig, pla), q5 = w(pla, vir), q6 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const vib = Math.sin(t * 44) * 5 * (t % 1.1 < 0.6 ? 1 : 0);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_bbc, s: 1.0, e: ease.inOut }, { t: c.h_arvore, s: 1.02, e: ease.inOut }, { t: c.t_galho, s: 1.0, e: ease.inOut }, { t: c.t_noticias, s: 1.02, e: ease.inOut }, { t: c.p_ligou, s: 1.0, e: ease.inOut }, { t: c.p_plantar, s: 1.02, e: ease.inOut }, { t: c.v_acreditou, s: 1.0, e: ease.inOut }, { t: c.v_contou, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Tvv x={530} y={440} k={on(c.h_bbc)}><g transform="translate(-70 222)"><Arf x={0} y={0} s={0.82} k={on(c.h_arvore)} n={prog(t, c.h_arvore - 0.5, 1.3, ease.out)} /></g></Tvv></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Sol x={870} y={170} s={0.9} k={C.text} /><Arf x={290} y={740} s={1.12} k={on(c.t_galho)} /><Gt x={500} y={738} s={1.9} cor={A.hex} /><Gt x={620} y={738} s={1.4} cor={C.text} /><g opacity={li(c.t_galho + 0.6)} {...LJ} strokeWidth={13}><path d="M700 740 V440 M960 740 V440 M700 460 H960" stroke={C.muted} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${734 + i * 48} 460 q${8 * Math.sin(t * 2 + i)} 90 0 ${170 + (i % 2) * 34}`} stroke={A.hex} />)}</g><path d="M90 744 H970" {...LJ} stroke={C.muted} strokeWidth={13} /></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Tvv x={530} y={440} k={C.text}><g transform="translate(-70 0)"><Gt x={0} y={150} s={3.0} cor={C.text} /><path d="M-230 150 H230 V236 H-230 Z" {...LJ} stroke={on(c.t_noticias)} strokeWidth={14} fill={ESC} /></g></Tvv><Tt x={460} y={656} s={64} cor={on(c.t_noticias)}>notícias</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><g transform={`translate(530 500) rotate(${vib})`} {...LJ} stroke={on(c.p_ligou)} strokeWidth={17}><path d="M-190 200 Q-190 60 -90 20 V-40 H90 V20 Q190 60 190 200 Z" fill={ESC} /><circle cy={110} r={62} /><path d="M-250 -60 Q-250 -150 0 -150 Q250 -150 250 -60 V-20 H140 V-70 Q0 -96 -140 -70 V-20 H-250 Z" fill={ESC} /></g>{[-1, 1].map((d) => <path key={d} d={`M${530 + d * 320} 380 q${d * 50} 60 0 130 M${530 + d * 380} 330 q${d * 80} 110 0 230`} {...LJ} stroke={A.hex} strokeWidth={14} opacity={li(c.p_ligou) * (0.5 + 0.5 * Math.abs(Math.sin(t * 8)))} />)}</g> : null}
            {q5 > 0.01 ? <g opacity={q5}><path d="M390 520 H670 L630 740 H430 Z" {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${450 + i * 40} 516 q${(i - 2) * 26} -90 ${(i - 2) * 30} ${-(170 + (i % 2) * 40) * prog(t, c.p_plantar - 0.6, 0.8, ease.out)}`} {...LJ} stroke={A.hex} strokeWidth={15} />)}<Tt x={800} y={420} s={180} cor={C.warn} o={li(c.p_plantar + 0.2)}>?</Tt></g> : null}
            {q6 > 0.01 ? <g opacity={q6}><Gt x={250} y={730} s={3.4} cor={C.text} /><Bla x={420} y={150} w={530} h={260} k={on(c.v_contou - 0.5)} /><Tt x={685} y={258} s={60} cor={C.text}>como planto</Tt><Tt x={685} y={342} s={60} cor={C.text}>em casa?</Tt><g opacity={li(c.v_contou - 0.5)}><path d="M690 510 V570 m-26 -28 l26 28 l26 -28" {...LJ} stroke={A.hex} strokeWidth={15} /><Tt x={690} y={680} s={76} cor={A.hex}>acreditou</Tt></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={56} cor={C.text}>o que ele</Tt><Tt x={540} y={730} s={56} cor={C.text}>entendeu?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, col - 0.12, 0.2))} size={58}>A TV <G>MOSTROU ISSO</G></TituloFolha>
      <TituloFolha p={prog(t, col + 0.13, 0.3) * (1 - prog(t, not - 0.12, 0.2))} size={58}>A COLHEITA <G>DE MACARRÃO</G></TituloFolha>
      <TituloFolha p={prog(t, not + 0.13, 0.3) * (1 - prog(t, lig - 0.12, 0.2))} size={58}>ERA PROGRAMA <G>SÉRIO</G></TituloFolha>
      <TituloFolha p={prog(t, lig + 0.13, 0.3) * (1 - prog(t, pla - 0.12, 0.2))} size={58}>MUITA GENTE <G>LIGOU</G></TituloFolha>
      <TituloFolha p={prog(t, pla + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>COMO SE <G>PLANTA?</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={58}>A PERGUNTA <G>CONTOU</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a pergunta estranha do cliente ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.35, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const sem = c.a_piscina + 0.6, ria = c.a_ria - 0.6, viu = c.a_viu - 1.15, viz = c.a_vizinho - 1.4, con = c.a_conserte - 0.75, tro = c.a_troque - 1.6, duv = c.a_duvida - 2.9, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, sem), q2 = w(sem, ria), q3 = w(ria, viu), q4 = w(viu, viz), q5 = w(viz, con), q6 = w(con, tro), q7 = w(tro, duv), q8 = w(duv, des), q9 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  const nov = prog(t, c.a_troque - 0.1, 0.6, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_piscina, s: 1.0, e: ease.inOut }, { t: c.a_ria, s: 1.02, e: ease.inOut }, { t: c.a_viu, s: 1.0, e: ease.inOut }, { t: c.a_vizinho, s: 1.02, e: ease.inOut }, { t: c.a_conserte, s: 1.0, e: ease.inOut }, { t: c.a_salao, s: 1.02, e: ease.inOut }, { t: c.a_troque, s: 1.0, e: ease.inOut }, { t: c.a_duvida, s: 1.02, e: ease.inOut }, { t: c.d_bobagem, s: 1.0, e: ease.inOut }, { t: c.d_pista, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Bla x={150} y={150} w={780} h={330} k={al(c.a_piscina)} /><Tt x={540} y={290} s={80} cor={C.text}>em qual andar</Tt><Tt x={540} y={396} s={80} cor={al(c.a_piscina)}>fica a piscina?</Tt><Gt x={250} y={740} s={1.8} cor={C.text} /></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Prd x={330} y={720} w={330} h={560} k={C.text} /><g opacity={li(sem + 0.55)}><path d="M620 440 q35 -32 70 0 t70 0 t70 0 M620 510 q35 -32 70 0 t70 0 t70 0" {...LJ} stroke={C.muted} strokeWidth={16} /><path d="M600 580 L860 370" {...LJ} stroke={C.warn} strokeWidth={24} /><Tt x={730} y={690} s={64} cor={C.warn}>não tem</Tt></g><path d="M90 724 H970" {...LJ} stroke={C.muted} strokeWidth={13} /></g> : null}
          {q3 > 0.01 ? <g opacity={q3}>{["kkkkk", "não."].map((a, i) => <g key={a} opacity={0.35 + 0.65 * li(c.a_ria + i * 0.7)}><Bla x={120 + i * 430} y={200} w={390} h={240} k={C.muted} e={i > 0} /><Tt x={315 + i * 430} y={350} s={92} cor={C.text}>{a}</Tt><path d={`M${215 + i * 430} 570 l200 150 m0 -150 l-200 150`} {...LJ} stroke={C.warn} strokeWidth={24} opacity={li(c.a_ria + i * 0.7)} /></g>)}</g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Bla x={150} y={150} w={780} h={330} k={on(c.a_viu)} e /><Tt x={540} y={290} s={92} cor={C.text}>onde você</Tt><Tt x={540} y={400} s={92} cor={on(c.a_viu)}>viu isso?</Tt><Gt x={830} y={740} s={1.8} cor={A.hex} /></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><Prd x={280} y={640} w={250} h={420} k={C.muted} /><Prd x={740} y={640} w={270} h={480} k={C.text} p={li(c.a_vizinho) > 0.5 ? C.warn : C.muted} /><path d="M530 190 V120 H620 M860 120 H950 V190 M950 660 V730 H860 M620 730 H530 V660" {...LJ} stroke={al(c.a_vizinho)} strokeWidth={20} opacity={li(c.a_vizinho)} /><Tt x={280} y={736} s={58} cor={C.muted}>o seu</Tt></g> : null}
          {q6 > 0.01 ? <g opacity={q6}>{[["piscina", "prédio ao lado"], ["aqui", "salão de festas"]].map(([a, b], i) => { const k = i ? c.a_salao - 0.6 : c.a_conserte + 1.2; return <g key={a} transform={`translate(0 ${130 + i * 320})`} opacity={0.35 + 0.65 * li(k)}><rect x={130} y={0} width={800} height={270} rx={26} {...LJ} stroke={i ? on(k) : C.text} strokeWidth={15} fill={ESC} /><Tt x={530} y={104} s={66} cor={C.muted}>{a}</Tt><Tt x={530} y={204} s={84} cor={i ? on(k) : C.text}>{b}</Tt></g>; })}</g> : null}
          {q7 > 0.01 ? <g opacity={q7}><rect x={190} y={110} width={680} height={620} rx={20} {...LJ} stroke={C.text} strokeWidth={16} fill={ESC} /><Tt x={530} y={210} s={72} cor={C.text}>anúncio</Tt><clipPath id="d0401foto"><rect x={250} y={250} width={560} height={320} /></clipPath><g clipPath="url(#d0401foto)"><g transform={`translate(${-600 * nov} 0)`}><Prd x={530} y={500} w={210} h={230} k={C.muted} p={C.warn} /></g><g transform={`translate(${600 * (1 - nov)} 0)`}><Prd x={530} y={566} w={260} h={290} k={A.hex} /></g></g><rect x={250} y={250} width={560} height={320} {...LJ} stroke={nov > 0.5 ? A.hex : C.warn} strokeWidth={16} /><path d="M260 630 H800 M260 680 H620" {...LJ} stroke={C.muted} strokeWidth={14} /></g> : null}
          {q8 > 0.01 ? <g opacity={q8}><rect x={110} y={210} width={330} height={360} rx={24} {...LJ} stroke={C.text} strokeWidth={16} fill={ESC} /><path d="M110 310 H440 M190 170 V250 M360 170 V250" {...LJ} stroke={C.text} strokeWidth={16} /><Tt x={275} y={470} s={76} cor={C.text}>visita</Tt><g opacity={0.35 + 0.65 * li(c.a_duvida - 0.7)}><Bla x={500} y={210} w={450} h={300} k={on(c.a_duvida)} /><Tt x={725} y={335} s={62} cor={C.text}>mais alguma</Tt><Tt x={725} y={430} s={76} cor={on(c.a_duvida)}>dúvida?</Tt></g><Tt x={275} y={700} s={62} cor={A.hex} o={li(c.a_duvida - 1.5)}>antes dela</Tt></g> : null}
          {q9 > 0.01 ? <g opacity={q9}>{["bobagem", "pista"].map((a, i) => { const k = i ? c.d_pista : c.d_bobagem - 0.5; return <g key={a} transform={`translate(${290 + i * 480} 0)`} opacity={0.4 + 0.6 * li(k)}><rect x={-210} y={120} width={420} height={480} rx={20} {...LJ} stroke={i ? on(k) : C.muted} strokeWidth={16} fill={ESC} />{i ? <g {...LJ} stroke={on(k)} strokeWidth={20}><circle cx={-20} cy={330} r={110} /><path d="M62 412 L140 500" strokeWidth={30} /></g> : null}<Tt x={i ? -20 : 0} y={i ? 386 : 430} s={i ? 150 : 240} cor={i ? on(k) : C.muted}>?</Tt>{i ? null : <path d="M-130 500 L130 220" {...LJ} stroke={C.warn} strokeWidth={24} opacity={li(k)} />}<Tt x={0} y={710} s={76} cor={i ? on(k) : C.muted}>{a}</Tt></g>; })}</g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, sem - 0.12, 0.2))} size={58}>ELE PERGUNTA <G>ASSIM</G></TituloFolha>
      <TituloFolha p={prog(t, sem + 0.13, 0.3) * (1 - prog(t, ria - 0.12, 0.2))} size={58}>SÓ QUE <G>NÃO TEM</G></TituloFolha>
      <TituloFolha p={prog(t, ria + 0.13, 0.3) * (1 - prog(t, viu - 0.12, 0.2))} size={58}>NEM RIA, <G>NEM CORTE</G></TituloFolha>
      <TituloFolha p={prog(t, viu + 0.13, 0.3) * (1 - prog(t, viz - 0.12, 0.2))} size={58}>PERGUNTE <G>DE VOLTA</G></TituloFolha>
      <TituloFolha p={prog(t, viz + 0.13, 0.3) * (1 - prog(t, con - 0.12, 0.2))} size={58}>ERA O <G>PRÉDIO VIZINHO</G></TituloFolha>
      <TituloFolha p={prog(t, con + 0.13, 0.3) * (1 - prog(t, tro - 0.12, 0.2))} size={58}>CONSERTE <G>EM DUAS FRASES</G></TituloFolha>
      <TituloFolha p={prog(t, tro + 0.13, 0.3) * (1 - prog(t, duv - 0.12, 0.2))} size={58}>TROQUE <G>A FOTO</G></TituloFolha>
      <TituloFolha p={prog(t, duv + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>CONFIRA <G>ANTES DA VISITA</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>PERGUNTA <G>É PISTA</G></TituloFolha>
    </div>
  );
};
