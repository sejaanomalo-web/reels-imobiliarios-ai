import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, IconeTraco, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0115-12 — "E se a visita tivesse ingresso?" (grade 15/01/2027 · 12h · E SE…? · Pictograma cinematográfico).
 * Bilheteria na porta → a agenda da semana com bilhetes → almoço, gasolina e sábado viram bilhete e ninguém devolve →
 * a etiqueta de preço acende → a pergunta → os três bloqueios da porta → outra porta → o cliente que voltaria.
 * Hipótese autoral; valor ilustrativo. O vídeo não sugere cobrar pela visita.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
type Nome = React.ComponentProps<typeof IconeTraco>["nome"];
const FUNDO = "rgba(9,9,9,0.97)";
const Ico: React.FC<{ nome: Nome; x: number; y: number; s?: number; cor?: string; p?: number }> = ({ nome, x, y, s = 1, cor, p = 1 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${2.6 * s})`} opacity={p}><IconeTraco nome={nome} cor={cor} w={3.4} /></g>;
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
/** Bilhete em linha (320 × 170, centrado); `rasga` 0→1 separa as metades. */
export const Bilhete: React.FC<{ x: number; y: number; s?: number; k?: string; cor?: string; rasga?: number; p?: number }> = ({ x, y, s = 1, k = "R$ 50", cor = NOIR.branco, rasga = 0, p = 1 }) => p < 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * (0.7 + 0.3 * p)})`} opacity={p} fill={FUNDO} stroke={cor} strokeWidth={9 / s} strokeLinejoin="round">
    <g transform={`translate(${-34 * rasga} ${8 * rasga}) rotate(${-9 * rasga})`}><path d={rasga > 0.05 ? "M-160 -85 H50 L34 -50 L58 -14 L36 24 L56 56 L44 85 H-160 V26 A26 26 0 0 0 -160 -26 Z" : "M-160 -85 H70 V85 H-160 V26 A26 26 0 0 0 -160 -26 Z"} />{rasga > 0.05 ? null : <text x={-32} y={24} textAnchor="middle" fill={cor} stroke="none" fontFamily="Manrope" fontWeight={800} fontSize={k.length > 6 ? 42 : k === "PAGO" ? 58 : 66}>{k}</text>}</g>
    <g transform={`translate(${40 * rasga} ${26 * rasga}) rotate(${13 * rasga})`}><path d={rasga > 0.05 ? "M66 -85 H160 V-26 A26 26 0 0 0 160 26 V85 H60 L72 56 L50 24 L74 -14 L50 -50 Z" : "M70 -85 H160 V-26 A26 26 0 0 0 160 26 V85 H70 Z"} /><path d="M112 -46 V46" strokeDasharray="14 12" /></g>
  </g>
);
/** Porta em linha, base em (x, CHAO). */
export const Porta: React.FC<{ x: number; cor?: string; aberta?: number; s?: number }> = ({ x, cor = NOIR.branco, aberta = 0, s = 1 }) => <g transform={`translate(${x} ${CHAO}) scale(${s})`} fill={FUNDO} stroke={cor} strokeWidth={11 / s} strokeLinejoin="round"><path d="M-170 0 V-560 H170 V0" />{aberta > 0.01 ? <><rect x={-140} y={-530} width={280} height={530} fill={cor} opacity={0.22 * aberta} stroke="none" /><path d={`M-140 0 V-530 L${140 - 190 * aberta} ${-530 + 46 * aberta} V${46 * aberta * 0.6} Z`} /></> : <><rect x={-136} y={-526} width={272} height={526} /><circle cx={94} cy={-262} r={15} /></>}</g>;
const DIAS = ["SEG", "TER", "QUA", "QUI", "SEX", "SÁB"];
const PAGA: [Nome, string, string][] = [["relogio", "ALMOÇO", "p_almoco"], ["pin", "GASOLINA", "p_gasolina"], ["calendario", "SÁBADO", "p_sabado"]];

