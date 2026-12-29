import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0219-18 — "Sem eira nem beira" (grade 19/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a casa antiga, o beiral ampliado com beira e eira, quem passava e lia, e o que se olha hoje: sapato, carro, jeito de falar.
 * Folha 2 (mergulho): o cliente de chinelo, as três perguntas iguais, a conclusão depois. Explicação popular, não comprovada; desenho simplificado.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const VERDE_P = A.hex;
/** Casa antiga de frente (~560 × 440, chão em 0): `b` 0–1 beira acesa, `e` 0–1 eira acesa, `seca` sem acabamento. */
export const Col: React.FC<{ b?: number; e?: number; seca?: boolean; apaga?: number }> = ({ b = 0, e = 0, seca = false, apaga = 0 }) => <g {...LJ}><g opacity={1 - 0.7 * apaga}><path d="M-300 -330 L-210 -450 H210 L300 -330 Z" stroke={C.text} strokeWidth={11} fill={ESC} /><path d="M-240 -336 L-170 -444 M-160 -336 L-110 -444 M-80 -336 L-50 -444 M0 -336 V-444 M80 -336 L50 -444 M160 -336 L110 -444 M240 -336 L170 -444" stroke={C.muted} strokeWidth={6} />{seca ? null : <g><path d="M-300 -330 Q-280 -306 -260 -330 Q-240 -306 -220 -330 Q-200 -306 -180 -330 Q-160 -306 -140 -330 Q-120 -306 -100 -330 Q-80 -306 -60 -330 Q-40 -306 -20 -330 Q0 -306 20 -330 Q40 -306 60 -330 Q80 -306 100 -330 Q120 -306 140 -330 Q160 -306 180 -330 Q200 -306 220 -330 Q240 -306 260 -330 Q280 -306 300 -330" stroke={b > 0.5 ? VERDE_P : C.text} strokeWidth={b > 0.5 ? 14 : 8} /><path d="M-270 -296 Q-250 -274 -230 -296 Q-210 -274 -190 -296 Q-170 -274 -150 -296 Q-130 -274 -110 -296 Q-90 -274 -70 -296 Q-50 -274 -30 -296 Q-10 -274 10 -296 Q30 -274 50 -296 Q70 -274 90 -296 Q110 -274 130 -296 Q150 -274 170 -296 Q190 -274 210 -296 Q230 -274 250 -296 L270 -296" stroke={e > 0.5 ? VERDE_P : C.text} strokeWidth={e > 0.5 ? 14 : 8} /></g>}</g><path d="M-250 -270 V0 H250 V-270" stroke={C.text} strokeWidth={11} /><path d="M-60 0 V-170 Q0 -214 60 -170 V0" stroke={C.text} strokeWidth={10} fill={ESC} /><path d="M-200 -80 V-180 Q-160 -210 -120 -180 V-80 Z M120 -80 V-180 Q160 -210 200 -180 V-80 Z M-160 -196 V-80 M160 -196 V-80" stroke={C.text} strokeWidth={9} /></g>;
/** Pessoa em linha (~100 de altura, pés em 0); `ch` de chinelo, `tr` de gravata. */
const Gt: React.FC<{ x: number; y: number; s?: number; cor?: string; ch?: boolean; tr?: boolean }> = ({ x, y, s = 1, cor = C.text, ch = false, tr = false }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={9}><circle cy={-86} r={14} fill={ESC} /><path d="M0 -70 V-34 L-16 0 M0 -34 L16 0 M-20 -46 L0 -60 L20 -46" />{ch ? <path d="M-28 4 H-6 M6 4 H28" stroke={VERDE_P} strokeWidth={8} /> : null}{tr ? <path d="M0 -66 L-6 -48 L0 -40 L6 -48 Z" fill={VERDE_P} stroke={VERDE_P} strokeWidth={4} /> : null}</g>;
/** Etiqueta (~`w` × 84) com texto. */
const Et: React.FC<{ x: number; y: number; w: number; cor: string; o?: number; s?: number; children: string }> = ({ x, y, w, cor, o = 1, s = 48, children }) => o < 0.02 ? null : <g opacity={o}><rect x={x - w / 2} y={y - 42} width={w} height={84} rx={16} {...LJ} stroke={cor} strokeWidth={9} fill={ESC} /><Tt x={x} y={y + 17} s={s} cor={cor}>{children}</Tt></g>;
/** O que se olha hoje: 0 sapato, 1 carro, 2 fala (~200 de largura). */
const Olha: React.FC<{ k: number }> = ({ k }) => <g {...LJ} stroke={C.warn} strokeWidth={11}>{k === 0 ? <path d="M-90 -60 H-30 L-10 -20 L70 6 Q96 16 96 40 H-90 Z M-90 40 V58 H96 V40 M0 -18 L-16 6 M26 -10 L10 14" /> : k === 1 ? <g><path d="M-104 30 V0 L-60 -12 L-34 -54 H36 L66 -12 L104 0 V30 Z" /><circle cx={-54} cy={34} r={22} fill={ESC} /><circle cx={54} cy={34} r={22} fill={ESC} /></g> : <path d="M-90 -64 H90 V34 H0 L-34 66 V34 H-90 Z M-54 -32 H54 M-54 2 H20" />}</g>;

/* ------------------------------------------------ 1 · o telhado ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.a_chinelo + 0.35;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const lu = c.t_antigas - 0.6, ru = c.p_passava - 0.6, hj = c.v_ninguem - 0.8, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const s1 = w(-0.4, lu), s2 = w(lu, ru), s3 = w(ru, hj), s4 = prog(t, hj, 0.25), an = prog(t, c.p_passava - 0.5, 1.4, ease.inOut), ap = prog(t, c.v_ninguem - 0.2, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_beira, s: 1.0, e: ease.inOut }, { t: c.h_telhado, s: 1.02, e: ease.inOut }, { t: c.t_antigas, s: 1.0, e: ease.inOut }, { t: c.t_riqueza, s: 1.02, e: ease.inOut }, { t: c.t_aba, s: 1.0, e: ease.inOut }, { t: c.t_enfeite, s: 1.02, e: ease.inOut }, { t: c.p_passava, s: 1.0, e: ease.inOut }, { t: c.p_tratar, s: 1.02, e: ease.inOut }, { t: c.v_ninguem, s: 1.0, e: ease.inOut }, { t: c.v_sapato, s: 1.02, e: ease.inOut }, { t: c.v_carro, s: 1.0, e: ease.inOut }, { t: c.v_jeito, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {s1 > 0.01 ? <g opacity={s1}><path d="M90 720 H990" {...LJ} stroke={C.muted} strokeWidth={9} /><g transform="translate(540 716)"><Col b={prog(t, c.h_telhado - 0.4, 0.3)} e={prog(t, c.h_telhado - 0.2, 0.3)} /></g></g> : null}
            {s2 > 0.01 ? <g opacity={s2}><g transform="translate(540 830) scale(1.35)"><clipPath id="lup19"><rect x={-360} y={-470} width={720} height={250} /></clipPath><g clipPath="url(#lup19)"><Col b={prog(t, c.t_aba - 0.4, 0.3)} e={prog(t, c.t_enfeite - 0.5, 0.3)} /></g></g><Et x={300} y={610} w={300} cor={A.hex} o={prog(t, c.t_aba - 1.0, 0.25)}>beira: aba</Et><Et x={740} y={610} w={360} cor={A.hex} o={prog(t, c.t_enfeite - 0.9, 0.25)}>eira: enfeite</Et><Et x={540} y={730} w={400} cor={C.text} o={prog(t, c.t_riqueza - 0.4, 0.25)}>= mais posses</Et></g> : null}
            {s3 > 0.01 ? <g opacity={s3}><path d="M90 720 H990" {...LJ} stroke={C.muted} strokeWidth={9} /><g transform="translate(300 716) scale(0.66)"><Col b={1} e={1} /></g><g transform="translate(790 716) scale(0.52)"><Col seca /></g><Gt x={110 + 440 * an} y={716} s={1.6} cor={A.hex} /><Et x={300} y={330} w={300} cor={A.hex} o={prog(t, c.p_tratar - 0.6, 0.25)}>senhor!</Et><Et x={800} y={400} w={300} cor={C.warn} o={prog(t, c.p_tratar - 0.2, 0.25)}>quem é?</Et></g> : null}
            {s4 > 0.01 ? <g opacity={s4}><g transform={`translate(540 ${430 - 20 * ap}) scale(${0.7 - 0.12 * ap})`}><Col b={1 - ap} e={1 - ap} apaga={ap} /></g>{([[210, c.v_sapato, "sapato"], [540, c.v_carro, "carro"], [870, c.v_jeito, "fala"]] as [number, number, string][]).map(([x, k, n], i) => <g key={n} opacity={prog(t, k - 0.3, 0.25)}><g transform={`translate(${x} 580)`}><Olha k={i} /></g><Tt x={x} y={722} s={54} cor={C.text}>{n}</Tt></g>)}</g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={688} s={56} cor={C.text}>o cliente</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, lu - 0.12, 0.2))} size={58}>OLHE PARA <G>O TELHADO</G></TituloFolha>
      <TituloFolha p={prog(t, lu + 0.13, 0.3) * (1 - prog(t, ru - 0.12, 0.2))} size={58}>CONTAM QUE <G>ERA ASSIM</G></TituloFolha>
      <TituloFolha p={prog(t, ru + 0.13, 0.3) * (1 - prog(t, hj - 0.12, 0.2))} size={58}>DA RUA, <G>JÁ JULGAVAM</G></TituloFolha>
      <TituloFolha p={prog(t, hj + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>E HOJE, <G>O QUE SE OLHA?</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · as perguntas ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_chinelo - 0.1, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const pe = c.a_pergunta - 1.2, co = c.a_conclusao - 1.35, ca = c.d_mostrar - 2.2, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, pe), q2 = w(pe, co), q3 = w(co, ca), q4 = prog(t, ca, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_folheto, s: 1.0, e: ease.inOut }, { t: c.a_pergunta, s: 1.02, e: ease.inOut }, { t: c.a_mesmas, s: 1.0, e: ease.inOut }, { t: c.a_mudanca, s: 1.02, e: ease.inOut }, { t: c.a_pagar, s: 1.0, e: ease.inOut }, { t: c.a_decide, s: 1.02, e: ease.inOut }, { t: c.a_conclusao, s: 1.0, e: ease.inOut }, { t: c.d_mostrar, s: 1.02, e: ease.inOut }, { t: c.d_resto, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M90 720 H990" {...LJ} stroke={C.muted} strokeWidth={9} /><Gt x={300} y={712} s={3.4} ch /><Et x={730} y={400} w={420} cor={C.warn} o={prog(t, c.a_folheto - 1.4, 0.25)}>5 minutos</Et><g opacity={li(c.a_folheto)}><path d="M640 520 L730 490 L820 520 V680 L730 650 L640 680 Z M730 490 V650" {...LJ} stroke={C.warn} strokeWidth={10} fill={ESC} /><Tt x={890} y={610} s={50} cor={C.warn}>e só</Tt></g></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Gt x={150} y={700} s={1.9} ch /><Gt x={930} y={700} s={1.9} tr />{([["para quando?", c.a_mudanca], ["como vai pagar?", c.a_pagar], ["quem decide junto?", c.a_decide]] as [string, number][]).map(([x, k], i) => { const a = li(k), b = prog(t, c.a_mesmas - 0.4 + i * 0.12, 0.25); return b < 0.02 ? null : <g key={x} opacity={b}><rect x={240} y={250 + i * 160} width={600} height={124} rx={22} {...LJ} stroke={a > 0.5 ? A.hex : C.muted} strokeWidth={10} fill={a > 0.5 ? DS.cor.acento.deep : ESC} /><Tt x={540} y={331 + i * 160} s={54} cor={C.text} o={a}>{x}</Tt>{a < 0.5 ? <Tt x={540} y={331 + i * 160} s={54} cor={C.muted} o={1 - a}>{String(i + 1)}</Tt> : null}</g>; })}{t < c.a_mesmas ? <g opacity={1 - prog(t, c.a_mesmas - 0.4, 0.2)} {...LJ}><path d="M340 450 Q540 290 740 450 Q540 610 340 450 Z" stroke={C.muted} strokeWidth={11} /><circle cx={540} cy={450} r={56} stroke={C.muted} strokeWidth={11} /><path d="M360 600 L720 300" stroke={C.warn} strokeWidth={15} /></g> : null}</g> : null}
          {q3 > 0.01 ? <g opacity={q3}>{["1. pergunta", "2. resposta", "3. conclusão"].map((x, i) => <g key={x} opacity={prog(t, co + 0.1 + i * 0.35, 0.25)}><Et x={330 + i * 210} y={320 + i * 170} w={420} cor={i === 2 ? A.hex : C.text}>{x}</Et>{i < 2 ? <path d={`M${400 + i * 210} ${370 + i * 170} V${440 + i * 170}`} {...LJ} stroke={C.muted} strokeWidth={10} /> : null}</g>)}</g> : null}
          {q4 > 0.01 ? <g opacity={q4}><path d="M90 720 H990" {...LJ} stroke={C.muted} strokeWidth={9} /><g transform="translate(540 716)"><Col b={1 - prog(t, c.d_resto - 1.2, 0.3)} e={1 - prog(t, c.d_resto - 1.2, 0.3)} apaga={prog(t, c.d_resto - 1.2, 0.4)} /></g><g opacity={prog(t, c.d_resto - 1.0, 0.3)}><rect x={300} y={470} width={480} height={236} rx={20} {...LJ} stroke={A.hex} strokeWidth={11} fill={DS.cor.acento.deep} />{["para quando", "como paga", "quem decide"].map((x, i) => <Tt key={x} x={540} y={540 + i * 66} s={50} cor={C.text}>{x}</Tt>)}</g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, pe - 0.12, 0.2))} size={58}>CHEGOU <G>DE CHINELO</G></TituloFolha>
      <TituloFolha p={prog(t, pe + 0.13, 0.3) * (1 - prog(t, co - 0.12, 0.2))} size={58}>PERGUNTE <G>A TODO MUNDO</G></TituloFolha>
      <TituloFolha p={prog(t, co + 0.13, 0.3) * (1 - prog(t, ca - 0.12, 0.2))} size={58}>A CONCLUSÃO <G>É DEPOIS</G></TituloFolha>
      <TituloFolha p={prog(t, ca + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>PERGUNTE <G>O RESTO</G></TituloFolha>
    </div>
  );
};
