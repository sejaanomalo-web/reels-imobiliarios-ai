import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D1230-08 — "O número da manchete não é o do contrato" (grade 30/12/2026 · 08h · AGORA · Planta técnica v2).
 * Folha 1: a régua do IPCA-15 para em 5,08% e a seta para o aluguel é riscada. Folha 2: o índice do contrato pode ser outro (IGP-M, 6,26% até novembro).
 * Folha 3: o ano em doze quadros, agosto acende e janeiro é riscado. Folha 4: o país inteiro e um apartamento só (mergulho).
 * Folha 5: os três dados do contrato. Folha 6: primeiro a cláusula, depois a conta.
 * Fontes: IBGE (IPCA-15, 23/12/2026) e FGV (IGP-M de novembro/2026). Contrato e datas ilustrativos.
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

const Ficha: React.FC<{ x: number; y: number; w: number; k: string; p: number; ok: number }> = ({ x, y, w, k, p, ok }) => p < 0.01 ? null : <g transform={`translate(${x} ${y})`} opacity={fade(p)}><rect x={-w / 2} y={-40} width={w} height={80} rx={10} fill={ok > 0.5 ? aa(0.2) : "rgba(7,8,10,0.85)"} stroke={ok > 0.5 ? A.hex : C.muted} strokeWidth={6} /><text y={13} textAnchor="middle" fill={ok > 0.5 ? A.hex : C.text} fontFamily={M} fontWeight={700} fontSize={36}>{k}</text></g>;
const Num: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number }> = ({ x, y, texto, p, cor = C.text, size = 120 }) => p < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={size} letterSpacing="-0.03em" opacity={fade(p)}>{texto}</text>;
const Risca: React.FC<{ x: number; y: number; r?: number; p: number }> = ({ x, y, r = 60, p }) => <g transform={`translate(${x} ${y})`}><Tr d={`M${-r} ${-r} L${r} ${r}`} p={clamp01(p * 2)} cor={C.warn} w={16} /><Tr d={`M${r} ${-r} L${-r} ${r}`} p={clamp01(p * 2 - 1)} cor={C.warn} w={16} /></g>;
/** Casa em elevação, 200×200, base em y=100. */
const CasaL: React.FC<{ x: number; y: number; p: number; cor?: string }> = ({ x, y, p, cor = LINHA }) => <g transform={`translate(${x} ${y})`}><Tr d="M-90 100 V-10 L0 -90 L90 -10 V100 Z M-26 100 V36 H26 V100" p={p} cor={cor} w={9} /></g>;
/** Régua vertical de inflação: 0 a 7%, com o nível cheio até `v`. */
export const Regua: React.FC<{ x: number; v: number; p?: number; cor?: string }> = ({ x, v, p = 1, cor = A.hex }) => <g><rect x={x - 45} y={680 - v * 76} width={90} height={v * 76} fill={aa(0.24)} stroke={cor} strokeWidth={6} opacity={fade(p)} /><Tr d={`M${x - 70} 680 H${x + 70} M${x - 70} 680 V130`} p={p} w={8} />{[1, 2, 3, 4, 5, 6, 7].map((i) => <g key={i}><Tr d={`M${x - 84} ${680 - i * 76} H${x - 56}`} p={p} w={5} /><Rot x={x - 104} y={680 - i * 76 + 11} texto={`${i}%`} p={p} size={30} anchor="end" /></g>)}</g>;
/** Contrato em folha: título e linhas. */
const Folha: React.FC<{ x: number; y: number; w: number; h: number; p: number; titulo: string }> = ({ x, y, w, h, p, titulo }) => <g><Tr d={`M${x} ${y} H${x + w - 56} L${x + w} ${y + 56} V${y + h} H${x} Z M${x + w - 56} ${y} V${y + 56} H${x + w}`} p={p} w={8} fill="rgba(7,8,10,0.8)" /><Rot x={x + 40} y={y + 62} texto={titulo} p={p} cor={C.text} size={38} anchor="start" /></g>;
const MESES = ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"];
const CARD = { x: 634, y: 400, w: 72, h: 54 }, TELA = { x: 190, y: 150, w: 700, h: 525 };

