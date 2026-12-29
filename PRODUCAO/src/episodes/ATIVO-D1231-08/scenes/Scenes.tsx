import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D1231-08 — "O aumento no boleto" (grade 31/12/2026 · 08h · AGORA · Planta técnica v2).
 * Folha 1: a pilha do aluguel ganha um pedaço verde; o índice do ano; a conta em R$ 2.000.
 * Folha 2: o IGP-M de 2025 abaixo da linha do zero e o de 2026 acima. Folha 3: o inquilino e o boleto (mergulho).
 * Folha 4: os passos de hoje. Folha 5: aumento explicado e aumento surpresa.
 * Fonte: FGV IBRE, 29/12/2026 (IGP-M +6,73% em 2026; -1,05% em 2025). Aluguel de R$ 2.000 ilustrativo.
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

const Num: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number }> = ({ x, y, texto, p, cor = C.text, size = 120 }) => p < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={size} letterSpacing="-0.03em" opacity={fade(p)}>{texto}</text>;
const CARD = { x: 550, y: 150, w: 400, h: 300 }, TELA = { x: 190, y: 150, w: 700, h: 525 };
const Folha0: React.FC<{ t: number; ini: number; fim: number; children: React.ReactNode }> = ({ t, ini, fim, children }) => <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(ini <= 0 ? 1 : prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>{children}</div>;
/** Coluna em elevação, base y=690; `extra` é o pedaço verde de cima. */
export const Coluna: React.FC<{ x: number; h: number; extra?: number; p?: number; w?: number }> = ({ x, h, extra = 0, p = 1, w = 190 }) => { const a = h * p; return <g><rect x={x - w / 2} y={690 - a} width={w} height={a} fill="rgba(238,242,250,0.10)" stroke={LINHA} strokeWidth={7} />{extra > 0.5 ? <rect x={x - w / 2} y={690 - a - extra} width={w} height={extra} fill={aa(0.35)} stroke={A.hex} strokeWidth={8} /> : null}</g>; };


/* ------------------------------------------------ 1 · o aluguel ------------------------------------------------ */
export const Aluguel: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.p_mesmo - 0.95, tb = c.t_fechou - 0.75, tc = c.t_reais - 1.5;
  if (t > fim + 0.4) return null;
  const a = 1 - prog(t, tb - 0.25, 0.3), b = Math.min(prog(t, tb, 0.35), 1 - prog(t, tc - 0.25, 0.3)), d = prog(t, tc, 0.35);
  const so = prog(t, c.h_sete - 0.9, 0.9, ease.inOut), iq = prog(t, c.h_inquilino - 0.6, 0.4), novo = prog(t, c.t_trinta - 0.9, 0.5, ease.inOut), mais = prog(t, c.t_trinta - 0.3, 0.35);
  return (
    <Folha0 t={t} ini={-1} fim={fim}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.0 }, { t: c.h_inquilino, s: 1.03, e: ease.inOut }, { t: tb, s: 1.0, e: ease.inOut }, { t: c.t_setenta, s: 1.05, e: ease.inOut }, { t: tc, s: 1.0, e: ease.inOut }, { t: c.t_trinta, s: 1.03, y: 10, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {a > 0.01 ? <g opacity={a}><Tr d="M110 690 H970" p={1} w={9} /><Coluna x={300} h={330} extra={60 * so} w={230} /><Num x={300} y={545} texto="R$" p={1} size={84} /><Num x={300} y={265} texto="quase 7%" p={so} cor={A.hex} size={76} /><Rot x={300} y={760} texto="ALUGUEL" p={1} cor={C.text} size={44} />
            <Gente x={760} y={560} s={4.4} o={iq} /><Num x={760} y={400} texto="?" p={prog(t, c.h_inquilino - 0.2, 0.3)} cor={C.warn} size={150} /><Rot x={760} y={760} texto="INQUILINO" p={iq} cor={C.text} size={44} /></g> : null}
          {b > 0.01 ? <g opacity={b}><Rot x={540} y={230} texto="IGP-M DE 2026" p={prog(t, tb, 0.3)} cor={C.text} size={52} /><Num x={540} y={480} texto="6,73%" p={prog(t, c.t_setenta - 0.7, 0.35)} cor={A.hex} size={250} /><Tr d="M170 560 H910" p={prog(t, tb + 0.1, 0.8, ease.inOut)} w={8} />{Array.from({ length: 12 }, (_, i) => <Tr key={i} d={`M${170 + i * 67.3} 560 V${600}`} p={prog(t, tb + 0.2 + i * 0.1, 0.2)} cor={C.muted} w={6} />)}<Rot x={170} y={660} texto="JAN" p={prog(t, tb + 0.2, 0.3)} size={42} /><Rot x={910} y={660} texto="DEZ" p={prog(t, tb + 1.1, 0.3)} size={42} /></g> : null}
          {d > 0.01 ? <g opacity={d}><Tr d="M110 690 H970" p={1} w={9} /><Coluna x={300} h={400} p={prog(t, tc, 0.6, ease.inOut)} /><Num x={300} y={255} texto="R$ 2.000" p={prog(t, c.t_reais - 0.7, 0.3)} size={70} /><Rot x={300} y={760} texto="HOJE" p={d} cor={C.muted} size={48} />
            <Coluna x={760} h={400} extra={60 * mais} p={novo} /><Num x={760} y={255 - 60 * mais} texto="R$ 2.135" p={novo} cor={A.hex} size={100} /><Rot x={760} y={760} texto="JANEIRO" p={novo} cor={A.hex} size={48} />
            <Tr d="M452 290 H650 M452 230 H650 M560 230 V290" p={mais} cor={A.hex} w={6} /><Rot x={530} y={372} texto="+ R$ 135" p={mais} cor={A.hex} size={46} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, tb - 0.25, 0.2))} size={58}>VAI SUBIR <G>EM JANEIRO</G></TituloFolha>
      <TituloFolha p={prog(t, tb + 0.05, 0.3) * (1 - prog(t, tc - 0.25, 0.2))} size={58}>O ANO <G>FECHOU</G></TituloFolha>
      <TituloFolha p={prog(t, tc + 0.05, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>QUANTO <G>PESA?</G></TituloFolha>
      <SeloPlanta texto={d > 0.5 ? "VALOR ILUSTRATIVO · CONTA PELO IGP-M DE 2026" : "FGV, 29/12/2026"} p={prog(t, 0.6, 0.4)} />
    </Folha0>
  );
};