export const Ingresso: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const e1 = 1 - prog(t, c.t_cinquenta - 0.75, 0.3);
  const e2 = prog(t, c.t_cinquenta - 0.5, 0.3) * (1 - prog(t, c.p_paga - 1.3, 0.3));
  const e3 = prog(t, c.p_paga - 1.05, 0.3) * (1 - prog(t, c.v_preco - 1.2, 0.3));
  const e4 = prog(t, c.v_preco - 0.95, 0.3) * (1 - prog(t, c.a_pergunte - 1.25, 0.3));
  const e5 = prog(t, c.a_pergunte - 1.0, 0.3) * (1 - prog(t, c.a_escada - 0.8, 0.3));
  const e6 = prog(t, c.a_escada - 0.55, 0.3) * (1 - prog(t, c.a_outro - 1.0, 0.3));
  const e7 = prog(t, c.a_outro - 0.75, 0.35);
  const sem = prog(t, c.t_semana - 0.9, 0.35), q = prog(t, c.t_quantas - 0.1, 0.3), rasga = prog(t, c.p_devolve - 0.5, 0.45, ease.out), ac = prog(t, c.v_esconde - 0.3, 0.3), des = prog(t, c.a_desistir - 0.3, 0.25);
  const B: [string, number][] = [["ESCADA", c.a_escada], ["ANDAR BAIXO", c.a_escada + 0.6], ["SEM VAGA", c.a_vaga]];
  const conf = prog(t, c.a_confira + 0.5, 0.25), fim = prog(t, c.d_boa - 0.5, 0.35), anda = prog(t, c.a_outro - 0.4, 0.9, ease.inOut), volta = prog(t, c.d_repetir - 0.6, 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.02, y: 0 },
        { t: c.h_visitar, s: 1.04, e: ease.inOut },
        { t: c.t_cinquenta, s: 1.0, e: ease.inOut },
        { t: c.t_quantas, s: 1.03, e: ease.inOut },
        { t: c.p_paga, s: 1.0, e: ease.inOut },
        { t: c.p_devolve, s: 1.04, e: ease.inOut },
        { t: c.v_esconde, s: 1.02, e: ease.inOut },
        { t: c.a_desistir, s: 1.03, e: ease.inOut },
        { t: c.a_escada, s: 1.0, e: ease.inOut },
        { t: c.a_confira, s: 1.03, e: ease.inOut },
        { t: c.a_outro, s: 1.0, e: ease.inOut },
        { t: c.d_repetir, s: 1.04, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a bilheteria na porta */}
          {e1 > 0.01 ? <g opacity={e1}><Halo x={700} y={860} r={420} p={0.75} /><Porta x={760} /><g opacity={prog(t, c.h_ingresso - 0.5, 0.3)}><rect x={556} y={770} width={408} height={130} rx={18} fill={FUNDO} stroke={A.hex} strokeWidth={10} /><Tx x={760} y={856} s={68} cor={A.hex}>INGRESSO</Tx></g><Figura t={t} x={270} y={CHAO} s={1.02} pose={t > c.h_visitar - 0.3 ? "pe" : "andando"} /></g> : null}
          {/* 2 · a agenda da semana */}
          {e2 > 0.01 ? <g opacity={e2}><Halo x={540} y={820} r={430} p={0.6} />{sem < 0.99 ? <g opacity={1 - sem}><Bilhete x={540} y={820} s={2} cor={A.hex} /></g> : null}{DIAS.map((d, i) => { const x = 230 + (i % 3) * 310, y = 640 + Math.floor(i / 3) * 280; const p = prog(t, c.t_semana - 0.7 + i * 0.09, 0.2); return <g key={d} opacity={p}><rect x={x - 135} y={y - 100} width={270} height={240} rx={26} fill={FUNDO} stroke={NOIR.cinza} strokeWidth={8} /><Tx x={x} y={y - 34} s={50} cor={NOIR.cinza}>{d}</Tx><Bilhete x={x} y={y + 58} s={0.62} cor={q > 0.5 ? NOIR.vermelho : NOIR.branco} k={q > 0.5 ? "?" : "R$ 50"} /></g>; })}</g> : null}
          {/* 3 · ele já paga */}
          {e3 > 0.01 ? <g opacity={e3}><Halo x={540} y={820} r={430} p={0.6 * (1 - 0.6 * rasga)} /><Bilhete x={540} y={820} s={2} k="PAGO" cor={A.hex} p={prog(t, c.p_paga - 0.85, 0.3) * (1 - prog(t, c.p_almoco - 0.65, 0.25))} />{PAGA.map(([n, k, q2], i) => { const p = prog(t, c[q2] - 0.35, 0.25); const y = 620 + i * 205; return p < 0.01 ? null : <g key={k} opacity={p}><Ico nome={n} x={190} y={y} s={0.95} cor={NOIR.branco} /><Tx x={430} y={y + 20} s={52}>{k}</Tx><Bilhete x={810} y={y} s={0.95} k="PAGO" cor={rasga > 0.05 ? NOIR.vermelho : A.hex} rasga={rasga} p={prog(t, c[q2] - 0.1, 0.2)} /></g>; })}</g> : null}
          {/* 4 · a etiqueta de preço */}
          {e4 > 0.01 ? <g opacity={e4}><Halo x={540} y={830} r={420} p={0.25 + 0.55 * ac} cor={ac > 0.5 ? A.hex : undefined} /><Porta x={540} s={1.02} cor={NOIR.cinza} /><g transform={`rotate(${6 * Math.sin((t - c.v_esconde) * 4) * Math.exp(-Math.max(0, t - c.v_esconde))} 540 700)`}><path d="M540 720 V790" stroke={ac > 0.5 ? A.hex : NOIR.cinza} strokeWidth={9} /><rect x={370} y={790} width={340} height={170} rx={28} fill={FUNDO} stroke={ac > 0.5 ? A.hex : NOIR.cinza} strokeWidth={11} /><Tx x={540} y={910} s={100} cor={ac > 0.5 ? A.hex : NOIR.cinza}>{ac > 0.5 ? "R$ 50" : "R$ ?"}</Tx></g></g> : null}
          {/* 5 · a pergunta */}
          {e5 > 0.01 ? <g opacity={e5}><Halo x={540} y={860} r={430} p={0.65} cor={A.hex} /><Figura t={t} x={240} y={CHAO} s={0.8} pose="apontando" tom="verde" /><Figura t={t} x={850} y={CHAO} s={0.8} pose="pe" flip /><path d="M190 540 H890 q34 0 34 34 V756 q0 34 -34 34 H420 l-70 64 v-64 H190 q-34 0 -34 -34 V574 q0 -34 34 -34 Z" fill={FUNDO} stroke={A.hex} strokeWidth={10} strokeLinejoin="round" /><Tx x={540} y={648} s={62}>O que faria você</Tx><Tx x={540} y={734} s={62} cor={A.hex} o={des}>desistir na porta?</Tx></g> : null}
          {/* 6 · os bloqueios */}
          {e6 > 0.01 ? <g opacity={e6}><Halo x={540} y={840} r={420} p={0.6} /><Porta x={540} s={1.1} />{B.map(([k, at], i) => { const p = prog(t, at - 0.25, 0.25, ease.out); const r = i === 2 && conf > 0.5; const y = 700 + i * 160; return p < 0.01 ? null : <g key={k} transform={`translate(${-500 * (1 - p)} 0)`} opacity={p}><rect x={190} y={y - 58} width={700} height={116} rx={20} fill={FUNDO} stroke={r ? NOIR.vermelho : NOIR.branco} strokeWidth={r ? 13 : 9} /><Tx x={540} y={y + 22} s={64} cor={r ? NOIR.vermelho : NOIR.branco}>{k}</Tx></g>; })}</g> : null}
          {/* 7 · outra porta, e ele voltaria */}
          {e7 > 0.01 ? <g opacity={e7}><Halo x={740} y={850} r={420} p={0.85} cor={A.hex} /><g opacity={1 - fim}><Porta x={250} s={0.8} cor={NOIR.cinza} /><path d="M150 760 L350 1130 M350 760 L150 1130" stroke={NOIR.vermelho} strokeWidth={14} strokeLinecap="round" /></g><Porta x={770} aberta={anda} cor={A.hex} /><Figura t={t} x={470 - 160 * fim} y={CHAO} s={0.86} pose={volta > 0.3 ? "comemorando" : anda > 0.02 && anda < 0.98 ? "andando" : "pe"} /><Bilhete x={310} y={620} s={1.05} k="DE NOVO" cor={A.hex} p={volta} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_cinquenta - 0.8} linhas={[{ texto: "E SE A VISITA", size: 84 }, { texto: "TIVESSE INGRESSO?", cor: "verde", size: 80 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_cinquenta - 0.35} ate={c.p_paga - 1.35} linhas={[{ texto: "QUANTAS VISITAS", size: 80 }, { texto: "ELE PAGARIA?", cor: "verde", size: 90 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_paga - 0.9} ate={c.v_preco - 1.25} linhas={[{ texto: "SÓ QUE ELE", size: 84 }, { texto: "JÁ PAGA", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_preco - 0.8} ate={c.a_pergunte - 1.3} linhas={[{ texto: "TODA VISITA", size: 84 }, { texto: "TEM PREÇO", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_pergunte - 0.85} ate={c.a_escada - 0.85} linhas={[{ texto: "ANTES DE MARCAR", size: 80 }, { texto: "PERGUNTE", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_escada - 0.4} ate={c.a_outro - 1.05} linhas={[{ texto: "CONFIRA ISSO", size: 84 }, { texto: "NO IMÓVEL", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_outro - 0.6} ate={c.d_boa - 0.75} linhas={[{ texto: "APARECEU UM?", size: 84 }, { texto: "OFEREÇA OUTRO", cor: "verde", size: 86 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_boa - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "VISITA BOA ELE", size: 84 }, { texto: "PAGARIA DE NOVO", cor: "verde", size: 82 }]} top={270} respiro={20} />
    </div>
  );
};
