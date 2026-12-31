import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0415-18 — "A janela que dava para a sala" (grade 15/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: planta com janela na parede de dentro; 1867 e o quarto do meio; buraco barato; ar que não chega; 1879 e o ar de fora; ter × abrir para a rua.
 * Folha 2 (mergulho): abrir cada uma; quatro destinos; luz apagada; não é quarto; escritório; prefeitura; casa que respira.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Janela em planta, deitada na parede (centro em 0, 180): `v` vertical. */
const Jp: React.FC<{ x: number; y: number; k: string; v?: boolean; w?: number }> = ({ x, y, k, v, w = 180 }) => <g transform={`translate(${x} ${y}) rotate(${v ? 90 : 0})`} {...LJ} stroke={k} strokeWidth={11}><rect x={-w / 2} y={-19} width={w} height={38} fill={ESC} /><path d={`M${-w / 2} 0 H${w / 2}`} strokeWidth={8} /></g>;
/** Ar: três ondas para a direita (início em 0): `p` avanço 0–1. */
const Vt: React.FC<{ x: number; y: number; k: string; p: number; r?: number }> = ({ x, y, k, p, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r})`} {...LJ} stroke={k} strokeWidth={13} strokeDasharray="240" strokeDashoffset={240 * (1 - p)}>{[-44, 0, 44].map((q) => <path key={q} d={`M0 ${q} q36 -30 72 0 t72 0 m-22 -22 l24 22 l-24 22`} />)}</g>;
/** Planta de dois cômodos com janela na parede de dentro: `a` janela 0–1, `b` sala 0–1. */
export const Jan: React.FC<{ a: number; b: number }> = ({ a, b }) => <g><g {...LJ} stroke={C.text} strokeWidth={19}><path d="M130 230 H950 V740 H130 Z M540 230 V740" /></g><Jp x={950} y={485} k={C.text} v w={240} /><rect x={560} y={250} width={370} height={470} fill={aa(0.16 * b)} /><Tt x={335} y={650} s={66} cor={C.text}>quarto</Tt><Tt x={735} y={650} s={66} cor={b > 0.5 ? A.hex : C.text}>sala</Tt><g opacity={0.15 + 0.85 * a}><Jp x={540} y={430} k={A.hex} v w={220} /></g><Tt x={335} y={450} s={130} cor={a > 0.5 ? C.warn : C.muted}>?</Tt></g>;
/** Janela de frente (centro em 0, 260 × 300). */
const Jf: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><rect x={-130} y={-150} width={260} height={300} rx={8} fill={ESC} /><path d="M0 -150 V150 M-130 0 H130" strokeWidth={10} /><path d="M-154 150 H154" /></g>;
/** Pessoa (base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><circle cy={-226} r={42} fill={ESC} /><path d="M-70 0 V-96 Q-70 -156 0 -156 Q70 -156 70 -96 V0 Z" fill={ESC} /></g>;
/** Balão (centro em 0, `w` × 110). */
const Bla: React.FC<{ x: number; y: number; w: number; k: string; b: number }> = ({ x, y, w, k, b }) => <path transform={`translate(${x} ${y})`} d={`M${-w / 2} -55 H${w / 2} V55 H${b + 30} L${b} 104 L${b - 16} 55 H${-w / 2} Z`} {...LJ} stroke={k} strokeWidth={13} fill={ESC} />;

/* ------------------------------------------------ 1 · a lei da janela ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.75;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const pre = seg("predios") - 0.05, bur = seg("buraco") - 0.05, arr = c.p_ar - 1.35, doz = c.p_doze + 0.25, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q0 = w(-0.5, pre), q1 = w(pre, bur), q2 = w(bur, arr), q3 = w(arr, doz), q4 = w(doz, vir), q5 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_janela, s: 1.0, e: ease.inOut }, { t: c.h_sala, s: 1.02, e: ease.inOut }, { t: c.t_york, s: 1.0, e: ease.inOut }, { t: c.t_meio, s: 1.02, e: ease.inOut }, { t: c.t_luz, s: 1.0, e: ease.inOut }, { t: c.p_barato, s: 1.02, e: ease.inOut }, { t: c.p_buraco, s: 1.0, e: ease.inOut }, { t: c.p_ar, s: 1.02, e: ease.inOut }, { t: c.p_doze, s: 1.0, e: ease.inOut }, { t: c.v_ter, s: 1.02, e: ease.inOut }, { t: c.v_rua, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q0 > 0.01 ? <g opacity={q0}><Jan a={li(c.h_janela)} b={li(c.h_sala)} /></g> : null}
            {q1 > 0.01 ? <g opacity={q1}><g {...LJ} stroke={C.text} strokeWidth={17}><path d="M120 330 H960 V640 H120 Z M330 330 V640 M540 330 V640 M750 330 V640" /></g>{[0, 1].map((i) => <g key={i}><rect x={340 + i * 210} y={340} width={190} height={290} fill={C.warn} fillOpacity={0.24 * li(c.t_meio)} /><path d={`M${360 + i * 210} 610 L${510 + i * 210} 360 M${360 + i * 210} 500 L${440 + i * 210} 366 M${430 + i * 210} 610 L${514 + i * 210} 470`} {...LJ} stroke={al(c.t_meio)} strokeWidth={9} opacity={li(c.t_meio)} /></g>)}<Jp x={120} y={485} k={A.hex} v w={150} /><Jp x={960} y={485} k={A.hex} v w={150} /><Tt x={540} y={286} s={92} cor={on(c.t_york)}>1867</Tt><g opacity={li(c.t_meio)}><Tt x={540} y={732} s={62} cor={C.warn}>{t > c.t_luz - 0.3 ? "sem ar, sem luz" : "sem ar"}</Tt></g></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><rect x={150} y={230} width={780} height={450} {...LJ} stroke={C.text} strokeWidth={17} />{Array.from({ length: 5 }, (_, i) => <path key={i} d={`M150 ${320 + i * 90} H930`} {...LJ} stroke={C.muted} strokeWidth={6} />)}{Array.from({ length: 24 }, (_, i) => <path key={i} d={`M${220 + (i % 6) * 130 + (Math.floor(i / 6) % 2) * 60} ${230 + Math.floor(i / 6) * 90} v90`} {...LJ} stroke={C.muted} strokeWidth={6} />)}<g transform={`translate(540 455) scale(${prog(t, c.p_buraco - 0.3, 0.35)})`}><Jf x={0} y={0} s={1.16} k={A.hex} /></g><Tt x={540} y={758} s={58} cor={on(c.p_barato)}>o mais barato</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Jf x={690} y={470} s={1.4} k={A.hex} /><Vt x={180} y={470} k={al(c.p_ar)} p={prog(t, arr + 0.2, 0.7)} /><g opacity={li(c.p_ar)}><path d="M410 390 L510 550 M510 390 L410 550" {...LJ} stroke={C.warn} strokeWidth={24} /></g></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Tt x={540} y={300} s={104} cor={A.hex}>1879</Tt><g {...LJ} stroke={C.text} strokeWidth={19}><path d="M400 360 V740 M400 360 H930 M400 740 H930" /></g><Jp x={400} y={550} k={A.hex} v w={230} /><Vt x={170} y={550} k={A.hex} p={prog(t, doz + 0.5, 0.7)} /><Vt x={470} y={550} k={A.hex} p={prog(t, doz + 1.1, 0.7)} /><Tt x={790} y={690} s={62} cor={C.text}>quarto</Tt></g> : null}
            {q5 > 0.01 ? <g opacity={q5}><path d="M540 230 V740" {...LJ} stroke={C.muted} strokeWidth={9} strokeDasharray="24 22" /><Jf x={310} y={430} s={1.1} k={on(c.v_ter)} /><Tt x={310} y={720} s={64} cor={on(c.v_ter)}>ter</Tt><g opacity={0.35 + 0.65 * li(c.v_rua)}><Jf x={830} y={430} s={1.0} k={on(c.v_rua)} /><Vt x={580} y={430} k={on(c.v_rua)} p={li(c.v_rua)} /><Tt x={770} y={720} s={64} cor={on(c.v_rua)}>dar para a rua</Tt></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>agora,</Tt><Tt x={540} y={730} s={58} cor={C.text}>teste</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, pre - 0.12, 0.2))} size={56}>A LEI PEDIU <G>UMA JANELA</G></TituloFolha>
      <TituloFolha p={prog(t, pre + 0.13, 0.3) * (1 - prog(t, bur - 0.12, 0.2))} size={56}>E O QUARTO <G>DO MEIO?</G></TituloFolha>
      <TituloFolha p={prog(t, bur + 0.13, 0.3) * (1 - prog(t, arr - 0.12, 0.2))} size={56}>ABRIRAM <G>POR DENTRO</G></TituloFolha>
      <TituloFolha p={prog(t, arr + 0.13, 0.3) * (1 - prog(t, doz - 0.12, 0.2))} size={56}>TINHA JANELA, <G>NÃO AR</G></TituloFolha>
      <TituloFolha p={prog(t, doz + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>DEPOIS, PEDIRAM <G>AR DE FORA</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>NÃO É <G>A MESMA COISA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o teste ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.35, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const des = c.a_rua - 1.0, luz = c.a_apague - 0.05, qua = c.a_quarto - 1.0, esc = c.a_escritorio - 1.3, prf = c.a_prefeitura - 0.95, end = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, des), q2 = w(des, luz), q3 = w(luz, qua), q4 = w(qua, esc), q5 = w(esc, prf), q6 = w(prf, end), q0 = prog(t, end, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const nao = c.a_quarto + 1.6, apg = li(c.a_apague + 0.5);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_teste, s: 1.0, e: ease.inOut }, { t: c.a_rua, s: 1.02, e: ease.inOut }, { t: c.a_vao, s: 1.0, e: ease.inOut }, { t: c.a_servico, s: 1.02, e: ease.inOut }, { t: c.a_corredor, s: 1.0, e: ease.inOut }, { t: c.a_ficha, s: 1.02, e: ease.inOut }, { t: c.a_apague, s: 1.0, e: ease.inOut }, { t: c.a_quarto, s: 1.02, e: ease.inOut }, { t: c.a_escritorio, s: 1.0, e: ease.inOut }, { t: c.a_prefeitura, s: 1.02, e: ease.inOut }, { t: c.d_enfeite, s: 1.0, e: ease.inOut }, { t: c.d_respira, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Gt x={270} y={744} s={1.16} k={on(c.a_teste)} /><Bla x={400} y={286} w={520} k={A.hex} b={-110} /><Tt x={400} y={306} s={58} cor={A.hex}>dá para onde?</Tt><g {...LJ} stroke={C.text} strokeWidth={16}><rect x={560} y={400} width={340} height={300} /><path d={`M560 400 L${560 + 170 - 110 * prog(t, ini + 0.7, 0.8)} ${400 + 40 * prog(t, ini + 0.7, 0.8)} V${700 + 40 * prog(t, ini + 0.7, 0.8)} L560 700 Z M900 400 L${900 - 170 + 110 * prog(t, ini + 0.7, 0.8)} ${400 + 40 * prog(t, ini + 0.7, 0.8)} V${700 + 40 * prog(t, ini + 0.7, 0.8)} L900 700 Z`} stroke={A.hex} fill={ESC} /></g></g> : null}
          {q2 > 0.01 ? <g opacity={q2}>{([["rua", c.a_rua], ["vão", c.a_vao], ["serviço", c.a_servico], ["corredor", c.a_corredor]] as [string, number][]).map(([a, k], i) => <g key={a} transform={`translate(${130 + (i % 2) * 420} ${206 + Math.floor(i / 2) * 280})`} opacity={0.3 + 0.7 * li(k)}><rect width={400} height={262} rx={18} {...LJ} stroke={i > 1 && li(k) > 0.5 ? C.warn : on(k)} strokeWidth={14} fill={ESC} /><g transform="translate(200 92)" {...LJ} stroke={i > 1 && li(k) > 0.5 ? C.warn : on(k)} strokeWidth={11}>{i === 0 ? <path d="M-120 60 L-50 -50 M120 60 L50 -50 M0 60 V34 M0 12 V-8 M0 -26 V-46" /> : i === 1 ? <path d="M-110 60 V-56 H-40 V60 M110 60 V-56 H40 V60 M0 -50 V46 m-18 -18 l18 18 l18 -18" /> : i === 2 ? <path d="M-60 -56 H60 V60 H-60 Z M-60 -24 H60 M0 20 m-28 0 a28 28 0 1 0 56 0 a28 28 0 1 0 -56 0" /> : <path d="M-120 60 H120 M-120 -56 H120 M-60 60 V-10 H-14 V60 M36 60 V-10 H82 V60" />}</g><Tt x={200} y={232} s={58} cor={i > 1 && li(k) > 0.5 ? C.warn : on(k)}>{a}</Tt><g opacity={prog(t, c.a_ficha - 0.35 + i * 0.05, 0.15)}><rect x={332} y={18} width={50} height={50} rx={8} {...LJ} stroke={C.text} strokeWidth={9} fill={ESC} /><path d="M342 42 l12 14 l20 -26" {...LJ} stroke={C.text} strokeWidth={9} /></g></g>)}</g> : null}
          {q3 > 0.01 ? <g opacity={q3}><g {...LJ} stroke={apg > 0.5 ? C.muted : C.text} strokeWidth={15}><path d="M540 200 V280 M450 380 Q450 280 540 280 Q630 280 630 380 Z" fill={apg > 0.5 ? "none" : aa(0.3)} /></g><g opacity={1 - apg}><path d="M540 420 V460 M460 412 L436 450 M620 412 L644 450" {...LJ} stroke={A.hex} strokeWidth={12} /></g><g {...LJ} stroke={on(c.a_apague + 1.4)} strokeWidth={16}><path d="M540 560 Q440 500 260 530 V730 Q440 700 540 750 Q640 700 820 730 V530 Q640 500 540 560 Z M540 560 V750" fill={ESC} /><path d="M310 586 Q400 576 490 604 M310 644 Q400 634 490 662 M770 586 Q680 576 590 604 M770 644 Q680 634 590 662" strokeWidth={10} /></g><g opacity={li(c.a_apague + 1.4)}><Tt x={810} y={430} s={64} cor={A.hex}>dá para ler?</Tt></g></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><g {...LJ} stroke={li(nao) > 0.5 ? C.warn : C.text} strokeWidth={17}><rect x={190} y={260} width={700} height={400} rx={20} fill={ESC} /><path d="M190 370 H890" /></g><Tt x={540} y={336} s={58} cor={C.muted}>anúncio</Tt><Tt x={540} y={556} s={140} cor={li(nao) > 0.5 ? C.warn : on(c.a_quarto)}>quarto</Tt><g opacity={li(nao)}><path d="M260 580 L820 440" {...LJ} stroke={C.warn} strokeWidth={24} /></g></g> : null}
          {q5 > 0.01 ? <g opacity={q5}>{["escritório", "depósito"].map((a, i) => { const k = c.a_escritorio + i * 0.9; return <g key={a} transform={`translate(${310 + i * 460} 0)`} opacity={0.3 + 0.7 * li(k)}><rect x={-205} y={230} width={410} height={500} rx={18} {...LJ} stroke={on(k)} strokeWidth={15} fill={ESC} /><g {...LJ} stroke={on(k)} strokeWidth={13}>{i === 0 ? <path d="M-140 540 H140 M-120 540 V610 M120 540 V610 M-70 390 H70 V490 H-70 Z M0 490 V540" /> : <path d="M-130 610 V340 H130 V610 M-130 470 H130 M-90 470 V400 H-10 V470 M20 470 V420 H96 V470 M-80 610 V540 H20 V610" />}</g><Tt x={0} y={696} s={62} cor={on(k)}>{a}</Tt></g>; })}</g> : null}
          {q6 > 0.01 ? <g opacity={q6}><g {...LJ} stroke={on(c.a_prefeitura)} strokeWidth={17}><path d="M240 420 L540 240 L840 420 Z" fill={ESC} /><path d="M240 640 H840 M210 700 H870 M320 420 V640 M467 420 V640 M613 420 V640 M760 420 V640" /></g><circle cx={540} cy={358} r={24} fill={on(c.a_prefeitura)} /></g> : null}
          {q0 > 0.01 ? <g opacity={q0}><path d="M110 744 H970" {...LJ} stroke={C.muted} strokeWidth={13} /><g {...LJ} stroke={C.text} strokeWidth={18}><path d="M330 744 V440 L540 270 L750 440 V744" fill={ESC} /></g><Jf x={540} y={570} s={0.78} k={on(c.d_enfeite)} /><Vt x={130} y={570} k={A.hex} p={li(c.d_respira)} /><Vt x={790} y={570} k={A.hex} p={li(c.d_respira + 0.35)} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={56}>ABRA <G>CADA UMA</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, luz - 0.12, 0.2))} size={56}>ELA DÁ <G>PARA ONDE?</G></TituloFolha>
      <TituloFolha p={prog(t, luz + 0.13, 0.3) * (1 - prog(t, qua - 0.12, 0.2))} size={56}>APAGUE <G>A LUZ</G></TituloFolha>
      <TituloFolha p={prog(t, qua + 0.13, 0.3) * (1 - prog(t, esc - 0.12, 0.2))} size={56}>NÃO CHAME <G>DE QUARTO</G></TituloFolha>
      <TituloFolha p={prog(t, esc + 0.13, 0.3) * (1 - prog(t, prf - 0.12, 0.2))} size={56}>CHAME PELO <G>NOME CERTO</G></TituloFolha>
      <TituloFolha p={prog(t, prf + 0.13, 0.3) * (1 - prog(t, end - 0.12, 0.2))} size={56}>CONFIRA <G>NA PREFEITURA</G></TituloFolha>
      <TituloFolha p={prog(t, end + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>É POR ONDE A CASA <G>RESPIRA</G></TituloFolha>
    </div>
  );
};