/* ------------------------------------------------ 2 · abaixo do zero ------------------------------------------------ */
export const Zero: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.p_mesmo - 0.75, fim = c.v_boleto - 1.75;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const n = prog(t, c.p_negativo - 0.5, 0.45, ease.inOut), q = prog(t, c.p_sentiu - 0.9, 0.35);
  return (
    <Folha0 t={t} ini={ini} fim={fim}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.p_negativo, s: 1.05, x: 20, e: ease.inOut }, { t: c.p_sentiu, s: 1.0, x: 0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Tr d="M110 470 H970" p={prog(t, ini, 0.4, ease.inOut)} w={9} /><Rot x={540} y={452} texto="ZERO" p={prog(t, ini + 0.15, 0.3)} size={36} />
          <rect x={225} y={470} width={190} height={52 * n} fill="rgba(255,110,100,0.25)" stroke={C.warn} strokeWidth={n > 0.05 ? 8 : 0} /><Rot x={320} y={420} texto="2025" p={prog(t, ini + 0.1, 0.3)} cor={C.text} size={52} /><Num x={320} y={620} texto="-1,05%" p={n} cor={C.warn} size={96} />
          <rect x={665} y={215} width={190} height={255} fill={aa(0.18)} stroke={A.hex} strokeWidth={7} opacity={prog(t, ini + 0.15, 0.3) * 0.75} /><Rot x={760} y={534} texto="2026" p={prog(t, ini + 0.15, 0.3)} cor={C.text} size={52} /><Num x={760} y={180} texto="6,73%" p={prog(t, ini + 0.2, 0.3)} cor={A.hex} size={84} />
          <Rot x={540} y={745} texto="JANEIRO PASSADO: QUASE NADA" p={q} cor={C.text} size={46} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>EM 2025, <G>ELE CAIU</G></TituloFolha>
      <SeloPlanta texto="IGP-M NO ANO · FGV" p={prog(t, ini + 0.3, 0.4)} />
    </Folha0>
  );
};

/* ------------------------------------------------ 3 · o boleto ------------------------------------------------ */
export const Boleto: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_boleto - 1.6;
  const mg = prog(t, c.a_separe - 0.95, 0.6, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), pe = prog(t, c.v_boleto + 0.35, 0.35), su = prog(t, c.v_sempre - 0.4, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_sempre, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros}><Gente x={290} y={510} s={4.4} o={prog(t, ini, 0.3)} /><Rot x={290} y={700} texto="INQUILINO" p={prog(t, ini + 0.1, 0.3)} cor={C.text} size={42} />
            {pe > 0.01 ? <g opacity={fade(pe)}><rect x={120} y={170} width={340} height={130} rx={60} fill="rgba(7,8,10,0.85)" stroke={LINHA} strokeWidth={7} /><circle cx={300} cy={330} r={13} fill="#07080A" stroke={LINHA} strokeWidth={6} /><text x={290} y={258} textAnchor="middle" fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={66}>R$ 2.000</text></g> : null}</g>
          <rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} fill="rgba(7,8,10,0.85)" stroke={LINHA} strokeWidth={8 * (1 - 0.6 * mg)} />
          <g opacity={m.outros}><Rot x={750} y={215} texto="BOLETO" p={prog(t, ini + 0.15, 0.3)} cor={C.text} size={44} /><Tr d="M590 245 H910" p={prog(t, ini + 0.2, 0.3)} cor={C.muted} w={4} /><Num x={750} y={355} texto="R$ 2.135" p={su} cor={C.warn} size={86} />{su < 0.5 ? <Num x={750} y={355} texto="R$ . . ." p={prog(t, ini + 0.25, 0.3)} cor={C.muted} size={80} /> : null}
            <path d={Array.from({ length: 22 }, (_, i) => `M${600 + i * 14.2} 390 V430`).join(" ")} stroke={C.muted} strokeWidth={5} strokeDasharray="none" opacity={prog(t, ini + 0.3, 0.3)} /><Rot x={750} y={520} texto="+ R$ 135" p={su} cor={C.warn} size={50} /></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_separe - 1.0, 0.2))} size={58}>O VALOR <G>DE SEMPRE?</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 4 · os passos ------------------------------------------------ */
