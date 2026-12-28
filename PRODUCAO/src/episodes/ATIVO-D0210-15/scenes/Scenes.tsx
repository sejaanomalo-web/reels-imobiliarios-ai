import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0210-15 — "Os dois últimos números do CPF" (grade 10/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Os dois conferem os nove → o erro denuncia → visita dia onze → cada um num dia → três pares → número sozinho não avisa.
 * Números mascarados (zeros e X); nenhum documento real; fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Onze casas (900 de largura, centro em 0): nove com 0 e duas com X; `v` acende as duas; `e` 0–1 erro na casa 5; `den` as duas denunciam. */
export const Onze: React.FC<{ v: number; e?: number; den?: number; t?: number }> = ({ v, e = 0, den = 0, t = 0 }) => <g>{Array.from({ length: 11 }, (_, i) => { const u = i > 8, x = -412 + i * 76 + (i > 2 ? 20 : 0) + (i > 5 ? 20 : 0) + (u ? 24 : 0), er = i === 4 && e > 0.5, cor = er ? VIVA : u ? (den > 0.5 ? VIVA : v > 0.3 ? A.hex : NOIR.cinza) : NOIR.branco, tr = er || (u && den > 0.5) ? 5 * Math.sin(t * 38) : 0; return <g key={i} transform={`translate(${x + tr} 0)`}><rect x={-33} y={-56} width={66} height={112} rx={14} {...L} stroke={cor} strokeWidth={u ? 11 : 8} fill={u && v > 0.3 && den < 0.5 ? DS.cor.acento.deep : FUNDO} /><Tx x={0} y={24} s={68} cor={cor}>{er ? "8" : u ? "X" : "0"}</Tx></g>; })}</g>;
/** Arcos que ligam os nove aos dois; `p` desenha. */
const Arcos: React.FC<{ p: number; cor?: string }> = ({ p, cor = A.hex }) => <g>{[-412, -240, -68, 120].map((x, i) => <path key={x} d={`M${x + 30} -76 Q${(x + 380) / 2} ${-210 - i * -22} 350 -76`} {...L} stroke={cor} strokeWidth={8} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - Math.min(1, Math.max(0, p * 1.6 - i * 0.2))} />)}<path d="M330 -104 L352 -74 L376 -102" {...L} stroke={cor} strokeWidth={8} opacity={p > 0.6 ? 1 : 0} /></g>;
/** Porta com o dia no alto (centro em x, base em 0, 250 × 420). */
const PD: React.FC<{ x: number; dia: string; cor: string }> = ({ x, dia, cor }) => <g transform={`translate(${x} 0)`}><path d="M-125 0 V-420 H125 V0" {...L} stroke={cor} strokeWidth={11} fill={FUNDO} /><circle cx={92} cy={-200} r={9} fill={cor} /><rect x={-78} y={-560} width={156} height={112} rx={20} {...L} stroke={cor} strokeWidth={10} fill={FUNDO} /><Tx x={0} y={-474} s={74} cor={cor}>{dia}</Tx></g>;
/** Par de dados ligados por um elo; `on` acende; `mau` par que não bate. */
export const Par: React.FC<{ a: string; b: string; on: number; mau?: boolean; wa?: number; sb?: number }> = ({ a, b, on, mau = false, wa = 280, sb = 58 }) => { const cor = mau ? VIVA : on > 0.5 ? A.hex : NOIR.cinza, wb = 860 - wa - 70; return <g opacity={0.35 + 0.65 * on}><rect x={-430} y={-62} width={wa} height={124} rx={26} {...L} stroke={cor} strokeWidth={10} fill={FUNDO} /><Tx x={-430 + wa / 2} y={22} s={62} cor={NOIR.branco}>{a}</Tx><path d={`M${-430 + wa + 8} 0 h54`} {...L} stroke={cor} strokeWidth={16} /><rect x={430 - wb} y={-62} width={wb} height={124} rx={26} {...L} stroke={cor} strokeWidth={10} fill={mau ? FUNDO : on > 0.5 ? DS.cor.acento.deep : FUNDO} /><Tx x={430 - wb / 2} y={21} s={sb} cor={on > 0.5 ? cor : NOIR.branco}>{b}</Tx></g>; };

