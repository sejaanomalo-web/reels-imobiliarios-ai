import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, Holofote, IconeTraco, NOIR, Pilula, Relogio, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0109-18 — "O site mais lento ganhou" (grade 09/01/2027 · 18h · FORA DA BOLHA · Pictograma cinematográfico).
 * Dois celulares: o rápido entrega na hora, o lento mostra cada companhia → muita gente fica com o lento → a tarde inteira vira três links →
 * trabalho no escuro → 22 casas, os cortes e as três que sobram → o que ficou de fora também conta.
 * Fonte: Buell e Norton, The Labor Illusion, Management Science, 2011 (sites de viagem simulados). Números da busca ilustrativos.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const L = "rgba(244,244,242,0.6)";
type Nome = React.ComponentProps<typeof IconeTraco>["nome"];
/** Celular em linha, centrado na origem (240×440). `costas` mostra a traseira com a câmera. */
export const Fone: React.FC<{ x: number; y: number; s?: number; rot?: number; aceso?: number; costas?: boolean; cor?: string; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, aceso = 0, costas = false, cor = NOIR.branco, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-120} y={-220} width={240} height={440} rx={36} fill={FUNDO} stroke={cor} strokeWidth={9} />
    {costas ? <g fill="none" stroke={cor} strokeWidth={7}><rect x={-92} y={-192} width={84} height={104} rx={20} /><circle cx={-50} cy={-162} r={15} /><circle cx={-50} cy={-118} r={15} /></g> : <g><rect x={-100} y={-182} width={200} height={364} rx={14} fill={NOIR.branco} opacity={0.1 + 0.75 * aceso} /><path d="M-26 -202 H26" stroke={cor} strokeWidth={6} strokeLinecap="round" /></g>}{children}</g>
);
const Ico: React.FC<{ n: Nome; x: number; y: number; s: number; cor?: string; o?: number; w?: number }> = ({ n, x, y, s, cor = NOIR.branco, o = 1, w = 2.6 }) => o < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><IconeTraco nome={n} cor={cor} w={w} /></g>;
const OkP: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${p})`}><circle r={21} fill={A.hex} /><path d="M-9 1 l7 8 l13 -16" fill="none" stroke="#01290B" strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" /></g>;
/** Tela de busca: `n` linhas respondidas (0–4); `gira` mostra a companhia da vez. */
export const Busca: React.FC<{ t: number; n: number; verde?: boolean; gira?: boolean }> = ({ t, n, verde = false, gira = false }) => <g><rect x={-104} y={-186} width={208} height={372} rx={16} fill="#0A0A0C" />{[0, 1, 2, 3].map((i) => { const p = Math.max(0, Math.min(1, n - i)); const vez = gira && n >= i && n < i + 1; const y = -138 + i * 92; return <g key={i} opacity={vez ? 1 : 0.22 + 0.78 * p}><rect x={-92} y={y - 36} width={184} height={72} rx={14} fill="none" stroke={vez || (p > 0.9 && verde) ? A.hex : NOIR.branco} strokeWidth={5} /><Ico n="aviao" x={-54 + (vez ? 6 * Math.sin(t * 9) : 0)} y={y} s={1.15} cor={vez || (p > 0.9 && verde) ? A.hex : NOIR.branco} /><path d={`M-16 ${y} h${vez ? 20 + 26 * ((t * 1.4) % 1) : 46}`} stroke={L} strokeWidth={9} strokeLinecap="round" /><OkP x={66} y={y} p={p > 0.9 ? 1 : 0} /></g>; })}</g>;
/** Grade de 22 casas: motivo do corte (0 vaga, 1 barulho, 2 valor) ou 3 = fica. */
const CORTE = [0, 1, 2, 0, 3, 1, 2, 0, 1, 2, 0, 1, 3, 2, 0, 1, 2, 0, 2, 1, 3, 0];
export const Grade: React.FC<{ p: (i: number) => number; corte: number[]; fica: number; fora?: number }> = ({ p, corte, fica, fora = 0 }) => <g>{CORTE.map((g, i) => { const col = i % 6, lin = Math.floor(i / 6); const x = 540 + (col - (lin === 3 ? 1.5 : 2.5)) * 142, y = 610 + lin * 150; const k = p(i); const q = g < 3 ? corte[g] : 0; const f = g === 3 ? fica : 0; return k < 0.01 ? null : <g key={i} transform={`translate(${x} ${y}) scale(${k})`} opacity={1 - q * (0.68 - 0.5 * fora)}>{f > 0.01 ? <circle r={62} fill={A.hex} opacity={f} /> : null}<Ico n="casa" x={0} y={0} s={2.1} cor={f > 0.5 ? "#01290B" : NOIR.branco} />{q > 0.01 ? <path d="M-44 44 L44 -44" pathLength={1} strokeDasharray={`${q} 1.01`} stroke={NOIR.vermelho} strokeWidth={11} strokeLinecap="round" /> : null}</g>; })}</g>;

export const Teste: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const e1 = 1 - prog(t, c.p_mensagem - 0.85, 0.35);
  const e3 = prog(t, c.p_mensagem - 0.65, 0.35) * (1 - prog(t, c.v_ninguem - 0.85, 0.3));
  const e4 = prog(t, c.v_ninguem - 0.7, 0.35) * (1 - prog(t, c.a_caminho - 0.75, 0.25));
  const e5 = prog(t, c.a_caminho - 0.75, 0.3);
  /* gancho: resultado do teste; depois rebobina e mostra o que cada site fazia */
  const vai = prog(t, c.h_lento - 0.7, 0.7, ease.inOut), volta = prog(t, c.t_sites - 0.5, 0.35);
  const rapido = t < c.t_sites - 0.3 ? 4 : t > c.t_hora - 0.2 ? 4 : 0;
  const lento = t < c.t_sites - 0.3 ? Math.min(4, 1 + Math.max(0, t) * 1.1) : t < c.t_demorava - 0.2 ? 0 : 4 * prog(t, c.t_demorava - 0.1, c.t_companhia - c.t_demorava + 1.5, ease.linear);
  const ganha = Math.max(vai * (1 - volta), prog(t, c.t_companhia + 0.7, 0.4));
  const vota = t < c.t_sites - 0.3 ? vai * (1 - volta) : prog(t, c.t_companhia + 0.5, 0.7, ease.inOut);
  const tarde = prog(t, c.p_tarde - 0.4, 0.4), nl = (i: number) => prog(t, c.p_links - 0.45 + i * 0.16, 0.2);
  const apaga = prog(t, c.v_aconteceu - 0.5, 0.5);
  const cortes = [prog(t, c.a_vaga - 0.4, 0.4), prog(t, c.a_barulho - 0.4, 0.4), prog(t, c.a_valor - 0.6, 0.4)], fica = prog(t, c.a_tres - 0.3, 0.3), fora = prog(t, c.d_fora - 0.5, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.03, y: 0 },
        { t: c.h_lento, s: 1.0, y: 0, e: ease.inOut },
        { t: c.t_hora, s: 1.03, y: 0, e: ease.inOut },
        { t: c.t_companhia, s: 1.0, e: ease.inOut },
        { t: c.p_links, s: 1.03, e: ease.inOut },
        { t: c.v_ninguem, s: 1.0, e: ease.inOut },
        { t: c.v_aconteceu, s: 1.05, e: ease.inOut },
        { t: c.a_caminho, s: 1.0, e: ease.inOut },
        { t: c.a_tres, s: 1.02, e: ease.inOut },
        { t: c.d_fora, s: 1.0, e: ease.inOut },
        { t: c.d_trabalho, s: 1.03, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · os dois sites */}
          {e1 > 0.01 ? (
            <g opacity={e1}><Halo x={770} y={780} r={330} p={0.9 * ganha} cor={A.hex} /><Halo x={310} y={780} r={280} p={0.35} />
              <g opacity={1 - 0.45 * ganha}><Fone x={310} y={812} s={1.04}><Busca t={t} n={rapido} /></Fone></g><Fone x={770} y={812} s={1.04 + 0.05 * ganha} cor={ganha > 0.5 ? A.hex : NOIR.branco}><Busca t={t} n={lento} gira verde={ganha > 0.5} /></Fone>
              {[0, 1, 2, 3, 4].map((i) => { const fiel = i === 0; const x0 = 380 + i * 80; const x1 = fiel ? 310 : 620 + i * 66 - 30; const x = x0 + (x1 - x0) * vota; return <Figura key={i} t={t} x={x} y={CHAO} s={0.36} pose={vota > 0.03 && vota < 0.97 ? "andando" : "pe"} fase={t * 1.6 + i * 0.2} tom={vota > 0.8 ? (fiel ? "cinza" : "verde") : "luz"} flip={x1 < x0} />; })}</g>
          ) : null}
          {/* 3 · a tarde inteira e os três links */}
          {e3 > 0.01 ? (
            <g opacity={e3}><Halo x={730} y={850} r={320} p={0.6} />
              <g opacity={0.25 + 0.75 * tarde}><Relogio t={Math.min(1.9, Math.max(0, t - c.p_tarde + 0.3))} x={270} y={680} r={125} vel={1.5} p={1} /></g><Figura t={t} x={270} y={CHAO} s={1.0} pose="celular" tom="luz" />
              <Fone x={730} y={832} s={1.3}>{[0, 1, 2].map((i) => { const p = nl(i); return p > 0.01 ? <g key={i} opacity={p} transform={`translate(${40 * (1 - p)} ${-112 + i * 112})`}><rect x={-88} y={-44} width={176} height={88} rx={18} fill={NOIR.branco} /><Ico n="casa" x={-48} y={0} s={1.3} cor="#07080A" w={3} /><path d="M-10 -12 h78 M-10 14 h50" stroke="#07080A" strokeWidth={9} strokeLinecap="round" /></g> : null; })}</Fone></g>
          ) : null}
          {/* 4 · trabalho no escuro */}
          {e4 > 0.01 ? (
            <g opacity={e4}><Holofote x={540} chao={CHAO} w={460} p={0.9 * (1 - apaga)} /><g opacity={1 - 0.86 * apaga}><path d="M330 960 H750 M370 960 V1190 M710 960 V1190" stroke={NOIR.branco} strokeWidth={10} strokeLinecap="round" /><g transform="translate(540 870)"><rect x={-110} y={-70} width={220} height={140} rx={14} fill={FUNDO} stroke={NOIR.branco} strokeWidth={9} /><path d="M-150 84 H150" stroke={NOIR.branco} strokeWidth={13} strokeLinecap="round" /><Ico n="lupa" x={0} y={0} s={2} /></g>{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} opacity={0.35 + 0.65 * Math.max(0, Math.sin(t * 3 - i))}><Ico n="casa" x={250 + i * 116} y={660 + (i % 2) * 50} s={1.7} /></g>)}</g><Figura t={t} x={860} y={CHAO} s={1.0} pose="celular" tom={apaga > 0.5 ? "fantasma" : "luz"} /></g>
          ) : null}
          {/* 5 e 6 · 22 casas, os cortes e as três */}
          {e5 > 0.01 ? (
            <g opacity={e5}><Halo x={540} y={840} r={420} p={0.35 + 0.35 * fica} cor={fica > 0.5 ? A.hex : "#FFFFFF"} /><Grade p={(i) => i === 0 ? prog(t, c.a_caminho - 0.65, 0.25) : prog(t, c.a_vinte - 0.55 + i * 0.045, 0.22)} corte={cortes} fica={fica} fora={fora} /></g>
          ) : null}
        </svg>
        <Pilula t={t} at={0.1} ate={c.p_mensagem - 0.9} x={310} y={524} texto="RÁPIDO" tom="branco" size={36} />
        <Pilula t={t} at={0.1} ate={c.p_mensagem - 0.9} x={770} y={524} texto="LENTO" tom="verde" size={36} />
        <Pilula t={t} at={c.p_minuto - 0.45} ate={c.v_ninguem - 0.9} x={730} y={1172} texto="1 MINUTO?" tom="vermelho" size={44} />
        <Pilula t={t} at={c.a_vinte + 0.35} ate={c.a_vaga - 0.6} x={540} y={1185} texto="22 IMÓVEIS" tom="branco" size={42} />
        <Pilula t={t} at={c.a_vaga - 0.25} ate={c.a_barulho - 0.55} x={540} y={1185} texto="SEM VAGA" tom="vermelho" size={42} />
        <Pilula t={t} at={c.a_barulho - 0.2} ate={c.a_valor - 0.85} x={540} y={1185} texto="BARULHO DA AVENIDA" tom="vermelho" size={42} />
        <Pilula t={t} at={c.a_valor - 0.5} ate={c.a_tres - 0.6} x={540} y={1185} texto="ACIMA DO VALOR" tom="vermelho" size={42} />
        <Pilula t={t} at={c.a_tres - 0.25} ate={c.a_verdade - 1.4} x={540} y={1185} texto="SOBRARAM 3" tom="verde" size={42} />
        <Pilula t={t} at={c.d_trabalho - 0.45} ate={c.cta_quer - 0.3} x={540} y={1185} texto="19 CORTES" tom="verde" size={42} />
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_sites - 0.75} linhas={[{ texto: "O MAIS LENTO", size: 84 }, { texto: "GANHOU", cor: "verde", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_sites - 0.25} ate={c.t_demorava - 0.85} linhas={[{ texto: "UM MOSTRAVA", size: 80 }, { texto: "TUDO NA HORA", cor: "verde", size: 84 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_demorava - 0.35} ate={c.p_mensagem - 0.95} linhas={[{ texto: "O OUTRO", size: 80 }, { texto: "MOSTRAVA A BUSCA", cor: "verde", size: 74 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_mensagem - 0.45} ate={c.p_links - 0.75} linhas={[{ texto: "VOCÊ LEVOU", size: 80 }, { texto: "A TARDE TODA", cor: "verde", size: 84 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_links - 0.25} ate={c.v_ninguem - 0.95} linhas={[{ texto: "ELE SÓ VIU", size: 80 }, { texto: "TRÊS LINKS", cor: "vermelho", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_ninguem - 0.45} ate={c.a_caminho - 0.85} linhas={[{ texto: "NINGUÉM VIU?", size: 80 }, { texto: "NÃO ACONTECEU", cor: "vermelho", size: 82 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_caminho - 0.5} ate={c.a_vaga - 0.85} linhas={[{ texto: "CONTE", size: 80 }, { texto: "O CAMINHO", cor: "verde", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_vaga - 0.35} ate={c.a_tres - 0.8} linhas={[{ texto: "CONTE", size: 80 }, { texto: "OS CORTES", cor: "vermelho", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_tres - 0.3} ate={c.a_verdade - 1.45} linhas={[{ texto: "SOBRARAM", size: 80 }, { texto: "ESTES TRÊS", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_verdade - 0.95} ate={c.d_fora - 0.95} linhas={[{ texto: "SÓ O QUE VOCÊ", size: 80 }, { texto: "FEZ DE VERDADE", cor: "verde", size: 80 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_fora - 0.45} ate={c.cta_quer - 0.2} linhas={[{ texto: "MOSTRE O QUE", size: 80 }, { texto: "FICOU DE FORA", cor: "verde", size: 84 }]} top={270} respiro={20} />
    </div>
  );
};
