import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { aa } from "../../NOV26/kit";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0402-15 — "O andar que o elevador pula" (grade 02/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Botões sem o treze → medo do número → do doze para o quatorze → o andar continua lá → nome × altura → anúncio do terceiro → três garagens embaixo → janela na altura do muro → contar da calçada → escrever os dois → foto com a rua → medo e vista → botão × janela.
 * Andares e prédios ilustrativos. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Botão de elevador (centro em 0, raio 74): `a` número, `k` cor, `d` tracejado. */
const Btn: React.FC<{ x: number; y: number; s?: number; a: string; k: string; d?: boolean; f?: string }> = ({ x, y, s = 1, a, k, d, f = FUNDO }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={74} {...L} stroke={k} strokeWidth={15} strokeDasharray={d ? "26 24" : undefined} fill={f} /><Tx x={0} y={26} s={74} cor={k}>{a}</Tx></g>;
/** Painel do elevador (centro em 0, 420 × 600): `f` 0–1 mostra o lugar do treze. */
export const Pnl: React.FC<{ x: number; y: number; s?: number; k: string; f: number }> = ({ x, y, s = 1, k, f }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-210} y={-300} width={420} height={600} rx={44} {...L} stroke={NOIR.cinza} strokeWidth={15} fill={FUNDO} />{[["15", -96, -196], ["16", 96, -196], ["12", -96, 0], ["14", 96, 0], ["10", -96, 196], ["11", 96, 196]].map(([a, bx, by]) => <Btn key={a} x={Number(bx)} y={Number(by)} a={String(a)} k={a === "12" || a === "14" ? k : NOIR.branco} />)}{f > 0.02 ? <g opacity={f}><Btn x={0} y={-98} s={0.62} a="13" k={VIVA} d /></g> : null}</g>;
/** Prédio (base em 0, largura 300, andar de 90): `n` andares, `hl` andar aceso (1 = de baixo), `g` quantos são garagem. */
const Pre: React.FC<{ x: number; y: number; s?: number; n: number; hl?: number; g?: number; k?: string; gk?: string }> = ({ x, y, s = 1, n, hl = 0, g = 0, k = A.hex, gk = NOIR.cinza }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} strokeWidth={13}><rect x={-150} y={-90 * n} width={300} height={90 * n} fill={FUNDO} />{Array.from({ length: n }, (_, i) => { const yy = -90 * (i + 1), on = hl === i + 1; return <g key={i}>{i ? <path d={`M-150 ${yy + 90} H150`} stroke={NOIR.cinza} strokeWidth={8} /> : null}{i < g ? <path d={`M-70 ${yy + 66} v-18 l20 -22 h100 l20 22 v18 Z`} stroke={gk} strokeWidth={12} /> : [-88, 0, 88].map((q) => <rect key={q} x={q - 22} y={yy + 22} width={44} height={46} strokeWidth={10} stroke={on ? k : NOIR.cinza} fill={on ? aa(0.3) : FUNDO} />)}</g>; })}</g>;
/** Certo (centro em 0). */
const Sin: React.FC<{ x: number; y: number; o?: number; s?: number }> = ({ x, y, o = 1, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={A.hex} strokeWidth={15} opacity={o}><circle r={42} fill={FUNDO} /><path d="M-18 2 l13 14 l24 -30" /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const med = seg("medo") - 0.05, pul = c.t_quatorze - 2.4, con = seg("continua") - 0.05, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, gar = c.a_garagem - 1.3, mur = c.a_muro - 2.0, cnt = c.a_conte - 1.35, esc = c.a_sexto - 3.3, fot = c.a_foto - 0.5, qum = c.a_medo - 1.15, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, med - 0.2), s2 = w(med, pul - 0.2), s3 = w(pul, con - 0.2), s4 = w(con, vir - 0.2), s5 = w(vir, aca - 0.2), s6 = w(aca, gar - 0.2), s7 = w(gar, mur - 0.2), s8 = w(mur, cnt - 0.15), s9 = w(cnt, esc - 0.2), s10 = w(esc, fot - 0.15), s11 = w(fot, qum - 0.2), s12 = w(qum, fim - 0.2), s13 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={870} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  const sobe = Math.min(6, Math.max(0, Math.floor((t - c.a_conte + 0.35) / 0.3)));
  const tre = 3 * Math.sin(t * 30);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_predio, s: 1.0, e: ease.inOut }, { t: c.h_terceiro, s: 1.02, e: ease.inOut }, { t: c.t_medo, s: 1.0, e: ease.inOut }, { t: c.t_quatorze, s: 1.02, e: ease.inOut }, { t: c.p_continua, s: 1.0, e: ease.inOut }, { t: c.p_treze, s: 1.02, e: ease.inOut }, { t: c.v_nome, s: 1.0, e: ease.inOut }, { t: c.v_altura, s: 1.02, e: ease.inOut }, { t: c.a_terceiro, s: 1.0, e: ease.inOut }, { t: c.a_garagem, s: 1.02, e: ease.inOut }, { t: c.a_alto, s: 1.0, e: ease.inOut }, { t: c.a_muro, s: 1.02, e: ease.inOut }, { t: c.a_sala, s: 1.0, e: ease.inOut }, { t: c.a_conte, s: 1.02, e: ease.inOut }, { t: c.a_sexto, s: 1.0, e: ease.inOut }, { t: c.a_foto, s: 1.02, e: ease.inOut }, { t: c.a_medo, s: 1.0, e: ease.inOut }, { t: c.a_vista, s: 1.02, e: ease.inOut }, { t: c.d_botao, s: 1.0, e: ease.inOut }, { t: c.d_janela, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o botão que falta */}
          {s1 > 0.01 ? <g opacity={s1}><H v={li(c.h_terceiro) > 0.5} /><Pnl x={540} y={880} k={NOIR.branco} f={li(c.h_terceiro)} /></g> : null}
          {/* 2 · medo do número */}
          {s2 > 0.01 ? <g opacity={s2}><H v /><path d="M110 1170 H970" {...L} stroke={NOIR.cinza} strokeWidth={14} /><g transform={`translate(${tre} 0)`}><Figura t={t} x={300} y={1166} s={1.45} pose="cabisbaixo" tom="luz" /></g><Tx x={690} y={1050} s={380} cor={vv(c.t_medo)}>13</Tx></g> : null}
          {/* 3 · do doze para o quatorze */}
          {s3 > 0.01 ? <g opacity={s3}><H /><Btn x={240} y={960} s={1.5} a="12" k={NOIR.branco} /><Btn x={840} y={960} s={1.5} a="14" k={ac(c.t_quatorze)} /><Btn x={540} y={1010} s={0.9} a="13" k={VIVA} d /><path d="M270 810 Q540 520 806 790" {...L} stroke={A.hex} strokeWidth={20} pathLength={1} strokeDasharray={`${prog(t, c.t_quatorze - 0.9, 0.8, ease.inOut)} 2`} /><path d="M760 770 L810 796 L820 738" {...L} stroke={A.hex} strokeWidth={20} opacity={li(c.t_quatorze)} /></g> : null}
          {/* 4 · o andar continua lá */}
          {s4 > 0.01 ? <g opacity={s4}><H />{[["14", "13º"], ["12", "12º"], ["11", "11º"]].map(([p, r], i) => { const on = i === 0 && li(c.p_continua) > 0.5; return <g key={p}><rect x={270} y={616 + i * 184} width={450} height={184} {...L} stroke={on ? A.hex : NOIR.cinza} strokeWidth={on ? 18 : 13} fill={on ? aa(0.16) : FUNDO} /><Tx x={i ? 495 : 625} y={740 + i * 184} s={92} cor={i ? NOIR.cinza : NOIR.branco}>{p}</Tx><Tx x={840} y={738 + i * 184} s={84} cor={i ? NOIR.cinza : li(c.p_treze) > 0.5 ? A.hex : NOIR.apagado}>{r}</Tx></g>; })}<g transform="translate(0 20)" opacity={li(c.p_treze - 0.9)} {...L} strokeWidth={14}><path d="M300 750 H560 M300 700 V772 M560 730 V772" /><circle cx={340} cy={706} r={20} fill={NOIR.branco} /><path d="M376 716 H530" strokeWidth={28} /></g><Tx x={495} y={594} s={46} cor={NOIR.cinza}>na porta</Tx><Tx x={840} y={594} s={46} cor={NOIR.cinza}>de verdade</Tx></g> : null}
          {/* 5 · nome × altura */}
          {s5 > 0.01 ? <g opacity={s5}><H /><g opacity={0.4 + 0.6 * li(c.v_nome)}><rect x={150} y={590} width={300} height={560} rx={12} {...L} strokeWidth={16} fill={FUNDO} /><Tx x={300} y={800} s={150} cor={ac(c.v_nome)}>14</Tx><circle cx={400} cy={900} r={14} fill={NOIR.branco} /></g><g opacity={0.35 + 0.65 * li(c.v_altura)} {...L} stroke={vv(c.v_altura)} strokeWidth={17}><path d="M760 590 V1150 M700 590 H820 M700 1150 H820 M760 702 H800 M760 814 H800 M760 926 H800 M760 1038 H800" /></g><Tx x={905} y={910} s={150} cor={VIVA} o={li(c.v_altura)}>?</Tx></g> : null}
          {/* 6 · o anúncio */}
          {s6 > 0.01 ? <g opacity={s6}><H /><rect x={220} y={580} width={640} height={580} rx={34} {...L} strokeWidth={17} fill={FUNDO} /><path d="M440 800 V700 L540 620 L640 700 V800 Z" {...L} stroke={NOIR.cinza} strokeWidth={14} /><Tx x={540} y={950} s={112} cor={ac(c.a_terceiro)}>3º andar</Tx><path d="M300 1030 H780 M300 1090 H600" {...L} stroke={NOIR.cinza} strokeWidth={15} /></g> : null}
          {/* 7 · três garagens embaixo */}
          {s7 > 0.01 ? <g opacity={s7}><H /><path d="M110 1176 H970" {...L} stroke={NOIR.cinza} strokeWidth={14} /><Pre x={440} y={1170} s={1.08} n={6} g={3} hl={li(c.a_alto) > 0.5 ? 6 : 0} gk={vv(c.a_garagem)} /><g opacity={li(c.a_garagem)} {...L} stroke={VIVA} strokeWidth={14}><path d="M650 890 H690 V1166 H650" /></g><Tx x={852} y={1050} s={56} cor={VIVA} o={li(c.a_garagem)}>garagem</Tx><path d="M700 830 V650 m-34 38 l34 -38 l34 38" {...L} stroke={A.hex} strokeWidth={18} opacity={li(c.a_alto)} /><Tx x={866} y={760} s={50} cor={A.hex} o={li(c.a_alto)}>lá em cima</Tx></g> : null}
          {/* 8 · na altura do muro */}
          {s8 > 0.01 ? <g opacity={s8}><H v /><path d="M110 1176 H970" {...L} stroke={NOIR.cinza} strokeWidth={14} /><rect x={150} y={590} width={400} height={580} {...L} strokeWidth={15} fill={FUNDO} /><rect x={210} y={860} width={280} height={190} {...L} stroke={vv(c.a_sala)} strokeWidth={17} fill={FUNDO} /><g opacity={li(c.a_sala)} {...L} stroke={VIVA} strokeWidth={13}><path d="M270 1040 V980 H430 V1040 M250 1040 H450" /></g><rect x={210} y={650} width={280} height={110} {...L} stroke={NOIR.cinza} strokeWidth={13} fill={FUNDO} /><rect x={560} y={1000} width={90} height={170} {...L} stroke={vv(c.a_muro)} strokeWidth={17} fill="#59606E" /><Figura t={t} x={880} y={1170} s={1.35} pose="apontando" tom="luz" flip /><path d="M780 884 L520 930" {...L} stroke={VIVA} strokeWidth={13} strokeDasharray="22 22" opacity={li(c.a_sala)} /><Tx x={742} y={1110} s={54} cor={vv(c.a_muro)}>muro</Tx></g> : null}
          {/* 9 · conte da calçada */}
          {s9 > 0.01 ? <g opacity={s9}><H /><path d="M110 1176 H970" {...L} stroke={NOIR.cinza} strokeWidth={14} /><Pre x={400} y={1170} s={1.08} n={6} hl={sobe} /><Tx x={690} y={1170 - 97 * Math.max(1, sobe) + 74} s={88} cor={A.hex} o={sobe > 0 ? 1 : 0}>{String(Math.max(1, sobe))}</Tx><Figura t={t} x={850} y={1170} s={1.2} pose="apontando" tom="verde" flip /></g> : null}
          {/* 10 · escreva os dois */}
          {s10 > 0.01 ? <g opacity={s10}><H /><rect x={150} y={590} width={780} height={250} rx={30} {...L} stroke={li(esc + 1.0) > 0.5 ? A.hex : NOIR.branco} strokeWidth={17} fill={FUNDO} /><Tx x={540} y={752} s={112}>3º andar</Tx><g opacity={0.35 + 0.65 * li(c.a_sexto - 0.8)}><rect x={150} y={900} width={780} height={250} rx={30} {...L} stroke={ac(c.a_sexto - 0.8)} strokeWidth={17} fill={FUNDO} /><Tx x={540} y={1058} s={90} cor={ac(c.a_sexto - 0.8)}>na altura do 6º</Tx></g></g> : null}
          {/* 11 · foto da janela com a rua */}
          {s11 > 0.01 ? <g opacity={s11}><H /><rect x={200} y={580} width={680} height={590} rx={20} {...L} stroke={ac(c.a_foto)} strokeWidth={18} fill={FUNDO} /><path d="M200 700 H880 M540 580 V700" {...L} stroke={NOIR.cinza} strokeWidth={12} /><path d="M420 1160 L510 760 M690 1160 L570 760 M540 800 v40 M546 890 v56 M552 1000 v74" {...L} strokeWidth={14} /><path d="M250 1160 V880 H370 V1160 M740 1160 V840 H840 V1160" {...L} stroke={NOIR.cinza} strokeWidth={13} /><rect x={456} y={1030} width={70} height={44} rx={10} {...L} stroke={A.hex} strokeWidth={12} fill={FUNDO} /></g> : null}
          {/* 12 · medo e vista */}
          {s12 > 0.01 ? <g opacity={s12}><H /><path d="M110 1110 H970" {...L} stroke={NOIR.cinza} strokeWidth={14} /><g opacity={0.4 + 0.6 * li(c.a_medo)}><Figura t={t} x={300} y={1106} s={1.2} pose="cabisbaixo" tom="luz" /><Tx x={300} y={1185} s={58}>medo</Tx></g><g opacity={0.35 + 0.65 * li(c.a_vista)}><Figura t={t} x={780} y={1106} s={1.2} pose="comemorando" tom="verde" /><Tx x={780} y={1185} s={58} cor={A.hex}>vista</Tx></g><Sin x={300} y={690} s={1.0} o={li(c.a_medo + 0.9)} /><Sin x={780} y={626} s={1.0} o={li(c.a_vista + 0.2)} /></g> : null}
          {/* 13 · botão × janela */}
          {s13 > 0.01 ? <g opacity={s13}><H /><g opacity={li(c.d_janela) > 0.5 ? 0.5 : 0.4 + 0.6 * li(c.d_botao)}><Btn x={280} y={860} s={2.1} a="3" k={NOIR.branco} /></g><g opacity={0.35 + 0.65 * li(c.d_janela)} {...L} stroke={ac(c.d_janela)} strokeWidth={18}><rect x={580} y={640} width={360} height={440} fill={FUNDO} /><path d="M760 640 V1080 M600 1010 q50 -120 110 -40 t120 -60 t96 30" /></g><Tx x={280} y={1172} s={66} cor={NOIR.branco}>número</Tx><Tx x={760} y={1172} s={66} cor={ac(c.d_janela)}>altura</Tx></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={med - 0.2} linhas={[{ texto: "CADÊ", size: 120 }, { texto: "O TREZE?", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={med + 0.25} ate={pul - 0.2} linhas={[{ texto: "MEDO", size: 120 }, { texto: "DO NÚMERO", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pul + 0.25} ate={con - 0.2} linhas={[{ texto: "O ELEVADOR", size: 100 }, { texto: "PULA", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={con + 0.25} ate={vir - 0.2} linhas={[{ texto: "MAS ELE", size: 112 }, { texto: "ESTÁ LÁ", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={aca - 0.2} linhas={[{ texto: "NOME", size: 116 }, { texto: "NÃO É ALTURA", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.25} ate={gar - 0.2} linhas={[{ texto: "O ANÚNCIO", size: 104 }, { texto: "DIZ SÓ ISSO", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={gar + 0.25} ate={mur - 0.2} linhas={[{ texto: "EMBAIXO,", size: 108 }, { texto: "3 GARAGENS", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={mur + 0.25} ate={cnt - 0.2} linhas={[{ texto: "NO OUTRO,", size: 104 }, { texto: "QUASE NA RUA", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cnt + 0.25} ate={esc - 0.2} linhas={[{ texto: "CONTE", size: 116 }, { texto: "DA CALÇADA", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={esc + 0.25} ate={fot - 0.2} linhas={[{ texto: "ESCREVA", size: 112 }, { texto: "OS DOIS", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fot + 0.25} ate={qum - 0.2} linhas={[{ texto: "MANDE", size: 112 }, { texto: "A JANELA", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={qum + 0.25} ate={fim - 0.2} linhas={[{ texto: "OS DOIS", size: 112 }, { texto: "AGRADECEM", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "BOTÃO", size: 112 }, { texto: "OU JANELA?", cor: "verde", size: 104 }]} top={250} respiro={20} />
    </div>
  );
};
