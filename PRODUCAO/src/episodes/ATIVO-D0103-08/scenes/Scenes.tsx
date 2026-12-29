import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0103-08 — "A declaração do nada" (grade 03/01/2027 · 08h · AGORA · Pictograma cinematográfico).
 * A folha vazia recebe o carimbo de multa → três negócios sem sinal → o prazo aceso no calendário → quem não vendeu também →
 * o corretor passa direto pela folha → quatro passos → a pasta de 2026 se fecha.
 * Fontes: norma 1.336/2014 do conselho federal (art. 12 e 15) e orientação de conselhos regionais. Cenas ilustrativas.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
/** Folha de calendário 360 × 400, centrada. */
export const Folhinha: React.FC<{ x: number; y: number; s?: number; mes: string; dia?: string; cor?: string }> = ({ x, y, s = 1, mes, dia = "1", cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-180} y={-190} width={360} height={390} rx={34} fill={FUNDO} stroke={cor} strokeWidth={11 / s} /><path d="M-180 -92 H180 M-90 -226 V-160 M90 -226 V-160" stroke={cor} strokeWidth={11 / s} strokeLinecap="round" /><text y={-112} textAnchor="middle" fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={60}>{mes}</text><text y={138} textAnchor="middle" fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={230}>{dia}</text></g>;
const Chapa: React.FC<{ x: number; y: number; w: number; h?: number; k: string; s: number; cor?: string; p?: number }> = ({ x, y, w, h = 110, k, s, cor = NOIR.branco, p = 1 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${0.8 + 0.2 * p})`} opacity={p}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill={FUNDO} stroke={cor} strokeWidth={9} /><Tx x={0} y={s * 0.36} s={s} cor={cor}>{k}</Tx></g>;
const CasaP: React.FC<{ x: number; y: number; s?: number; cor?: string; p?: number }> = ({ x, y, s = 1, cor = NOIR.branco, p = 1 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${s})`} opacity={p} fill={FUNDO} stroke={cor} strokeWidth={10 / s} strokeLinejoin="round"><path d="M-84 90 V-14 L0 -88 L84 -14 V90 Z" /><path d="M-22 90 V26 H22 V90" /></g>;
/** Folha com linhas, centrada em (x, y), 380 × 480; `linhas` de 0 a 1 escreve; `k` é a palavra grande. */
export const Papel: React.FC<{ x: number; y: number; s?: number; cor?: string; linhas?: number; k?: string; corK?: string }> = ({ x, y, s = 1, cor = NOIR.branco, linhas = 0, k, corK = NOIR.cinza }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-190 -240 H120 L190 -170 V240 H-190 Z M120 -240 V-170 H190" fill={FUNDO} stroke={cor} strokeWidth={11 / s} strokeLinejoin="round" />{[0, 1, 2].map((i) => linhas > i / 3 ? <path key={i} d={`M-140 ${-150 + i * 62} H${-140 + (i === 0 ? 210 : 280) * Math.min(1, linhas * 3 - i)}`} stroke={cor} strokeWidth={12} strokeLinecap="round" opacity={0.7} /> : null)}{k ? <Tx x={0} y={122} s={104} cor={corK}>{k}</Tx> : null}</g>;
/** Carimbo inclinado que cai com `p`. */
export const Carimbo: React.FC<{ x: number; y: number; k: string; p: number; cor?: string; s?: number; w?: number }> = ({ x, y, k, p, cor = NOIR.vermelho, s = 118, w = 480 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(-10) scale(${1.6 - 0.6 * p})`} opacity={p}><rect x={-w / 2} y={-88} width={w} height={176} rx={22} fill={FUNDO} stroke={cor} strokeWidth={14} /><Tx x={0} y={s * 0.36} s={s} cor={cor}>{k}</Tx></g>;
/** Selo de certo, verde. */
const Certo: React.FC<{ x: number; y: number; p: number; s?: number }> = ({ x, y, p, s = 1 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${s * p})`}><circle r={46} fill={FUNDO} stroke={A.hex} strokeWidth={10} /><path d="M-20 2 l14 15 l28 -34" fill="none" stroke={A.hex} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>;
/** Pasta do ano; `f` fecha a tampa. */
export const Pasta: React.FC<{ x: number; y: number; f: number; cor?: string }> = ({ x, y, f, cor = NOIR.branco }) => <g transform={`translate(${x} ${y})`} stroke={cor} strokeWidth={12} strokeLinejoin="round"><path d="M-290 -190 H-70 L-20 -130 H290 V210 H-290 Z" fill={FUNDO} /><g transform={`translate(0 ${-190 * (1 - f)})`}><rect x={-170} y={-120} width={340} height={260} fill={FUNDO} strokeWidth={9} /><path d="M-120 -60 H120 M-120 -10 H60" strokeWidth={10} strokeLinecap="round" /></g><path d={`M${-290 - 50 * (1 - f)} ${-60 + 40 * (1 - f)} H${290 + 50 * (1 - f)} L290 210 H-290 Z`} fill={FUNDO} /><text y={112} textAnchor="middle" fill={cor} stroke="none" fontFamily="Manrope" fontWeight={800} fontSize={118}>2026</text></g>;
const PASSOS = ["SITE DO COFECI", "SEUS DADOS", "EMPRESA TAMBÉM", "COMPROVANTE"];

export const Declara: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const e1 = 1 - prog(t, c.t_negocio - 0.75, 0.3);
  const e2 = prog(t, c.t_negocio - 0.55, 0.3) * (1 - prog(t, c.p_declaracao - 0.75, 0.3));
  const e3 = prog(t, c.p_declaracao - 0.55, 0.3) * (1 - prog(t, c.p_venda - 1.75, 0.3));
  const e4 = prog(t, c.p_venda - 1.55, 0.3) * (1 - prog(t, c.v_pular - 0.75, 0.3));
  const e5 = prog(t, c.v_pular - 0.55, 0.3) * (1 - prog(t, c.a_site - 0.75, 0.3));
  const e6 = prog(t, c.a_site - 0.55, 0.3) * (1 - prog(t, c.d_termina - 1.75, 0.3));
  const e7 = prog(t, c.d_termina - 1.55, 0.35);
  const mu = prog(t, c.h_multa - 0.15, 0.22, ease.out), nada = prog(t, c.h_aconteceu - 0.5, 0.35);
  const lav = prog(t, c.t_lavagem - 0.3, 0.3), av = prog(t, c.t_avisar - 0.25, 0.35);
  const jan = prog(t, c.p_janeiro - 0.7, 0.4), ven = prog(t, c.p_venda - 0.25, 0.3);
  const anda = prog(t, c.v_pular - 0.5, c.v_errado - c.v_pular + 0.6, ease.linear), er = prog(t, c.v_errado - 0.9, 0.3), ex = prog(t, c.v_existe - 0.6, 0.4);
  const at = [c.a_site, c.a_dados, c.a_empresa, c.a_comprovante], fe = prog(t, c.d_termina - 0.5, 0.5, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.02, y: 0 },
        { t: c.h_multa + 0.2, s: 1.05, e: ease.inOut },
        { t: c.t_negocio, s: 1.0, e: ease.inOut },
        { t: c.t_avisar, s: 1.04, e: ease.inOut },
        { t: c.p_declaracao, s: 1.0, e: ease.inOut },
        { t: c.p_janeiro, s: 1.04, e: ease.inOut },
        { t: c.p_venda, s: 1.0, e: ease.inOut },
        { t: c.v_existe, s: 1.04, e: ease.inOut },
        { t: c.a_site, s: 1.0, e: ease.inOut },
        { t: c.a_empresa, s: 1.02, e: ease.inOut },
        { t: c.d_termina, s: 1.05, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a folha vazia e a multa */}
          {e1 > 0.01 ? <g opacity={e1}><Halo x={660} y={860} r={430} p={0.75} cor={mu > 0.5 ? NOIR.vermelho : undefined} /><Figura t={t} x={240} y={CHAO} s={1.0} pose={mu > 0.5 ? "bracosAbertos" : "pe"} /><Papel x={690} y={880} s={1.2} k="nada" corK={nada > 0.5 ? NOIR.branco : NOIR.cinza} /><Carimbo x={690} y={790} k="MULTA" p={mu} /></g> : null}
          {/* 2 · três negócios sem sinal */}
          {e2 > 0.01 ? <g opacity={e2}><Halo x={540} y={840} r={430} p={0.65} cor={av > 0.5 ? A.hex : undefined} />{[0, 1, 2].map((i) => <g key={i}><CasaP x={230 + i * 310} y={720} s={1.35} p={prog(t, c.t_negocio - 0.5 + i * 0.14, 0.22)} /><Certo x={230 + i * 310} y={905} p={prog(t, c.t_lavagem - 0.2 + i * 0.12, 0.22)} /></g>)}<Tx x={540} y={1010} s={52} cor={NOIR.branco} o={lav * (1 - av)}>sem sinal suspeito</Tx><Chapa x={540} y={1070} w={780} h={140} k="AVISE O COFECI" s={78} cor={A.hex} p={av} /></g> : null}
          {/* 3 · o prazo */}
          {e3 > 0.01 ? <g opacity={e3}><Halo x={540} y={870} r={430} p={0.65} cor={jan > 0.5 ? A.hex : undefined} /><Papel x={300} y={860} s={0.98} linhas={prog(t, c.p_declaracao - 0.3, 0.9)} k="nada" corK={NOIR.branco} /><Folhinha x={760} y={860} s={1.08} mes="JAN" dia="31" cor={jan > 0.5 ? A.hex : NOIR.cinza} /></g> : null}
          {/* 4 · quem não vendeu também */}
          {e4 > 0.01 ? <g opacity={e4}><Halo x={540} y={900} r={420} p={0.65} />{[0, 1, 2, 3, 4].map((i) => <g key={i}><Figura t={t} x={170 + i * 185} y={1180} s={1.1} pose="pe" tom={i === 2 ? (ven > 0.5 ? "verde" : "luz") : "luz"} fase={i} p={prog(t, c.p_venda - 1.5 + i * 0.08, 0.25)} />{i === 2 ? null : <CasaP x={170 + i * 185} y={690} s={0.62} p={prog(t, c.p_venda - 1.2 + i * 0.08, 0.25)} />}</g>)}<Tx x={540} y={724} s={104} cor={ven > 0.5 ? A.hex : NOIR.cinza} o={prog(t, c.p_venda - 0.9, 0.3)}>0</Tx></g> : null}
          {/* 5 · passou direto */}
          {e5 > 0.01 ? <g opacity={e5}><Halo x={540} y={880} r={430} p={0.65} cor={ex > 0.5 ? A.hex : undefined} /><Papel x={540} y={935} s={0.9} linhas={1} k={ex > 0.5 ? "é esta" : "nada"} corK={ex > 0.5 ? A.hex : NOIR.branco} cor={ex > 0.5 ? A.hex : NOIR.branco} /><Figura t={t} x={190 + 660 * anda} y={CHAO} s={0.98} pose={anda < 0.99 ? "andando" : ex > 0.5 ? "apontando" : "pe"} fase={t * 1.6} flip={anda >= 0.99} /><Chapa x={540} y={590} w={860} k="não fiz nada de errado" s={66} cor={ex > 0.5 ? NOIR.cinza : NOIR.branco} p={er} /></g> : null}
          {/* 6 · quatro passos */}
          {e6 > 0.01 ? <g opacity={e6}><Halo x={540} y={850} r={430} p={0.6} />{PASSOS.map((k, i) => { const p = prog(t, at[i] - 0.25, 0.3), y = 610 + i * 158; return <g key={k} opacity={0.45 + 0.55 * p}><rect x={110} y={y - 62} width={860} height={124} rx={24} fill={FUNDO} stroke={p > 0.5 ? A.hex : NOIR.cinza} strokeWidth={9} /><text x={250} y={y + 23} fill={NOIR.branco} fontFamily="Manrope" fontWeight={800} fontSize={64}>{k}</text><Certo x={178} y={y} p={p} s={0.78} />{p < 0.5 ? <circle cx={178} cy={y} r={34} fill="none" stroke={NOIR.cinza} strokeWidth={7} /> : null}</g>; })}</g> : null}
          {/* 7 · a pasta do ano */}
          {e7 > 0.01 ? <g opacity={e7}><Halo x={540} y={870} r={440} p={0.5 + 0.4 * fe} cor={A.hex} /><Pasta x={540} y={900} f={fe} cor={fe > 0.6 ? A.hex : NOIR.branco} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_negocio - 0.85} linhas={[{ texto: "MULTA POR", size: 84 }, { texto: "NADA?", cor: "vermelho", size: 110 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_negocio - 0.35} ate={c.p_declaracao - 0.85} linhas={[{ texto: "O ANO FOI LIMPO?", size: 84 }, { texto: "PRECISA AVISAR", cor: "verde", size: 90 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_declaracao - 0.35} ate={c.p_venda - 1.85} linhas={[{ texto: "DECLARAÇÃO DE", size: 84 }, { texto: "INOCORRÊNCIA", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_venda - 1.4} ate={c.v_pular - 0.85} linhas={[{ texto: "NÃO VENDEU?", size: 84 }, { texto: "TAMBÉM DECLARA", cor: "verde", size: 86 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_pular - 0.35} ate={c.a_site - 0.85} linhas={[{ texto: "É FÁCIL", size: 84 }, { texto: "PULAR ESTA", cor: "vermelho", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_site - 0.35} ate={c.d_termina - 1.85} linhas={[{ texto: "QUATRO PASSOS", size: 84 }, { texto: "ATÉ DIA 31", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={c.d_termina - 1.35} ate={c.cta_quer - 0.2} linhas={[{ texto: "AGORA SIM", size: 84 }, { texto: "O ANO FECHA", cor: "verde", size: 96 }]} top={270} respiro={20} />
    </div>
  );
};
