import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0424-18 — "A igreja que vendeu o ar" (grade 24/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: igreja baixa com o ar tracejado; torres e o limite da lei; andares passam para o vizinho; o que cabia em cima.
 * Folha 2 (mergulho): duas casas iguais; casa velha e prefeitura; quatro perguntas; tombada; arquiteto; dois públicos; céu em cima da casa.
 * Elevações ilustrativas, fora de escala. Fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Igreja em elevação (base em 0, ~240 × 250). */
const Igr: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={17}><path d="M-120 0 V-110 L0 -180 L120 -110 V0 Z" fill={ESC} /><path d="M-36 -160 V-214 L0 -250 L36 -214 V-160" fill={ESC} /><path d="M0 -250 V-292 M-17 -276 H17" strokeWidth={12} /><path d="M-32 0 V-58 Q0 -96 32 -58 V0" /></g>;
/** Torre com andares (base em 0): `n` andares de 62. */
const Tor: React.FC<{ x: number; y: number; n: number; w?: number; k: string; d?: boolean }> = ({ x, y, n, w = 170, k, d = false }) => <g transform={`translate(${x} ${y})`}>{Array.from({ length: n }, (_, i) => <rect key={i} x={-w / 2} y={-62 * (i + 1)} width={w} height={62} {...LJ} stroke={k} strokeWidth={d ? 11 : 13} strokeDasharray={d ? "22 20" : undefined} fill={d ? "none" : ESC} />)}</g>;
/** Casa em elevação (base em 0, ~240 × 200). */
const Cas: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={17}><path d="M-100 0 V-116 H100 V0 Z" fill={ESC} /><path d="M-130 -106 L0 -204 L130 -106" fill={ESC} /><path d="M-26 0 V-66 H26 V0 M-76 -80 h30 v30 h-30 Z M46 -80 h30 v30 h-30 Z" strokeWidth={11} /></g>;
/** Igreja com o ar tracejado em cima: `q` andares acesos 0–1. */
export const Ceu: React.FC<{ q: number; s?: number }> = ({ q, s = 1 }) => <g transform={`translate(540 800) scale(${s})`}><Tor x={-330} y={0} n={9} k={C.muted} /><Tor x={330} y={0} n={10} k={C.muted} /><path d="M-470 0 H470" {...LJ} stroke={C.text} strokeWidth={17} /><Igr x={0} y={0} k={C.text} /><g opacity={0.25 + 0.75 * q} transform="translate(0 -306)"><Tor x={0} y={0} n={5} w={240} k={A.hex} d /></g></g>;

/* ------------------------------------------------ 1 · a igreja ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.55;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const tor = seg("torres") - 0.05, viz = seg("vizinho") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q0 = w(-0.5, tor), q1 = w(tor, viz), q2 = w(viz, vir), q3 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text), anda = prog(t, c.p_andares - 0.6, 1.0, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.02 }, { t: c.h_igreja, s: 1.0, e: ease.inOut }, { t: c.h_ar, s: 1.02, e: ease.inOut }, { t: c.h_milhoes, s: 1.0, e: ease.inOut }, { t: c.t_baixa, s: 1.02, e: ease.inOut }, { t: c.t_torre, s: 1.0, e: ease.inOut }, { t: c.t_alto, s: 1.02, e: ease.inOut }, { t: c.p_subir, s: 1.0, e: ease.inOut }, { t: c.p_vizinho, s: 1.02, e: ease.inOut }, { t: c.p_andares, s: 1.0, e: ease.inOut }, { t: c.v_valia, s: 1.02, e: ease.inOut }, { t: c.v_cabia, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q0 > 0.01 ? <g opacity={q0}><Ceu q={li(c.h_ar)} /><g opacity={li(c.h_milhoes)}><rect x={340} y={250} width={400} height={126} rx={18} {...LJ} stroke={A.hex} strokeWidth={16} fill={ESC} /><Tt x={540} y={333} s={57} cor={A.hex}>+ US$ 30 mi</Tt></g></g> : null}
            {q1 > 0.01 ? <g opacity={q1}><Tor x={170} y={800} n={Math.round(3 + 6 * prog(t, c.t_torre - 0.7, 0.9, ease.out))} k={on(c.t_torre)} /><Tor x={910} y={800} n={Math.round(3 + 7 * prog(t, c.t_torre - 0.5, 0.9, ease.out))} k={on(c.t_torre)} /><path d="M50 800 H1030" {...LJ} stroke={C.text} strokeWidth={17} /><Igr x={540} y={800} k={on(c.t_baixa)} /><g opacity={li(c.t_alto)}><path d="M300 210 H780" {...LJ} stroke={A.hex} strokeWidth={15} strokeDasharray="30 22" /><path d="M540 470 V250 M500 292 L540 250 L580 292" {...LJ} stroke={A.hex} strokeWidth={19} /><Tt x={690} y={290} s={54} cor={A.hex}>a lei</Tt></g></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><path d="M50 800 H1030" {...LJ} stroke={C.text} strokeWidth={17} /><Igr x={300} y={800} k={C.text} /><Tor x={770} y={800} n={5} w={240} k={on(c.p_vizinho)} /><g transform={`translate(${470 * anda} ${0})`}><Tor x={300} y={490} n={4} w={240} k={A.hex} d={anda < 0.95} /></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><path d="M130 800 H950" {...LJ} stroke={C.text} strokeWidth={17} /><Igr x={540} y={800} k={li(c.v_cabia) > 0.5 ? C.muted : C.text} /><g opacity={0.2 + 0.8 * li(c.v_cabia)}><Tor x={540} y={494} n={5} w={240} k={A.hex} d /><path d="M740 494 V184 M712 212 L740 184 L768 212 M712 466 L740 494 L768 466" {...LJ} stroke={A.hex} strokeWidth={13} /><Tt x={874} y={358} s={60} cor={A.hex}>cabia</Tt></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={54} cor={C.text}>e na sua</Tt><Tt x={540} y={730} s={72} cor={C.text}>rua?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, tor - 0.12, 0.2))} size={56}>ELA VENDEU <G>O AR</G></TituloFolha>
      <TituloFolha p={prog(t, tor + 0.13, 0.3) * (1 - prog(t, viz - 0.12, 0.2))} size={56}>BAIXA, ENTRE <G>TORRES</G></TituloFolha>
      <TituloFolha p={prog(t, viz + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>O VIZINHO <G>COMPROU</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>VALIA O QUE <G>CABIA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o lote ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.15, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const vel = c.a_velha - 1.6, per = c.a_andares - 1.0, tom = c.a_tombada - 0.8, arq = c.a_arquiteto - 2.2, pub = c.a_morar - 2.2, end = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, vel), q2 = w(vel, per), q3 = w(per, tom), q4 = w(tom, arq), q5 = w(arq, pub), q6 = w(pub, end), q0 = prog(t, end, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text), ruim = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_limite, s: 1.0, e: ease.inOut }, { t: c.a_iguais, s: 1.02, e: ease.inOut }, { t: c.a_velha, s: 1.0, e: ease.inOut }, { t: c.a_prefeitura, s: 1.02, e: ease.inOut }, { t: c.a_carne, s: 1.0, e: ease.inOut }, { t: c.a_andares, s: 1.02, e: ease.inOut }, { t: c.a_recuar, s: 1.0, e: ease.inOut }, { t: c.a_comercio, s: 1.02, e: ease.inOut }, { t: c.a_tombada, s: 1.0, e: ease.inOut }, { t: c.a_arquiteto, s: 1.02, e: ease.inOut }, { t: c.a_morar, s: 1.0, e: ease.inOut }, { t: c.a_construir, s: 1.02, e: ease.inOut }, { t: c.a_dono, s: 1.0, e: ease.inOut }, { t: c.d_preco, s: 1.02, e: ease.inOut }, { t: c.d_ceu, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M90 700 H480 M600 700 H990" {...LJ} stroke={C.text} strokeWidth={17} /><Cas x={285} y={700} s={1.1} k={on(c.a_iguais)} /><Cas x={795} y={700} s={1.1} k={on(c.a_iguais)} /><g opacity={0.25 + 0.75 * li(c.a_iguais + 0.9)}><Tor x={285} y={462} n={1} w={240} k={C.muted} d /><Tor x={795} y={462} n={4} w={240} k={A.hex} d /></g><Tt x={285} y={776} s={52} cor={C.text}>rua A</Tt><Tt x={795} y={776} s={52} cor={C.text}>rua B</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><path d="M90 720 H520" {...LJ} stroke={C.text} strokeWidth={17} /><Cas x={305} y={720} s={1.2} k={on(c.a_velha)} /><path d="M228 560 l30 -34 l-10 -32 M366 620 l26 -30" {...LJ} stroke={C.warn} strokeWidth={11} /><g opacity={0.35 + 0.65 * li(c.a_prefeitura)}><path d="M620 440 L790 330 L960 440 Z M650 440 V640 M743 440 V640 M837 440 V640 M930 440 V640 M610 660 H970" {...LJ} stroke={on(c.a_prefeitura)} strokeWidth={17} fill={ESC} /></g><g opacity={li(c.a_carne)}><rect x={660} y={700} width={260} height={92} rx={12} {...LJ} stroke={A.hex} strokeWidth={14} fill={ESC} /><Tt x={790} y={768} s={62} cor={A.hex}>IPTU</Tt></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}>{([["andares", c.a_andares], ["metros", c.a_metros], ["recuo", c.a_recuar], ["comércio", c.a_comercio]] as [string, number][]).map(([a, k], i) => <g key={a} transform={`translate(${310 + (i % 2) * 460} ${320 + Math.floor(i / 2) * 320})`} opacity={0.35 + 0.65 * li(k)}><rect x={-205} y={-140} width={410} height={280} rx={24} {...LJ} stroke={on(k)} strokeWidth={17} fill={ESC} /><Tt x={0} y={-8} s={110} cor={on(k)}>{i + 1}</Tt><Tt x={0} y={90} s={66} cor={C.text}>{a}</Tt></g>)}</g> : null}
          {q4 > 0.01 ? <g opacity={q4}><path d="M200 720 H880" {...LJ} stroke={C.text} strokeWidth={17} /><Cas x={540} y={720} s={1.7} k={C.text} /><g opacity={li(c.a_tombada)}><Tor x={540} y={348} n={2} w={300} k={C.warn} d /><path d="M400 200 L680 372 M680 200 L400 372" {...LJ} stroke={C.warn} strokeWidth={19} /></g></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><path d="M200 240 H640 L720 320 V760 H200 Z M640 240 V320 H720" {...LJ} stroke={C.text} strokeWidth={17} fill={ESC} /><Tor x={420} y={650} n={4} w={220} k={on(c.a_arquiteto)} d={li(c.a_arquiteto) < 0.5} /><path d="M270 650 H570 M270 690 V710 M570 690 V710 M270 700 H570" {...LJ} stroke={C.text} strokeWidth={11} /><g transform="translate(830 500)"><path d="M0 -210 L-96 220 M0 -210 L96 220 M-58 60 H58" {...LJ} stroke={on(c.a_arquiteto)} strokeWidth={21} /><circle cy={-216} r={30} {...LJ} stroke={on(c.a_arquiteto)} strokeWidth={17} fill={ESC} /></g></g> : null}
          {q6 > 0.01 ? <g opacity={q6}>{([["morar", c.a_morar], ["construir", c.a_construir]] as [string, number][]).map(([a, k], i) => <g key={a} transform={`translate(${310 + i * 460} 0)`} opacity={0.35 + 0.65 * li(k)}><rect x={-205} y={180} width={410} height={600} rx={24} {...LJ} stroke={on(k)} strokeWidth={17} fill={ESC} />{i ? <Tor x={0} y={630} n={6} w={190} k={on(k)} /> : <Cas x={0} y={600} s={1.1} k={on(k)} />}<Tt x={0} y={728} s={70} cor={on(k)}>{a}</Tt></g>)}</g> : null}
          {q0 > 0.01 ? <g opacity={q0}><path d="M200 780 H880" {...LJ} stroke={C.text} strokeWidth={17} /><Cas x={540} y={780} s={1.25} k={li(c.d_ceu) > 0.5 ? C.muted : C.text} /><g opacity={0.2 + 0.8 * li(c.d_ceu)}><Tor x={540} y={510} n={5} w={280} k={A.hex} d /></g><Tt x={820} y={650} s={62} cor={ruim(c.d_preco + 99)}>R$ ?</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, vel - 0.12, 0.2))} size={56}>CASAS IGUAIS, <G>PREÇOS NÃO</G></TituloFolha>
      <TituloFolha p={prog(t, vel + 0.13, 0.3) * (1 - prog(t, per - 0.12, 0.2))} size={56}>ANTES DO PREÇO, <G>CONSULTE</G></TituloFolha>
      <TituloFolha p={prog(t, per + 0.13, 0.3) * (1 - prog(t, tom - 0.12, 0.2))} size={56}>LEVE QUATRO <G>PERGUNTAS</G></TituloFolha>
      <TituloFolha p={prog(t, tom + 0.13, 0.3) * (1 - prog(t, arq - 0.12, 0.2))} size={56}>É TOMBADA? <G>MUDA TUDO</G></TituloFolha>
      <TituloFolha p={prog(t, arq + 0.13, 0.3) * (1 - prog(t, pub - 0.12, 0.2))} size={56}>QUEM CONFIRMA: <G>ARQUITETO</G></TituloFolha>
      <TituloFolha p={prog(t, pub + 0.13, 0.3) * (1 - prog(t, end - 0.12, 0.2))} size={56}>AGORA SÃO <G>DOIS PÚBLICOS</G></TituloFolha>
      <TituloFolha p={prog(t, end + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>OLHE O CÉU <G>EM CIMA DELA</G></TituloFolha>
    </div>
  );
};
