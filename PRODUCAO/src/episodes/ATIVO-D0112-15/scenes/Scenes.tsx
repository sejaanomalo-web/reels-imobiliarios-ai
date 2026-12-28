import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0112-15 — "A fila do pronto-socorro" (grade 12/01/2027 · 15h · FORA DA BOLHA · Planta técnica v2).
 * Folha 1: a recepção em planta, quem chegou por último entra primeiro. Folha 2: tempos-alvo do Protocolo de Manchester em escala. Folha 3: quem grita × quem não pode esperar.
 * Folha 4: as suas mensagens (mergulho). Folha 5: a triagem pelo prazo. Folha 6: pergunte.
 * Fontes: Revista Latino-Americana de Enfermagem (USP), Sanar, Secretaria da Saúde da Bahia. Prazos e nomes ilustrativos.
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

const T0 = 60;
/** Recepção em planta: porta embaixo, cadeiras e sala de avaliação à direita. */
export const Recepcao: React.FC<{ p: number; anda: number; sala: number }> = ({ p, anda, sala }) => { const K: [number, number][] = [[586, 690], [586, 520], [700, 380], [850, 300]]; const n = Math.min(2, Math.floor(anda * 3)), f = anda * 3 - n; const px = K[n][0] + (K[n + 1][0] - K[n][0]) * f, py = K[n][1] + (K[n + 1][1] - K[n][1]) * f; return <g>
  {sala > 0.01 ? <rect x={724} y={64} width={242} height={330} fill={aa(0.18)} opacity={sala} /> : null}
  <Tr d={`M510 700 H110 V${T0} H970 V700 H662 M720 ${T0} V330 M720 400 H970`} p={p} w={10} /><Rot x={845} y={120} texto="SALA" p={p} cor={sala > 0.5 ? A.hex : C.text} size={40} />
  {[0, 1, 2, 3, 4, 5].map((i) => { const x = 190 + (i % 3) * 145, y = 190 + Math.floor(i / 3) * 210; return <g key={i} opacity={fade(clamp01(p * 2 - i * 0.12))}><path d={`M${x - 52} ${y + 46} V${y - 16} M${x + 52} ${y + 46} V${y - 16} M${x - 52} ${y + 46} H${x + 52}`} fill="none" stroke={C.muted} strokeWidth={6} strokeLinecap="round" /><Gente x={x} y={y} s={1.3} /><Rot x={x} y={y + 92} texto={`${i + 1}º`} p={1} cor={C.muted} size={34} /></g>; })}
  <path d="M586 690 L586 520 L700 380 L850 300" fill="none" stroke={A.hex} strokeWidth={9} strokeDasharray="22 16" opacity={0.9 * (anda > 0.01 ? 1 : 0)} strokeLinejoin="round" /><Gente x={px} y={py} s={1.6} cor={A.hex} cheio o={p} /></g>; };
