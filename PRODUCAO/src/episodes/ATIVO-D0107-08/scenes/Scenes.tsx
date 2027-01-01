import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0107-08 — "O cliente que esperou 2027" (grade 07/01/2027 · 08h · AGORA · Pictograma cinematográfico).
 * Homem sentado e o ano que vira → cofre e barra de 65 a 100 → notas entram no banco, o juro não desce → data apagada, número aceso → a promessa antiga → a pergunta da parcela → ficha → simulação de hoje → porta da visita → a diferença → dia marcado → queda riscada → ano apagado, número aceso.
 * Valores de parcela ilustrativos. Fonte: resolução CMN 5.255/2025 (em vigor em 01/01/2027).
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Calendário (centro em 0, 360 × 370): `a` texto grande, `q` virada da folha 0–1 com `b`. */
export const Cal: React.FC<{ x: number; y: number; s?: number; k: string; a: string; b?: string; q?: number; z?: number }> = ({ x, y, s = 1, k, a, b, q = 0, z = 130 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g {...L} stroke={k} strokeWidth={15}><rect x={-190} y={-170} width={380} height={360} rx={24} fill={FUNDO} /><path d="M-190 -78 H190 M-96 -206 V-136 M96 -206 V-136" /></g><Tx x={0} y={102} s={z} cor={k} o={b ? 1 - q : 1}>{a}</Tx>{b ? <Tx x={0} y={102} s={z} cor={k} o={q}>{b}</Tx> : null}{b && q > 0.02 && q < 0.98 ? <path d={`M-170 ${-70 + 240 * q} H170`} {...L} stroke={k} strokeWidth={9} /> : null}</g>;
/** Cartão de parcela (centro em 0, 560 × 260). */
export const Num: React.FC<{ x: number; y: number; s?: number; k: string; r?: string; v: string; o?: number }> = ({ x, y, s = 1, k, r = "parcela", v, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><rect x={-280} y={-140} width={560} height={280} rx={28} {...L} stroke={k} strokeWidth={16} fill={FUNDO} /><Tx x={0} y={-58} s={52} cor={NOIR.cinza}>{r}</Tx><Tx x={0} y={66} s={112} cor={k}>{v}</Tx></g>;
/** Banco de frente (base em 0, 420 × 330). */
const Bco: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M-210 -210 L0 -330 L210 -210 Z" fill={FUNDO} /><path d="M-160 -200 V-50 M-54 -200 V-50 M54 -200 V-50 M160 -200 V-50 M-210 -44 H210 V0 H-210 Z" /></g>;
/** Balão (centro em 0, `w` × `h`), ponta para baixo à esquerda ou à direita. */
const Blo: React.FC<{ x: number; y: number; w: number; h: number; k: string; d?: boolean }> = ({ x, y, w, h, k, d }) => <path transform={`translate(${x} ${y}) scale(${d ? -1 : 1} 1)`} d={`M${-w / 2} ${-h / 2} H${w / 2} V${h / 2} H${-w / 2 + 170} L${-w / 2 + 90} ${h / 2 + 76} V${h / 2} H${-w / 2} Z`} {...L} stroke={k} strokeWidth={16} fill={FUNDO} />;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const reg = seg("regra") - 0.05, efe = seg("efeito") - 0.05, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, per = c.a_parcela - 0.9, fic = c.a_ficha - 1.15, sim = c.a_simulacao - 1.3, vis = c.a_visita - 1.9, dif = c.a_diferenca - 0.95, dia = c.a_dia - 0.85, pro = c.a_prometa - 0.7, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, reg - 0.2), s2 = w(reg, efe - 0.2), s3 = w(efe, vir - 0.2), s4 = w(vir, aca - 0.2), s5 = w(aca, per - 0.2), s6 = w(per, fic - 0.2), s7 = w(fic, sim - 0.2), s8 = w(sim, vis - 0.2), s9 = w(vis, dif - 0.2), s10 = w(dif, dia - 0.2), s11 = w(dia, pro - 0.2), s12 = w(pro, fim - 0.2), s13 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={880} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  const bar = prog(t, c.t_sobe - 0.2, c.t_cem - c.t_sobe + 0.2, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_esperou, s: 1.0, e: ease.inOut }, { t: c.h_chegou, s: 1.02, e: ease.inOut }, { t: c.t_poupanca, s: 1.0, e: ease.inOut }, { t: c.t_sobe, s: 1.02, e: ease.inOut }, { t: c.t_sessenta, s: 1.0, e: ease.inOut }, { t: c.t_cem, s: 1.02, e: ease.inOut }, { t: c.p_dinheiro, s: 1.0, e: ease.inOut }, { t: c.p_juro, s: 1.02, e: ease.inOut }, { t: c.v_data, s: 1.0, e: ease.inOut }, { t: c.v_numero, s: 1.02, e: ease.inOut }, { t: c.a_vejo, s: 1.0, e: ease.inOut }, { t: c.a_parcela, s: 1.02, e: ease.inOut }, { t: c.a_ficha, s: 1.0, e: ease.inOut }, { t: c.a_simulacao, s: 1.02, e: ease.inOut }, { t: c.a_visita, s: 1.0, e: ease.inOut }, { t: c.a_diferenca, s: 1.02, e: ease.inOut }, { t: c.a_dia, s: 1.0, e: ease.inOut }, { t: c.a_prometa, s: 1.02, e: ease.inOut }, { t: c.d_ano, s: 1.0, e: ease.inOut }, { t: c.d_numero, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · sentado, esperando o ano */}
          {s1 > 0.01 ? <g opacity={s1}><H /><path d="M140 1150 H940" {...L} stroke={NOIR.cinza} strokeWidth={12} /><path d="M200 1010 H400 M222 1010 V1146 M378 1010 V1146" {...L} stroke={NOIR.cinza} strokeWidth={14} /><Figura t={t} x={300} y={1140} s={1.3} pose="sentado" tom="luz" /><Cal x={710} y={860} s={1.14} k={ac(c.h_chegou)} a="2026" b="2027" q={prog(t, c.h_chegou - 0.45, 0.45)} /></g> : null}
          {/* 2 · a parte da poupança que vai para imóvel */}
          {s2 > 0.01 ? <g opacity={s2}><H /><g transform="translate(540 760)" {...L} stroke={ac(c.t_poupanca)} strokeWidth={16}><path d="M-150 20 Q-156 -90 0 -92 Q146 -90 150 20 Q146 100 50 112 H-64 Q-146 104 -150 20 Z M-84 104 V152 M74 104 V152 M150 -4 h36 v54 h-40" fill={FUNDO} /><circle cx={84} cy={-20} r={8} fill={NOIR.branco} /><path d="M-40 -62 H40" /><circle cx={0} cy={-146 + 22 * Math.sin(t * 2.4)} r={36} fill={FUNDO} /></g><g opacity={0.3 + 0.7 * li(c.t_sobe)}><rect x={150} y={960} width={780} height={104} rx={26} {...L} stroke={NOIR.branco} strokeWidth={14} fill={FUNDO} /><rect x={162} y={972} width={756 * (0.65 + 0.35 * bar)} height={80} rx={16} fill={A.hex} /><path d="M652 944 V1080" {...L} stroke={NOIR.branco} strokeWidth={11} /></g><Tx x={640} y={1152} s={70} cor={NOIR.branco} o={li(c.t_sessenta)}>65%</Tx><Tx x={864} y={1152} s={84} cor={A.hex} o={li(c.t_cem)}>tudo</Tx></g> : null}
          {/* 3 · mais dinheiro, juro parado */}
          {s3 > 0.01 ? <g opacity={s3}><H v={li(c.p_juro) > 0.5} /><Bco x={340} y={1120} s={1.06} k={NOIR.branco} />{[0, 1, 2].map((i) => { const q = (t * 0.7 + i / 3) % 1; return <rect key={i} x={270} y={575 + 105 * q} width={140} height={70} rx={10} {...L} stroke={A.hex} strokeWidth={12} fill={FUNDO} opacity={li(c.p_dinheiro) * (1 - q) * Math.min(1, q * 6)} />; })}<g opacity={0.25 + 0.75 * li(c.p_juro - 1.2)}><Tx x={770} y={940} s={230} cor={li(c.p_juro) > 0.5 ? VIVA : NOIR.branco}>%</Tx></g><Tx x={770} y={1110} s={62} cor={li(c.p_juro) > 0.5 ? VIVA : NOIR.cinza} o={li(c.p_juro - 0.3)}>parado</Tx></g> : null}
          {/* 4 · data × número */}
          {s4 > 0.01 ? <g opacity={s4}><H /><g opacity={1 - 0.6 * li(c.v_numero - 0.6)}><Cal x={280} y={880} s={0.94} k={NOIR.branco} a="2027" />{li(c.v_data) > 0.02 ? <path d={`M90 1080 L${90 + 380 * li(c.v_data)} ${1080 - 390 * li(c.v_data)}`} {...L} stroke={VIVA} strokeWidth={24} /> : null}</g><Num x={750} y={880} s={0.76} k={ac(c.v_numero)} v={li(c.v_numero) > 0.5 ? "R$ 3.200" : "R$ ?"} o={0.3 + 0.7 * li(c.v_numero - 0.5)} /></g> : null}
          {/* 5 · a promessa antiga */}
          {s5 > 0.01 ? <g opacity={s5}><H /><Blo x={600} y={740} w={680} h={230} k={ac(c.a_vejo)} /><Tx x={600} y={720} s={72} cor={NOIR.branco}>ano que vem</Tx><Tx x={600} y={806} s={72} cor={ac(c.a_vejo)}>eu vejo</Tx><Figura t={t} x={270} y={1180} s={1.06} pose="celular" tom="luz" /></g> : null}
          {/* 6 · a pergunta */}
          {s6 > 0.01 ? <g opacity={s6}><H /><Blo x={480} y={740} w={700} h={230} k={ac(c.a_parcela)} d /><Tx x={480} y={720} s={72} cor={NOIR.branco}>com qual parcela</Tx><Tx x={480} y={806} s={72} cor={ac(c.a_parcela)}>você assinaria?</Tx><Figura t={t} x={820} y={1180} s={1.06} pose="apontando" flip tom="verde" /></g> : null}
          {/* 7 · o valor na ficha */}
          {s7 > 0.01 ? <g opacity={s7}><H /><path d="M260 630 H820 V1160 H260 Z" {...L} stroke={ac(c.a_ficha)} strokeWidth={17} fill={FUNDO} /><circle cx={360} cy={730} r={36} {...L} strokeWidth={13} /><path d="M314 812 Q314 776 360 776 Q406 776 406 812 M460 720 H740 M460 776 H640" {...L} strokeWidth={13} /><path d="M310 868 H770" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Tx x={540} y={950} s={54} cor={NOIR.cinza}>parcela até</Tx><Tx x={540} y={1080} s={104} cor={A.hex} o={li(fic + 0.7)}>R$ 3.200</Tx></g> : null}
          {/* 8 · simulação de hoje */}
          {s8 > 0.01 ? <g opacity={s8}><H /><path d="M150 660 H520 V1140 H150 Z M580 660 H930 V1140 H580 Z" {...L} stroke={NOIR.cinza} strokeWidth={14} fill={FUNDO} /><path d="M580 660 H930 V1140 H580 Z" {...L} stroke={ac(c.a_simulacao)} strokeWidth={17} fill={FUNDO} /><Tx x={335} y={754} s={58} cor={NOIR.cinza}>ele aceita</Tx><Tx x={335} y={930} s={66} cor={NOIR.branco}>R$ 3.200</Tx><Tx x={755} y={754} s={58} cor={ac(c.a_simulacao)}>hoje</Tx><Tx x={755} y={930} s={66} cor={ac(c.a_simulacao)}>{li(c.a_simulacao + 0.7) > 0.5 ? "R$ 3.150" : "R$ ?"}</Tx><path d="M210 1030 H460 M640 1030 H870" {...L} stroke={NOIR.cinza} strokeWidth={11} /></g> : null}
          {/* 9 · coube: porta aberta */}
          {s9 > 0.01 ? <g opacity={s9}><H /><path d="M320 700 L540 600 L760 700" {...L} stroke={ac(c.a_visita)} strokeWidth={17} /><path d="M350 690 V1150 H730 V690" {...L} stroke={ac(c.a_visita)} strokeWidth={17} /><path d={`M460 1150 V830 H620 V1150 M460 830 L${460 - 70 * li(c.a_visita)} ${830 + 40 * li(c.a_visita)} V${1150 + 10 * li(c.a_visita)} L460 1150`} {...L} stroke={NOIR.branco} strokeWidth={14} /><g opacity={li(vis + 0.6)}><circle cx={850} cy={720} r={66} fill={A.hex} /><path d="M818 722 l24 26 l44 -54" {...L} stroke={DS.cor.acento.ink} strokeWidth={17} /></g></g> : null}
          {/* 10 · não coube: a diferença */}
          {s10 > 0.01 ? <g opacity={s10}><H v /><path d="M200 1120 H880" {...L} stroke={NOIR.cinza} strokeWidth={12} /><rect x={260} y={820} width={190} height={296} rx={12} {...L} strokeWidth={15} fill={FUNDO} /><rect x={620} y={700} width={190} height={416} rx={12} {...L} strokeWidth={15} fill={FUNDO} /><rect x={620} y={700} width={190} height={120} rx={12} fill={VIVA} opacity={li(c.a_diferenca)} /><path d="M450 820 H620" {...L} stroke={VIVA} strokeWidth={11} strokeDasharray="20 20" opacity={li(c.a_diferenca)} /><Tx x={355} y={990} s={60} cor={NOIR.branco}>dele</Tx><Tx x={715} y={990} s={60} cor={NOIR.branco}>hoje</Tx><Tx x={715} y={782} s={56} cor={NOIR.branco} o={li(c.a_diferenca)}>+ R$</Tx></g> : null}
          {/* 11 · dia combinado */}
          {s11 > 0.01 ? <g opacity={s11}><H /><Cal x={540} y={880} s={1.3} k={ac(c.a_dia)} a="dia 7" z={120} /></g> : null}
          {/* 12 · sem promessa de queda */}
          {s12 > 0.01 ? <g opacity={s12}><H v /><path d="M220 680 L440 840 L580 780 L840 1060 M840 950 V1060 H730" {...L} stroke={NOIR.branco} strokeWidth={19} /><path d={`M240 1120 L${240 + 580 * li(c.a_prometa)} ${1120 - 470 * li(c.a_prometa)}`} {...L} stroke={VIVA} strokeWidth={28} opacity={li(c.a_prometa)} /></g> : null}
          {/* 13 · ano apagado, número aceso */}
          {s13 > 0.01 ? <g opacity={s13}><H /><g opacity={1 - 0.65 * li(c.d_ano + 0.9)}><Cal x={280} y={880} s={0.94} k={NOIR.branco} a="2027" /></g><Num x={750} y={880} s={0.76} k={ac(c.d_numero)} v="R$ 3.200" o={0.35 + 0.65 * li(c.d_numero)} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={reg - 0.2} linhas={[{ texto: "ELE ESPEROU", size: 112 }, { texto: "2027", cor: "verde", size: 150 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={reg + 0.1} ate={efe - 0.2} linhas={[{ texto: "A REGRA DA", size: 104 }, { texto: "POUPANÇA MUDOU", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={efe + 0.1} ate={vir - 0.2} linhas={[{ texto: "MAIS DINHEIRO,", size: 96 }, { texto: "MESMO JURO?", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.1} ate={aca - 0.2} linhas={[{ texto: "NÃO É A DATA.", size: 104 }, { texto: "É O NÚMERO", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.1} ate={per - 0.2} linhas={[{ texto: "QUEM DISSE ISTO", size: 92 }, { texto: "PARA VOCÊ?", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={per + 0.1} ate={fic - 0.2} linhas={[{ texto: "MANDE ESTA", size: 108 }, { texto: "PERGUNTA", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fic + 0.1} ate={sim - 0.2} linhas={[{ texto: "ANOTE", size: 120 }, { texto: "NA FICHA", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sim + 0.1} ate={vis - 0.2} linhas={[{ texto: "SIMULAÇÃO", size: 112 }, { texto: "DE HOJE", cor: "verde", size: 132 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vis + 0.1} ate={dif - 0.2} linhas={[{ texto: "COUBE?", size: 128 }, { texto: "VISITA", cor: "verde", size: 140 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={dif + 0.1} ate={dia - 0.2} linhas={[{ texto: "NÃO COUBE?", size: 112 }, { texto: "MOSTRE QUANTO", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={dia + 0.1} ate={pro - 0.2} linhas={[{ texto: "COMBINE", size: 120 }, { texto: "UM DIA", cor: "verde", size: 140 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pro + 0.1} ate={fim - 0.2} linhas={[{ texto: "NÃO PROMETA", size: 104 }, { texto: "QUEDA", cor: "verde", size: 140 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.1} ate={c.cta_quer - 0.2} linhas={[{ texto: "UM NÚMERO", size: 116 }, { texto: "DECIDE", cor: "verde", size: 140 }]} top={250} respiro={20} />
    </div>
  );
};
