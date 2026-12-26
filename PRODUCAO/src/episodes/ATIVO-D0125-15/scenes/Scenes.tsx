import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, IconeTraco, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0125-15 — "A dúzia de treze do padeiro" (grade 25/01/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Doze pães e um aceso → a balança e o castigo na praça → um pão a mais → "5 min do metrô" que viram nove → o corretor faz o caminho,
 * escreve dez → o minuto que sobra é o pão a mais. Assize of Bread and Ale (séc. XIII); origem da expressão é a explicação mais aceita.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;
const Ic: React.FC<{ n: React.ComponentProps<typeof IconeTraco>["nome"]; x: number; y: number; s: number; cor: string }> = ({ n, x, y, s, cor }) => <g transform={`translate(${x} ${y}) scale(${s / 40})`}><IconeTraco nome={n} cor={cor} w={3.4} /></g>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
/** Pão (200 × 116 em s = 1), centro em 0. */
export const Pao: React.FC<{ x: number; y: number; s?: number; cor?: string; o?: number; cheio?: boolean }> = ({ x, y, s = 1, cor = NOIR.branco, o = 1, cheio = false }) => o < 0.02 ? null : <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} opacity={o}><path d="M-100 20 C-100 -36 -56 -58 0 -58 C56 -58 100 -36 100 20 C100 48 84 58 60 58 H-60 C-84 58 -100 48 -100 20 Z" fill={cheio ? cor : FUNDO} fillOpacity={cheio ? 0.22 : 1} /><path d="M-48 -34 L-26 4 M-8 -44 L14 -4 M34 -40 L54 -2" strokeWidth={8} /></g>;
/** Os doze pães em três fileiras de quatro; `n` = quantos já apareceram. */
export const Doze: React.FC<{ n: number; y0?: number; pq?: number }> = ({ n, y0 = 600, pq = 0 }) => <>{Array.from({ length: 12 }, (_, i) => <Pao key={i} x={195 + (i % 4) * 230} y={y0 + Math.floor(i / 4) * 140} s={i === 6 ? 0.92 - 0.24 * pq : 0.92} cor={i === 6 && pq > 0.4 ? NOIR.vermelho : NOIR.branco} o={Math.min(1, Math.max(0, n - i))} />)}</>;
/** Balança; `k` inclina para a direita. */
const Balanca: React.FC<{ k: number }> = ({ k }) => { const a = 13 * k, r = (a * Math.PI) / 180, dx = 270 * Math.cos(r), dy = 270 * Math.sin(r); return <g {...L}><path d={`M540 ${CHAO} V610 M430 ${CHAO} H650`} strokeWidth={14} /><path d={`M${540 - dx} ${640 - dy} L${540 + dx} ${640 + dy}`} strokeWidth={14} /><circle cx={540} cy={640} r={20} fill={FUNDO} />{[-1, 1].map((q) => <g key={q} transform={`translate(${540 + q * dx} ${640 + q * dy})`}><path d="M0 0 L-110 200 H110 Z" strokeWidth={7} /><path d="M-130 200 H130 Q110 256 0 256 Q-110 256 -130 200 Z" fill={FUNDO} /></g>)}<Pao x={540 - dx} y={640 - dy + 142} s={0.8} cor={k > 0.4 ? NOIR.vermelho : NOIR.branco} /><g transform={`translate(${540 + dx} ${640 + dy + 200})`}><path d="M-60 0 L-46 -96 H46 L60 0 Z M-20 -96 V-124 H20 V-96" fill={FUNDO} /></g></g>; };
/** Placa da estação e casa, ligadas pelo caminho pontilhado; `p` = quanto já foi andado. */
const Caminho: React.FC<{ p: number; cor: string }> = ({ p, cor }) => <g><g transform="translate(170 1010)" {...L}><rect x={-84} y={-84} width={168} height={128} rx={26} fill={FUNDO} /><path d="M-84 -20 H84 M0 -84 V-20" strokeWidth={7} /><path d="M-46 14 h1 M46 14 h1" strokeWidth={20} /><path d="M-40 60 L-66 100 M40 60 L66 100" strokeWidth={8} /></g><Tx x={170} y={1170} s={46}>metrô</Tx><Ic n="casa" x={905} y={1020} s={190} cor={NOIR.branco} /><path d="M285 1110 H790" stroke={NOIR.branco} strokeWidth={9} strokeDasharray="2 26" strokeLinecap="round" opacity={0.45} /><path d="M285 1110 H790" pathLength={1} strokeDasharray={`${p} 1.01`} stroke={cor} strokeWidth={13} strokeLinecap="round" fill="none" opacity={p > 0.01 ? 1 : 0} /></g>;
/** Anúncio com o tempo escrito. */
export const Anu: React.FC<{ y: number; n: string; cor: string; s?: number; x?: number }> = ({ y, n, cor, s = 1, x = 540 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor}><rect x={-380} y={-130} width={760} height={260} rx={30} fill={FUNDO} /><Ic n="casa" x={-265} y={0} s={150} cor={NOIR.branco} /><Tx x={90} y={-6} s={104} cor={cor}>{n}</Tx><Tx x={90} y={78} s={56}>do metrô</Tx></g>;

export const Padeiro: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.35) * (1 - prog(t, b, 0.3));
  const duz = 1 - prog(t, c.t_inglaterra - 0.35, 0.3), bal = w(c.t_inglaterra - 0.05, c.t_praca - 0.75), pra = w(c.t_praca - 0.45, c.p_mais - 0.85), tre = w(c.p_mais - 0.5, c.v_anuncio - 0.95), anu = w(c.v_anuncio - 0.6, c.a_pe - 0.65), cam = w(c.a_pe - 0.35, c.a_metragem - 0.85), des = w(c.a_metragem - 0.5, c.a_caminho - 1.0), faz = w(c.a_caminho - 0.65, c.d_esperava - 0.6), fim = prog(t, c.d_esperava - 0.3, 0.35);
  const t13 = prog(t, c.h_treze - 0.25, 0.35, ease.out), inc = prog(t, c.t_multa - 1.4, 0.7, ease.inOut), mai = prog(t, c.p_terceiro - 0.45, 0.45, ease.out), pq = prog(t, c.p_medo - 0.3, 0.3);
  const and = prog(t, c.a_pe - 0.2, Math.max(0.8, c.a_nove - c.a_pe + 0.4), ease.linear), min = 5 + Math.round(4 * prog(t, c.a_pe + 0.1, Math.max(0.5, c.a_nove - c.a_pe - 0.05), ease.linear)), and2 = prog(t, c.a_caminho - 0.4, Math.max(1, c.a_dez - c.a_caminho - 0.6), ease.linear), dez = prog(t, c.a_dez - 0.2, 0.3), sob = prog(t, c.d_minuto - 0.3, 0.4, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.04, y: 0 },
        { t: c.h_treze, s: 1.0, e: ease.inOut },
        { t: c.t_multa, s: 1.04, e: ease.inOut },
        { t: c.t_praca, s: 1.0, e: ease.inOut },
        { t: c.p_medo, s: 1.03, e: ease.inOut },
        { t: c.p_terceiro, s: 1.0, e: ease.inOut },
        { t: c.v_metro, s: 1.05, e: ease.inOut },
        { t: c.a_pe, s: 1.0, e: ease.inOut },
        { t: c.a_metragem, s: 1.03, e: ease.inOut },
        { t: c.a_caminho, s: 1.0, e: ease.inOut },
        { t: c.a_contra, s: 1.03, e: ease.inOut },
        { t: c.d_minuto, s: 1.0, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · doze, e o décimo terceiro */}
          {duz > 0.01 ? <g opacity={duz}><Halo x={540} y={840} r={460} p={0.55} cor={t13 > 0.5 ? A.hex : undefined} /><Doze n={4 + 10 * prog(t, -0.1, 1.5, ease.linear)} />{t13 > 0.02 ? <g transform={`translate(540 1090) scale(${t13})`}><Pao x={0} y={0} s={1.35} cor={A.hex} cheio /></g> : null}</g> : null}
          {/* 2 · a balança */}
          {bal > 0.01 ? <g opacity={bal}><Halo x={540} y={860} r={440} p={0.55} /><path d={`M80 ${CHAO} H1000`} stroke={NOIR.branco} strokeWidth={6} opacity={0.35} /><Balanca k={inc} /><Tx x={270} y={1080} s={60} cor={NOIR.vermelho} o={prog(t, c.t_multa - 0.9, 0.3)}>peso a menos</Tx><Tx x={830} y={1080} s={74} cor={NOIR.vermelho} o={prog(t, c.t_multa - 0.2, 0.25)}>multa</Tx></g> : null}
          {/* 3 · a praça */}
          {pra > 0.01 ? <g opacity={pra}><Halo x={540} y={900} r={440} p={0.6} /><path d={`M80 ${CHAO} H1000`} stroke={NOIR.branco} strokeWidth={6} opacity={0.35} /><g {...L} strokeWidth={9}><path d={`M380 ${CHAO} V${CHAO - 90} H700 V${CHAO}`} fill={FUNDO} /></g><Figura t={t} x={540} y={CHAO - 96} s={1.35} pose="cabisbaixo" /><Figura t={t} x={170} y={CHAO} s={1.1} pose="apontando" /><g transform="translate(1080 0) scale(-1 1)"><Figura t={t} x={170} y={CHAO} s={1.1} pose="apontando" /></g></g> : null}
          {/* 4 · um pão a mais */}
          {tre > 0.01 ? <g opacity={tre}><Halo x={540} y={840} r={460} p={0.55} cor={mai > 0.5 ? A.hex : undefined} /><Doze n={13} pq={pq * (1 - 0 * mai)} />{mai > 0.02 ? <Pao x={540} y={1090 - 60 * (1 - mai)} s={1.35} cor={A.hex} cheio o={mai} /> : <rect x={405} y={1012} width={270} height={156} rx={60} fill="none" stroke={NOIR.branco} strokeWidth={7} strokeDasharray="20 18" opacity={0.4} />}</g> : null}
          {/* 5 · o anúncio */}
          {anu > 0.01 ? <g opacity={anu}><Halo x={540} y={860} r={440} p={0.6} /><Anu y={860} n="5 min" cor={NOIR.branco} s={1.12} /></g> : null}
          {/* 6 · o cliente vai a pé */}
          {cam > 0.01 ? <g opacity={cam}><Halo x={540} y={880} r={440} p={0.55} /><Tx x={540} y={720} s={190} cor={min > 5 ? NOIR.vermelho : NOIR.branco}>{`${min} min`}</Tx><Caminho p={and} cor={min > 5 ? NOIR.vermelho : NOIR.branco} /><Figura t={t} x={300 + 400 * and} y={1100} s={0.95} pose={and < 0.98 ? "andando" : "pe"} fase={t * 6} /></g> : null}
          {/* 7 · a desconfiança se espalha */}
          {des > 0.01 ? <g opacity={des}><Halo x={540} y={860} r={440} p={0.55} />{([["9 min", 0], ["metragem", 0], ["vaga", 0.95], ["tudo", 1.5]] as [string, number][]).map(([k, d], i) => { const p = i === 0 ? 1 : prog(t, c.a_metragem - 0.2 + d, 0.25); return <g key={k} opacity={0.25 + 0.75 * p}><rect x={220} y={560 + i * 150} width={640} height={122} rx={26} fill={FUNDO} stroke={p > 0.5 ? NOIR.vermelho : NOIR.branco} strokeWidth={9} /><Tx x={270} y={644 + i * 150} s={62} anchor="start">{k}</Tx><Tx x={790} y={650 + i * 150} s={84} cor={NOIR.vermelho} o={p}>?</Tx></g>; })}</g> : null}
          {/* 8 · o corretor faz o caminho e escreve dez */}
          {faz > 0.01 ? <g opacity={faz}><Halo x={540} y={880} r={440} p={0.6} cor={A.hex} /><g transform={`translate(540 ${700 - 24 * dez})`}><Tx x={0} y={20} s={190} cor={A.hex} o={1 - dez}>{`${Math.max(1, Math.round(9 * and2))} min`}</Tx>{dez > 0.02 ? <g opacity={dez}><Anu x={0} y={-10} n="10 min" cor={A.hex} s={0.98} /></g> : null}</g><Caminho p={and2} cor={A.hex} /><Figura t={t} x={300 + 400 * and2} y={1100} s={0.95} pose={and2 < 0.98 ? "andando" : "comemorando"} fase={t * 6} /></g> : null}
          {/* 9 · o minuto que sobra */}
          {fim > 0.01 ? <g opacity={fim}><Halo x={540} y={860} r={440} p={0.6} cor={sob > 0.5 ? A.hex : undefined} />{Array.from({ length: 10 }, (_, i) => { const p = i < 9 ? prog(t, c.d_esperava - 0.1 + i * 0.12, 0.15) : 0; return i === 9 && sob > 0.1 ? null : <rect key={i} x={171 + (i % 5) * 152} y={620 + Math.floor(i / 5) * 200} width={130} height={160} rx={22} fill={p > 0.5 ? NOIR.branco : FUNDO} fillOpacity={p > 0.5 ? 0.9 : 1} stroke={NOIR.branco} strokeWidth={8} strokeDasharray={i === 9 ? "18 16" : undefined} />; })}{sob > 0.02 ? <Pao x={844} y={900} s={0.86 * sob} cor={A.hex} cheio /> : null}<Tx x={540} y={1110} s={60} cor={sob > 0.5 ? A.hex : NOIR.branco}>{sob > 0.5 ? "um minuto a mais" : "ele esperava dez"}</Tx></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_inglaterra - 0.4} linhas={[{ texto: "A DÚZIA QUE", size: 92 }, { texto: "TEM TREZE", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_inglaterra - 0.05} ate={c.p_mais - 0.85} linhas={[{ texto: "PÃO LEVE", size: 96 }, { texto: "DAVA CASTIGO", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_mais - 0.45} ate={c.v_anuncio - 0.95} linhas={[{ texto: "NA DÚVIDA", size: 92 }, { texto: "UM A MAIS", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_anuncio - 0.55} ate={c.a_pe - 0.65} linhas={[{ texto: "AGORA O SEU", size: 88 }, { texto: "ANÚNCIO", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_pe - 0.25} ate={c.a_metragem - 0.85} linhas={[{ texto: "ELE VAI", size: 92 }, { texto: "A PÉ", cor: "verde", size: 110 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_metragem - 0.45} ate={c.a_caminho - 1.0} linhas={[{ texto: "E DESCONFIA", size: 88 }, { texto: "DO RESTO", cor: "verde", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_caminho - 0.6} ate={c.a_contra - 0.75} linhas={[{ texto: "FAÇA O CAMINHO", size: 80 }, { texto: "ANTES", cor: "verde", size: 106 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_contra - 0.4} ate={c.d_esperava - 0.6} linhas={[{ texto: "ARREDONDE", size: 90 }, { texto: "CONTRA VOCÊ", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_esperava - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "ESSE É O SEU", size: 84 }, { texto: "PÃO A MAIS", cor: "verde", size: 100 }]} top={270} respiro={20} />
    </div>
  );
};