export const Passos: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_separe - 0.5, fim = c.d_explicado - 1.1;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const P5: [string, number][] = [["CONTRATOS COM IGP-M", c.a_separe], ["ANIVERSÁRIO EM JANEIRO", c.a_janeiro], ["CLÁUSULA LIDA", c.a_clausula], ["CONTA FEITA", c.a_conta], ["AVISO POR ESCRITO", c.a_escrito]];
  return (
    <Folha0 t={t} ini={ini} fim={fim}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_clausula, s: 1.03, e: ease.inOut }, { t: c.a_escrito, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <rect x={120} y={80} width={840} height={670} fill="rgba(7,8,10,0.75)" stroke={LINHA} strokeWidth={8} />
          {P5.map(([k, at], i) => { const p = prog(t, at - 0.3, 0.3), on = p > 0.6, y = 155 + i * 130; return <g key={k}><rect x={170} y={y - 36} width={72} height={72} rx={10} fill={on ? aa(0.22) : "none"} stroke={on ? A.hex : C.muted} strokeWidth={7} opacity={prog(t, ini + 0.1 + i * 0.08, 0.3)} /><Tr d={`M186 ${y + 2} l14 16 l28 -34`} p={p} cor={A.hex} w={10} /><Rot x={280} y={y + 16} texto={k} p={p} cor={C.text} size={46} anchor="start" />{i < 4 ? <Tr d={`M170 ${y + 65} H910`} p={prog(t, ini + 0.2, 0.4)} cor={C.muted} w={3} /> : null}</g>; })}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>PARA FAZER <G>HOJE</G></TituloFolha>
    </Folha0>
  );
};

/* ------------------------------------------------ 5 · duas portas ------------------------------------------------ */
const Caixa: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => p < 0.01 ? null : <g transform={`translate(${x} ${y - 40 * (1 - p)})`} opacity={fade(p)}><path d="M-62 -92 H62 V0 H-62 Z M-62 -62 H62 M0 -92 V-62" fill="#07080A" stroke={C.warn} strokeWidth={7} strokeLinejoin="round" /></g>;
export const Portas: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.d_explicado - 0.9, fim = c.cta_quer - 0.25;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const e = prog(t, c.d_explicado - 0.35, 0.35), su = prog(t, c.d_surpresa - 0.4, 0.35), mu = prog(t, c.d_mudanca - 0.45, 0.35);
  return (
    <Folha0 t={t} ini={ini} fim={fim}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.d_explicado + 0.4, s: 1.04, x: 20, e: ease.inOut }, { t: c.d_mudanca, s: 1.0, x: 0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Tr d="M110 660 H970 M540 130 V660" p={prog(t, ini, 0.4, ease.inOut)} w={8} />
          <Gente x={215} y={570} s={2.9} o={prog(t, ini + 0.1, 0.3)} /><Gente x={420} y={570} s={2.9} o={e} cor={A.hex} />
          {e > 0.01 ? <g opacity={fade(e)}><path d="M150 200 H480 V390 H350 L318 430 L300 390 H150 Z" fill="rgba(7,8,10,0.85)" stroke={A.hex} strokeWidth={8} strokeLinejoin="round" /><path d="M190 250 H440 M190 295 H440 M190 340 H350" stroke={A.hex} strokeWidth={9} strokeLinecap="round" /></g> : null}
          <Rot x={315} y={735} texto="EXPLICADO" p={e} cor={A.hex} size={48} />
          <Tr d="M690 660 V250 H850 V660 M822 470 V500" p={su} w={8} /><Rot x={770} y={735} texto="SURPRESA" p={su} cor={C.warn} size={48} />
          <Caixa x={650} y={656} p={mu} /><Caixa x={790} y={656} p={prog(t, c.d_mudanca - 0.3, 0.35)} /><Caixa x={720} y={564} p={prog(t, c.d_mudanca - 0.15, 0.35)} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>AVISE <G>ANTES</G></TituloFolha>
    </Folha0>
  );
};
