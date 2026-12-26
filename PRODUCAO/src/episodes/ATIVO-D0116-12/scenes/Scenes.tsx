import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, IconeTraco, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0116-12 — "E se você mandasse para o concorrente?" (grade 16/01/2027 · 12h · E SE…? · Pictograma cinematográfico).
 * As duas portas → o bairro longe e três semanas riscadas → a apresentação da colega → a visita se apaga e a linha acende →
 * parceria escrita, licença do cliente, como foi? → a mudança seguinte volta à porta certa. Hipótese autoral; nomes fictícios.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
type Nome = React.ComponentProps<typeof IconeTraco>["nome"];
const FUNDO = "rgba(9,9,9,0.97)";
const Ico: React.FC<{ nome: Nome; x: number; y: number; s?: number; cor?: string; p?: number }> = ({ nome, x, y, s = 1, cor, p = 1 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${2.6 * s})`} opacity={p}><IconeTraco nome={nome} cor={cor} w={3.4} /></g>;
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
/** Loja em linha com letreiro, base em (x, CHAO). `acesa` 0→1 ilumina a porta. */
export const Loja: React.FC<{ x: number; k: string; cor?: string; acesa?: number; s?: number }> = ({ x, k, cor = NOIR.branco, acesa = 0, s = 1 }) => <g transform={`translate(${x} ${CHAO}) scale(${s})`} fill={FUNDO} stroke={cor} strokeWidth={10 / s} strokeLinejoin="round"><path d="M-200 0 V-500 H200 V0" /><rect x={-226} y={-610} width={452} height={118} rx={18} /><text y={-532} textAnchor="middle" fill={cor} stroke="none" fontFamily="Manrope" fontWeight={800} fontSize={k.length > 9 ? 54 : 74}>{k}</text><rect x={-105} y={-390} width={210} height={390} fill={acesa > 0.02 ? cor : FUNDO} fillOpacity={acesa > 0.02 ? 0.12 + 0.3 * acesa : 1} /><circle cx={68} cy={-190} r={13} fill="none" /></g>;
/** Casinha de linha com caixa de mudança. */
const Caixa: React.FC<{ x: number; y: number; cor?: string; p?: number }> = ({ x, y, cor = NOIR.branco, p = 1 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y})`} opacity={p} fill={FUNDO} stroke={cor} strokeWidth={9} strokeLinejoin="round"><path d="M-66 -50 H66 V50 H-66 Z M-66 -18 H66 M-16 -50 V-2 H16 V-50" /></g>;
const CASAS: [number, number][] = [[210, 700], [400, 640], [300, 880], [520, 800], [770, 690], [890, 830], [740, 940]];
const ITENS: [Nome, string, string][] = [["documento", "PARCERIA ESCRITA", "a_parceria"], ["check", "LICENÇA DO CLIENTE", "a_licenca"], ["chat", "“COMO FOI?”", "a_pergunte"]];

