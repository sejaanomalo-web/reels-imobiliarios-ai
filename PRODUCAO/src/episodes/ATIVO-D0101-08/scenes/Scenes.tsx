import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0101-08 — "O salário que muda a faixa" (grade 01/01/2027 · 08h · AGORA · Planta técnica v2).
 * Folha 1: a coluna do salário mínimo cresce e puxa o financiamento; duas colunas, 1.621 e 1.743, com a cota de R$ 122.
 * Folha 2: as rendas somadas e a régua perto do limite de R$ 3.200; o cursor cruza a linha por R$ 43.
 * Folha 3: mesmo emprego, juros e subsídio em aberto (mergulho no papel). Folha 4: os passos. Folha 5: duas rendas, duas contas.
 * Fontes: Decreto 13.219/2026 e limites do Minha Casa, Minha Vida. Família ilustrativa.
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

const Num: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number }> = ({ x, y, texto, p, cor = C.text, size = 120 }) => p < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={size} letterSpacing="-0.03em" opacity={fade(p)}>{texto}</text>;
/** Contrato em folha: título e linhas. */
const Folha: React.FC<{ x: number; y: number; w: number; h: number; p: number; titulo: string }> = ({ x, y, w, h, p, titulo }) => <g><Tr d={`M${x} ${y} H${x + w - 56} L${x + w} ${y + 56} V${y + h} H${x} Z M${x + w - 56} ${y} V${y + 56} H${x + w}`} p={p} w={8} fill="rgba(7,8,10,0.8)" /><Rot x={x + 40} y={y + 62} texto={titulo} p={p} cor={C.text} size={38} anchor="start" /></g>;
const CARD = { x: 550, y: 150, w: 400, h: 300 }, TELA = { x: 190, y: 150, w: 700, h: 525 };
const Folha0: React.FC<{ t: number; ini: number; fim: number; children: React.ReactNode }> = ({ t, ini, fim, children }) => <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(ini <= 0 ? 1 : prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>{children}</div>;
/** Coluna em elevação, base y=690; `extra` é o pedaço verde de cima. */
export const Coluna: React.FC<{ x: number; h: number; extra?: number; p?: number; w?: number }> = ({ x, h, extra = 0, p = 1, w = 190 }) => { const a = h * p; return <g><rect x={x - w / 2} y={690 - a} width={w} height={a} fill="rgba(238,242,250,0.10)" stroke={LINHA} strokeWidth={7} />{extra > 0.5 ? <rect x={x - w / 2} y={690 - a - extra} width={w} height={extra} fill={aa(0.35)} stroke={A.hex} strokeWidth={8} /> : null}</g>; };

/* ------------------------------------------------ 1 · o salário ------------------------------------------------ */
export const Salario: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.p_familia - 0.95;
  if (t > fim + 0.4) return null;
  const a = 1 - prog(t, c.t_seiscentos - 1.3, 0.3), b = prog(t, c.t_seiscentos - 1.05, 0.35), so = prog(t, 0.15, c.h_subiu + 0.5, ease.inOut), cs = prog(t, c.h_financiament - 0.75, 0.5, ease.inOut), novo = prog(t, c.t_setecentos - 0.55, 0.45, ease.inOut), mais = prog(t, c.t_cento - 0.35, 0.35);
  return (
    <Folha0 t={t} ini={-1} fim={fim}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.0 }, { t: c.h_financiament, s: 1.04, e: ease.inOut }, { t: c.t_seiscentos - 0.8, s: 1.0, e: ease.inOut }, { t: c.t_cento, s: 1.04, y: 10, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Tr d="M110 690 H970" p={1} w={9} />
          {a > 0.01 ? <g opacity={a}><Coluna x={300} h={300} extra={170 * so} /><Tr d={`M300 ${350 - 170 * so} V${215 - 170 * so} M262 ${250 - 170 * so} L300 ${208 - 170 * so} L338 ${250 - 170 * so}`} p={prog(t, 0.05, 0.3)} cor={A.hex} w={12} /><Rot x={300} y={760} texto="SALÁRIO MÍNIMO" p={prog(t, -0.3, 0.3)} cor={C.text} size={42} />
            <Tr d="M440 420 H590 M556 386 L594 420 L556 454" p={cs} cor={C.muted} w={9} /><g transform="translate(760 540) scale(1.4)"><Tr d="M-90 100 V-10 L0 -90 L90 -10 V100 Z M-26 100 V36 H26 V100" p={cs} w={7} /></g><Num x={760} y={330} texto="?" p={prog(t, c.h_financiament - 0.2, 0.3)} cor={C.warn} size={150} /><Rot x={760} y={760} texto="FINANCIAMENTO" p={cs} cor={C.text} size={42} /></g> : null}
          {b > 0.01 ? <g opacity={b}><Coluna x={300} h={420} p={prog(t, c.t_seiscentos - 1.0, 0.6, ease.inOut)} /><Num x={300} y={235} texto="R$ 1.621" p={prog(t, c.t_seiscentos - 0.3, 0.3)} size={88} /><Rot x={300} y={760} texto="2026" p={b} cor={C.muted} size={48} />
            <Coluna x={760} h={420} extra={64 * mais} p={novo} /><Num x={760} y={235 - 60 * mais} texto="R$ 1.743" p={novo} cor={A.hex} size={104} /><Rot x={760} y={760} texto="DESDE HOJE" p={novo} cor={A.hex} size={48} />
            <Tr d="M500 270 H648 M500 206 H648 M574 206 V270" p={mais} cor={A.hex} w={6} /><Rot x={530} y={360} texto="+ R$ 122" p={mais} cor={A.hex} size={46} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_seiscentos - 1.3, 0.2))} size={58}>O SALÁRIO <G>SUBIU HOJE</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_seiscentos - 1.0, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>O MÍNIMO <G>DE 2027</G></TituloFolha>
      <SeloPlanta texto="DECRETO 13.219, DE 23/12/2026" p={prog(t, 0.6, 0.4)} />
    </Folha0>
  );
};