const LISTA: [string, string, string][] = [["LUÍS", "1 ANO", "9:02"], ["BIA", "3 MESES", "9:15"], ["CAIO", "30 DIAS", "9:40"]];
const Linha: React.FC<{ y: number; nome: string; dir: string; cor?: string; o?: number; ok?: number; sub?: string }> = ({ y, nome, dir, cor = C.muted, o = 1, ok = 0, sub }) => o < 0.01 ? null : <g opacity={o} transform={`translate(0 ${y})`}><rect x={130} y={0} width={820} height={164} rx={14} fill={cor === A.hex ? aa(0.16) : "rgba(7,8,10,0.9)"} stroke={cor} strokeWidth={8} /><circle cx={214} cy={82} r={42} fill="none" stroke={cor === C.muted ? C.text : cor} strokeWidth={6} /><circle cx={214} cy={70} r={13} fill={cor === C.muted ? C.text : cor} /><path d="M190 108 q24 -24 48 0" fill="none" stroke={cor === C.muted ? C.text : cor} strokeWidth={7} strokeLinecap="round" /><text x={290} y={sub ? 76 : 104} fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={62}>{nome}</text>{sub ? <text x={290} y={128} fill={A.hex} fontFamily={M} fontWeight={700} fontSize={34}>{sub}</text> : null}<text x={ok > 0.01 ? 830 : 910} y={102} textAnchor="end" fill={cor === C.muted ? C.text : cor} fontFamily={M} fontWeight={700} fontSize={48}>{dir}</text><Ok x={888} y={82} p={ok} /></g>;
const CARD = { x: 130, y: 90, w: 820, h: 164 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

/* ------------------------------------------------ 1 · a recepção ------------------------------------------------ */
export const Fila: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.t_enfermeiro - 0.75;
  if (t > fim + 0.4) return null;
  const an = prog(t, c.h_atendido - 1.0, 1.5, ease.inOut), u = prog(t, 0.5, 0.3) * (1 - prog(t, c.h_atendido - 0.5, 0.25));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.02 }, { t: c.h_chega, s: 1.0, e: ease.inOut }, { t: c.h_bem, s: 1.05, x: -20, y: 6, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Recepcao p={prog(t, -0.8, 1.0, ease.inOut)} anda={an} sala={prog(t, c.h_atendido + 0.2, 0.3)} />
          <Rot x={540} y={800} texto="CHEGOU POR ÚLTIMO" p={u} cor={C.text} size={46} /><Rot x={540} y={800} texto="ENTROU PRIMEIRO" p={prog(t, c.h_atendido - 0.2, 0.3)} cor={A.hex} size={46} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, fim, 0.2))} size={58}>A FILA DO <G>HOSPITAL</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · tempos-alvo ------------------------------------------------ */
export const Tempos: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.t_enfermeiro - 0.55, fim = c.p_alto - 2.0;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const av = 1 - prog(t, c.t_manchester - 1.0, 0.3), tb = prog(t, c.t_manchester - 0.8, 0.35);
  const L: [string, number, number][] = [["NA HORA", 0, c.t_emergencia - 0.1], ["10 MIN", 10, c.t_emergencia + 0.9], ["1 HORA", 60, c.t_emergencia + 1.2], ["2 HORAS", 120, c.t_emergencia + 1.5], ["4 HORAS", 240, c.t_quatro - 0.4]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.t_tempo, s: 1.04, e: ease.inOut }, { t: c.t_manchester, s: 1.0, e: ease.inOut }, { t: c.t_quatro, s: 1.04, y: -14, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {av > 0.01 ? <g opacity={av}><Tr d="M230 610 H850 M330 610 V460 H750 V610" p={prog(t, ini, 0.6)} w={9} /><g transform="translate(330 360) scale(3.4)"><Gente x={0} y={0} cor={A.hex} cheio /></g><g transform="translate(750 360) scale(3.4)"><Gente x={0} y={0} /></g><g opacity={prog(t, c.t_tempo - 0.4, 0.3)}><circle cx={540} cy={210} r={104} fill="rgba(7,8,10,0.9)" stroke={A.hex} strokeWidth={10} /><path d={`M540 210 V140 M540 210 L${540 + 52 * Math.cos(t * 1.8)} ${210 + 52 * Math.sin(t * 1.8)}`} stroke={C.text} strokeWidth={10} strokeLinecap="round" /></g><Rot x={330} y={690} texto="AVALIA" p={prog(t, ini + 0.3, 0.3)} cor={A.hex} size={42} /><Rot x={750} y={690} texto="ESPERA" p={prog(t, ini + 0.3, 0.3)} cor={C.text} size={42} /></g> : null}
          {tb > 0.01 ? <g opacity={tb}><Tr d="M380 60 V690" p={tb} w={8} />{L.map(([k, m, at], i) => { const p = prog(t, at, 0.5, ease.inOut), y = 80 + i * 126, u = i === 0; return <g key={k}><text x={350} y={y + 58} textAnchor="end" fill={u ? A.hex : C.text} fontFamily={F.sans} fontWeight={800} fontSize={54} opacity={0.25 + 0.75 * fade(p)}>{k}</text>{m === 0 ? <circle cx={404} cy={y + 40} r={22 * fade(p)} fill={A.hex} /> : <rect x={386} y={y + 6} width={(m / 240) * 540 * p} height={68} rx={6} fill="rgba(7,8,10,0.6)" stroke={C.text} strokeWidth={7} opacity={fade(p)} />}</g>; })}<Rot x={540} y={756} texto="TEMPO-ALVO DE ESPERA" p={tb} size={38} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.t_manchester - 1.0, 0.2))} size={58}>CADA UM, <G>UM TEMPO</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_manchester - 0.6, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>PROTOCOLO <G>MANCHESTER</G></TituloFolha>
      <SeloPlanta texto="FONTES: USP E SANAR" p={prog(t, c.t_manchester, 0.4)} />
    </div>
  );
};