export const Indica: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const e1 = 1 - prog(t, c.t_bairro - 0.95, 0.3);
  const e2 = prog(t, c.t_bairro - 0.7, 0.3) * (1 - prog(t, c.t_semanas - 0.95, 0.3));
  const e3 = prog(t, c.t_semanas - 0.75, 0.3) * (1 - prog(t, c.p_verdade - 1.2, 0.3));
  const e4 = prog(t, c.p_verdade - 0.95, 0.3) * (1 - prog(t, c.v_perde - 0.55, 0.3));
  const e5 = prog(t, c.v_perde - 0.3, 0.3) * (1 - prog(t, c.a_direito - 0.75, 0.3));
  const e6 = prog(t, c.a_direito - 0.45, 0.3) * (1 - prog(t, c.d_mudanca - 0.85, 0.3));
  const e7 = prog(t, c.d_mudanca - 0.6, 0.35);
  const vai = prog(t, c.h_mandasse, 1.4, ease.inOut), foi = prog(t, c.h_concorrente - 0.15, 0.3);
  const longe = prog(t, c.t_bairro - 0.05, 0.3), enr = prog(t, c.t_enrolar - 0.2, 0.3), ap = prog(t, c.p_paula - 0.35, 0.35), liga = prog(t, c.p_apresente - 0.1, 0.5);
  const some = prog(t, c.v_perde, 0.4), acr = prog(t, c.v_ganha, 0.5), vol = prog(t, c.d_mudanca - 0.3, 1.5, ease.inOut), lem = prog(t, c.d_lembra - 0.2, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.02, y: 0 },
        { t: c.h_concorrente, s: 1.05, e: ease.inOut },
        { t: c.t_bairro, s: 1.0, e: ease.inOut },
        { t: c.t_enrolar, s: 1.03, e: ease.inOut },
        { t: c.t_semanas, s: 1.0, e: ease.inOut },
        { t: c.p_verdade, s: 1.0, e: ease.inOut },
        { t: c.p_apresente, s: 1.04, e: ease.inOut },
        { t: c.v_perde, s: 1.0, e: ease.inOut },
        { t: c.v_acredita, s: 1.04, e: ease.inOut },
        { t: c.a_direito, s: 1.0, e: ease.inOut },
        { t: c.a_pergunte, s: 1.02, e: ease.inOut },
        { t: c.d_lembra, s: 1.04, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · as duas portas */}
          {e1 > 0.01 ? <g opacity={e1}><Halo x={270 + 540 * foi} y={860} r={430} p={0.75} cor={foi > 0.5 ? undefined : A.hex} /><Loja x={275} k="VOCÊ" cor={A.hex} acesa={1 - foi} s={0.94} /><Loja x={805} k="CONCORRENTE" cor={NOIR.branco} acesa={foi} s={0.94} /><Figura t={t} x={360 + 340 * vai} y={CHAO + 20} s={0.86} pose={vai > 0.02 && vai < 0.97 ? "andando" : "pe"} /></g> : null}
          {/* 2 · o bairro que você não atende */}
          {e2 > 0.01 ? <g opacity={e2}><Halo x={790} y={800} r={330} p={0.7 * longe} /><path d="M120 1010 C330 960 420 760 620 760 S850 610 980 590 M150 610 C330 720 560 960 960 1060" fill="none" stroke={NOIR.cinza} strokeWidth={9} strokeLinecap="round" />{CASAS.map(([x, y], i) => { const alvo = i >= 4; const cor = alvo ? (longe > 0.5 ? NOIR.branco : NOIR.cinza) : i === 2 ? A.hex : NOIR.cinza; return <Ico key={i} nome="casa" x={x} y={y} s={0.9} cor={cor} />; })}<circle cx={800} cy={815} r={215} fill="none" stroke={NOIR.branco} strokeWidth={8} strokeDasharray="22 18" opacity={longe} /><Tx x={300} y={1000} s={46} cor={A.hex}>VOCÊ</Tx><Tx x={800} y={1105} s={50} o={longe * (1 - enr)}>O BAIRRO DELE</Tx><g opacity={enr}><path d="M340 860 C480 720 330 700 470 610 S640 700 560 790" fill="none" stroke={NOIR.vermelho} strokeWidth={11} strokeLinecap="round" strokeDasharray="26 18" /><Tx x={700} y={1105} s={56} cor={NOIR.vermelho}>ENROLAR?</Tx></g></g> : null}
          {/* 3 · três semanas */}
          {e3 > 0.01 ? <g opacity={e3}><Halo x={540} y={820} r={420} p={0.5} />{[0, 1, 2].map((i) => { const r = prog(t, c.t_semanas - 0.45 + i * 0.28, 0.2, ease.out); const y = 640 + i * 190; return <g key={i}><rect x={170} y={y - 74} width={740} height={148} rx={26} fill={FUNDO} stroke={r > 0.5 ? NOIR.vermelho : NOIR.cinza} strokeWidth={9} /><Tx x={540} y={y + 24} s={68} cor={r > 0.5 ? NOIR.vermelho : NOIR.branco}>{`SEMANA ${i + 1}`}</Tx>{r > 0.02 ? <path d={`M210 ${y + 40} L${210 + 660 * r} ${y + 40 - 80 * r}`} stroke={NOIR.vermelho} strokeWidth={13} strokeLinecap="round" /> : null}</g>; })}</g> : null}
          {/* 4 · a apresentação */}
          {e4 > 0.01 ? <g opacity={e4}><Halo x={540} y={880} r={440} p={0.65} cor={A.hex} /><path d={`M250 960 Q540 ${960 - 120 * liga} 830 960`} fill="none" stroke={A.hex} strokeWidth={11} strokeDasharray="4 26" strokeLinecap="round" opacity={liga} /><Figura t={t} x={220} y={CHAO} s={0.92} pose="pe" /><Figura t={t} x={540} y={CHAO} s={0.92} pose={ap > 0.3 ? "bracosAbertos" : "pe"} tom="verde" />{ap > 0.01 ? <g opacity={ap} transform={`translate(${160 * (1 - ap)} 0)`}><Figura t={t} x={860} y={CHAO} s={0.92} pose={liga > 0.5 ? "comemorando" : "pe"} flip /></g> : null}<rect x={150} y={550} width={780} height={150} rx={34} fill={FUNDO} stroke={A.hex} strokeWidth={9} /><Tx x={540} y={648} s={ap > 0.5 ? 54 : 52} cor={ap > 0.5 ? A.hex : NOIR.branco}>{ap > 0.5 ? "“Quem conhece é a Paula”" : "“Esse bairro eu não atendo”"}</Tx><Tx x={220} y={850} s={42}>CLIENTE</Tx><Tx x={540} y={850} s={42} cor={A.hex}>VOCÊ</Tx><Tx x={860} y={850} s={42} o={ap}>COLEGA</Tx></g> : null}
          {/* 5 · perde uma visita, ganha confiança */}
          {e5 > 0.01 ? <g opacity={e5}><Halo x={540} y={920} r={420} p={0.3 + 0.55 * acr} cor={acr > 0.4 ? A.hex : undefined} /><g opacity={1 - 0.86 * some}><rect x={300} y={545} width={480} height={150} rx={26} fill={FUNDO} stroke={some > 0.5 ? NOIR.vermelho : NOIR.branco} strokeWidth={9} /><Tx x={540} y={644} s={66} cor={some > 0.5 ? NOIR.vermelho : NOIR.branco}>1 VISITA</Tx></g><Figura t={t} x={270} y={CHAO} s={0.96} pose={acr > 0.5 ? "bracosAbertos" : "pe"} /><Figura t={t} x={810} y={CHAO} s={0.96} pose={acr > 0.5 ? "bracosAbertos" : "pe"} flip tom="verde" />{acr > 0.01 ? <g opacity={acr}><path d={`M400 930 H${400 + 280 * acr}`} stroke={A.hex} strokeWidth={18} strokeLinecap="round" /><circle cx={540} cy={820} r={58 * acr} fill={FUNDO} stroke={A.hex} strokeWidth={10} /><path d="M512 820 l20 22 l40 -46" fill="none" stroke={A.hex} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" /></g> : null}</g> : null}
          {/* 6 · os três cuidados */}
          {e6 > 0.01 ? <g opacity={e6}><Halo x={540} y={840} r={440} p={0.55} cor={A.hex} />{ITENS.map(([n, k, q], i) => { const p = prog(t, c[q] - 0.25, 0.3, ease.out); const y = 640 + i * 200; return <g key={k}><rect x={120} y={y - 82} width={840} height={164} rx={30} fill={FUNDO} stroke={p > 0.5 ? A.hex : NOIR.cinza} strokeWidth={9} opacity={0.35 + 0.65 * p} /><Ico nome={n} x={215} y={y} s={1.0} cor={A.hex} p={p} /><Tx x={595} y={y + 21} s={58} o={p}>{k}</Tx></g>; })}</g> : null}
          {/* 7 · a próxima mudança */}
          {e7 > 0.01 ? <g opacity={e7}><Halo x={760} y={880} r={430} p={0.8} cor={A.hex} /><Loja x={760} k="VOCÊ" cor={A.hex} acesa={0.4 + 0.6 * lem} s={1.08} /><g transform={`translate(${-190 * (1 - vol)} 0)`}><Figura t={t} x={390} y={CHAO} s={0.96} pose={vol < 0.97 ? "andando" : lem > 0.5 ? "comemorando" : "pe"} /><Caixa x={230} y={CHAO - 52} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_bairro - 1.0} linhas={[{ texto: "E SE FOSSE PARA", size: 82 }, { texto: "O CONCORRENTE?", cor: "verde", size: 88 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_bairro - 0.55} ate={c.t_semanas - 1.0} linhas={[{ texto: "VOCÊ NÃO ATENDE", size: 80 }, { texto: "ESSE BAIRRO", cor: "verde", size: 90 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_semanas - 0.6} ate={c.p_verdade - 1.25} linhas={[{ texto: "TRÊS SEMANAS", size: 84 }, { texto: "DELE", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_verdade - 0.8} ate={c.v_perde - 0.6} linhas={[{ texto: "OU FALE", size: 84 }, { texto: "A VERDADE", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_perde - 0.15} ate={c.a_direito - 0.8} linhas={[{ texto: "PERDE A VISITA", size: 82 }, { texto: "GANHA CONFIANÇA", cor: "verde", size: 82 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_direito - 0.3} ate={c.d_mudanca - 0.9} linhas={[{ texto: "SÓ FAÇA", size: 84 }, { texto: "DIREITO", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_mudanca - 0.4} ate={c.cta_quer - 0.2} linhas={[{ texto: "ELE LEMBRA DE", size: 84 }, { texto: "QUEM NÃO ENROLOU", cor: "verde", size: 78 }]} top={270} respiro={20} />
    </div>
  );
};
