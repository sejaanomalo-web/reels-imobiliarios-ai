import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0312-15 — "O peso do prato" (grade 12/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Prato na balança → a tara desconta → número errado sem ela → a casa na balança e o preço inteiro → 400 menos 120 menos 24 → 256 → conta atrasada e imposto → saldo do banco → uma linha por desconto → próxima casa → o que sobra é o almoço.
 * Números de exemplo. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Balança de mesa (~440 × 250, topo do prato em y=0) com número na tela. */
export const Bla: React.FC<{ x: number; y: number; s?: number; num: string; cor?: string }> = ({ x, y, s = 1, num, cor = A.hex }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g {...L} strokeWidth={14 / Math.sqrt(s)}><path d="M-220 0 H220 M-40 0 V40 M40 0 V40" /><path d="M-170 40 H170 L206 230 H-206 Z" fill={FUNDO} /><rect x={-126} y={78} width={252} height={104} rx={18} stroke={cor} fill={FUNDO} /></g><Tx x={0} y={num.length > 6 ? 149 : 154} s={num.length > 6 ? 54 : 68} cor={cor}>{num}</Tx></g>;
/** Prato fundo de lado (~300 × 60, base em 0). */
export const Pto: React.FC<{ x: number; y: number; s?: number; cor?: string; tr?: boolean }> = ({ x, y, s = 1, cor = NOIR.branco, tr }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={14 / Math.sqrt(s)}><path d="M-160 -62 H160 Q140 -8 60 -4 H-60 Q-140 -8 -160 -62 Z" fill={FUNDO} strokeDasharray={tr ? "26 22" : undefined} /></g>;
/** Comida: montinho (~230 × 100, base em 0). */
export const Cmd: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = A.hex }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-120 0 Q-116 -58 -66 -60 Q-44 -112 12 -98 Q60 -108 74 -58 Q118 -50 120 0 Z" {...L} stroke={cor} strokeWidth={14 / Math.sqrt(s)} fill={FUNDO} /><path d="M-56 -26 H-20 M16 -52 H50 M36 -18 H74" {...L} stroke={cor} strokeWidth={11 / Math.sqrt(s)} /></g>;
/** Casa em linha (~220 × 230, base em 0). */
const Cza: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={14 / Math.sqrt(s)}><path d="M-110 0 V-130 L0 -230 L110 -130 V0 Z" fill={FUNDO} /><path d="M-30 0 V-80 H30 V0" /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const tar = seg("tara") - 0.05, err = seg("erro") - 0.05, vir = seg("virada") - 0.05, con = seg("acao") - 0.05, imp = c.a_imposto - 1.95, sal = c.a_saldo - 2.1, lin = c.a_linha - 1.6, pro = c.a_proxima - 1.6, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, tar - 0.2), s2 = w(tar, err - 0.2), s3 = w(err, vir - 0.2), s4 = w(vir, con - 0.2), s5 = w(con, imp - 0.2), s6 = w(imp, sal - 0.2), s7 = w(sal, lin - 0.2), s8 = w(lin, pro - 0.2), s9 = w(pro, fim - 0.2), s10 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const sobe = prog(t, c.t_sai - 0.6, 0.7, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_balanca, s: 1.0, e: ease.inOut }, { t: c.h_paga, s: 1.02, e: ease.inOut }, { t: c.t_desconta, s: 1.0, e: ease.inOut }, { t: c.t_tara, s: 1.02, e: ease.inOut }, { t: c.t_sai, s: 1.0, e: ease.inOut }, { t: c.p_tela, s: 1.02, e: ease.inOut }, { t: c.p_errado, s: 1.0, e: ease.inOut }, { t: c.v_inteiro, s: 1.02, e: ease.inOut }, { t: c.v_esquece, s: 1.0, e: ease.inOut }, { t: c.a_quatrocentos, s: 1.02, e: ease.inOut }, { t: c.a_banco, s: 1.0, e: ease.inOut }, { t: c.a_sobram, s: 1.02, e: ease.inOut }, { t: c.a_imposto, s: 1.0, e: ease.inOut }, { t: c.a_saldo, s: 1.02, e: ease.inOut }, { t: c.a_linha, s: 1.0, e: ease.inOut }, { t: c.a_proxima, s: 1.02, e: ease.inOut }, { t: c.d_prato, s: 1.0, e: ease.inOut }, { t: c.d_almoco, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o prato na balança */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><Bla x={540} y={880} s={1.2} num="0,950" cor={ac(c.h_balanca)} /><Pto x={540} y={870} s={1.25} cor={li(c.h_paga) > 0.5 ? VIVA : NOIR.branco} tr={li(c.h_paga) > 0.5} /><Cmd x={540} y={792} s={1.15} cor={NOIR.branco} /><g opacity={li(c.h_paga)}><path d="M770 830 H820" {...L} stroke={VIVA} strokeWidth={13} /><Tx x={840} y={796} s={52} cor={VIVA} anchor="start">não</Tx><Tx x={840} y={852} s={52} cor={VIVA} anchor="start">paga</Tx></g></g> : null}
          {/* 2 · a tara */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Bla x={420} y={880} s={1.15} num={t > c.t_tara ? "0,450" : "0,950"} cor={ac(c.t_tara)} /><g transform={`translate(${430 * sobe} ${-170 * sobe})`}><Pto x={420} y={870} s={1.1 - 0.35 * sobe} cor={sobe > 0.5 ? VIVA : NOIR.branco} /></g><Cmd x={420} y={802 + 66 * sobe} s={1.02} cor={sobe > 0.5 ? A.hex : NOIR.branco} /><g transform={`translate(830 ${1010 + 10 * Math.max(0, 1 - Math.abs(t - c.t_tara) * 6)})`}><circle r={104} {...L} stroke={ac(c.t_tara)} strokeWidth={16} fill={FUNDO} /><Tx x={0} y={22} s={66} cor={ac(c.t_tara)}>tara</Tx></g></g> : null}
          {/* 3 · sem a tara, número errado */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} />{([["sem tara", "0,950", 690, c.p_tela - 0.6, VIVA], ["com tara", "0,450", 960, c.p_errado, A.hex]] as [string, string, number, number, string][]).map(([a, b, y, k, cor], i) => <g key={a} opacity={0.35 + 0.65 * li(k)}><rect x={150} y={y - 105} width={780} height={210} rx={30} {...L} stroke={li(k) > 0.5 ? cor : NOIR.cinza} strokeWidth={14} fill={FUNDO} /><Tx x={330} y={y + 18} s={56}>{a}</Tx><Tx x={630} y={y + 30} s={96} cor={li(k) > 0.5 ? cor : NOIR.branco}>{b}</Tx>{li(c.p_errado) > 0.03 ? <path d={i ? `M820 ${y + 2} L846 ${y + 28} L888 ${y - 26}` : `M826 ${y - 26} L884 ${y + 28} M884 ${y - 26} L826 ${y + 28}`} {...L} stroke={cor} strokeWidth={18} opacity={li(c.p_errado)} /> : null}</g>)}</g> : null}
          {/* 4 · a casa na balança */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.55} cor={li(c.v_esquece) > 0.5 ? VIVA : A.hex} /><Bla x={640} y={900} s={1.2} num="400 mil" cor={ac(c.v_inteiro)} /><Cza x={640} y={li(c.v_esquece) > 0.02 ? 890 - 66 * li(c.v_esquece) : 890} s={1.12} cor={NOIR.branco} /><g opacity={li(c.v_esquece)}><Pto x={640} y={890} s={1.05} cor={VIVA} tr /><Tx x={880} y={850} s={92} cor={VIVA}>?</Tx></g></g> : null}
          {/* 5 · a conta */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><g opacity={0.35 + 0.65 * li(c.a_quatrocentos)}><rect x={140} y={580} width={800} height={120} rx={22} {...L} strokeWidth={14} fill={FUNDO} /><Tx x={540} y={662} s={70}>vendeu: 400 mil</Tx></g>{([["banco", "120", 140, 240, c.a_banco, VIVA], ["comissão", "24", 392, 176, c.a_comissao, VIVA], ["sobra", "256 mil", 580, 360, c.a_sobram, A.hex]] as [string, string, number, number, number, string][]).map(([a, b, x, l, k, cor]) => <g key={a} opacity={li(k)}><path d={`M${x + l / 2} 712 V762`} {...L} stroke={cor} strokeWidth={12} /><rect x={x} y={776} width={l} height={190} rx={20} {...L} stroke={cor} strokeWidth={14} fill={FUNDO} /><Tx x={x + l / 2} y={894} s={cor === VIVA ? 74 : 76} cor={cor}>{b}</Tx><Tx x={x + l / 2} y={1034} s={cor === VIVA ? 40 : 56} cor={cor === VIVA ? NOIR.branco : cor}>{a}</Tx></g>)}</g> : null}
          {/* 6 · contas e imposto */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} />{([["conta atrasada?", 660, imp + 0.6], ["imposto?", 850, c.a_imposto]] as [string, number, number][]).map(([a, y, k]) => <g key={a} opacity={0.35 + 0.65 * li(k)}><rect x={330} y={y - 80} width={620} height={150} rx={28} {...L} stroke={li(k) > 0.5 ? VIVA : NOIR.cinza} strokeWidth={14} fill={FUNDO} /><Tx x={640} y={y + 18} s={64}>{a}</Tx></g>)}<g opacity={li(c.a_contador)}><path d="M330 1066 H440" {...L} stroke={A.hex} strokeWidth={13} /><Tx x={690} y={1086} s={62} cor={A.hex}>o contador diz</Tx></g></g> : null}
          {/* 7 · o saldo de hoje */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><path d="M250 570 H750 L830 650 V1130 H250 Z M750 570 V650 H830" {...L} stroke={ac(c.a_saldo)} strokeWidth={15} fill={FUNDO} /><Tx x={500} y={676} s={62}>banco</Tx><path d="M310 730 H770" {...L} stroke={NOIR.cinza} strokeWidth={10} /><Tx x={540} y={840} s={66} o={li(c.a_saldo)}>saldo de hoje</Tx><g opacity={li(c.a_saldo + 0.35)}><rect x={330} y={900} width={420} height={140} rx={24} {...L} stroke={A.hex} strokeWidth={13} fill={FUNDO} /><Tx x={540} y={996} s={78} cor={A.hex}>120 mil</Tx></g></g> : null}
          {/* 8 · uma linha para cada desconto */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><rect x={190} y={570} width={700} height={580} rx={26} {...L} strokeWidth={14} fill={FUNDO} />{["banco", "comissão", "contas", "imposto"].map((a, i) => { const k = c.a_linha - 0.9 + i * 0.35; return <g key={a} opacity={0.3 + 0.7 * li(k)}><circle cx={262} cy={654 + i * 128} r={22} fill={li(k) > 0.5 ? A.hex : NOIR.cinza} /><Tx x={316} y={674 + i * 128} s={60} anchor="start">{a}</Tx><path d={`M640 ${674 + i * 128} H830`} {...L} stroke={li(k) > 0.5 ? A.hex : NOIR.cinza} strokeWidth={13} />{i < 3 ? <path d={`M230 ${716 + i * 128} H850`} {...L} stroke={NOIR.cinza} strokeWidth={6} /> : null}</g>; })}</g> : null}
          {/* 9 · a próxima casa */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={860} r={480} p={0.55} cor={li(pro + 2.6) > 0.5 ? VIVA : A.hex} /><Cza x={760} y={1090} s={1.75} cor={li(pro + 2.6) > 0.5 ? VIVA : NOIR.branco} /><Tx x={760} y={1180} s={66} cor={li(pro + 2.6) > 0.5 ? VIVA : NOIR.branco} o={li(pro + 2.6)}>400 mil</Tx><g opacity={0.3 + 0.7 * li(pro + 4.0)}><rect x={180} y={840} width={260} height={250} rx={24} {...L} stroke={A.hex} strokeWidth={15} fill={FUNDO} /><Tx x={310} y={982} s={56} cor={A.hex}>dinheiro</Tx><Tx x={310} y={1180} s={66} cor={A.hex}>250 mil</Tx><path d="M170 688 H450 M310 706 V816 M282 736 L310 706 L338 736" {...L} stroke={VIVA} strokeWidth={13} opacity={li(pro + 4.3)} /></g></g> : null}
          {/* 10 · o almoço */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={540} y={860} r={480} p={0.65} cor={A.hex} /><g opacity={1 - 0.5 * li(c.d_almoco)}><Bla x={300} y={890} s={0.92} num="400" cor={NOIR.branco} /><Pto x={300} y={882} s={0.95} /><Tx x={300} y={1190} s={62} o={li(c.d_prato)}>o preço</Tx></g><g opacity={0.35 + 0.65 * li(c.d_almoco)}><Cmd x={770} y={1080} s={1.45} cor={ac(c.d_almoco)} /><path d="M580 1100 H960" {...L} strokeWidth={14} stroke={ac(c.d_almoco)} /><Tx x={770} y={1190} s={62} cor={ac(c.d_almoco)}>o que sobra</Tx></g></g> : null}
        </svg>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s4 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={220} y={1190} s={1.05} pose="pe" tom="luz" /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s6 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={190} y={1200} s={1.0} pose={t > c.a_contador - 0.2 ? "apontando" : "pe"} tom={t > c.a_contador - 0.2 ? "verde" : "luz"} /></svg></div>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={tar - 0.2} linhas={[{ texto: "A BALANÇA PESA", size: 84 }, { texto: "O PRATO", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tar + 0.25} ate={err - 0.2} linhas={[{ texto: "O DESCONTO", size: 96 }, { texto: "CHAMA TARA", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={err + 0.25} ate={vir - 0.2} linhas={[{ texto: "SEM DESCONTAR", size: 86 }, { texto: "SAI ERRADO", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={con - 0.2} linhas={[{ texto: "O DONO OLHA", size: 92 }, { texto: "O PREÇO INTEIRO", cor: "verde", size: 76 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={con + 0.25} ate={imp - 0.2} linhas={[{ texto: "FAÇA A CONTA", size: 92 }, { texto: "COM ELE", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={imp + 0.25} ate={sal - 0.2} linhas={[{ texto: "AINDA PODE", size: 96 }, { texto: "TER MAIS", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sal + 0.25} ate={lin - 0.2} linhas={[{ texto: "ANTES DE ANUNCIAR", size: 72 }, { texto: "PEÇA O SALDO", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lin + 0.25} ate={pro - 0.2} linhas={[{ texto: "UMA LINHA", size: 104 }, { texto: "PARA CADA UM", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pro + 0.25} ate={fim - 0.2} linhas={[{ texto: "SÓ DEPOIS", size: 100 }, { texto: "A PRÓXIMA CASA", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "PREÇO NÃO É", size: 92 }, { texto: "O QUE SOBRA", cor: "verde", size: 90 }]} top={250} respiro={20} />
    </div>
  );
};
