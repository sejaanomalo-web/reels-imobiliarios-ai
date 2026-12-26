import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0120-15 — "O corredor pago para não chegar" (grade 20/01/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * O corredor verde na frente → ganha orelhas, marca o ritmo → sai da prova e ela continua → tira um peso da cabeça do atleta →
 * o cliente corre e some → visitas, conversa e data → o cliente cruza a linha. Fontes: Wikipedia, Citizen Digital e Running Magazine.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const Doc: React.FC<{ x: number; y: number; a: string; b: string; s: number; o: number; cor: string }> = ({ x, y, a, b, s, o, cor }) => o < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><rect x={-230} y={-82} width={460} height={164} rx={26} fill={FUNDO} stroke={cor} strokeWidth={10} /><Tx x={0} y={-6} s={52}>{a}</Tx><Tx x={0} y={52} s={42} cor={A.hex}>{b}</Tx></g>;
/** Orelhas de coelho (origem no topo da cabeça). */
export const Orelhas: React.FC<{ x: number; y: number; s?: number; p?: number }> = ({ x, y, s = 1, p = 1 }) => p < 0.02 ? null : <g transform={`translate(${x} ${y}) scale(${s} ${s * p})`} fill="#090909" stroke={A.hex} strokeWidth={11} strokeLinejoin="round"><path d="M-10 6 C-54 -40 -56 -120 -30 -128 C-6 -130 0 -60 -4 4 Z" /><path d="M10 6 C54 -40 56 -120 30 -128 C6 -130 0 -60 4 4 Z" /></g>;
const topo = (s: number) => CHAO - 268 * s;
/** Pista em linha, com tracejado que corre. */
export const Pista: React.FC<{ t: number; v?: number }> = ({ t, v = 1 }) => <g stroke={NOIR.branco} strokeLinecap="round"><path d={`M60 ${CHAO + 8} H1020`} strokeWidth={8} opacity={0.75} /><path d={`M60 ${CHAO + 34} H1020`} strokeWidth={9} strokeDasharray="70 60" strokeDashoffset={t * 330 * v} opacity={0.4} /></g>;
const Faixa: React.FC<{ x: number; p?: number }> = ({ x, p = 1 }) => <g transform={`translate(${x} 0)`} stroke={NOIR.branco} strokeWidth={10} strokeLinecap="round" opacity={p}><path d={`M0 ${CHAO} V610`} /><g strokeWidth={0}>{[0, 1, 2, 3].map((i) => [0, 1].map((j) => <rect key={`${i}${j}`} x={6 + i * 36} y={616 + j * 36} width={36} height={36} fill={(i + j) % 2 ? NOIR.branco : "#090909"} />))}</g><rect x={6} y={616} width={144} height={72} fill="none" strokeWidth={7} /></g>;

export const Coelho: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const e1 = 1 - prog(t, c.v_ninguem - 1.1, 0.3);
  const e2 = prog(t, c.v_ninguem - 0.85, 0.3) * (1 - prog(t, c.a_ritmo - 2.2, 0.3));
  const e3 = prog(t, c.a_ritmo - 1.95, 0.3) * (1 - prog(t, c.a_combine - 0.5, 0.3));
  const e4 = prog(t, c.a_combine - 0.3, 0.3) * (1 - prog(t, c.d_marca - 0.85, 0.3));
  const e5 = prog(t, c.d_marca - 0.6, 0.3);
  const or = prog(t, c.t_coelho - 0.2, 0.3, ease.out), sai = prog(t, c.p_sai - 0.35, 0.9, ease.inOut), seg = prog(t, c.p_sai + 0.5, 1.2, ease.inOut);
  const peso = prog(t, c.v_peso - 0.6, 0.3), tira = prog(t, c.v_velocidade + 0.35, 0.7, ease.inOut);
  const some = prog(t, c.a_some - 0.25, 0.35), corre = prog(t, c.a_some - 1.9, 1.4, ease.inOut);
  const cruza = prog(t, c.d_linha - 1.0, 1.2, ease.inOut);
  const xv = 800 + 330 * sai;
  const ITENS: [string, string, number][] = [["VISITAS", "quantas por semana", c.a_visitas], ["CONVERSA", "um dia combinado", c.a_conversar], ["DATA", "continua ou para", c.a_data]];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.02, y: 0 },
        { t: c.h_chegar, s: 1.06, e: ease.inOut },
        { t: c.t_coelho, s: 1.0, e: ease.inOut },
        { t: c.t_acompanham, s: 1.05, e: ease.inOut },
        { t: c.p_sai, s: 1.0, e: ease.inOut },
        { t: c.p_continua, s: 1.04, e: ease.inOut },
        { t: c.v_ninguem, s: 1.0, e: ease.inOut },
        { t: c.v_velocidade, s: 1.05, e: ease.inOut },
        { t: c.a_ritmo, s: 1.0, e: ease.inOut },
        { t: c.a_some, s: 1.05, e: ease.inOut },
        { t: c.a_visitas, s: 1.0, e: ease.inOut },
        { t: c.a_data, s: 1.03, e: ease.inOut },
        { t: c.d_marca, s: 1.0, e: ease.inOut },
        { t: c.d_linha, s: 1.05, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a corrida, com o coelho na frente */}
          {e1 > 0.01 ? <g opacity={e1}><Halo x={540} y={920} r={440} p={0.7} /><Pista t={t} /><Figura t={t * 1.7} x={200 + 170 * seg} y={CHAO} s={0.98} pose="andando" fase={(t * 1.7) * 1.5} /><Figura t={t * 1.7 + 0.3} x={480 + 190 * seg} y={CHAO} s={0.98} pose="andando" fase={(t * 1.7 + 0.3) * 1.5} />{xv < 1120 ? <g opacity={1 - sai}><Figura t={t * 1.7 + 0.6} x={xv} y={CHAO} s={1.08} pose="andando" fase={(t * 1.7 + 0.6) * 1.5} tom="verde" /><Orelhas x={xv + 4} y={topo(1.08)} p={or} /></g> : null}{t > c.h_chegar - 0.25 && t < c.t_coelho - 0.5 ? <Tx x={800} y={800} s={62} cor={NOIR.vermelho} o={prog(t, c.h_chegar - 0.2, 0.2) * (1 - prog(t, c.t_coelho - 0.8, 0.25))}>não chega</Tx> : null}<Tx x={870} y={800} s={54} cor={NOIR.cinza} o={prog(t, c.p_sai + 0.35, 0.3)}>saiu</Tx></g> : null}
          {/* 2 · o peso em cima da cabeça do atleta */}
          {e2 > 0.01 ? <g opacity={e2}><Halo x={540} y={880} r={440} p={0.5 + 0.35 * tira} cor={A.hex} /><Pista t={t} v={0.6 + 0.7 * tira} /><Figura t={t * (1.1 + 0.6 * tira)} x={350} y={CHAO} s={1.12} pose="andando" fase={(t * (1.1 + 0.6 * tira)) * 1.5} /><g opacity={peso * (1 - 0.2 * tira)} transform={`translate(${350 + 370 * tira} ${topo(1.12) - 96 + 10 * Math.sin(t * 6) * (1 - tira) - 100 * tira}) scale(${1 - 0.25 * tira})`}><rect x={-250} y={-104} width={500} height={164} rx={26} fill={FUNDO} stroke={tira > 0.6 ? A.hex : NOIR.vermelho} strokeWidth={11} /><Tx x={0} y={2} s={62} cor={tira > 0.6 ? A.hex : NOIR.branco}>VELOCIDADE</Tx></g><Figura t={t * 1.7} x={790} y={CHAO} s={1.12} pose="andando" fase={(t * 1.7) * 1.5} tom="verde" /><Orelhas x={794} y={topo(1.12)} /></g> : null}
          {/* 3 · o cliente corre num dia e some no outro */}
          {e3 > 0.01 ? <g opacity={e3}><Halo x={540} y={900} r={440} p={0.6 * (1 - 0.6 * some)} cor={some > 0.5 ? NOIR.vermelho : undefined} /><Pista t={t} v={corre > 0.02 && some < 0.5 ? 1.6 : 0.15} /><g opacity={1 - some}><Figura t={t * (corre > 0.02 ? 2.6 : 1)} x={300 + 430 * corre} y={CHAO} s={1.08} fase={t * 3.2} pose={corre > 0.02 ? "andando" : "pe"} />{corre > 0.05 ? [0, 1, 2].map((i) => <path key={i} d={`M${120 + 430 * corre - i * 30} ${960 + i * 70} h${-90}`} stroke={NOIR.branco} strokeWidth={9} strokeLinecap="round" opacity={0.5} />) : <Tx x={300} y={800} s={130} cor={NOIR.vermelho} o={prog(t, c.a_ritmo - 0.3, 0.3)}>?</Tx>}</g>{some > 0.05 ? <g opacity={some}><path d={`M${730 - 60} ${CHAO} v-190 a60 60 0 0 1 120 0 v190`} fill="none" stroke={NOIR.vermelho} strokeWidth={9} strokeDasharray="20 16" /><Tx x={730} y={870} s={64} cor={NOIR.vermelho}>sumiu</Tx></g> : null}</g> : null}
          {/* 4 · os três marcos */}
          {e4 > 0.01 ? <g opacity={e4}><Halo x={540} y={860} r={440} p={0.55} cor={A.hex} /><Figura t={t} x={130} y={CHAO} s={0.92} pose="apontando" tom="verde" /><Figura t={t} x={950} y={CHAO} s={0.92} pose="pe" flip />{ITENS.map(([a, k, at], i) => { const p = prog(t, at - 0.35, 0.5, ease.out); return <Doc key={a} x={220 + 320 * p} y={640 + i * 192} a={a} b={k} s={0.5 + 0.5 * p} o={p} cor={p > 0.9 ? A.hex : NOIR.branco} />; })}</g> : null}
          {/* 5 · quem cruza a linha é ele */}
          {e5 > 0.01 ? <g opacity={e5}><Halo x={680} y={900} r={440} p={0.5 + 0.35 * cruza} cor={A.hex} /><Pista t={t} v={0.2} /><Faixa x={600} />{cruza < 0.62 ? <path d={`M604 ${CHAO - 170} H760`} stroke={A.hex} strokeWidth={16} strokeLinecap="round" /> : null}<Figura t={t * (cruza > 0.02 && cruza < 0.98 ? 1.8 : 1)} x={410 + 420 * cruza} y={CHAO} s={1.06} fase={t * 2.4} pose={cruza > 0.96 ? "comemorando" : cruza > 0.02 ? "andando" : "pe"} /><Figura t={t} x={250} y={CHAO} s={1.06} pose={cruza > 0.6 ? "bracosAbertos" : "apontando"} tom="verde" /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_coelho - 1.0} linhas={[{ texto: "PAGO PARA", size: 88 }, { texto: "NÃO CHEGAR", cor: "verde", size: 90 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_coelho - 0.6} ate={c.p_sai - 1.6} linhas={[{ texto: "O COELHO", size: 88 }, { texto: "MARCA O RITMO", cor: "verde", size: 84 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_sai - 1.2} ate={c.v_ninguem - 1.15} linhas={[{ texto: "ELE SAI", size: 88 }, { texto: "E A PROVA SEGUE", cor: "verde", size: 78 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_ninguem - 0.7} ate={c.a_ritmo - 2.25} linhas={[{ texto: "ELE TIRA", size: 88 }, { texto: "UM PESO", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_ritmo - 1.8} ate={c.a_combine - 0.55} linhas={[{ texto: "E O SEU CLIENTE?", size: 78 }, { texto: "SEM RITMO", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_combine - 0.15} ate={c.d_marca - 0.9} linhas={[{ texto: "COMBINE", size: 88 }, { texto: "O RITMO", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_marca - 0.45} ate={c.cta_quer - 0.2} linhas={[{ texto: "QUEM CHEGA", size: 88 }, { texto: "É ELE", cor: "verde", size: 100 }]} top={270} respiro={20} />
    </div>
  );
};
