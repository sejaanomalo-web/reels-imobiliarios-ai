import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0221-18 — "A janela que via sem ser vista" (grade 21/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: o balcão de treliça e as linhas de visão, o nome, as fachadas que perderam a treliça depois de 1808 e a que ficou em Diamantina.
 * Folha 2 (mergulho): a janela de vidro, quem vê de fora, janelas de frente, calçada e noite, três saídas, os dois lados. Desenho simplificado, fora de escala.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
const VERDE_P = A.hex;
/** Balcão de treliça (~300 × 340, centro em 0): `cor` do contorno, `v` 0–1 aceso. */
export const Bal: React.FC<{ id: string; v?: number; tr?: number }> = ({ id, v = 0, tr = 1 }) => { const cor = v > 0.5 ? VERDE_P : C.text; return <g {...LJ}><clipPath id={id}><rect x={-140} y={-130} width={280} height={250} /></clipPath><rect x={-140} y={-130} width={280} height={250} stroke={cor} strokeWidth={11} fill={ESC} /><g clipPath={`url(#${id})`} stroke={cor} strokeWidth={6} opacity={tr}>{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-280 + i * 44} -140 l270 270 M${280 - i * 44} -140 l-270 270`} />)}</g><path d="M0 -130 V120" stroke={cor} strokeWidth={9} opacity={tr} /><path d="M-170 -130 H170 M-160 120 H160 L130 160 H-130 Z" stroke={cor} strokeWidth={11} fill={ESC} /><path d="M-190 -150 L-150 -196 H150 L190 -150 Z" stroke={cor} strokeWidth={10} fill={ESC} /></g>; };
/** Pessoa em linha (~100 de altura, pés em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={9}><circle cy={-86} r={14} fill={ESC} /><path d="M0 -70 V-34 L-16 0 M0 -34 L16 0 M-20 -46 L0 -60 L20 -46" /></g>;
/** Etiqueta (~`w` × 84) com texto. */
const Et: React.FC<{ x: number; y: number; w: number; cor: string; o?: number; s?: number; children: string }> = ({ x, y, w, cor, o = 1, s = 48, children }) => o < 0.02 ? null : <g opacity={o}><rect x={x - w / 2} y={y - 42} width={w} height={84} rx={16} {...LJ} stroke={cor} strokeWidth={9} fill={ESC} /><Tt x={x} y={y + 17} s={s} cor={cor}>{children}</Tt></g>;
/** Linha de visão com seta de (x1,y1) até (x2,y2): `p` 0–1 desenhada. */
const Vi: React.FC<{ x1: number; y1: number; x2: number; y2: number; p: number; cor: string; t: number }> = ({ x1, y1, x2, y2, p, cor, t }) => { if (p < 0.02) return null; const x = x1 + (x2 - x1) * p, y = y1 + (y2 - y1) * p, a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return <g {...LJ} stroke={cor}><path d={`M${x1} ${y1} L${x} ${y}`} strokeWidth={11} strokeDasharray="30 20" strokeDashoffset={-t * 60} /><path d="M-30 -22 L0 0 L-30 22" strokeWidth={13} transform={`translate(${x} ${y}) rotate(${a})`} /></g>; };
/** Prédio com grade de janelas (x,y canto superior; 3 × 3): `n` janelas acesas de vermelho. */
const Pv: React.FC<{ x: number; n?: number }> = ({ x, n = 0 }) => <g {...LJ} transform={`translate(${x} 250)`}><rect width={330} height={470} stroke={C.text} strokeWidth={11} fill={ESC} />{Array.from({ length: 9 }, (_, i) => { const on = n > i; return <rect key={i} x={32 + (i % 3) * 94} y={36 + Math.floor(i / 3) * 142} width={76} height={104} rx={6} stroke={on ? C.warn : C.muted} strokeWidth={on ? 12 : 8} fill={on ? DS.cor.alerta.fundo : "none"} />; })}</g>;
/** Sala atrás do vidro (~400 × 380, canto 0,0): `luzP` 0–1 luz acesa, `sofa` 0–1. */
const Sl: React.FC<{ luzP?: number; sofa?: number; cor?: string }> = ({ luzP = 0, sofa = 1, cor = C.text }) => <g {...LJ}><rect width={400} height={380} stroke={cor} strokeWidth={12} fill={luzP > 0.5 ? DS.cor.fundo.superficie3 : ESC} /><path d="M200 0 V380" stroke={cor} strokeWidth={7} /><g opacity={sofa} stroke={cor} strokeWidth={10}><path d="M70 330 V250 Q70 226 96 226 H304 Q330 226 330 250 V330 Z M70 290 H330" /></g><g opacity={luzP} stroke={C.text} strokeWidth={9}><path d="M200 0 V52 M156 96 L176 52 H224 L244 96 Z" fill={ESC} /><path d="M150 124 L122 160 M200 124 V170 M250 124 L278 160" /></g></g>;

/* ------------------------------------------------ 1 · a treliça ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.v_vidro - 0.35;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const nom = c.t_muxarabi - 1.1, sum = c.p_corte - 1.6, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const s1 = w(-0.4, nom), s2 = w(nom, sum), s3 = prog(t, sum, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_rua, s: 1.0, e: ease.inOut }, { t: c.h_ninguem, s: 1.02, e: ease.inOut }, { t: c.t_muxarabi, s: 1.0, e: ease.inOut }, { t: c.t_madeira, s: 1.02, e: ease.inOut }, { t: c.t_varandas, s: 1.0, e: ease.inOut }, { t: c.p_corte, s: 1.02, e: ease.inOut }, { t: c.p_oito, s: 1.0, e: ease.inOut }, { t: c.p_sumindo, s: 1.02, e: ease.inOut }, { t: c.p_diamantina, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {s1 > 0.01 ? <g opacity={s1}><path d="M80 720 H1000" {...LJ} stroke={C.muted} strokeWidth={9} /><path d="M100 720 V220 H520 V720" {...LJ} stroke={C.text} strokeWidth={11} /><path d="M250 720 V570 H370 V720" {...LJ} stroke={C.muted} strokeWidth={9} /><g transform="translate(310 390) scale(1.08)"><Bal id="ba1" v={li(c.h_rua)} /></g><Gt x={870} y={716} s={2.1} cor={li(c.h_ninguem) > 0.5 ? C.warn : C.text} />
              <Vi x1={500} y1={400} x2={820} y2={530} p={prog(t, c.h_rua - 1.2, 0.8, ease.inOut)} cor={A.hex} t={t} /><g opacity={li(c.h_ninguem - 0.6)}><Vi x1={810} y1={620} x2={560} y2={510} p={prog(t, c.h_ninguem - 0.9, 0.6, ease.inOut)} cor={C.warn} t={t} /><path d="M524 474 L560 528 M560 474 L524 528" {...LJ} stroke={C.warn} strokeWidth={15} opacity={li(c.h_ninguem)} /></g></g> : null}
            {s2 > 0.01 ? <g opacity={s2}><g transform="translate(326 490) scale(1.38)"><Bal id="ba2" v={1} /></g><Et x={765} y={330} w={400} cor={A.hex} o={li(c.t_muxarabi)} s={54}>muxarabi</Et><Et x={765} y={470} w={400} cor={C.text} o={li(c.t_madeira - 0.4)} s={40}>treliça de madeira</Et><Et x={765} y={610} w={400} cor={C.text} o={prog(t, (c.t_madeira + c.t_varandas) / 2 - 0.4, 0.3)} s={46}>origem árabe</Et></g> : null}
            {s3 > 0.01 ? <g opacity={s3}><path d="M80 660 H1000" {...LJ} stroke={C.muted} strokeWidth={9} />{[0, 1, 2, 3].map((i) => { const q = i === 2 ? 0 : prog(t, c.p_sumindo - 1.0 + i * 0.28, 0.4), fica = i === 2 ? li(c.p_diamantina) : 0; return <g key={i} transform={`translate(${208 + i * 222} 0)`}><path d="M-98 660 V320 H98 V660" {...LJ} stroke={fica > 0.5 ? VERDE_P : C.text} strokeWidth={10} /><path d="M-34 660 V566 H34 V660" {...LJ} stroke={C.muted} strokeWidth={8} /><g transform="translate(0 452) scale(0.5)">{q > 0.6 ? <path d="M-110 -120 H110 V130 H-110 Z M0 -120 V130" {...LJ} stroke={C.muted} strokeWidth={16} /> : <Bal id={`bs${i}`} v={fica} tr={1 - q} />}</g></g>; })}<Et x={330} y={240} w={420} cor={C.text} o={li(c.p_corte)}>chega a Corte</Et><Et x={740} y={240} w={260} cor={C.text} s={56} o={prog(t, c.p_oito - 1.2, 0.3)}>1808</Et><Tt x={652} y={744} s={56} cor={A.hex} o={li(c.p_diamantina)}>Diamantina</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={688} s={60} cor={C.text}>hoje</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, nom - 0.12, 0.2))} size={58}>VER SEM <G>SER VISTO</G></TituloFolha>
      <TituloFolha p={prog(t, nom + 0.13, 0.3) * (1 - prog(t, sum - 0.12, 0.2))} size={58}>O NOME <G>DA JANELA</G></TituloFolha>
      <TituloFolha p={prog(t, sum + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>ELAS FORAM <G>SUMINDO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o vidro ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_vidro - 0.8, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const qm = c.a_quem - 1.1, cj = c.a_quarto - 1.3, cal = c.a_calcada - 1.9, sai = c.a_saida - 1.0, dl = c.d_dois - 1.1, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, qm), q2 = w(qm, cj), q3 = w(cj, cal), q4 = w(cal, sai), q5 = w(sai, dl), q6 = prog(t, dl, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3), no = prog(t, c.a_noite - 0.5, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_comprador, s: 1.0, e: ease.inOut }, { t: c.a_quem, s: 1.02, e: ease.inOut }, { t: c.a_quarto, s: 1.0, e: ease.inOut }, { t: c.a_conte, s: 1.02, e: ease.inOut }, { t: c.a_calcada, s: 1.0, e: ease.inOut }, { t: c.a_noite, s: 1.02, e: ease.inOut }, { t: c.a_sofa, s: 1.0, e: ease.inOut }, { t: c.a_saida, s: 1.02, e: ease.inOut }, { t: c.a_cama, s: 1.0, e: ease.inOut }, { t: c.d_dois, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M80 720 H1000" {...LJ} stroke={C.muted} strokeWidth={9} /><g transform="translate(110 250) scale(1.23)"><Sl /></g><Gt x={420} y={716} s={2.3} cor={C.text} /><Vi x1={620} y1={460} x2={930} y2={460} p={prog(t, c.v_comprador - 0.4, 0.8, ease.inOut)} cor={A.hex} t={t} /><Et x={800} y={320} w={330} cor={A.hex} o={li(c.v_comprador + 0.4)}>e a vista?</Et></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><path d="M80 720 H1000" {...LJ} stroke={C.muted} strokeWidth={9} /><g transform="translate(110 330) scale(0.98)"><Sl /></g><Gt x={330} y={702} s={1.8} cor={C.text} /><Pv x={660} n={1} /><Vi x1={680} y1={340} x2={420} y2={520} p={prog(t, c.a_quem - 0.5, 0.7, ease.inOut)} cor={C.warn} t={t} /></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><path d="M80 720 H1000" {...LJ} stroke={C.muted} strokeWidth={9} /><Pv x={140} n={Math.floor(6 * prog(t, c.a_conte - 0.1, 1.3, ease.linear) + 0.01)} /><Et x={760} y={400} w={400} cor={C.text} o={prog(t, cj + 0.2, 0.3)}>de cada quarto</Et><Tt x={760} y={600} s={150} cor={C.warn} o={li(c.a_conte + 0.2)}>{String(Math.max(1, Math.floor(6 * prog(t, c.a_conte - 0.1, 1.3, ease.linear) + 0.01)))}</Tt><Tt x={760} y={676} s={52} cor={C.text} o={li(c.a_conte + 0.6)}>de frente</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><path d="M80 720 H1000" {...LJ} stroke={C.muted} strokeWidth={9} /><path d="M120 720 V210 H600 V720" {...LJ} stroke={C.text} strokeWidth={11} /><g transform="translate(180 250) scale(0.9)"><Sl luzP={no} sofa={0.12 + 0.88 * li(c.a_sofa)} cor={li(c.a_sofa) > 0.5 ? C.warn : C.text} /></g><Gt x={880} y={716} s={2.1} cor={C.text} /><Vi x1={830} y1={560} x2={580} y2={480} p={prog(t, c.a_calcada - 0.5, 0.7, ease.inOut)} cor={C.warn} t={t} /><g opacity={no} {...LJ}><path d="M900 240 A64 64 0 1 0 946 338 A52 52 0 0 1 900 240 Z" stroke={C.text} strokeWidth={10} fill={ESC} /></g><Tt x={760} y={776} s={48} cor={C.text} o={li(c.a_calcada)}>calçada</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}>{([["cortina", c.a_cortina], ["persiana", (c.a_cortina + c.a_cama) / 2 - 0.2], ["cama em outra parede", c.a_cama - 0.3]] as [string, number][]).map(([x, k], i) => { const a = li(k), cor = a > 0.5 ? A.hex : C.muted; return <g key={x} transform={`translate(${225 + i * 315} 0)`} {...LJ}><rect x={-138} y={270} width={276} height={330} rx={16} stroke={cor} strokeWidth={11} fill={a > 0.5 ? DS.cor.acento.deep : ESC} /><g stroke={cor} strokeWidth={9}>{i === 0 ? <path d="M-110 300 H110 M-100 300 Q-60 430 -100 570 M-70 300 Q-30 430 -70 570 M-40 300 Q0 430 -40 570 M100 300 Q60 430 100 570 M70 300 Q30 430 70 570" /> : i === 1 ? <path d="M-104 306 H104 M-104 346 H104 M-104 386 H104 M-104 426 H104 M-104 466 H104 M-104 506 H104 M-104 546 H104" /> : <path d="M-104 330 H104 V540 H-104 Z M-104 330 V540 M-80 360 H-30 V420 H-80 Z M-80 450 H-30 V510 H-80 Z M0 330 V540" />}</g>{i < 2 ? <Tt x={0} y={680} s={52} cor={C.text} o={0.35 + 0.65 * a}>{x}</Tt> : <g><Tt x={0} y={672} s={46} cor={C.text} o={0.35 + 0.65 * a}>cama em</Tt><Tt x={0} y={724} s={46} cor={C.text} o={0.35 + 0.65 * a}>outra parede</Tt></g>}</g>; })}</g> : null}
          {q6 > 0.01 ? <g opacity={q6}><path d="M80 720 H1000" {...LJ} stroke={C.muted} strokeWidth={9} /><path d="M540 230 V720" {...LJ} stroke={A.hex} strokeWidth={16} /><Gt x={240} y={716} s={2.6} cor={C.text} /><Gt x={840} y={716} s={2.6} cor={C.text} /><Vi x1={330} y1={400} x2={760} y2={400} p={prog(t, c.d_dois - 0.6, 0.6, ease.inOut)} cor={A.hex} t={t} /><Vi x1={760} y1={530} x2={330} y2={530} p={prog(t, c.d_mostre - 0.5, 0.6, ease.inOut)} cor={A.hex} t={t} /><Tt x={240} y={290} s={52} cor={C.text}>dentro</Tt><Tt x={840} y={290} s={52} cor={C.text}>fora</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, qm - 0.12, 0.2))} size={58}>HOJE, <G>TUDO DE VIDRO</G></TituloFolha>
      <TituloFolha p={prog(t, qm + 0.13, 0.3) * (1 - prog(t, cj - 0.12, 0.2))} size={58}>E QUEM <G>VÊ VOCÊ?</G></TituloFolha>
      <TituloFolha p={prog(t, cj + 0.13, 0.3) * (1 - prog(t, cal - 0.12, 0.2))} size={58}>CONTE <G>AS JANELAS</G></TituloFolha>
      <TituloFolha p={prog(t, cal + 0.13, 0.3) * (1 - prog(t, sai - 0.12, 0.2))} size={58}>OLHE <G>DE FORA</G></TituloFolha>
      <TituloFolha p={prog(t, sai + 0.13, 0.3) * (1 - prog(t, dl - 0.12, 0.2))} size={58}>LEVE <G>UMA SAÍDA</G></TituloFolha>
      <TituloFolha p={prog(t, dl + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>MOSTRE <G>OS DOIS LADOS</G></TituloFolha>
    </div>
  );
};