/* ------------------------------------------------ 2 · a faixa ------------------------------------------------ */
const XR = (v: number) => 540 + (v - 3200) * 3.35;
/** Régua ampliada perto do limite: Faixa 1 à esquerda, Faixa 2 à direita. */
export const Regua: React.FC<{ v: number; p?: number; ativa?: 0 | 1 | 2; cursor?: number }> = ({ v, p = 1, ativa = 0, cursor = 1 }) => (
  <g opacity={fade(p)}>
    {([[110, 1, "FAIXA 1"], [540, 2, "FAIXA 2"]] as [number, number, string][]).map(([x, k, l]) => <g key={k}><rect x={x} y={440} width={430} height={250} fill={ativa === k ? aa(0.2) : "rgba(7,8,10,0.7)"} stroke={ativa === k ? A.hex : C.muted} strokeWidth={ativa === k ? 9 : 5} /><text x={x + 215} y={662} textAnchor="middle" fill={ativa === k ? A.hex : C.text} fontFamily={M} fontWeight={700} fontSize={48}>{l}</text></g>)}
    <path d="M540 416 V730" stroke={C.text} strokeWidth={10} strokeDasharray="20 14" /><text x={540} y={384} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={42}>LIMITE R$ 3.200</text>
    {cursor > 0.01 ? <g transform={`translate(${XR(v)} 530)`} opacity={cursor}><rect x={-122} y={-46} width={244} height={92} rx={14} fill="#07080A" stroke={v > 3200 ? A.hex : LINHA} strokeWidth={8} /><text y={19} textAnchor="middle" fill={v > 3200 ? A.hex : C.text} fontFamily={F.sans} fontWeight={800} fontSize={54}>{`R$ ${(v / 1000).toFixed(3)}`}</text></g> : null}
  </g>
);
export const Faixa: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.p_familia - 0.75, fim = c.v_emprego - 1.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const sobe = prog(t, c.p_quarenta - 1.1, 1.3, ease.inOut), v = Math.round(3121 + 122 * sobe), nova = sobe > 0.02, outra = prog(t, c.p_quinhentos - 0.7, 0.35), re = prog(t, c.p_dezembro - 0.25, 0.4), dif = prog(t, c.p_quarenta + 0.3, 0.3), dois = prog(t, c.p_dois - 0.35, 0.25);
  return (
    <Folha0 t={t} ini={ini} fim={fim}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.p_quinhentos, s: 1.03, y: 10, e: ease.inOut }, { t: c.p_duzentos, s: 1.0, y: 0, e: ease.inOut }, { t: c.p_quarenta + 0.4, s: 1.05, y: -12, e: ease.inOut }, { t: c.p_dois + 0.3, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform={`translate(0 ${240 * (1 - re)})`}>
            <Gente x={150} y={190} s={2} o={prog(t, ini, 0.3)} />
            <g opacity={fade(prog(t, c.p_familia + 0.5, 0.3))}><rect x={230} y={110} width={310} height={150} rx={12} fill={nova ? aa(0.2) : "rgba(7,8,10,0.8)"} stroke={nova ? A.hex : LINHA} strokeWidth={7} /><text x={385} y={186} textAnchor="middle" fill={nova ? A.hex : C.text} fontFamily={F.sans} fontWeight={800} fontSize={64}>{nova ? "R$ 1.743" : "R$ 1.621"}</text><text x={385} y={236} textAnchor="middle" fill={C.muted} fontFamily={M} fontWeight={700} fontSize={32}>MÍNIMO</text></g>
            <Num x={582} y={205} texto="+" p={outra} size={74} />
            <g opacity={fade(outra)}><rect x={624} y={110} width={310} height={150} rx={12} fill="rgba(7,8,10,0.8)" stroke={LINHA} strokeWidth={7} /><text x={779} y={186} textAnchor="middle" fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={64}>R$ 1.500</text><text x={779} y={236} textAnchor="middle" fill={C.muted} fontFamily={M} fontWeight={700} fontSize={32}>OUTRA RENDA</text></g>
          </g>
          <Regua v={v} p={re} ativa={dois > 0.5 ? 2 : !nova && t > c.p_dezembro + 0.5 ? 1 : 0} />
          <Rot x={540} y={776} texto="PASSOU R$ 43 DO LIMITE" p={dif} cor={A.hex} size={46} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.p_quarenta - 1.25, 0.2))} size={58}>EM DEZEMBRO, <G>FAIXA 1</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_quarenta - 1.0, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>EM JANEIRO, <G>FAIXA 2</G></TituloFolha>
      <SeloPlanta texto="EXEMPLO ILUSTRATIVO · MINHA CASA, MINHA VIDA" p={prog(t, ini + 0.4, 0.4)} />
    </Folha0>
  );
};