/* ------------------------------------------------ 3 · o critério ------------------------------------------------ */
export const Criterio: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.p_alto - 1.8, fim = c.v_mensagens - 1.0;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const v = prog(t, c.p_esperar - 0.9, 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.p_alto, s: 1.04, x: 16, e: ease.inOut }, { t: c.p_esperar, s: 1.04, x: -16, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><Tr d="M110 620 H970 M540 110 V620" p={prog(t, ini, 0.5)} w={8} />
          <g opacity={1 - 0.6 * v}><g transform="translate(320 460) scale(4)"><Gente x={0} y={0} /></g>{[0, 1, 2].map((i) => <path key={i} d={`M${410 + i * 34} ${360 - i * 22} q${34 + i * 10} ${46 + i * 22} 0 ${92 + i * 44}`} fill="none" stroke={C.warn} strokeWidth={11} strokeLinecap="round" opacity={prog(t, c.p_alto - 0.4, 0.3) * (0.4 + 0.6 * Math.abs(Math.sin(t * 7 - i)))} />)}<Rot x={320} y={700} texto="GRITA MAIS" p={prog(t, c.p_alto - 0.5, 0.3)} cor={C.warn} size={46} /></g>
          <g transform="translate(760 460) scale(4)"><Gente x={0} y={0} cor={v > 0.5 ? A.hex : C.text} cheio={v > 0.5} /></g><Rot x={760} y={700} texto="NÃO PODE ESPERAR" p={v} cor={A.hex} size={38} /><Tr d="M760 270 V150 M722 196 L760 146 L798 196" p={v} cor={A.hex} w={13} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>QUEM VEM <G>PRIMEIRO?</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 4 · as suas mensagens ------------------------------------------------ */
export const Mensagens: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_mensagens - 0.8;
  const mg = prog(t, c.a_triagem - 1.15, 0.75, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA); const ch = prog(t, c.v_chegada - 0.5, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_chegada, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}><Linha y={90} nome={LISTA[0][0]} dir={LISTA[0][2]} cor={ch > 0.5 ? C.warn : C.muted} o={prog(t, ini + 0.1, 0.25)} /><g opacity={m.outros}>{[1, 2].map((i) => <Linha key={i} y={90 + i * 200} nome={LISTA[i][0]} dir={LISTA[i][2]} o={prog(t, ini + 0.1 + i * 0.15, 0.25)} />)}
          <Rot x={540} y={780} texto="POR URGÊNCIA?" p={prog(t, c.v_urgencia - 0.3, 0.3) * (1 - ch)} cor={C.text} size={48} /><Rot x={540} y={780} texto="OU POR CHEGADA?" p={ch} cor={C.warn} size={48} /></g></g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_triagem - 1.15, 0.2))} size={58}>SUAS <G>MENSAGENS</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 5 · a triagem ------------------------------------------------ */
