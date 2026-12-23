import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0114-15 — "Por que falamos meia" (grade 14/01/2027 · 15h · FORA DA BOLHA · Planta técnica v2).
 * Folha 1: o 6 com a etiqueta MEIA. Folha 2: meia dúzia e a linha com chiado. Folha 3: o que saiu × o que chegou no áudio.
 * Folha 4: o recado atravessa a parede (mergulho no lado do cliente). Folha 5: um, meia, zero; 15 h; repetir. Folha 6: igual dos dois lados.
 * Fontes: Gazeta de S.Paulo e Correio Braziliense; origem sem consenso ("a explicação mais contada"). Valores ilustrativos.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 34, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.03em" opacity={fade(p)}>{texto}</text>
);
const Gente: React.FC<{ x: number; y: number; s?: number; cor?: string; cheio?: boolean; o?: number }> = ({ x, y, s = 1, cor = C.text, cheio = false, o = 1 }) => o < 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-25 28 C-25 -3 25 -3 25 28 Z" fill={cheio ? cor : "#07080A"} stroke={cor} strokeWidth={5} strokeLinejoin="round" /><circle cy={-16} r={13} fill={cheio ? cor : "#07080A"} stroke={cor} strokeWidth={5} /></g>
);

/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;
const Ok: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${p})`}><circle r={30} fill={A.hex} /><path d="M-13 1 l9 10 l18 -22" fill="none" stroke="#01290B" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
/** Etiqueta pendurada por um fio. */
export const Etiqueta: React.FC<{ x: number; y: number; k: string; p: number; bal?: number }> = ({ x, y, k, p, bal = 0 }) => p < 0.01 ? null : <g opacity={fade(p)} transform={`translate(${x} ${y - 60 * (1 - p)}) rotate(${bal})`}><path d="M0 -96 V-52" stroke={A.hex} strokeWidth={8} /><rect x={-150} y={-56} width={300} height={124} rx={18} fill={aa(0.2)} stroke={A.hex} strokeWidth={10} /><text y={34} textAnchor="middle" fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={84}>{k}</text></g>;
/** Telefone de fio, em linha. */
export const Telefone: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="rgba(7,8,10,0.9)" stroke={cor} strokeWidth={9 / s} strokeLinejoin="round" strokeLinecap="round"><path d="M-110 90 L-74 -20 H74 L110 90 Z" /><path d="M-130 -30 q-10 -70 130 -70 q140 0 130 70 h-62 q0 -26 -68 -26 t-68 26 Z" /><circle cx={0} cy={36} r={34} />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={21 * Math.cos(i * 1.05)} cy={36 + 21 * Math.sin(i * 1.05)} r={3} fill={cor} strokeWidth={2} />)}</g>;
const Chiado: React.FC<{ x0: number; x1: number; y: number; t: number; p: number; amp: number; cor: string }> = ({ x0, x1, y, t, p, amp, cor }) => p < 0.01 ? null : <path d={"M" + Array.from({ length: 41 }).map((_, i) => `${x0 + ((x1 - x0) * i) / 40} ${y + (i === 0 || i === 40 ? 0 : amp * Math.sin(i * 2.4 + t * 23) * Math.sin(i * 0.9 - t * 7))}`).join(" L")} fill="none" stroke={cor} strokeWidth={7} strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 1.01`} />;
const Caixa: React.FC<{ x: number; y: number; w: number; h: number; cor: string; p?: number; cheio?: boolean }> = ({ x, y, w, h, cor, p = 1, cheio = false }) => p < 0.01 ? null : <rect x={x} y={y} width={w} height={h} rx={14} fill={cheio ? aa(0.18) : "rgba(7,8,10,0.9)"} stroke={cor} strokeWidth={9} opacity={fade(p)} />;
const CARD = { x: 600, y: 190, w: 370, h: 380 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

/* ------------------------------------------------ 1 · por que meia ------------------------------------------------ */
export const Seis: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.t_duzia - 0.95;
  if (t > fim + 0.4) return null;
  const p = prog(t, c.h_meia - 0.35, 0.35, ease.out), q = prog(t, c.h_seis - 0.3, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.02 }, { t: c.h_meia, s: 1.05, y: -6, e: ease.inOut }, { t: c.h_seis, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Tr d="M240 150 V700 M840 150 V700" p={prog(t, -0.6, 0.6)} w={5} cor={C.muted} /><Tr d="M240 170 H840" p={prog(t, -0.4, 0.6)} w={5} cor={C.muted} />
          <text x={450} y={630} textAnchor="middle" fill={q > 0.5 ? A.hex : C.text} fontFamily={F.sans} fontWeight={800} fontSize={560} opacity={prog(t, -0.6, 0.5)}>6</text>
          <Etiqueta x={770} y={360} k="MEIA" p={p} bal={7 * Math.sin((t - c.h_meia) * 5) * Math.exp(-Math.max(0, t - c.h_meia) * 1.2)} />
          <Rot x={540} y={800} texto="SEIS? MEIA?" p={q} cor={A.hex} size={56} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, fim, 0.2))} size={58}>POR QUE <G>MEIA</G>?</TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a origem ------------------------------------------------ */