/* ------------------------------------------------ 3 · mesmo emprego ------------------------------------------------ */
export const Mesmo: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_emprego - 1.05;
  const mg = prog(t, c.a_pergunte - 1.4, 0.85, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), ju = prog(t, c.v_juros - 0.25, 0.3), su = prog(t, c.v_subsidio - 0.2, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_juros, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros}><Gente x={290} y={270} s={4.2} o={prog(t, ini, 0.3)} /><Tr d="M205 480 H375 V600 H205 Z M255 480 V446 H325 V480 M205 534 H375" p={prog(t, ini + 0.15, 0.5, ease.inOut)} w={9} /><Ok x={400} y={470} p={prog(t, c.v_emprego - 0.15, 0.25)} /><Rot x={290} y={690} texto="MESMO EMPREGO" p={prog(t, c.v_emprego - 0.3, 0.3)} cor={C.text} size={42} /><Rot x={750} y={690} texto="OUTRA CONTA" p={ju} cor={A.hex} size={42} /></g>
          <rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} fill="rgba(7,8,10,0.85)" stroke={LINHA} strokeWidth={8 * (1 - 0.6 * mg)} />
          <g opacity={m.outros}><Rot x={750} y={215} texto="SIMULAÇÃO" p={prog(t, ini + 0.2, 0.3)} size={40} />{([["JUROS", ju, 305], ["SUBSÍDIO", su, 395]] as [string, number, number][]).map(([k, p, y]) => <g key={k}><Rot x={590} y={y} texto={k} p={prog(t, ini + 0.35, 0.3)} cor={C.text} size={42} anchor="start" /><Num x={895} y={y + 10} texto="?" p={p} cor={C.warn} size={78} /></g>)}</g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_pergunte - 1.4, 0.2))} size={58}>MESMA VIDA, <G>OUTRA FAIXA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 4 · os passos ------------------------------------------------ */