export const Triagem: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_triagem - 0.65, fim = c.d_prazo - 1.15;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const q = prog(t, c.a_triagem + 0.05, 0.3) * (1 - prog(t, c.a_trinta - 1.35, 0.3)), l = prog(t, c.a_trinta - 1.15, 0.35), s = prog(t, c.a_trinta - 0.2, 0.7, ease.inOut), an = prog(t, c.a_ano - 0.2, 0.3), nn = prog(t, c.a_ninguem - 0.3, 0.3);
  const Y = [90 + 400 * s, 290, 490 - 400 * s];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_quando, s: 1.04, e: ease.inOut }, { t: c.a_trinta, s: 1.0, e: ease.inOut }, { t: c.a_ano, s: 1.03, y: -8, e: ease.inOut }, { t: c.a_ninguem, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q > 0.01 ? <g opacity={q}><path d="M170 170 H910 Q950 170 950 210 V500 Q950 540 910 540 H420 L340 620 V540 H170 Q130 540 130 500 V210 Q130 170 170 170 Z" fill="rgba(7,8,10,0.9)" stroke={A.hex} strokeWidth={10} strokeLinejoin="round" /><text x={540} y={322} textAnchor="middle" fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={76}>Até quando você</text><text x={540} y={430} textAnchor="middle" fill={A.hex} fontFamily={F.sans} fontWeight={800} fontSize={76}>precisa se mudar?</text></g> : null}
          {[0, 1, 2].map((i) => <Linha key={i} y={Y[i]} nome={LISTA[i][0]} dir={LISTA[i][1]} o={l} cor={i === 2 && s > 0.3 ? A.hex : C.muted} sub={i === 0 && an > 0.5 ? "RETORNO: 10/03" : undefined} ok={nn} />)}
          <Rot x={540} y={780} texto="PRIMEIRO, QUEM TEM PRAZO" p={prog(t, c.a_trinta, 0.3) * (1 - prog(t, c.a_ninguem - 0.6, 0.25))} cor={A.hex} size={42} /><Rot x={540} y={780} texto="TODOS COM RESPOSTA" p={nn} cor={A.hex} size={46} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>A SUA <G>TRIAGEM</G></TituloFolha>
      <SeloPlanta texto="NOMES E PRAZOS ILUSTRATIVOS" p={l} />
    </div>
  );
};

/* ------------------------------------------------ 6 · pergunte ------------------------------------------------ */
export const Prazo: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.d_prazo - 0.95;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const g = prog(t, c.d_pergunte - 0.35, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - prog(t, c.cta_quer - 0.2, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.d_pergunte, s: 1.05, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform="translate(540 560) scale(5)"><Gente x={0} y={0} cor={g > 0.5 ? A.hex : C.text} cheio={g > 0.5} /></g>
          <g opacity={0.25 + 0.75 * g}><rect x={390} y={80} width={300} height={250} rx={18} fill="rgba(7,8,10,0.9)" stroke={g > 0.5 ? A.hex : C.muted} strokeWidth={10} strokeDasharray={g > 0.5 ? undefined : "18 14"} /><path d="M390 150 H690 M460 50 V110 M620 50 V110" stroke={g > 0.5 ? A.hex : C.muted} strokeWidth={10} strokeLinecap="round" /><text x={540} y={284} textAnchor="middle" fill={g > 0.5 ? A.hex : C.muted} fontFamily={F.sans} fontWeight={800} fontSize={110}>{g > 0.5 ? "30" : "?"}</text></g>
          <Rot x={540} y={800} texto="O PRAZO NÃO APARECE" p={prog(t, ini + 0.2, 0.3) * (1 - g)} cor={C.text} size={44} /><Rot x={540} y={800} texto="PERGUNTE" p={g} cor={A.hex} size={56} /></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3)} size={58}>PERGUNTE <G>O PRAZO</G></TituloFolha>
    </div>
  );
};