export const Origem: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.t_duzia - 0.75, fim = c.p_chiado - 0.95;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const f = prog(t, c.t_telefone - 0.55, 0.35), ch = prog(t, c.t_chiado - 0.3, 0.4), tr = prog(t, c.t_tres - 0.35, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.02 }, { t: c.t_duzia + 0.4, s: 1.05, e: ease.inOut }, { t: c.t_telefone, s: 1.0, e: ease.inOut }, { t: c.t_tres, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {f < 0.99 ? <g opacity={1 - f}><Caixa x={110} y={190} w={860} h={330} cor={C.text} />{Array.from({ length: 12 }).map((_, i) => { const col = i % 6, lin = Math.floor(i / 6); const on = lin === 0 ? prog(t, c.t_duzia - 0.4 + col * 0.07, 0.15) : 0; return <ellipse key={i} cx={190 + col * 140} cy={278 + lin * 152} rx={46} ry={58} fill={on > 0.5 ? A.hex : "rgba(7,8,10,0.6)"} stroke={on > 0.5 ? A.hex : C.muted} strokeWidth={7} strokeDasharray={on > 0.5 ? undefined : "14 12"} />; })}<Rot x={540} y={640} texto="METADE DE 12" p={prog(t, c.t_duzia - 0.2, 0.25)} cor={C.text} size={48} /><Rot x={540} y={730} texto="MEIA DÚZIA = 6" p={prog(t, c.t_duzia + 0.05, 0.25)} cor={A.hex} size={60} /></g> : null}
          {f > 0.01 ? <g opacity={f}><Telefone x={240} y={340} s={1.1} /><Telefone x={840} y={340} s={1.1} cor={tr > 0.5 ? C.warn : C.text} /><Chiado x0={390} x1={690} y={330} t={t} p={1} amp={8 + 62 * ch} cor={ch > 0.5 ? C.warn : A.hex} />
            <Caixa x={90} y={530} w={260} h={130} cor={A.hex} cheio /><Tt x={220} y={620} s={76}>SEIS</Tt><Caixa x={730} y={530} w={260} h={130} cor={tr > 0.5 ? C.warn : C.muted} p={prog(t, c.t_chiado, 0.3)} /><Tt x={860} y={620} s={76} o={prog(t, c.t_chiado, 0.3)}>{tr > 0.5 ? "TRÊS?" : "…"}</Tt><Tr d="M370 595 H706 M680 572 L706 595 L680 618" p={prog(t, c.t_chiado, 0.4)} w={8} cor={C.muted} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.t_telefone - 0.65, 0.2))} size={58}>MEIA <G>DÚZIA</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_telefone - 0.4, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>LINHA COM <G>CHIADO</G></TituloFolha>
      <SeloPlanta texto="EXPLICAÇÃO MAIS CONTADA. FONTE: GAZETA DE S.PAULO" p={prog(t, c.t_telefone, 0.4)} />
    </div>
  );
};

