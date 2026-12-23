import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0113-15 — "O limite de velocidade da legenda" (grade 13/01/2027 · 15h · FORA DA BOLHA · Planta técnica v2).
 * Folha 1: a tela com legenda e o velocímetro. Folha 2: 17 caracteres por segundo, e a frase que encolhe. Folha 3: a conta do anúncio (58 caracteres, 3,4 s × 1 s).
 * Folha 4: ele não teve tempo (mergulho no vídeo). Folha 5: uma ideia por cena e a leitura em voz alta. Folha 6: enfeite.
 * Fonte: Netflix, Brazilian Portuguese Timed Text Style Guide. Vídeo do imóvel ilustrativo; sem logo de terceiros.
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

/** Tela em linha com cena simples; `x,y,w,h` em unidades da prancha. */
export const Tela: React.FC<{ p: number; x?: number; y?: number; w?: number; h?: number; cor?: string; imovel?: boolean }> = ({ p, x = 130, y = 70, w = 820, h = 440, cor = C.text, imovel = false }) => p < 0.01 ? null : <g opacity={fade(clamp01(p * 2))}><rect x={x} y={y} width={w} height={h} rx={16} fill="rgba(7,8,10,0.9)" stroke={cor} strokeWidth={9} />{imovel ? <g fill="none" stroke={C.muted} strokeWidth={6} strokeLinejoin="round"><path d={`M${x} ${y + h * 0.72} H${x + w} M${x + w * 0.12} ${y + h * 0.72} V${y + h * 0.5} H${x + w * 0.42} V${y + h * 0.72} M${x + w * 0.62} ${y + h * 0.16} H${x + w * 0.88} V${y + h * 0.5} H${x + w * 0.62} Z M${x + w * 0.75} ${y + h * 0.16} V${y + h * 0.5}`} /></g> : <g><g transform={`translate(${x + w * 0.34} ${y + h * 0.42}) scale(${h / 150})`}><Gente x={0} y={0} /></g><g transform={`translate(${x + w * 0.66} ${y + h * 0.42}) scale(${h / 150})`}><Gente x={0} y={0} /></g></g>}</g>;
/** Velocímetro: `v` 0–1 do ponteiro. */
export const Veloc: React.FC<{ x: number; y: number; r: number; v: number; p: number; cor: string }> = ({ x, y, r, v, p, cor }) => p < 0.01 ? null : <g opacity={fade(p)} strokeLinecap="round"><path d={`M${x - r} ${y} A${r} ${r} 0 0 1 ${x + r} ${y}`} fill="none" stroke={C.muted} strokeWidth={16} /><path d={`M${x - r} ${y} A${r} ${r} 0 0 1 ${x + r} ${y}`} fill="none" stroke={cor} strokeWidth={16} pathLength={1} strokeDasharray={`${v} 1.01`} /><path d={`M${x} ${y} L${x - Math.cos(Math.PI * v) * r * 0.74} ${y - Math.sin(Math.PI * v) * r * 0.74}`} stroke={C.text} strokeWidth={11} /><circle cx={x} cy={y} r={15} fill={C.text} /></g>;
const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const CARD = { x: 270, y: 80, w: 540, h: 330 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

/* ------------------------------------------------ 1 · o limite ------------------------------------------------ */
export const Limite: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.t_netflix - 0.85;
  if (t > fim + 0.4) return null;
  const s = prog(t, c.h_seu - 0.45, 0.3), osc = 0.03 * Math.sin(t * 9);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.02 }, { t: c.h_limite, s: 1.05, y: -10, e: ease.inOut }, { t: c.h_seu, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g opacity={1 - s}><Tela p={prog(t, -0.8, 0.8)} /><Tt x={540} y={470} s={54} o={prog(t, 0.05, 0.25)}>Te espero em casa.</Tt></g>
          <g opacity={s}><Tela p={1} imovel cor={C.warn} /><rect x={150} y={326} width={780} height={176} rx={12} fill="rgba(7,8,10,0.88)" />{[0, 1, 2].map((i) => <Tt key={i} x={540} y={380 + i * 54} s={42} o={Math.floor(t * 5) % 3 === 0 ? 0.25 : 1}>{["APARTAMENTO COM TRÊS QUARTOS,", "DUAS VAGAS, VARANDA GOURMET,", "PISCINA E MUITO MAIS"][i]}</Tt>)}</g>
          <Veloc x={540} y={740} r={150} v={(s > 0.5 ? 0.97 : 0.4 * prog(t, 0.2, 0.9, ease.inOut)) + osc} p={prog(t, -0.3, 0.4)} cor={s > 0.5 ? C.warn : A.hex} />
          <Rot x={540} y={810} texto="COM LIMITE" p={prog(t, c.h_limite - 0.3, 0.3) * (1 - s)} cor={A.hex} size={44} /><Rot x={540} y={810} texto="SEM LIMITE" p={s} cor={C.warn} size={44} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.h_seu - 0.55, 0.15))} size={58}>LEGENDA DE <G>FILME</G></TituloFolha>
      <TituloFolha p={prog(t, c.h_seu - 0.35, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>TEXTO DO <G>SEU VÍDEO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · 17 por segundo ------------------------------------------------ */
const CURTA = "TE ESPERO EM CASA", LONGA = "EU VOU TE ESPERAR HOJE LÁ EM CASA";
export const Regra: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.t_netflix - 0.65, fim = c.p_apartamento - 0.95;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const n = Math.floor(17 * prog(t, c.t_dezessete - 0.9, 1.0, ease.linear) + 0.001), lg = prog(t, c.t_cabe - 1.0, 0.35), en = prog(t, c.t_encolhe - 0.35, 0.45, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.t_dezessete, s: 1.04, e: ease.inOut }, { t: c.t_cabe, s: 1.0, e: ease.inOut }, { t: c.t_encolhe, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Tela p={prog(t, ini, 0.5)} x={300} y={50} w={480} h={250} />
          {[...CURTA].map((l, i) => { const x = 116 + i * 50; const on = i < n; return <g key={i}><rect x={x} y={370} width={46} height={84} rx={6} fill={on ? aa(0.18) : "rgba(7,8,10,0.6)"} stroke={on ? A.hex : C.muted} strokeWidth={5} opacity={prog(t, ini + 0.2 + i * 0.02, 0.2)} />{on && l !== " " ? <text x={x + 23} y={429} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={46}>{l}</text> : null}</g>; })}
          <Tr d="M116 500 V540 M962 500 V540 M116 520 H962" p={prog(t, c.t_dezessete - 0.4, 0.4)} w={7} cor={A.hex} /><Rot x={540} y={606} texto="1 SEGUNDO = 17 CARACTERES" p={prog(t, c.t_dezessete - 0.1, 0.3)} cor={A.hex} size={48} />
          {lg > 0.01 ? <g opacity={lg}><rect x={540 - (en < 0.5 ? 440 : 250)} y={660} width={en < 0.5 ? 880 : 500} height={100} rx={14} fill={en < 0.5 ? "rgba(7,8,10,0.9)" : aa(0.18)} stroke={en < 0.5 ? C.warn : A.hex} strokeWidth={8} /><text x={540} y={726} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={en < 0.5 ? 42 : 44}>{en < 0.5 ? LONGA : CURTA}</text></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.t_cabe - 1.1, 0.2))} size={58}>LIMITE DE <G>LEITURA</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_cabe - 0.85, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>NÃO COUBE? <G>ENCOLHE</G></TituloFolha>
      <SeloPlanta texto="FONTE: GUIA DE LEGENDAS DA NETFLIX, PT-BR" p={prog(t, ini + 0.4, 0.4)} />
    </div>
  );
};