/* ------------------------------------------------ 1 · a manchete ------------------------------------------------ */
export const Manchete: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.t_contrato - 0.75;
  if (t > fim + 0.4) return null;
  const v = 5.08 * prog(t, 0.1, c.h_cinco + 0.4, ease.inOut), num = prog(t, 0.05, 0.3), nao = prog(t, c.h_nao - 0.2, 0.35), cs = prog(t, c.h_nao - 0.35, 0.5, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.0 }, { t: c.h_doze, s: 1.04, y: 6, e: ease.inOut }, { t: c.h_nao, s: 1.0, y: 0, e: ease.inOut }, { t: c.h_aluguel, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Regua x={270} v={v} p={prog(t, -0.6, 0.8, ease.inOut)} />
          <Num x={680} y={300 - 70 * cs} texto={`${v.toFixed(2).replace(".", ",")}%`} p={num} cor={A.hex} size={170} />
          <Rot x={680} y={390 - 70 * cs} texto="IPCA-15 · 12 MESES" p={prog(t, c.h_doze - 0.4, 0.3)} cor={C.text} size={42} />
          <CasaL x={680} y={590} p={cs} /><Tr d="M680 370 V450 M650 424 L680 454 L710 424" p={cs} w={10} cor={C.muted} /><Risca x={680} y={590} r={86} p={nao} /><Rot x={680} y={760} texto="O ALUGUEL DELE" p={prog(t, c.h_aluguel - 0.4, 0.3)} cor={C.text} size={42} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.h_nao - 0.45, 0.2))} size={58}>SAIU <G>A PRÉVIA</G></TituloFolha>
      <TituloFolha p={prog(t, c.h_nao - 0.2, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>NÃO USE <G>NO ALUGUEL</G></TituloFolha>
      <SeloPlanta texto="IBGE · DEZEMBRO DE 2026" p={prog(t, 0.6, 0.4)} />
    </div>
  );
};

/* ------------------------------------------------ 2 · outro índice ------------------------------------------------ */
export const Indices: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.t_contrato - 0.55, fim = c.p_mes - 0.85;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const cl = prog(t, c.t_outro - 0.2, 0.3), n = prog(t, c.t_seis - 0.35, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.t_outro + 0.4, s: 1.04, y: 8, e: ease.inOut }, { t: c.t_seis, s: 1.0, y: 0, e: ease.inOut }, { t: fim, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Folha x={150} y={70} w={780} h={280} p={prog(t, ini, 0.6, ease.inOut)} titulo="CONTRATO DE ALUGUEL" />
          <Rot x={190} y={222} texto="REAJUSTE PELO ÍNDICE:" p={prog(t, ini + 0.4, 0.3)} size={36} anchor="start" /><Ficha x={540} y={290} w={700} k={cl > 0.5 ? "IGP-M" : "?"} p={prog(t, ini + 0.4, 0.3)} ok={cl} />
          <Num x={300} y={570} texto="5,08%" p={prog(t, c.t_outro + 0.5, 0.3)} cor={C.muted} size={104} /><Rot x={300} y={640} texto="IPCA-15" p={prog(t, c.t_outro + 0.5, 0.3)} size={40} />
          <Tr d="M540 460 V690" p={prog(t, c.t_outro + 0.4, 0.4)} w={6} />
          <Num x={780} y={570} texto="6,26%" p={n} cor={A.hex} size={130} /><Rot x={780} y={640} texto="IGP-M" p={n} cor={A.hex} size={40} />
          <Rot x={540} y={790} texto="IGP-M ATÉ NOVEMBRO · 12 MESES" p={prog(t, c.t_novembro - 0.3, 0.3)} cor={C.text} size={38} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>O ÍNDICE <G>PODE SER OUTRO</G></TituloFolha>
      <SeloPlanta texto="FONTES: IBGE E FGV" p={prog(t, ini + 0.4, 0.4)} />
    </div>
  );
};

