import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, Holofote, IconeTraco, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0117-12 — "E se o imóvel fizesse entrevista de emprego?" (grade 17/01/2027 · 12h · E SE…? · Pictograma cinematográfico).
 * A casa na cadeira do candidato → o currículo só com foto → quatro perguntas → bonita e muda → a entrevista com o dono →
 * a foto chama, a resposta contrata. Hipótese autoral.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
type Nome = React.ComponentProps<typeof IconeTraco>["nome"];
const FUNDO = "rgba(9,9,9,0.97)";
const Ico: React.FC<{ nome: Nome; x: number; y: number; s?: number; cor?: string; p?: number }> = ({ nome, x, y, s = 1, cor, p = 1 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${2.6 * s})`} opacity={p}><IconeTraco nome={nome} cor={cor} w={3.4} /></g>;
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
/** A casa sentada: cadeira, corpo de casa com olhos de janela, pernas penduradas. Base em (x, CHAO). */
export const Candidata: React.FC<{ x: number; t: number; cor?: string; luzes?: number; s?: number; y?: number }> = ({ x, t, cor = NOIR.branco, luzes = 1, s = 1, y = CHAO }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill={FUNDO} stroke={cor} strokeWidth={10 / s} strokeLinecap="round" strokeLinejoin="round"><path d="M-196 0 V-440 M-196 -250 H-168 M-196 -168 H140 V0" fill="none" stroke={cor === A.hex ? NOIR.branco : NOIR.cinza} strokeWidth={14 / s} /><g transform={`translate(0 ${-178 + 3 * Math.sin(t * 2.4)})`}><path d="M40 0 V96 H78 M96 0 V88 H134" fill="none" /><path d="M-118 0 V-190 H118 V0 Z" /><path d="M-160 -180 L0 -322 L160 -180 Z" /><rect x={-82} y={-150} width={58} height={62} fill={luzes > 0.3 ? cor : FUNDO} fillOpacity={0.9} /><rect x={24} y={-150} width={58} height={62} fill={luzes > 0.3 ? cor : FUNDO} fillOpacity={0.9} /><path d={luzes > 0.3 ? "M-34 -46 Q0 -20 34 -46" : "M-30 -36 H30"} fill="none" /></g></g>;
/** Mesa do entrevistador. */
const Mesa: React.FC<{ x: number }> = ({ x }) => <path d={`M${x - 140} ${CHAO - 210} H${x + 140} M${x - 110} ${CHAO - 210} V${CHAO} M${x + 110} ${CHAO - 210} V${CHAO}`} fill="none" stroke={NOIR.branco} strokeWidth={10} strokeLinecap="round" />;
const ITENS: [Nome, string, string, string][] = [["relogio", "EXPERIÊNCIA", "idade e reformas", "p_experiencia"], ["chat", "REFERÊNCIAS", "o que diz o síndico", "p_referencias"], ["dinheiro", "PRETENSÃO", "quanto custa por mês", "p_pretensao"], ["calendario", "DISPONIBILIDADE", "quando fica vazio", "p_disponibilid"]];

export const Entrevista: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const e1 = 1 - prog(t, c.t_foto - 1.75, 0.3);
  const e2 = prog(t, c.t_foto - 1.5, 0.3) * (1 - prog(t, c.p_experiencia - 2.45, 0.3));
  const e3 = prog(t, c.p_experiencia - 2.2, 0.3) * (1 - prog(t, c.v_bonito - 0.85, 0.3));
  const e4 = prog(t, c.v_bonito - 0.6, 0.3) * (1 - prog(t, c.a_antes - 1.5, 0.3));
  const e5 = prog(t, c.a_antes - 1.25, 0.3) * (1 - prog(t, c.d_chama - 0.75, 0.3));
  const e6 = prog(t, c.d_chama - 0.5, 0.35);
  const ent = prog(t, c.h_entrevista - 0.35, 0.4), so = prog(t, c.t_contrata - 0.15, 0.3), mudo = prog(t, c.v_responder - 0.25, 0.35), con = prog(t, c.d_contrata - 0.3, 0.3);
  const dono = prog(t, c.a_proprietario - 0.35, 0.35), linhas = (i: number) => prog(t, c.a_quatro - 0.15 + i * 0.2, 0.2), leva = prog(t, c.a_leve - 0.1, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.02, y: 0 },
        { t: c.h_entrevista, s: 1.05, e: ease.inOut },
        { t: c.t_foto, s: 1.0, e: ease.inOut },
        { t: c.t_contrata, s: 1.04, e: ease.inOut },
        { t: c.p_experiencia, s: 1.0, e: ease.inOut },
        { t: c.p_disponibilid, s: 1.02, e: ease.inOut },
        { t: c.v_bonito, s: 1.0, e: ease.inOut },
        { t: c.v_responder, s: 1.05, e: ease.inOut },
        { t: c.a_antes, s: 1.0, e: ease.inOut },
        { t: c.a_quatro, s: 1.03, e: ease.inOut },
        { t: c.d_chama, s: 1.0, e: ease.inOut },
        { t: c.d_contrata, s: 1.04, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a casa na cadeira do candidato */}
          {e1 > 0.01 ? <g opacity={e1}><Halo x={300} y={880} r={420} p={0.8} cor={A.hex} /><Candidata x={300} t={t} cor={A.hex} s={1.08} /><Mesa x={690} /><Figura t={t} x={880} y={CHAO - 40} s={0.98} pose={ent > 0.4 ? "apontando" : "pe"} flip /><g opacity={ent}><rect x={520} y={560} width={420} height={140} rx={34} fill={FUNDO} stroke={NOIR.branco} strokeWidth={9} /><Tx x={730} y={650} s={60}>Fale de você</Tx></g></g> : null}
          {/* 2 · o currículo só com a foto */}
          {e2 > 0.01 ? <g opacity={e2}><Halo x={540} y={860} r={420} p={0.6} /><rect x={270} y={560} width={540} height={620} rx={26} fill={FUNDO} stroke={so > 0.5 ? NOIR.vermelho : NOIR.branco} strokeWidth={10} /><rect x={320} y={610} width={220} height={220} rx={18} fill="none" stroke={A.hex} strokeWidth={9} /><Ico nome="casa" x={430} y={718} s={1.5} cor={A.hex} /><Tx x={675} y={710} s={52}>FOTO</Tx><Tx x={675} y={768} s={40} cor={NOIR.cinza}>e só</Tx>{[900, 970, 1040, 1110].map((y, i) => <path key={y} d={`M330 ${y} H${i % 2 ? 640 : 750}`} stroke={NOIR.cinza} strokeWidth={9} strokeDasharray="18 18" strokeLinecap="round" />)}<g opacity={so}><rect x={300} y={925} width={480} height={150} rx={26} fill={FUNDO} stroke={NOIR.vermelho} strokeWidth={11} transform="rotate(-5 540 1000)" /><Tx x={540} y={1026} s={70} cor={NOIR.vermelho}>SÓ A FOTO?</Tx></g></g> : null}
          {/* 3 · as quatro perguntas */}
          {e3 > 0.01 ? <g opacity={e3}><Halo x={540} y={840} r={440} p={0.5} cor={A.hex} />{ITENS.map(([n, k, r, q], i) => { const p = prog(t, c[q] - 0.25, 0.3, ease.out); const y = 610 + i * 158; return <g key={k}><rect x={110} y={y - 68} width={860} height={136} rx={28} fill={FUNDO} stroke={p > 0.5 ? A.hex : NOIR.cinza} strokeWidth={9} opacity={0.35 + 0.65 * p} /><Ico nome={n} x={195} y={y} s={0.9} cor={A.hex} p={p} /><Tx x={275} y={y - 6} s={52} o={p} anchor="start">{k}</Tx><Tx x={275} y={y + 44} s={40} cor={A.hex} o={prog(t, c[q] + 0.5, 0.3)} anchor="start">{r}</Tx></g>; })}</g> : null}
          {/* 4 · bonita e muda */}
          {e4 > 0.01 ? <g opacity={e4}><Holofote x={540} chao={CHAO} w={560} p={0.6 * (1 - mudo)} /><Halo x={540} y={860} r={420} p={0.8 * (1 - 0.8 * mudo)} /><Candidata x={540} t={mudo > 0.5 ? 0 : t} cor={mudo > 0.5 ? NOIR.cinza : NOIR.branco} luzes={1 - mudo} s={1.25} /><g opacity={mudo}><rect x={300} y={545} width={480} height={130} rx={26} fill={FUNDO} stroke={NOIR.vermelho} strokeWidth={10} /><Tx x={540} y={632} s={64} cor={NOIR.vermelho}>NÃO PASSOU</Tx></g></g> : null}
          {/* 5 · a entrevista com o dono */}
          {e5 > 0.01 ? <g opacity={e5}><Halo x={540} y={840} r={430} p={0.6} cor={A.hex} /><Figura t={t} x={210} y={CHAO} s={0.96} pose={leva > 0.4 ? "comemorando" : "apontando"} tom="verde" /><g opacity={dono}><Figura t={t} x={890} y={CHAO} s={0.96} pose="pe" flip /></g><Tx x={210} y={830} s={42} cor={A.hex} o={1 - leva}>VOCÊ</Tx><Tx x={890} y={830} s={42} o={dono}>DONO</Tx><rect x={350} y={620} width={400} height={500} rx={24} fill={FUNDO} stroke={A.hex} strokeWidth={10} />{["experiência", "referências", "pretensão", "disponível"].map((k, i) => <g key={k} opacity={0.25 + 0.75 * linhas(i)}><path d={`M388 ${706 + i * 112} l16 18 l28 -36`} fill="none" stroke={linhas(i) > 0.5 ? A.hex : NOIR.cinza} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /><Tx x={452} y={718 + i * 112} s={46} anchor="start" cor={linhas(i) > 0.5 ? NOIR.branco : NOIR.cinza}>{k}</Tx></g>)}</g> : null}
          {/* 6 · foto chama, resposta contrata */}
          {e6 > 0.01 ? <g opacity={e6}><Halo x={540} y={1000} r={430} p={0.5 + 0.35 * con} cor={con > 0.5 ? A.hex : undefined} />{([["casa", "FOTO", "CHAMA", 1], ["check", "RESPOSTA", "CONTRATA", con]] as [Nome, string, string, number][]).map(([n, a, b, p], i) => { const y = 690 + i * 290; const cor = i ? A.hex : NOIR.branco; return <g key={a} opacity={0.25 + 0.75 * p}><rect x={130} y={y - 120} width={820} height={240} rx={34} fill={FUNDO} stroke={cor} strokeWidth={11} /><Ico nome={n} x={250} y={y} s={1.5} cor={cor} /><Tx x={630} y={y - 26} s={50}>{a}</Tx><Tx x={630} y={y + 62} s={92} cor={cor}>{b}</Tx></g>; })}</g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_foto - 1.8} linhas={[{ texto: "E SE O IMÓVEL", size: 84 }, { texto: "FIZESSE ENTREVISTA?", cor: "verde", size: 72 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_foto - 1.35} ate={c.p_experiencia - 2.5} linhas={[{ texto: "NINGUÉM CONTRATA", size: 78 }, { texto: "SÓ PELA FOTO", cor: "verde", size: 90 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_experiencia - 2.05} ate={c.v_bonito - 0.9} linhas={[{ texto: "AS QUATRO", size: 84 }, { texto: "PERGUNTAS", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_bonito - 0.45} ate={c.a_antes - 1.55} linhas={[{ texto: "BONITO, MAS", size: 84 }, { texto: "SEM RESPOSTA", cor: "verde", size: 88 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_antes - 1.1} ate={c.d_chama - 0.8} linhas={[{ texto: "ENTREVISTE ANTES", size: 80 }, { texto: "COM O DONO", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_chama - 0.35} ate={c.cta_quer - 0.2} linhas={[{ texto: "CADA UMA NO", size: 84 }, { texto: "SEU PAPEL", cor: "verde", size: 96 }]} top={270} respiro={20} />
    </div>
  );
};
