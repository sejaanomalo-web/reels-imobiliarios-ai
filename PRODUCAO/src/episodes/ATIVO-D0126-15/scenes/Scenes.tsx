import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, IconeTraco, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0126-15 — "A nota antes do concerto" (grade 26/01/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * O palco cala e um músico toca → o oboé e o lá → a nota atravessa o palco → três notas na mesma visita (imediata, 60, 30) →
 * a ligação da véspera e os três itens → a afinação que ninguém nota. Fontes na Parte A do roteiro; prazos ilustrativos.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;
const Ic: React.FC<{ n: React.ComponentProps<typeof IconeTraco>["nome"]; x: number; y: number; s: number; cor: string }> = ({ n, x, y, s, cor }) => <g transform={`translate(${x} ${y}) scale(${s / 40})`}><IconeTraco nome={n} cor={cor} w={3.4} /></g>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
/** Onda horizontal de `x0` a `x1`; `amp`, `per` e `f` dão a forma; `p` desenha. */
export const Onda: React.FC<{ x0: number; x1: number; y: number; amp: number; per: number; f?: number; cor?: string; w?: number; o?: number }> = ({ x0, x1, y, amp, per, f = 0, cor = NOIR.branco, w = 9, o = 1 }) => { if (o < 0.02 || x1 - x0 < 6) return null; const n = Math.ceil((x1 - x0) / 9); const d = Array.from({ length: n + 1 }, (_, i) => { const x = x0 + ((x1 - x0) * i) / n; return `${i ? "L" : "M"}${x.toFixed(1)} ${(y + amp * Math.sin(((x - x0) / per) * 2 * Math.PI + f)).toFixed(1)}`; }).join(" "); return <path d={d} fill="none" stroke={cor} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />; };
/** Oboé (centro em 0, na vertical, ~560 de altura). */
export const Oboe: React.FC<{ x: number; y: number; s?: number; r?: number; cor?: string }> = ({ x, y, s = 1, r = 0, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...L} stroke={cor}><path d="M0 -290 V-226" strokeWidth={8} /><path d="M-15 -226 H15 L21 170 H-21 Z" fill={FUNDO} /><path d="M-21 170 Q-24 220 -58 262 H58 Q24 220 21 170" fill={FUNDO} />{[-160, -110, -60, 10, 60, 110].map((k, i) => <g key={k}><circle cx={0} cy={k} r={9} strokeWidth={5} /><path d={i % 2 ? `M20 ${k} H42` : `M-20 ${k} H-42`} strokeWidth={6} /></g>)}</g>;
/** Palco com cinco músicos; `ac` acende o do meio, `todos` acende os outros. */
export const Palco: React.FC<{ t: number; ac: number; todos: number }> = ({ t, ac, todos }) => <g><path d={`M60 ${CHAO} H1020`} stroke={NOIR.branco} strokeWidth={8} opacity={0.4} />{[150, 345, 735, 930].map((x, i) => <g key={x} opacity={0.24 + 0.76 * todos}><Figura t={t + i * 0.6} x={x} y={CHAO} s={1.05} pose="pe" tom={todos > 0.5 ? "verde" : "luz"} /></g>)}<Figura t={t} x={540} y={CHAO} s={1.3} pose="pe" tom={ac > 0.5 ? "verde" : "luz"} /><Oboe x={540} y={CHAO - 210} s={0.4} r={-14} cor={ac > 0.5 ? A.hex : NOIR.branco} /></g>;
/** Linha da visita: quem fala, o prazo e a onda dele. */
const Voz: React.FC<{ t: number; y: number; ic: React.ComponentProps<typeof IconeTraco>["nome"]; k: string; q: string; per: number; p: number; al: number }> = ({ t, y, ic, k, q, per, p, al }) => p < 0.02 ? null : <g opacity={p}><Ic n={ic} x={150} y={y} s={120} cor={al > 0.5 ? A.hex : NOIR.branco} /><Tx x={240} y={y - 34} s={48} anchor="start">{k}</Tx><Tx x={985} y={y - 30} s={64} anchor="end" cor={NOIR.vermelho}>{q}</Tx><Onda x0={244} x1={985} y={y + 38} amp={26} per={per} f={-t * 6} cor={NOIR.vermelho} /></g>;
/** Item da véspera: a onda torta se acerta com `k`. */
const Item: React.FC<{ t: number; y: number; txt: string; k: number }> = ({ t, y, txt, k }) => <g opacity={0.25 + 0.75 * k}><rect x={110} y={y - 76} width={860} height={152} rx={28} fill={FUNDO} stroke={k > 0.5 ? A.hex : NOIR.branco} strokeWidth={8} /><Tx x={160} y={y + 22} s={60} anchor="start">{txt}</Tx><Onda x0={650} x1={920} y={y} amp={26 - 6 * k} per={36 + 54 * k} f={-t * 6} cor={k > 0.5 ? A.hex : NOIR.branco} /></g>;

export const Concerto: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.35) * (1 - prog(t, b, 0.3));
  const pal = 1 - prog(t, c.t_oboe - 0.55, 0.3), obo = w(c.t_oboe - 0.25, c.p_firme - 2.2), fir = w(c.p_firme - 1.9, c.v_visita - 0.95), vis = w(c.v_visita - 0.65, c.a_anuncio - 0.65), voz = w(c.a_anuncio - 0.35, c.a_afine - 0.8), lig = w(c.a_afine - 0.5, c.a_preco - 0.75), ite = w(c.a_preco - 0.45, c.d_concerto - 1.0), fim = prog(t, c.d_concerto - 0.7, 0.35);
  const nota = prog(t, c.h_nota - 0.35, 0.7, ease.out), ali = prog(t, c.t_musico + 0.1, 0.9, ease.inOut), la = prog(t, c.t_la - 0.2, 0.3), atr = prog(t, c.p_firme - 0.3, Math.max(0.8, c.p_atravessa - c.p_firme + 0.8), ease.linear), esc = prog(t, c.p_escuta - 0.25, 0.35), cor = prog(t, c.a_corrija - 0.2, 0.3), falt = prog(t, c.d_falta - 0.3, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.04, y: 0 },
        { t: c.h_instrumento, s: 1.0, e: ease.inOut },
        { t: c.t_la, s: 1.04, e: ease.inOut },
        { t: c.p_firme, s: 1.0, e: ease.inOut },
        { t: c.p_escuta, s: 1.03, e: ease.inOut },
        { t: c.v_nota, s: 1.0, e: ease.inOut },
        { t: c.a_prometido, s: 1.03, e: ease.inOut },
        { t: c.a_ligue, s: 1.0, e: ease.inOut },
        { t: c.a_fica, s: 1.02, e: ease.inOut },
        { t: c.d_concerto, s: 1.0, e: ease.inOut },
        { t: c.d_falta, s: 1.04, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o palco cala, um toca */}
          {pal > 0.01 ? <g opacity={pal}><Halo x={540} y={880} r={440} p={0.35 + 0.4 * nota} cor={nota > 0.5 ? A.hex : undefined} /><Palco t={t} ac={prog(t, c.h_instrumento - 0.2, 0.3)} todos={0} /><Onda x0={540 - 440 * nota} x1={540 + 440 * nota} y={690} amp={34} per={110} f={-t * 7} cor={A.hex} w={12} /></g> : null}
          {/* 2 · o oboé e o lá */}
          {obo > 0.01 ? <g opacity={obo}><Halo x={330} y={860} r={400} p={0.6} cor={A.hex} /><Oboe x={270} y={860} s={1.08} r={8} cor={A.hex} /><Tx x={700} y={700 + 0 * la} s={200} cor={A.hex} o={la}>lá</Tx><Onda x0={440} x1={990} y={800} amp={30} per={90} f={-t * 7} cor={A.hex} w={12} o={la} />{[0, 1, 2].map((i) => <Onda key={i} x0={440} x1={990} y={910 + i * 90} amp={30 - 10 * (1 - ali) * (i % 2)} per={90 + (1 - ali) * [70, -44, 130][i]} f={-t * 7 + (1 - ali) * (i + 1)} cor={ali > 0.85 ? A.hex : NOIR.branco} o={prog(t, c.t_musico - 0.35 + i * 0.12, 0.25)} />)}</g> : null}
          {/* 3 · firme, atravessa o palco */}
          {fir > 0.01 ? <g opacity={fir}><Halo x={540} y={880} r={440} p={0.55} cor={A.hex} /><Palco t={t} ac={1} todos={esc} /><Onda x0={540 - 480 * atr} x1={540 + 480 * atr} y={690} amp={34} per={110} f={-t * 7} cor={A.hex} w={16} /></g> : null}
          {/* 4 · na visita */}
          {vis > 0.01 ? <g opacity={vis}><Halo x={540} y={880} r={440} p={0.55} /><path d={`M60 ${CHAO} H1020`} stroke={NOIR.branco} strokeWidth={8} opacity={0.4} />{[220, 540, 860].map((x, i) => <g key={x}><Figura t={t + i} x={x} y={CHAO} s={1.2} pose={i === 1 ? "apontando" : "pe"} /><Onda x0={x - 130} x1={x + 130} y={710 - (i % 2) * 40} amp={[36, 22, 46][i]} per={[120, 48, 190][i]} f={-t * 7} cor={NOIR.vermelho} w={11} o={prog(t, c.v_nota - 0.7 + i * 0.2, 0.2)} /></g>)}</g> : null}
          {/* 5 · três prazos */}
          {voz > 0.01 ? <g opacity={voz}><Halo x={540} y={860} r={440} p={0.5} /><Voz t={t} y={630} ic="documento" k="anúncio" q="imediata" per={44} p={prog(t, c.a_anuncio - 0.3, 0.25)} al={0} /><Voz t={t} y={830} ic="pessoa" k="proprietário" q="60 dias" per={150} p={prog(t, c.a_proprietario - 0.25, 0.25)} al={0} /><Voz t={t} y={1030} ic="chave" k="você" q="30 dias" per={82} p={prog(t, c.a_prometido - 0.3, 0.25)} al={0} /></g> : null}
          {/* 6 · a ligação da véspera */}
          {lig > 0.01 ? <g opacity={lig}><Halo x={540} y={880} r={440} p={0.6} cor={A.hex} /><path d={`M60 ${CHAO} H1020`} stroke={NOIR.branco} strokeWidth={8} opacity={0.4} /><Figura t={t} x={220} y={CHAO} s={1.45} pose="celular" tom="verde" /><Figura t={t + 1} x={860} y={CHAO} s={1.45} pose="celular" /><Onda x0={330} x1={330 + 420 * prog(t, c.a_ligue - 0.4, 0.5)} y={880} amp={30} per={105} f={-t * 7} cor={A.hex} w={12} /><Tx x={540} y={690} s={72} cor={A.hex} o={prog(t, c.a_ligue - 0.7, 0.25)}>véspera</Tx></g> : null}
          {/* 7 · os três itens */}
          {ite > 0.01 ? <g opacity={ite}><Halo x={540} y={860} r={440} p={0.55} cor={A.hex} /><Item t={t} y={620} txt="preço" k={prog(t, c.a_preco - 0.2, 0.3)} /><Item t={t} y={795} txt="o que fica" k={prog(t, c.a_fica - 0.2, 0.3)} /><Item t={t} y={970} txt="dia da chave" k={prog(t, c.a_chave - 0.2, 0.3)} /><Tx x={540} y={1135} s={56} cor={A.hex} o={cor}>mudou? corrija o anúncio</Tx></g> : null}
          {/* 8 · só repara quando falta */}
          {fim > 0.01 ? <g opacity={fim}><Halo x={540} y={820} r={440} p={0.55} cor={falt > 0.5 ? undefined : A.hex} /><g transform="translate(0 -90)"><Palco t={t} ac={1} todos={1} /></g><Onda x0={60} x1={falt > 0.05 ? 400 : 1020} y={610} amp={32} per={110} f={-t * 7} cor={A.hex} w={14} />{falt > 0.05 ? <><Onda x0={420} x1={680} y={610} amp={62 * falt} per={57} f={-t * 11} cor={NOIR.vermelho} w={14} /><Onda x0={700} x1={1020} y={610} amp={32} per={110} f={-t * 7} cor={A.hex} w={14} /></> : null}{Array.from({ length: 8 }, (_, i) => <g key={i} transform={`translate(${120 + i * 120} ${1195 + (i % 2) * 10})`} fill={falt > 0.5 ? NOIR.branco : NOIR.cinza}><circle cy={-40} r={30} /><path d="M-48 24 Q0 -30 48 24 Z" /></g>)}</g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.h_instrumento - 0.5} linhas={[{ texto: "A ORQUESTRA", size: 92 }, { texto: "SE CALA", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.h_instrumento - 0.2} ate={c.t_oboe - 0.55} linhas={[{ texto: "UM SÓ TOCA", size: 92 }, { texto: "UMA NOTA", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_oboe - 0.2} ate={c.p_firme - 2.2} linhas={[{ texto: "TODOS SEGUEM", size: 84 }, { texto: "O OBOÉ", cor: "verde", size: 110 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_firme - 1.8} ate={c.v_visita - 0.95} linhas={[{ texto: "A NOTA É", size: 92 }, { texto: "FIRME", cor: "verde", size: 112 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_visita - 0.55} ate={c.a_anuncio - 0.65} linhas={[{ texto: "E NA SUA", size: 92 }, { texto: "VISITA?", cor: "verde", size: 108 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_anuncio - 0.25} ate={c.a_afine - 0.8} linhas={[{ texto: "CADA UM DIZ", size: 88 }, { texto: "UM PRAZO", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_afine - 0.35} ate={c.a_preco - 0.75} linhas={[{ texto: "AFINE", size: 104 }, { texto: "ANTES", cor: "verde", size: 112 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_preco - 0.4} ate={c.d_concerto - 1.0} linhas={[{ texto: "CONFIRME", size: 92 }, { texto: "3 COISAS", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_concerto - 0.6} ate={c.d_falta - 0.55} linhas={[{ texto: "NINGUÉM NOTA", size: 82 }, { texto: "A AFINAÇÃO", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_falta - 0.3} ate={c.cta_quer - 0.2} linhas={[{ texto: "SÓ QUANDO", size: 92 }, { texto: "ELA FALTA", cor: "verde", size: 104 }]} top={270} respiro={20} />
    </div>
  );
};