/* ------------------------------------------------ 3 · o mês ------------------------------------------------ */
export const Mes: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.p_mes - 0.65, fim = c.v_manchete - 0.75;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const ag = prog(t, c.p_assinou - 0.2, 0.3), re = prog(t, c.p_reajusta - 0.15, 0.4), ja = prog(t, c.p_janeiro - 0.1, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.p_reajusta, s: 1.04, x: -10, y: -6, e: ease.inOut }, { t: c.p_janeiro + 0.2, s: 1.04, x: 14, y: 10, e: ease.inOut }, { t: c.p_virou, s: 1.0, x: 0, y: 0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {MESES.map((m, i) => { const x = 210 + (i % 4) * 220, y = 150 + Math.floor(i / 4) * 210; const p = prog(t, ini + i * 0.035, 0.3); const on = i === 7 ? ag : 0; return <g key={m} opacity={fade(p)}><rect x={x - 96} y={y - 86} width={192} height={172} rx={10} fill={on > 0.5 ? aa(0.22) : "rgba(7,8,10,0.75)"} stroke={on > 0.5 ? A.hex : C.muted} strokeWidth={on > 0.5 ? 9 : 5} /><text x={x} y={y + 20} textAnchor="middle" fill={on > 0.5 ? A.hex : C.text} fontFamily={M} fontWeight={700} fontSize={58}>{m}</text></g>; })}
          <Tr d="M966 268 C1010 300 1010 430 966 452 M990 448 L962 454 L966 424" p={re} cor={A.hex} w={10} /><Risca x={210} y={150} r={76} p={ja} />
          <Rot x={540} y={770} texto="ASSINOU EM AGOSTO" p={ag * (1 - re)} cor={A.hex} size={44} /><Rot x={540} y={770} texto="REAJUSTA EM AGOSTO" p={re * (1 - ja)} cor={A.hex} size={44} /><Rot x={540} y={770} texto="VIRAR O ANO NÃO REAJUSTA" p={prog(t, c.p_janeiro + 0.2, 0.3)} cor={C.text} size={44} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>O MÊS <G>É O DO CONTRATO</G></TituloFolha>
      <SeloPlanta texto="EXEMPLO ILUSTRATIVO" p={prog(t, ini + 0.4, 0.4)} />
    </div>
  );
};