export const Cpf: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const msg = c.p_mensagem - 0.75, nin = c.v_ninguem - 0.15, acao = c.a_conferente - 1.45, bate = c.a_bate - 0.6, fim = c.d_sozinho - 0.7;
  const s1 = w(-0.5, msg - 0.2), s3 = w(msg, nin - 0.2), s4 = w(nin, acao - 0.2), s5 = w(acao, bate - 0.2), s6 = w(bate, fim - 0.2), s7 = prog(t, fim, 0.3);
  const er = prog(t, c.t_errado - 0.3, 0.12), den = prog(t, c.t_denuncia - 0.35, 0.15), troca = prog(t, c.p_avisa - 1.7, 0.15), junto = prog(t, c.d_errado - 0.9, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.04, y: 0 }, { t: c.h_dois, s: 1.0, e: ease.inOut }, { t: c.h_nove, s: 1.02, e: ease.inOut }, { t: c.t_conta, s: 1.0, e: ease.inOut }, { t: c.t_errado, s: 1.02, e: ease.inOut }, { t: c.t_denuncia, s: 1.0, e: ease.inOut }, { t: c.p_mensagem, s: 1.02, e: ease.inOut }, { t: c.p_onze, s: 1.0, e: ease.inOut }, { t: c.p_avisa, s: 1.02, e: ease.inOut }, { t: c.v_ninguem, s: 1.0, e: ease.inOut }, { t: c.v_aparece, s: 1.02, e: ease.inOut }, { t: c.a_conferente, s: 1.0, e: ease.inOut }, { t: c.a_data, s: 1.02, e: ease.inOut }, { t: c.a_valor, s: 1.0, e: ease.inOut }, { t: c.a_apartamento, s: 1.02, e: ease.inOut }, { t: c.a_bate, s: 1.0, e: ease.inOut }, { t: c.a_percebe, s: 1.02, e: ease.inOut }, { t: c.d_sozinho, s: 1.0, e: ease.inOut }, { t: c.d_errado, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 e 2 · os dois conferem os nove; o erro denuncia */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={480} p={0.6} cor={den > 0.5 ? undefined : A.hex} /><g transform="translate(540 850)"><Arcos p={t < c.t_conta - 0.5 ? prog(t, c.h_nove - 1.3, 0.8) : 1} cor={den > 0.5 ? VIVA : A.hex} /><Onze v={prog(t, c.h_dois - 0.3, 0.2)} e={er} den={den} t={t} /></g><g transform="translate(540 1080)"><Tx x={0} y={0} s={62} o={prog(t, c.h_nove - 0.9, 0.2) * (1 - prog(t, c.t_conta - 0.45, 0.2))}>nove números</Tx><Tx x={0} y={0} s={62} o={prog(t, c.t_conta - 0.25, 0.2) * (1 - er)} cor={A.hex}>uma conta dá os dois</Tx><Tx x={0} y={0} s={62} o={er * (1 - den)} cor={VIVA}>digitou errado</Tx><Tx x={0} y={0} s={62} o={den} cor={VIVA}>a conta não fecha</Tx></g></g> : null}
          {/* 3 · a mensagem sem conferente */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={830} r={460} p={0.5} /><path d="M160 640 H920 Q960 640 960 680 V900 Q960 940 920 940 H300 L220 1010 L226 940 H160 Q120 940 120 900 V680 Q120 640 160 640 Z" {...L} stroke={NOIR.branco} strokeWidth={11} fill={FUNDO} /><Tx x={540} y={760} s={80}>visita dia</Tx><Tx x={470} y={890} s={104} cor={troca > 0.5 ? VIVA : t > c.p_onze - 0.25 ? A.hex : NOIR.branco}>{troca > 0.5 ? "12" : "11"}</Tx><Tx x={660} y={884} s={80}>às 3h</Tx><Tx x={540} y={1120} s={76} cor={VIVA} o={prog(t, c.p_avisa - 0.35, 0.2)}>quem avisa?</Tx></g> : null}
          {/* 4 · cada um num dia */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={460} p={0.45} /><path d="M60 1138 H1020" {...L} stroke={NOIR.cinza} strokeWidth={9} /><g transform="translate(0 1138)"><PD x={300} dia="11" cor={NOIR.branco} /><PD x={780} dia="12" cor={VIVA} /></g>{t > c.v_aparece - 0.6 ? <g><Figura t={t} x={300} y={1130} s={1.1} pose="pe" tom="luz" /><Figura t={t} x={780} y={1130} s={1.1} pose="pe" tom="cinza" /></g> : null}</g> : null}
          {/* 5 · três pares */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={840} r={480} p={0.55} cor={A.hex} /><g transform="translate(540 640)"><Par a="dia 11" b="quinta" on={prog(t, c.a_data - 0.3, 0.2)} /></g><g transform="translate(540 830)"><Par a="480 mil" b="quatrocentos e oitenta mil" wa={250} sb={37} on={prog(t, c.a_valor - 0.3, 0.2)} /></g><g transform="translate(540 1020)"><Par a="apto 82" b="8º andar" on={prog(t, c.a_apartamento - 0.3, 0.2)} /></g></g> : null}
          {/* 6 · um não bate com o outro */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={840} r={460} p={0.5} /><g transform={`translate(${540 + 6 * Math.sin(t * 34) * (1 - prog(t, c.a_percebe - 0.2, 0.2))} 660)`}><Par a="dia 11" b="sexta" on={1} mau /></g><Figura t={t} x={540} y={1130} s={1.2} pose={t > c.a_percebe - 0.3 ? "apontando" : "pe"} tom={t > c.a_percebe - 0.3 ? "verde" : "luz"} /><Tx x={250} y={960} s={64} cor={A.hex} o={prog(t, c.a_percebe - 0.3, 0.2)}>é quinta!</Tx></g> : null}
          {/* 7 · sozinho não avisa */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={840} r={480} p={0.3 + 0.35 * junto} cor={junto > 0.3 ? A.hex : undefined} /><g transform={`translate(${-250 * junto} 0)`}><rect x={420} y={730} width={240} height={220} rx={34} {...L} stroke={junto > 0.5 ? A.hex : NOIR.cinza} strokeWidth={12} fill={FUNDO} /><Tx x={540} y={886} s={130} cor={junto > 0.5 ? NOIR.branco : NOIR.cinza}>11</Tx></g>{junto > 0.02 ? <g opacity={junto}><path d="M424 840 H520" {...L} stroke={A.hex} strokeWidth={18} /><rect x={530} y={730} width={410} height={220} rx={34} {...L} stroke={A.hex} strokeWidth={12} fill={DS.cor.acento.deep} /><Tx x={735} y={874} s={100} cor={A.hex}>quinta</Tx></g> : null}<Tx x={540} y={1090} s={68} o={1 - junto} cor={NOIR.cinza}>certo? errado?</Tx><Tx x={540} y={1090} s={68} o={junto} cor={A.hex}>um confere o outro</Tx></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_conta - 0.5} linhas={[{ texto: "OS DOIS ÚLTIMOS", size: 82 }, { texto: "DO SEU CPF", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={c.t_conta - 0.05} ate={msg - 0.2} linhas={[{ texto: "ELES CONFEREM", size: 86 }, { texto: "OS OUTROS NOVE", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={msg + 0.25} ate={nin - 0.2} linhas={[{ texto: "E A MENSAGEM", size: 86 }, { texto: "QUE VOCÊ MANDA?", cor: "verde", size: 82 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={nin + 0.25} ate={acao - 0.2} linhas={[{ texto: "NINGUÉM AVISA", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={acao + 0.25} ate={bate - 0.2} linhas={[{ texto: "CADA NÚMERO COM", size: 78 }, { texto: "UM CONFERENTE", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={bate + 0.25} ate={fim - 0.2} linhas={[{ texto: "NÃO BATEU?", size: 92 }, { texto: "ALGUÉM PERCEBE", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "NÚMERO SOZINHO", size: 84 }, { texto: "NÃO AVISA", cor: "verde", size: 108 }]} top={250} respiro={20} />
    </div>
  );
};