export const Passos: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_pergunte - 0.75, fim = c.d_simulacao - 0.75;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const P4: [string, number][] = [["QUEM GANHA O MÍNIMO?", c.a_pergunte], ["HOLERITE NOVO", c.a_holerite], ["SOMAR AS RENDAS", c.a_some], ["FAIXA NA CAIXA", c.a_confirme]];
  return (
    <Folha0 t={t} ini={ini} fim={fim}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_holerite, s: 1.03, e: ease.inOut }, { t: c.a_confirme, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <rect x={120} y={90} width={840} height={650} fill="rgba(7,8,10,0.75)" stroke={LINHA} strokeWidth={8} />
          {P4.map(([k, at], i) => { const p = prog(t, at - 0.3, 0.3), on = p > 0.6, y = 190 + i * 150; return <g key={k}><rect x={170} y={y - 38} width={76} height={76} rx={10} fill={on ? aa(0.22) : "none"} stroke={on ? A.hex : C.muted} strokeWidth={7} opacity={prog(t, ini + 0.1 + i * 0.08, 0.3)} /><Tr d={`M188 ${y + 2} l14 16 l28 -34`} p={p} cor={A.hex} w={10} /><Rot x={286} y={y + 17} texto={k} p={p} cor={C.text} size={48} anchor="start" />{i < 3 ? <Tr d={`M170 ${y + 75} H910`} p={prog(t, ini + 0.2, 0.4)} cor={C.muted} w={3} /> : null}</g>; })}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>NA PRÓXIMA <G>CONVERSA</G></TituloFolha>
    </Folha0>
  );
};

/* ------------------------------------------------ 5 · outra renda ------------------------------------------------ */
export const Renda: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.d_simulacao - 0.55, fim = c.cta_quer - 0.25;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const x = prog(t, c.d_simulacao + 0.7, 0.4), n = prog(t, c.d_renda - 0.45, 0.35);
  return (
    <Folha0 t={t} ini={ini} fim={fim}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.d_renda, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Folha x={110} y={180} w={400} h={440} p={prog(t, ini, 0.45, ease.inOut)} titulo="DEZEMBRO" /><Rot x={310} y={350} texto="RENDA" p={prog(t, ini + 0.2, 0.3)} size={38} /><Num x={310} y={450} texto="R$ 3.121" p={prog(t, ini + 0.2, 0.3)} cor={C.muted} size={84} /><Tr d="M140 425 L480 425" p={x} cor={C.warn} w={14} />
          <Folha x={570} y={180} w={400} h={440} p={prog(t, ini + 0.3, 0.45, ease.inOut)} titulo="HOJE" /><Rot x={770} y={350} texto="RENDA" p={prog(t, ini + 0.5, 0.3)} size={38} /><Num x={770} y={450} texto="R$ 3.243" p={n} cor={A.hex} size={88} /><Ok x={770} y={545} p={n} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>RENDA NOVA, <G>CONTA NOVA</G></TituloFolha>
    </Folha0>
  );
};