/* ------------------------------------------------ 3 · hoje, no áudio ------------------------------------------------ */
const PAR: [string, string, string, string][] = [["160 MIL", "170 MIL", "p_sessenta", "p_setenta"], ["15 H", "18 H", "p_visita", "p_seis"]];
export const Erro: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.p_chiado - 0.7, fim = c.v_certo - 0.95;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.p_setenta, s: 1.04, y: -6, e: ease.inOut }, { t: c.p_seis, s: 1.05, y: -16, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g opacity={prog(t, ini + 0.1, 0.3)}><circle cx={150} cy={130} r={54} fill={aa(0.2)} stroke={A.hex} strokeWidth={9} /><path d="M134 102 L180 130 L134 158 Z" fill={A.hex} />{Array.from({ length: 26 }).map((_, i) => <path key={i} d={`M${240 + i * 28} ${130 - 10 - 40 * Math.abs(Math.sin(i * 1.7 + t * 6))} V${130 + 10 + 40 * Math.abs(Math.sin(i * 1.7 + t * 6))}`} stroke={(t - ini) / (fim - ini) > i / 26 ? A.hex : C.muted} strokeWidth={11} strokeLinecap="round" />)}</g>
          <Rot x={280} y={290} texto="SAIU" p={prog(t, ini + 0.4, 0.3)} cor={A.hex} size={48} /><Rot x={800} y={290} texto="CHEGOU" p={prog(t, ini + 0.4, 0.3)} cor={C.warn} size={48} />
          {PAR.map(([a, b2, k1, k2], i) => { const y = 340 + i * 220, p1 = prog(t, c[k1] - 0.45, 0.25), p2 = prog(t, c[k2] - 0.35, 0.25); return <g key={a}><Caixa x={90} y={y} w={380} h={160} cor={A.hex} p={p1} cheio /><Tt x={280} y={y + 108} s={82} o={p1}>{a}</Tt><Tr d={`M486 ${y + 80} H594 M568 ${y + 56} L594 ${y + 80} L568 ${y + 104}`} p={p2} w={9} cor={C.text} /><Caixa x={610} y={y} w={380} h={160} cor={C.warn} p={p2} /><Tt x={800} y={y + 108} s={82} o={p2}>{b2}</Tt></g>; })}
          <Rot x={540} y={810} texto="VALORES ILUSTRATIVOS" p={prog(t, c.p_sessenta, 0.3)} cor={C.text} size={34} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>HOJE, <G>NO ÁUDIO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 4 · o outro lado ------------------------------------------------ */
export const OutroLado: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_certo - 0.75;
  const mg = prog(t, c.a_truque - 1.05, 0.75, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA); const v = prog(t, c.v_lado - 1.3, 1.1, ease.inOut), ch = prog(t, c.v_lado - 0.25, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_lado, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <Caixa x={CARD.x} y={CARD.y} w={CARD.w} h={CARD.h} cor={ch > 0.5 ? C.warn : C.text} /><g opacity={ch}><Tt x={785} y={540} s={78}>170</Tt></g><g transform="translate(785 330) scale(2.4)"><Gente x={0} y={0} /></g>
          <g opacity={m.outros}><Caixa x={110} y={190} w={370} h={380} cor={A.hex} /><g transform="translate(295 330) scale(2.4)"><Gente x={0} y={0} cor={A.hex} cheio /></g><Tt x={295} y={540} s={78}>160</Tt>
            <Tr d="M540 150 V610" p={1} w={14} cor={C.muted} />{v > 0.01 && v < 0.99 ? <g transform={`translate(${340 + 390 * v} ${430 - 60 * Math.sin(Math.PI * v)})`}><circle r={26} fill={v < 0.5 ? A.hex : C.warn} /></g> : null}
            <Rot x={295} y={660} texto="O QUE VOCÊ DISSE" p={prog(t, ini + 0.3, 0.3)} cor={A.hex} size={36} /><Rot x={785} y={660} texto="O QUE CHEGOU" p={ch} cor={C.warn} size={36} /><Rot x={540} y={800} texto="VALE ESTE LADO" p={ch} cor={C.text} size={50} /></g></g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_truque - 1.05, 0.2))} size={58}>DO <G>OUTRO LADO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 5 · o truque do meia ------------------------------------------------ */
