import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A } from "../../NOV26/kit";
import { LINHA, Prancha, TRACO, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0201-18 — "A cozinha feita com cronômetro" (grade 01/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: o cronômetro e os passos; Frankfurt, 1926; a cozinha do vagão-restaurante; 1,90 × 3,40 m e dez mil unidades.
 * Folha 2 (mergulho): "cozinha ampla"; o caminho do jantar com os passos contados. Plantas ilustrativas; fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 390, y: 560, w: 300, h: 220 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Cronômetro (centro em 0); `v` são voltas do ponteiro. */
export const Crono: React.FC<{ v: number; s?: number; p?: number }> = ({ v, s = 1, p = 1 }) => <g transform={`scale(${s})`} opacity={p} {...LJ}><circle r={130} fill={ESC} stroke={A.hex} strokeWidth={14} /><path d="M0 -130 V-168 M-34 -174 H34 M96 -100 L122 -126" stroke={A.hex} strokeWidth={16} />{Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 -106 V-90" stroke={C.text} strokeWidth={7} transform={`rotate(${i * 30})`} />)}<path d="M0 14 V-84" stroke={C.warn} strokeWidth={10} transform={`rotate(${v * 360})`} /><circle r={11} fill={C.text} /></g>;
/** Pegada de passo na planta. */
const Pz: React.FC<{ x: number; y: number; g: number; o: number; cor?: string }> = ({ x, y, g, o, cor = A.hex }) => o < 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(${g})`} fill={cor} opacity={o}><ellipse cx={0} cy={-8} rx={10} ry={17} /><ellipse cx={0} cy={18} rx={8} ry={8} /></g>;
const andar = (pts: [number, number][], n: number) => { const seg = pts.slice(1).map((b, i) => Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1])), tot = seg.reduce((a, b) => a + b, 0); return Array.from({ length: n }, (_, k) => { let d = tot * (k + 0.5) / n, i = 0; while (i < seg.length - 1 && d > seg[i]) { d -= seg[i]; i++; } const f = d / seg[i], a = pts[i], b = pts[i + 1], g = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI + 90, r = (g - 90) * Math.PI / 180, lado = k % 2 ? 13 : -13; return [a[0] + (b[0] - a[0]) * f - Math.sin(r) * lado, a[1] + (b[1] - a[1]) * f + Math.cos(r) * lado, g] as [number, number, number]; }); };
const Passos: React.FC<{ pts: [number, number][]; n: number; p: number; cor?: string }> = ({ pts, n, p, cor }) => <g>{andar(pts, n).map(([x, y, g], i) => <Pz key={i} x={x} y={y} g={g} o={Math.max(0, Math.min(1, p * n - i))} cor={cor} />)}</g>;
/** Cozinha estreita em planta (canto em 0; 640 × 360 = 3,40 × 1,90 m). */
export const Coz: React.FC<{ p?: number; cor?: string }> = ({ p = 1, cor = C.text }) => <g><Tr d="M0 0 H640 V360 H0 V250 M0 110 V0" p={p} cor={cor} w={13} fill={ESC} /><Tr d="M14 100 H626 M14 262 H440 V346 M180 14 V100 M330 14 V100 M480 14 V100" p={p} cor={cor} w={7} /><g opacity={p} {...LJ} stroke={cor} strokeWidth={7}><rect x={204} y={30} width={100} height={52} rx={12} /><circle cx={380} cy={58} r={20} /><circle cx={432} cy={58} r={20} /><path d="M640 130 V230" stroke={A.hex} strokeWidth={14} /></g></g>;
/** Vagão-restaurante em elevação (820 × 300, base em 0). */
const Vagao: React.FC<{ p: number }> = ({ p }) => <g><Tr d="M-400 -40 V-220 Q-400 -262 -358 -262 H358 Q400 -262 400 -220 V-40 Z" p={p} cor={C.text} w={12} fill={ESC} /><path d="M-450 14 H450" stroke={C.muted} strokeWidth={8} opacity={p} /><g opacity={p}>{[-290, -170, 170, 290].map((x) => <circle key={x} cx={x} cy={-18} r={30} fill={DS.cor.fundo.base} stroke={C.text} strokeWidth={10} />)}{[-60, 50, 160, 270].map((x) => <rect key={x} x={x} y={-216} width={80} height={76} rx={8} fill="none" stroke={C.text} strokeWidth={8} />)}<rect x={-372} y={-230} width={250} height={170} rx={10} fill={DS.cor.acento.deep} stroke={A.hex} strokeWidth={11} /><path d="M-356 -110 H-138 M-300 -110 V-150 H-250 V-110 M-210 -110 V-136 H-170 V-110" stroke={A.hex} strokeWidth={8} {...LJ} /></g></g>;

/* ------------------------------------------------ 1 · Frankfurt, 1926 ------------------------------------------------ */
export const Frank: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.v_anuncio - 1.1, 0.6, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.v_anuncio - 1.5, 0.25);
  const ant = 1 - prog(t, c.p_minuscula - 1.4, 0.35), cr = prog(t, c.h_cronometro - 0.8, 0.3), pa = prog(t, 0.2, 3.0, ease.linear), ano = prog(t, c.t_frankfurt - 0.2, 0.3), conta = prog(t, c.t_anda - 0.3, 0.3);
  const trem = prog(t, c.p_minuscula - 1.0, 0.4) * (1 - prog(t, c.p_metro - 1.1, 0.3)), nova = prog(t, c.p_metro - 0.8, 0.5) * (1 - prog(t, c.p_dez - 0.7, 0.3)), mil = prog(t, c.p_dez - 0.4, 0.3);
  const MD: [string, number][] = [["anda", c.t_anda], ["espera", c.t_espera], ["abaixa", c.t_espera + 0.9]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.05 }, { t: c.h_cronometro, s: 1.0, e: ease.inOut }, { t: c.t_frankfurt, s: 1.02, e: ease.inOut }, { t: c.t_cansasse, s: 1.0, e: ease.inOut }, { t: c.t_anda, s: 1.02, e: ease.inOut }, { t: c.p_minuscula, s: 1.0, e: ease.inOut }, { t: c.p_trem, s: 1.02, e: ease.inOut }, { t: c.p_metro, s: 1.0, e: ease.inOut }, { t: c.p_dez, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {ant > 0.01 ? <g opacity={ant}><g opacity={1 - 0.7 * conta}><Tr d="M90 130 H650 V680 H90 Z M90 300 H180 M280 300 H330 M330 130 V200" p={prog(t, -0.3, 0.8)} cor={C.text} w={12} fill={ESC} /><g {...LJ} stroke={C.muted} strokeWidth={8}><rect x={120} y={160} width={120} height={90} /><rect x={500} y={160} width={120} height={110} /><rect x={120} y={540} width={130} height={110} /><rect x={480} y={560} width={140} height={90} /></g><Passos pts={[[180, 280], [540, 310], [200, 500], [540, 520], [560, 330], [220, 420], [470, 600]]} n={26} p={pa} cor={C.warn} /></g>
              <g transform={`translate(${820 + 20 * (1 - cr)} 330)`}><Crono v={t * 0.5} s={1.0} p={cr} /></g><Tt x={820} y={570} s={92} cor={A.hex} o={ano}>1926</Tt><Tt x={820} y={640} s={52} cor={C.muted} o={ano}>Frankfurt</Tt>
              {MD.map(([n, q], i) => { const k = prog(t, q - 0.25, 0.25, ease.out); return <g key={n} opacity={k} transform={`translate(${-30 * (1 - k)} ${230 + i * 160})`}><rect x={130} y={-62} width={470} height={120} rx={22} fill={ESC} stroke={A.hex} strokeWidth={10} /><Tt x={365} y={24} s={70}>{`quanto ${n}`}</Tt></g>; })}</g> : null}
            {trem > 0.01 ? <g opacity={trem}><g transform="translate(540 580)"><Vagao p={prog(t, c.p_minuscula - 0.9, 0.8)} /></g><Tt x={300} y={700} s={56} cor={A.hex} o={prog(t, c.p_trem - 0.6, 0.3)}>a cozinha do trem</Tt></g> : null}
            {nova > 0.01 ? <g opacity={nova}><g transform="translate(220 220)"><Coz p={prog(t, c.p_metro - 0.7, 0.8)} /></g><g opacity={prog(t, c.p_metro - 0.2, 0.3)}><path d="M220 160 H860 M220 140 V180 M860 140 V180 M160 220 V580 M140 220 H180 M140 580 H180" stroke={A.hex} strokeWidth={8} /><Tt x={540} y={136} s={60} cor={A.hex}>3,40 m</Tt><rect x={64} y={350} width={190} height={92} rx={16} fill={DS.cor.fundo.base} /><Tt x={160} y={418} s={54} cor={A.hex}>1,90 m</Tt></g><g transform="translate(0 0)"><Passos pts={[[350, 390], [640, 390]]} n={4} p={prog(t, c.p_metro + 0.6, 0.8, ease.linear)} /></g></g> : null}
            {mil > 0.01 ? <g opacity={mil}>{Array.from({ length: 24 }, (_, i) => { const k = prog(t, c.p_dez - 0.3 + i * 0.03, 0.2, ease.out); return <g key={i} opacity={k} transform={`translate(${96 + (i % 6) * 152} ${100 + Math.floor(i / 6) * 128}) scale(0.2)`}><Coz cor={A.hex} /></g>; })}<rect x={190} y={620} width={700} height={140} rx={24} fill={ESC} stroke={A.hex} strokeWidth={10} /><Tt x={540} y={716} s={76} cor={A.hex}>≈ 10 mil cozinhas</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={C.warn} strokeWidth={9} /><Tt x={540} y={690} s={62} cor={C.text}>anúncio</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_frankfurt - 0.5, 0.2))} size={58}>CADA PASSO, <G>MEDIDO</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_frankfurt - 0.2, 0.3) * (1 - prog(t, c.p_minuscula - 1.4, 0.2))} size={58}>ELA CONTOU <G>TUDO</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_minuscula - 1.0, 0.3) * (1 - prog(t, c.p_metro - 1.1, 0.2))} size={58}>APRENDEU <G>COM O TREM</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_metro - 0.8, 0.3) * (1 - prog(t, c.v_anuncio - 1.5, 0.2))} size={58}>A COZINHA <G>DE FRANKFURT</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o caminho do jantar ------------------------------------------------ */
const PT: [string, number, number][] = [["geladeira", 220, 250], ["pia", 560, 250], ["fogão", 800, 520]];
export const Jantar: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_anuncio - 0.65, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const an = 1 - prog(t, c.a_jantar - 1.3, 0.3), pl = prog(t, c.a_jantar - 0.95, 0.4) * (1 - prog(t, c.a_sete - 1.1, 0.3)), tx = prog(t, c.a_sete - 0.75, 0.35) * (1 - prog(t, c.d_elogio - 1.0, 0.3)), pf = prog(t, c.d_elogio - 0.65, 0.35);
  const r1 = prog(t, c.a_geladeira + 0.2, 1.0, ease.linear), r2 = prog(t, c.a_fogao - 0.6, 0.8, ease.linear), nq = Math.round(4 * r1 + 3 * r2), pn = prog(t, c.a_panela - 0.25, 0.25), q = prog(t, c.v_ampla - 0.1, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_ampla, s: 1.0, e: ease.inOut }, { t: c.a_jantar, s: 1.02, e: ease.inOut }, { t: c.a_fogao, s: 1.0, e: ease.inOut }, { t: c.a_passos, s: 1.02, e: ease.inOut }, { t: c.a_panela, s: 1.0, e: ease.inOut }, { t: c.a_sete, s: 1.02, e: ease.inOut }, { t: c.d_elogio, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {an > 0.01 ? <g opacity={an}><rect x={120} y={120} width={840} height={600} rx={26} fill={ESC} stroke={C.text} strokeWidth={12} /><g {...LJ} stroke={C.muted} strokeWidth={9}><rect x={170} y={170} width={740} height={260} rx={14} /><path d="M170 360 H910 M250 360 V290 H420 V360 M480 360 V250 H600 V360 M680 290 H840 V360" /></g><Tt x={540} y={540} s={92} cor={q > 0.5 ? C.warn : C.text}>cozinha ampla</Tt><Tt x={540} y={650} s={76} cor={C.warn} o={q}>ampla quanto?</Tt></g> : null}
          {pl > 0.01 ? <g opacity={pl}><Tr d="M90 130 H960 V680 H90 Z" p={prog(t, c.a_jantar - 0.9, 0.7)} cor={C.text} w={12} fill={ESC} /><path d="M330 330 H940 V680" fill="none" stroke={C.muted} strokeWidth={7} strokeDasharray="18 16" />
            <Passos pts={[[250, 400], [560, 400]]} n={4} p={r1} /><Passos pts={[[590, 430], [700, 520]]} n={3} p={r2} />
            {PT.map(([n, x, y], i) => { const k = prog(t, i === 0 ? c.a_geladeira - 0.3 : i === 1 ? c.a_geladeira + 0.9 : c.a_fogao - 0.25, 0.25, ease.out); return <g key={n} opacity={0.3 + 0.7 * k}><rect x={x - (i === 1 ? 105 : 120)} y={y - 82} width={i === 1 ? 210 : 240} height={130} rx={18} fill={k > 0.5 ? DS.cor.acento.deep : DS.cor.fundo.base} stroke={k > 0.5 ? A.hex : C.muted} strokeWidth={10} /><Tt x={x} y={y + 4} s={i ? 56 : 44} cor={k > 0.5 ? C.text : C.muted}>{n}</Tt></g>; })}
            <g opacity={prog(t, c.a_geladeira + 0.2, 0.2)}><Tt x={280} y={590} s={110} cor={A.hex}>{String(nq)}</Tt><Tt x={280} y={648} s={50} cor={A.hex}>passos</Tt></g><g opacity={pn} transform="translate(800 390)" {...LJ} stroke={C.warn} strokeWidth={10}><path d="M-52 -22 V34 H52 V-22 Z M-52 0 H-84 M52 0 H84 M-24 -44 q12 -18 0 -36 M24 -44 q12 -18 0 -36" fill="none" /></g></g> : null}
          {tx > 0.01 ? <g opacity={tx}><rect x={110} y={150} width={860} height={540} rx={26} fill={ESC} stroke={A.hex} strokeWidth={12} /><Tt x={540} y={262} s={62} cor={C.muted}>cozinha ampla</Tt><path d="M330 244 H750" stroke={C.warn} strokeWidth={13} strokeLinecap="round" /><Tt x={540} y={400} s={96} cor={A.hex}>7 passos</Tt><Tt x={540} y={484} s={56}>geladeira, pia e fogão</Tt><Tt x={540} y={606} s={56} o={prog(t, c.a_sete + 1.7, 0.3)}>bancada dos dois lados</Tt></g> : null}
          {pf > 0.01 ? <g opacity={pf}><g transform="translate(140 170) scale(1.25)"><Coz cor={A.hex} /></g><Passos pts={[[250, 395], [820, 395]]} n={7} p={prog(t, c.d_sete - 0.3, 0.9, ease.linear)} /><Tt x={540} y={735} s={76} cor={A.hex} o={prog(t, c.d_sete - 0.2, 0.25)}>7 passos</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_jantar - 1.3, 0.2))} size={58}>NO SEU <G>ANÚNCIO</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_jantar - 0.95, 0.3) * (1 - prog(t, c.a_sete - 1.1, 0.2))} size={58}>O CAMINHO <G>DO JANTAR</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_sete - 0.75, 0.3) * (1 - prog(t, c.d_elogio - 1.0, 0.2))} size={58}>ESCREVA <G>ASSIM</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_elogio - 0.65, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>AMPLA <G>É ELOGIO</G></TituloFolha>
    </div>
  );
};