/* ------------------------------------------------ 3 · a conta ------------------------------------------------ */
export const Conta: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.p_apartamento - 0.75, fim = c.v_ignorou - 0.75;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const n = Math.round(58 * prog(t, c.p_cinquenta - 1.0, 1.2, ease.linear)), u = prog(t, c.p_segundos - 1.0, 1.1, ease.inOut), v = prog(t, c.p_um - 0.35, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.02 }, { t: c.p_cinquenta, s: 1.0, e: ease.inOut }, { t: c.p_segundos, s: 1.03, y: -10, e: ease.inOut }, { t: c.p_um, s: 1.05, y: -14, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <rect x={130} y={50} width={820} height={290} rx={16} fill="rgba(7,8,10,0.9)" stroke={C.text} strokeWidth={9} opacity={prog(t, ini, 0.3)} />{["Apartamento com três", "quartos, duas vagas", "e varanda gourmet"].map((l, i) => <Tt key={l} x={540} y={138 + i * 78} s={64} o={prog(t, c.p_apartamento - 0.4 + i * 0.75, 0.3)}>{l}</Tt>)}
          <Tt x={540} y={456} s={84} cor={A.hex} o={prog(t, c.p_cinquenta - 1.0, 0.25)}>{`${n} caracteres`}</Tt>
          <g opacity={prog(t, c.p_segundos - 1.3, 0.3)}><Tr d="M150 760 H950" p={1} w={8} />{[0, 1, 2, 3, 4].map((i) => <g key={i}><path d={`M${150 + i * 200} 744 V776`} stroke={C.text} strokeWidth={8} /><Rot x={150 + i * 200 - (i === 4 ? 22 : 0)} y={826} texto={`${i} S`} p={1} cor={C.text} size={38} /></g>)}
            <rect x={150} y={520} width={682 * u} height={84} rx={8} fill={aa(0.22)} stroke={A.hex} strokeWidth={8} /><text x={174} y={579} fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={48} opacity={prog(t, c.p_segundos - 0.3, 0.3)}>PRECISA DE 3,4 S</text></g>
          {v > 0.01 ? <g opacity={v}><rect x={150} y={636} width={200} height={84} rx={8} fill="rgba(7,8,10,0.9)" stroke={C.warn} strokeWidth={9} /><text x={378} y={696} fill={C.warn} fontFamily={F.sans} fontWeight={800} fontSize={48}>FICOU 1 S</text></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>FAÇA <G>A CONTA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 4 · sem tempo ------------------------------------------------ */
export const SemTempo: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_ignorou - 0.55;
  const mg = prog(t, c.a_ideia - 1.0, 0.75, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA); const v = prog(t, c.v_tempo - 0.5, 0.3); const pisca = ((t - ini) % 1.5) < 0.5 ? 1 : 0.1;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_tempo, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}><Tela p={1} x={CARD.x} y={CARD.y} w={CARD.w} h={CARD.h} imovel cor={C.text} /><rect x={290} y={228} width={500} height={112} rx={10} fill="rgba(7,8,10,0.88)" /><g opacity={pisca}><Tt x={540} y={270} s={38}>APARTAMENTO COM TRÊS</Tt><Tt x={540} y={320} s={38}>QUARTOS, DUAS VAGAS E</Tt></g>
          <g opacity={m.outros}><g transform="translate(540 640) scale(3.6)"><Gente x={0} y={0} cor={v > 0.5 ? A.hex : C.text} cheio={v > 0.5} /></g><path d="M400 520 L430 440 M680 520 L650 440" stroke={v > 0.5 ? A.hex : C.muted} strokeWidth={8} strokeLinecap="round" strokeDasharray="18 14" /><Rot x={540} y={806} texto="IGNOROU?" p={prog(t, c.v_ignorou - 0.2, 0.3) * (1 - v)} cor={C.text} size={48} /><Rot x={540} y={806} texto="NÃO DEU TEMPO DE LER" p={v * (1 - prog(t, c.a_ideia - 1.15, 0.2))} cor={A.hex} size={48} /></g></g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_ideia - 1.0, 0.2))} size={58}>O CLIENTE <G>TENTOU LER</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 5 · uma ideia por cena ------------------------------------------------ */
