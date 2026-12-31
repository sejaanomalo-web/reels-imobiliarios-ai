import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0416-15 — "Por que o hotel dobra a ponta do papel?" (grade 16/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Rolo com ponta dobrada → pia limpa, ninguém usou → balde some, dobra fica → trabalho escondido pede sinal → chuveiro, janela, vaga → cartão na bancada → quatro itens → torneira que pinga → foto para o dono → linha para o comprador → dobra sem faxina → cartão aceso.
 * Desenhos ilustrativos. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Rolo de papel no suporte (centro do rolo em 0): `d` dobra 0–1, `k` cor, `kd` cor da dobra. */
export const Rol: React.FC<{ x: number; y: number; s?: number; k: string; kd: string; d: number }> = ({ x, y, s = 1, k, kd, d }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M-190 -150 H190 M150 -150 V0 M-190 -150 v-24 M190 -150 v-24" /><rect x={-130} y={-96} width={260} height={192} rx={24} fill={FUNDO} /><ellipse cx={130} cy={0} rx={34} ry={96} fill={FUNDO} /><ellipse cx={130} cy={0} rx={11} ry={32} /><path d={`M-130 40 V${250 - 90 * d} L${-15} 250 L100 ${250 - 90 * d} V60`} fill={FUNDO} /><path d={`M-130 ${250 - 90 * d} L-15 250 L100 ${250 - 90 * d} Z`} stroke={kd} fill={kd} fillOpacity={0.75 * d} opacity={d} /></g>;
/** Balde com esfregão (base em 0). */
const Bld: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M-110 -170 H70 L44 0 H-84 Z" fill={FUNDO} /><path d="M-110 -170 Q-20 -290 70 -170" /><path d="M150 -420 V-90 M96 0 L116 -90 H184 L204 0 Z M132 0 V-50 M168 0 V-50" fill={FUNDO} /></g>;
/** Pia (base em 0, ~340 × 300). */
const Pia: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M-170 -180 H170 Q160 -70 60 -60 H-60 Q-160 -70 -170 -180 Z" fill={FUNDO} /><path d="M-40 -60 L-28 60 H28 L40 -60 M0 -180 V-250 Q0 -290 44 -290 Q80 -290 80 -256" /></g>;
/** Cartão de conferido em pé (centro em 0, 460 × 300). */
export const Cat: React.FC<{ x: number; y: number; s?: number; k: string; a: number; b: number }> = ({ x, y, s = 1, k, a, b }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g {...L} stroke={k} strokeWidth={15}><path d="M-230 -160 H230 V150 H-230 Z" fill={FUNDO} /><path d="M-230 -160 L-190 -206 H270 L230 -160" /></g><g opacity={0.25 + 0.75 * a}><Tx x={0} y={-56} s={70} cor={a > 0.5 ? A.hex : NOIR.branco}>conferido</Tx></g><g opacity={0.25 + 0.75 * b}><Tx x={0} y={22} s={58} cor={NOIR.branco}>hoje, 9h</Tx><path d="M-120 92 q30 -46 56 -4 t52 -2 t52 2 t60 -10" {...L} stroke={b > 0.5 ? A.hex : NOIR.cinza} strokeWidth={11} /></g></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const rec = seg("recado") - 0.05, fax = seg("faxina") - 0.05, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, crt = c.a_cartao - 1.1, mar = c.a_marcados - 1.0, fal = c.a_falhou - 0.7, fot = c.a_foto - 1.3, lin = c.a_cartorio - 1.4, inv = c.a_invente - 0.35, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, rec - 0.2), s2 = w(rec, fax - 0.2), s3 = w(fax, vir - 0.2), s4 = w(vir, aca - 0.2), s5 = w(aca, crt - 0.2), s6 = w(crt, mar - 0.2), s7 = w(mar, fal - 0.2), s8 = w(fal, fot - 0.2), s9 = w(fot, lin - 0.2), s10 = w(lin, inv - 0.2), s11 = w(inv, fim - 0.2), s12 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={880} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_dobra, s: 1.0, e: ease.inOut }, { t: c.h_papel, s: 1.02, e: ease.inOut }, { t: c.t_recado, s: 1.0, e: ease.inOut }, { t: c.t_limpou, s: 1.02, e: ease.inOut }, { t: c.t_usou, s: 1.0, e: ease.inOut }, { t: c.p_faxina, s: 1.02, e: ease.inOut }, { t: c.p_tranquilo, s: 1.0, e: ease.inOut }, { t: c.v_trabalho, s: 1.02, e: ease.inOut }, { t: c.v_sinal, s: 1.0, e: ease.inOut }, { t: c.a_escondida, s: 1.02, e: ease.inOut }, { t: c.a_chuveiro, s: 1.0, e: ease.inOut }, { t: c.a_janela, s: 1.02, e: ease.inOut }, { t: c.a_vaga, s: 1.0, e: ease.inOut }, { t: c.a_cartao, s: 1.02, e: ease.inOut }, { t: c.a_marcados, s: 1.0, e: ease.inOut }, { t: c.a_falhou, s: 1.02, e: ease.inOut }, { t: c.a_conserto, s: 1.0, e: ease.inOut }, { t: c.a_foto, s: 1.02, e: ease.inOut }, { t: c.a_apagada, s: 1.0, e: ease.inOut }, { t: c.a_cartorio, s: 1.02, e: ease.inOut }, { t: c.a_invente, s: 1.0, e: ease.inOut }, { t: c.a_mentira, s: 1.02, e: ease.inOut }, { t: c.d_cuidado, s: 1.0, e: ease.inOut }, { t: c.d_descuido, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a ponta dobrada */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Rol x={540} y={850} s={1.22} k={NOIR.branco} kd={A.hex} d={prog(t, c.h_dobra - 0.5, 0.6)} /></g> : null}
          {/* 2 · alguém limpou, ninguém usou */}
          {s2 > 0.01 ? <g opacity={s2}><H /><Pia x={360} y={1090} s={1.2} k={ac(c.t_limpou)} />{[[250, 730], [470, 700], [540, 800]].map(([x, y], i) => <path key={i} d={`M${x} ${y - 34} V${y + 34} M${x - 34} ${y} H${x + 34}`} {...L} stroke={A.hex} strokeWidth={13} opacity={li(c.t_limpou + 0.15 * i)} />)}<g opacity={0.35 + 0.65 * li(c.t_usou)}><Figura t={t} x={790} y={1140} s={1.0} pose="pe" tom="cinza" />{li(c.t_usou) > 0.02 ? <path d={`M670 1130 L${670 + 240 * li(c.t_usou)} ${1130 - 380 * li(c.t_usou)}`} {...L} stroke={VIVA} strokeWidth={24} /> : null}</g></g> : null}
          {/* 3 · a faxina some, a dobra fica */}
          {s3 > 0.01 ? <g opacity={s3}><H /><g opacity={1 - 0.72 * li(c.p_faxina + 0.3)}><Bld x={300} y={1120} s={1.0} k={NOIR.cinza} /></g><Rol x={760} y={830} s={0.86} k={NOIR.branco} kd={A.hex} d={li(c.p_faxina + 1.0)} />{li(c.p_tranquilo) > 0.01 ? <g opacity={li(c.p_tranquilo)}><circle cx={760} cy={1132} r={46} {...L} stroke={A.hex} strokeWidth={13} fill={FUNDO} /><path d="M738 1134 l16 18 l30 -36" {...L} stroke={A.hex} strokeWidth={13} /></g> : null}</g> : null}
          {/* 4 · embaixo da linha, o trabalho; em cima, o sinal */}
          {s4 > 0.01 ? <g opacity={s4}><H /><path d="M150 900 H930" {...L} stroke={NOIR.cinza} strokeWidth={12} strokeDasharray="26 24" /><path d="M220 900 L330 1130 H760 L870 900 Z" {...L} stroke={li(c.v_trabalho) > 0.5 ? NOIR.branco : NOIR.cinza} strokeWidth={15} fill={FUNDO} /><Tx x={545} y={1032} s={64} cor={li(c.v_trabalho) > 0.5 ? NOIR.branco : NOIR.cinza}>trabalho</Tx><g opacity={0.25 + 0.75 * li(c.v_sinal)}><path d="M470 900 L545 740 L620 900 Z" {...L} stroke={ac(c.v_sinal)} strokeWidth={15} fill={li(c.v_sinal) > 0.5 ? A.hex : FUNDO} fillOpacity={0.75} /><Tx x={545} y={690} s={72} cor={ac(c.v_sinal)}>sinal</Tx></g></g> : null}
          {/* 5 · chuveiro, janela, vaga */}
          {s5 > 0.01 ? <g opacity={s5}><H />{[c.a_chuveiro, c.a_janela, c.a_vaga].map((k, i) => <g key={i} transform={`translate(${230 + i * 310} 890)`} {...L} stroke={ac(k)} strokeWidth={15} opacity={0.35 + 0.65 * li(k)}><rect x={-132} y={-170} width={264} height={340} rx={24} fill={FUNDO} />{i === 0 ? <path d="M-60 -110 V-60 M-60 -110 Q-60 -130 -20 -130 H10 V-70 M-50 -66 H70 L50 -40 H-30 Z M-30 0 V34 M10 0 V34 M50 0 V34 M-30 70 V104 M10 70 V104 M50 70 V104" /> : i === 1 ? <path d="M-80 -110 H80 V110 H-80 Z M0 -110 V110 M-80 0 H80" /> : <path d="M-90 120 V-110 M90 120 V-110 M-54 50 V-6 L-34 -60 H34 L54 -6 V50 Z M-54 -6 H54 M-34 50 V76 M34 50 V76" />}</g>)}</g> : null}
          {/* 6 · o cartão na bancada */}
          {s6 > 0.01 ? <g opacity={s6}><H /><path d="M140 1080 H940 V1130 H140 Z" {...L} stroke={NOIR.cinza} strokeWidth={13} fill={FUNDO} /><Cat x={520} y={900} s={1.16} k={ac(c.a_cartao)} a={li(c.a_cartao + 0.8)} b={li(c.a_cartao + 1.7)} /></g> : null}
          {/* 7 · quatro itens */}
          {s7 > 0.01 ? <g opacity={s7}><H />{["água", "luz", "chave", "vaga"].map((a, i) => { const o = c.a_marcados + 0.4 + i * 0.4; return <g key={a} transform={`translate(${170 + (i % 2) * 380} ${660 + Math.floor(i / 2) * 250})`} opacity={0.35 + 0.65 * li(o)}><rect width={360} height={220} rx={22} {...L} stroke={ac(o)} strokeWidth={15} fill={FUNDO} /><path d="M46 112 l28 30 l54 -66" {...L} stroke={ac(o)} strokeWidth={17} /><Tx x={246} y={130} s={58} cor={ac(o)}>{a}</Tx></g>; })}</g> : null}
          {/* 8 · a torneira que pinga e o dia do conserto */}
          {s8 > 0.01 ? <g opacity={s8}><H v={li(c.a_conserto) < 0.5} /><g transform="translate(330 860)" {...L} stroke={VIVA} strokeWidth={17}><path d="M-170 -60 H40 Q120 -60 120 20 V70 H50 V30 Q50 10 30 10 H-170 Z M-60 -60 V-130 M-120 -130 H0" fill={FUNDO} /><path d={`M85 ${130 + 110 * ((t * 0.9) % 1)} q-24 34 0 46 q24 -12 0 -46 Z`} fill={VIVA} strokeWidth={8} opacity={1 - ((t * 0.9) % 1) * 0.6} /></g><g opacity={0.3 + 0.7 * li(c.a_conserto)}><g {...L} stroke={ac(c.a_conserto)} strokeWidth={16}><rect x={600} y={720} width={320} height={330} rx={20} fill={FUNDO} /><path d="M600 808 H920 M684 690 V750 M836 690 V750" /></g><Tx x={760} y={966} s={104} cor={ac(c.a_conserto)}>qui</Tx></g></g> : null}
          {/* 9 · foto para o dono */}
          {s9 > 0.01 ? <g opacity={s9}><H /><g {...L} stroke={ac(c.a_foto)} strokeWidth={17}><rect x={300} y={620} width={480} height={540} rx={44} fill={FUNDO} /></g><g {...L} stroke={ac(c.a_foto + 1.2)} strokeWidth={14}><path d="M352 720 H532 V960 H352 Z M442 720 V960 M352 840 H532" /></g><g {...L} stroke={li(c.a_apagada) > 0.5 ? A.hex : NOIR.branco} strokeWidth={14}><path d="M660 680 V760 M596 850 Q596 760 660 760 Q724 760 724 850 Z" fill={li(c.a_apagada) > 0.5 ? FUNDO : NOIR.branco} fillOpacity={0.8} />{li(c.a_apagada) < 0.5 ? <path d="M660 890 V930 M606 886 L584 920 M714 886 L736 920" /> : null}</g><path d="M352 1070 H728" {...L} stroke={NOIR.cinza} strokeWidth={13} /></g> : null}
          {/* 10 · uma linha para quem compra */}
          {s10 > 0.01 ? <g opacity={s10}><H /><path d="M200 700 H880 V940 H380 L300 1030 V940 H200 Z" {...L} stroke={ac(c.a_cartorio)} strokeWidth={17} fill={FUNDO} /><Tx x={540} y={802} s={62} cor={NOIR.branco}>hoje, falei</Tx><Tx x={540} y={888} s={62} cor={ac(c.a_cartorio)}>com o cartório</Tx></g> : null}
          {/* 11 · dobra sem faxina */}
          {s11 > 0.01 ? <g opacity={s11}><H v /><Rol x={540} y={800} s={1.0} k={NOIR.branco} kd={VIVA} d={1} /><path d="M190 1140 q60 -40 120 0 t120 0 t120 0 t120 0 t120 0 t100 0" {...L} stroke={VIVA} strokeWidth={15} />{li(c.a_mentira) > 0.01 ? <path d={`M330 1080 L${330 + 420 * li(c.a_mentira)} ${1080 - 430 * li(c.a_mentira)}`} {...L} stroke={VIVA} strokeWidth={26} /> : null}</g> : null}
          {/* 12 · cartão aceso */}
          {s12 > 0.01 ? <g opacity={s12}><H /><path d="M140 1080 H940 V1130 H140 Z" {...L} stroke={NOIR.cinza} strokeWidth={13} fill={FUNDO} /><Cat x={520} y={900} s={1.16} k={ac(c.d_cuidado + 0.3)} a={1} b={li(c.d_descuido)} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={rec - 0.2} linhas={[{ texto: "POR QUE DOBRAM", size: 92 }, { texto: "O PAPEL?", cor: "verde", size: 128 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={rec + 0.2} ate={fax - 0.2} linhas={[{ texto: "É UM RECADO:", size: 104 }, { texto: "ESTÁ LIMPO", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fax + 0.2} ate={vir - 0.2} linhas={[{ texto: "NINGUÉM VÊ", size: 112 }, { texto: "A FAXINA", cor: "verde", size: 128 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.2} ate={aca - 0.2} linhas={[{ texto: "O TRABALHO", size: 116 }, { texto: "PEDE UM SINAL", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.2} ate={crt - 0.2} linhas={[{ texto: "VOCÊ TAMBÉM", size: 104 }, { texto: "FAZ ESCONDIDO", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={crt + 0.2} ate={mar - 0.2} linhas={[{ texto: "DEIXE A SUA", size: 112 }, { texto: "DOBRA", cor: "verde", size: 140 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={mar + 0.2} ate={fal - 0.2} linhas={[{ texto: "QUATRO ITENS", size: 104 }, { texto: "MARCADOS", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fal + 0.2} ate={fot - 0.2} linhas={[{ texto: "UM FALHOU?", size: 112 }, { texto: "ESCREVA", cor: "verde", size: 136 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fot + 0.2} ate={lin - 0.2} linhas={[{ texto: "PARA O DONO,", size: 108 }, { texto: "UMA FOTO", cor: "verde", size: 132 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lin + 0.2} ate={inv - 0.2} linhas={[{ texto: "PARA QUEM COMPRA,", size: 80 }, { texto: "UMA LINHA", cor: "verde", size: 128 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={inv + 0.2} ate={fim - 0.2} linhas={[{ texto: "SÓ NÃO", size: 128 }, { texto: "INVENTE", cor: "verde", size: 136 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.2} ate={c.cta_quer - 0.2} linhas={[{ texto: "MOSTRE", size: 128 }, { texto: "O CUIDADO", cor: "verde", size: 124 }]} top={250} respiro={20} />
    </div>
  );
};