/* ------------------------------------------------ 4 · o país e um apartamento ------------------------------------------------ */
export const Pais: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_manchete - 0.55;
  const mg = prog(t, c.a_dono - 1.45, 0.85, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA); const um = prog(t, c.v_contrato - 0.2, 0.4);
  const P: [number, number, number][] = [[110, 150, 330], [300, 130, 460], [452, 140, 390], [610, 180, 520], [830, 130, 360]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_contrato, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros}><Tr d="M70 700 H1010" p={prog(t, ini, 0.6)} w={9} />
            {P.map(([x, w, h], i) => <g key={x} opacity={1 - 0.45 * um * (i === 3 ? 0 : 1)}><Tr d={`M${x} 700 V${700 - h} H${x + w} V700`} p={prog(t, ini + i * 0.08, 0.5, ease.inOut)} w={8} />{Array.from({ length: Math.floor((h - 60) / 90) }).map((_, l) => [0, 1].map((k) => <rect key={`${l}${k}`} x={i === 3 ? (k ? 712 : 634) - 10 : x + w * (0.2 + 0.4 * k)} y={i === 3 ? 220 + l * 90 : 700 - h + 50 + l * 90} width={i === 3 ? 60 : w * 0.24} height={46} fill="none" stroke={C.muted} strokeWidth={5} opacity={prog(t, ini + 0.3 + i * 0.06, 0.3)} />))}</g>)}
            <Rot x={540} y={790} texto="PREÇOS DO PAÍS INTEIRO" p={prog(t, c.v_pais - 0.6, 0.3) * (1 - um)} cor={C.text} size={42} /><Rot x={540} y={790} texto="UM APARTAMENTO, UM CONTRATO" p={prog(t, c.v_contrato, 0.3)} cor={A.hex} size={42} /></g>
          <rect x={CARD.x - 10 * (1 - mg)} y={CARD.y} width={CARD.w - 12} height={CARD.h - 8} fill={aa(0.3 * um)} stroke={A.hex} strokeWidth={9 * um * (1 - 0.7 * mg)} opacity={um} />
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.v_contrato - 0.45, 0.2))} size={58}>A MANCHETE: <G>O PAÍS</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_contrato - 0.2, 0.3) * (1 - prog(t, c.a_dono - 1.45, 0.2))} size={58}>O CONTRATO: <G>UM SÓ</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 5 · os três dados ------------------------------------------------ */
export const Dados: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_dono - 0.75, fim = c.d_clausula - 0.75;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const ab = prog(t, c.a_abra - 0.35, 0.4);
  const L3: [string, string, number][] = [["ÍNDICE", "IGP-M", c.a_indice], ["MÊS DO REAJUSTE", "AGOSTO", c.a_mes], ["ÚLTIMO REAJUSTE", "08/2026", c.a_ultimo]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_abra, s: 1.03, e: ease.inOut }, { t: c.a_indice, s: 1.0, e: ease.inOut }, { t: c.a_ultimo, s: 1.04, y: -8, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {ab < 0.99 ? <g opacity={1 - ab}><Gente x={300} y={400} s={4.4} cheio={t > c.a_dono - 0.1} cor={t > c.a_dono - 0.1 ? A.hex : C.text} /><Rot x={300} y={610} texto="DONO" p={1} cor={C.text} size={44} /><Gente x={780} y={400} s={4.4} cheio={t > c.a_inquilino - 0.1} cor={t > c.a_inquilino - 0.1 ? A.hex : C.text} /><Rot x={780} y={610} texto="INQUILINO" p={1} cor={C.text} size={44} /><Rot x={540} y={410} texto="R$ ?" p={1} cor={C.text} size={70} /></g> : null}
          <g opacity={ab} transform={`translate(0 ${30 * (1 - ab)})`}><Folha x={150} y={60} w={780} h={690} p={ab} titulo="CONTRATO DE ALUGUEL" />
            {L3.map(([k, v, at], i) => { const o = prog(t, at - 0.2, 0.25), y = 230 + i * 180; return <g key={k}><Rot x={190} y={y - 24} texto={k} p={ab} size={36} cor={o > 0.5 ? A.hex : C.muted} anchor="start" /><Ficha x={490} y={y + 42} w={600} k={v} p={o} ok={o} />{o < 0.5 ? <Tr d={`M190 ${y + 70} H790`} p={ab} cor={C.muted} w={5} /> : null}<Ok x={850} y={y + 42} p={o} /></g>; })}</g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_abra - 0.45, 0.2))} size={58}>ANTES DE <G>FALAR UM VALOR</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_abra - 0.2, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>CONFIRA <G>TRÊS DADOS</G></TituloFolha>
      <SeloPlanta texto="CONTRATO ILUSTRATIVO" p={prog(t, ini + 0.4, 0.4)} />
    </div>
  );
};

/* ------------------------------------------------ 6 · a ordem ------------------------------------------------ */
export const Ordem: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.d_clausula - 0.55;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const a = prog(t, c.d_clausula - 0.35, 0.3), d = prog(t, c.d_conta - 0.3, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - prog(t, c.cta_quer - 0.2, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.d_conta, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {([["1", "A CLÁUSULA", a, 210], ["2", "A CONTA", d, 560]] as [string, string, number, number][]).map(([n, k, p, y]) => <g key={n} opacity={0.25 + 0.75 * p}><rect x={150} y={y - 110} width={780} height={220} rx={14} fill={p > 0.5 ? aa(0.18) : "rgba(7,8,10,0.8)"} stroke={p > 0.5 ? A.hex : C.muted} strokeWidth={9} /><Num x={270} y={y + 52} texto={n} p={1} cor={p > 0.5 ? A.hex : C.muted} size={150} /><text x={370} y={y + 26} fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={76}>{k}</text></g>)}
          <Tr d="M540 340 V430 M506 400 L540 436 L574 400" p={d} cor={A.hex} w={12} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3)} size={58}>NESTA <G>ORDEM</G></TituloFolha>
    </div>
  );
};