export const UmaIdeia: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_ideia - 0.5, fim = c.d_some - 1.0;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const le = prog(t, c.a_leia - 0.35, 0.35), ct = prog(t, c.a_corte - 0.3, 0.35);
  const lendo = prog(t, c.a_leia, c.a_acabou - c.a_leia, ease.linear);
  const CEN: [string, number][] = [["3 quartos", c.a_quartos - 0.35], ["2 vagas", c.a_vagas - 0.35]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_quartos, s: 1.03, e: ease.inOut }, { t: c.a_leia, s: 1.0, e: ease.inOut }, { t: c.a_corte, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {le < 0.99 ? <g opacity={1 - le}>{CEN.map(([k, at], i) => { const p = prog(t, at, 0.3); const x = 90 + i * 470; return <g key={k}><Tela p={0.4 + 0.6 * p} x={x} y={150} w={430} h={440} imovel cor={p > 0.5 ? A.hex : C.muted} /><Tt x={x + 215} y={550} s={70} o={p}>{k}</Tt><Rot x={x + 215} y={680} texto={`CENA ${i + 1}`} p={1} cor={p > 0.5 ? A.hex : C.text} size={42} /></g>; })}<Tr d="M526 370 H554" p={1} w={8} /></g> : null}
          {le > 0.01 ? <g opacity={le}><Tela p={1} x={330} y={60} w={620} h={400} imovel cor={ct > 0.5 ? A.hex : C.text} /><Tt x={640} y={420} s={ct > 0.5 ? 84 : 46}>{ct > 0.5 ? "Varanda" : "Linda varanda gourmet"}</Tt>
            <g transform="translate(190 330) scale(3)"><Gente x={0} y={0} cor={A.hex} cheio /></g>{[0, 1].map((i) => <path key={i} d={`M${268 + i * 26} ${268 - i * 14} q${20 + i * 6} ${30 + i * 14} 0 ${60 + i * 28}`} fill="none" stroke={A.hex} strokeWidth={9} strokeLinecap="round" opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 7 - i))} />)}
            {([["CENA", ct > 0.5 ? 1 : Math.min(1, lendo * 1.45), ct > 0.5 ? 380 : 380, C.text], ["LEITURA", ct > 0.5 ? 1 : lendo, ct > 0.5 ? 300 : 640, ct > 0.5 ? A.hex : C.warn]] as [string, number, number, string][]).map(([k, p, w, cor], i) => <g key={k}><text x={270} y={590 + i * 120} textAnchor="end" fill={C.text} fontFamily={M} fontWeight={700} fontSize={42}>{k}</text><rect x={300} y={548 + i * 120} width={w * p} height={60} rx={8} fill={cor === C.text ? "rgba(244,244,242,0.16)" : cor === A.hex ? aa(0.22) : "rgba(7,8,10,0.9)"} stroke={cor} strokeWidth={7} /></g>)}
            <path d="M680 520 V740" stroke={C.muted} strokeWidth={6} strokeDasharray="14 12" /></g> : null}
          <Rot x={540} y={810} texto="ACABOU ANTES?" p={prog(t, c.a_acabou - 0.3, 0.3) * (1 - ct)} cor={C.warn} size={46} /><Rot x={540} y={810} texto="CORTE PALAVRAS" p={ct} cor={A.hex} size={48} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_leia - 0.45, 0.2))} size={58}>UMA IDEIA <G>POR CENA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_leia - 0.2, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>LEIA EM <G>VOZ ALTA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 6 · enfeite ------------------------------------------------ */
export const Enfeite: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.d_some - 0.75;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const s = prog(t, c.d_some - 0.1, 0.5), e = prog(t, c.d_enfeite - 0.35, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - prog(t, c.cta_quer - 0.2, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.d_enfeite, s: 1.05, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><Tela p={1} x={130} y={90} w={820} h={560} imovel cor={e > 0.5 ? C.warn : C.text} /><rect x={150} y={360} width={780} height={180} rx={12} fill="rgba(7,8,10,0.88)" /><Tt x={540} y={430} s={60} o={1 - 0.88 * s}>Três quartos, duas vagas</Tt><Tt x={540} y={510} s={60} o={1 - 0.88 * s}>e varanda gourmet</Tt>
          <Rot x={540} y={800} texto="SUMIU ANTES DA LEITURA" p={s * (1 - e)} cor={C.text} size={46} /><Rot x={540} y={800} texto="VIROU ENFEITE" p={e} cor={C.warn} size={54} /></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3)} size={58}>DÊ TEMPO <G>PARA LER</G></TituloFolha>
    </div>
  );
};