export const Truque: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_truque - 0.5, fim = c.d_igual - 1.0;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const hr = prog(t, c.a_quinze - 0.85, 0.35), rp = prog(t, c.a_repetir - 1.35, 0.35);
  const DIG: [string, string, number][] = [["1", "UM", c.a_zero - 0.95], ["6", "MEIA", c.a_zero - 0.5], ["0", "ZERO", c.a_zero - 0.1]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_zero, s: 1.04, e: ease.inOut }, { t: c.a_quinze, s: 1.0, e: ease.inOut }, { t: c.a_repetir, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {hr < 0.99 ? <g opacity={1 - hr}><Tt x={540} y={210} s={120} o={prog(t, ini + 0.2, 0.3)}>160 MIL</Tt><Tr d="M540 250 V340 M514 312 L540 340 L566 312" p={prog(t, c.a_algarismos - 0.6, 0.3)} w={9} cor={A.hex} />{DIG.map(([d, n, at], i) => { const p = prog(t, at, 0.18); const x = 120 + i * 290; return <g key={n}><Caixa x={x} y={380} w={260} h={270} cor={p > 0.5 ? A.hex : C.muted} cheio={p > 0.5} p={prog(t, c.a_algarismos - 0.5 + i * 0.08, 0.25)} /><Tt x={x + 130} y={582} s={190} o={p}>{d}</Tt><Rot x={x + 130} y={736} texto={n} p={p} cor={A.hex} size={60} /></g>; })}</g> : null}
          {hr > 0.01 && rp < 0.99 ? <g opacity={hr * (1 - rp)}><Caixa x={140} y={300} w={330} h={220} cor={C.warn} /><Tt x={305} y={400} s={62}>TRÊS DA</Tt><Tt x={305} y={474} s={62}>TARDE</Tt><Tr d="M490 410 H586 M560 386 L586 410 L560 434" p={1} w={9} cor={C.text} /><Caixa x={610} y={300} w={330} h={220} cor={A.hex} cheio p={prog(t, c.a_quinze - 0.4, 0.25)} /><Tt x={775} y={448} s={110} o={prog(t, c.a_quinze - 0.4, 0.25)}>15 H</Tt><Rot x={540} y={680} texto="DIGA QUINZE HORAS" p={prog(t, c.a_quinze - 0.1, 0.3)} cor={A.hex} size={56} /></g> : null}
          {rp > 0.01 ? <g opacity={rp}><g transform="translate(230 330) scale(2.7)"><Gente x={0} y={0} cor={A.hex} cheio /></g><g transform="translate(850 330) scale(2.7)"><Gente x={0} y={0} /></g><Tr d="M350 250 H730 M702 224 L730 250 L702 276" p={prog(t, c.a_repetir - 1.0, 0.4)} w={9} cor={C.text} /><Tr d="M730 420 H350 M378 394 L350 420 L378 446" p={prog(t, c.a_repetir - 0.35, 0.4)} w={11} cor={A.hex} /><Rot x={540} y={220} texto="160, 15 H" p={prog(t, c.a_repetir - 1.0, 0.3)} cor={C.text} size={46} /><Rot x={540} y={390} texto="160, 15 H" p={prog(t, c.a_repetir - 0.2, 0.3)} cor={A.hex} size={46} /><Rot x={540} y={690} texto="PEÇA PARA REPETIR" p={prog(t, c.a_repetir - 0.3, 0.3)} cor={A.hex} size={58} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_quinze - 0.95, 0.2))} size={58}>O TRUQUE <G>DO MEIA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_quinze - 0.7, 0.3) * (1 - prog(t, c.a_repetir - 1.45, 0.2))} size={58}>E O <G>HORÁRIO</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_repetir - 1.2, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>ANTES DE <G>DESLIGAR</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 6 · chegou ------------------------------------------------ */
export const Chegou: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.d_igual - 0.75;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const s = prog(t, c.d_chegou - 0.3, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - prog(t, c.cta_quer - 0.2, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.d_chegou, s: 1.05, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><Caixa x={100} y={240} w={360} h={270} cor={A.hex} cheio /><Tt x={280} y={416} s={130}>160</Tt><Caixa x={620} y={240} w={360} h={270} cor={A.hex} cheio /><Tt x={800} y={416} s={130}>160</Tt><path d="M500 350 H580 M500 400 H580" stroke={A.hex} strokeWidth={16} strokeLinecap="round" opacity={prog(t, c.d_igual - 0.2, 0.25)} />
          <Ok x={540} y={620} p={1.6 * s} /><Rot x={540} y={780} texto="O NÚMERO CHEGOU" p={s} cor={A.hex} size={58} /></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3)} size={58}>IGUAL DOS <G>DOIS LADOS</G></TituloFolha>
    </div>
  );
};
