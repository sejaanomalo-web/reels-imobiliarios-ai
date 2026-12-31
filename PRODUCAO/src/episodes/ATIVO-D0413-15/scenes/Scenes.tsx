import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0413-15 — "O T no fundo da piscina" (grade 13/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Raia vista de cima com T → nadador e parede → dois metros antes → chegar sem saber → obra e parcelas → balões e chaves → tabela marcada → guardar por mês → correção → aviso → última → bate na grande.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Raia vista de cima (parede em y 632, linha até 1186): `k` cor do T, `p` cor da parede, `semT`. */
export const Rai: React.FC<{ k: string; p: string; semT?: boolean }> = ({ k, p, semT }) => <g {...L}><path d="M230 632 H850" stroke={p} strokeWidth={34} /><path d="M330 680 V1186 M750 680 V1186" stroke={NOIR.cinza} strokeWidth={14} strokeDasharray="4 34" /><path d={`M540 1186 V${semT ? 676 : 800}`} stroke={semT ? NOIR.cinza : k} strokeWidth={30} />{semT ? null : <path d="M452 800 H628" stroke={k} strokeWidth={30} />}</g>;
/** Nadador visto de cima (centro em 0): `b` 0–1 braçada, `k` cor. */
const Nad: React.FC<{ x: number; y: number; s?: number; b: number; k: string }> = ({ x, y, s = 1, b, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k}><path d="M-34 0 Q0 -18 34 0 L22 120 Q0 134 -22 120 Z" strokeWidth={15} fill={FUNDO} /><circle cy={-46} r={32} strokeWidth={15} fill={FUNDO} /><path d={`M-34 6 Q-84 ${-20 - 40 * b} -62 ${-90 - 40 * b + 90 * (1 - b)} M34 6 Q84 ${-20 - 40 * (1 - b)} 62 ${-90 - 40 * (1 - b) + 90 * b}`} strokeWidth={16} /><path d={`M-13 128 V${180 + 14 * b} M13 128 V${194 - 14 * b}`} strokeWidth={15} /></g>;
/** Prédio em obra (base em 0, 380 × 460): `n` andares prontos de 5. */
const Obr: React.FC<{ x: number; y: number; s?: number; n: number; k: string }> = ({ x, y, s = 1, n, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L}>{[0, 1, 2, 3, 4].map((i) => { const on = n > i; return <g key={i} stroke={on ? k : NOIR.cinza} strokeWidth={on ? 15 : 9} strokeDasharray={on ? undefined : "16 20"} opacity={on ? 1 : 0.6}><rect x={-170} y={-92 - i * 92} width={340} height={92} />{[-90, 0, 90].map((q) => <rect key={q} x={q - 22} y={-70 - i * 92} width={44} height={46} strokeWidth={9} />)}</g>; })}</g>;
/** Barras das parcelas (base y 1130): `m` balões acesos, `c` chaves acesa. */
const Bar: React.FC<{ v: number; m: number; c: number; g?: number }> = ({ v, m, c, g = 0 }) => <g {...L}><path d="M120 1140 H960" stroke={NOIR.cinza} strokeWidth={13} />{Array.from({ length: 12 }, (_, i) => { const big = i === 4 || i === 8, ult = i === 11, on = ult ? c : big ? m : 0, h = ult ? 90 + 340 * c + 60 * g : big ? 90 + 190 * m : 90; return v * 12 > i ? <rect key={i} x={138 + i * 68} y={1128 - h} width={44} height={h} rx={7} stroke={on > 0.5 ? VIVA : NOIR.branco} strokeWidth={13} fill={on > 0.5 ? VIVA : FUNDO} fillOpacity={on > 0.5 ? 0.4 : 1} /> : null; })}</g>;
/** Pilha de moedas (base em 0): `n` moedas. */
const Moe: React.FC<{ x: number; y: number; n: number; k: string }> = ({ x, y, n, k }) => <g transform={`translate(${x} ${y})`} {...L} stroke={k} strokeWidth={13}>{Array.from({ length: Math.max(0, Math.floor(n)) }, (_, i) => <rect key={i} x={-84} y={-44 - i * 50} width={168} height={42} rx={20} fill={FUNDO} />)}</g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const olh = seg("olha") - 0.05, avi = seg("aviso") - 0.05, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, par = c.a_pequena - 1.6, tab = c.a_tabela - 1.2, gua = c.a_guardar - 2.0, cor = c.a_corrigido - 1.9, cel = c.a_celular - 0.9, ult = c.a_ultima - 1.7, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, olh - 0.2), s2 = w(olh, avi - 0.2), s3 = w(avi, vir - 0.2), s4 = w(vir, aca - 0.2), s5 = w(aca, par - 0.2), s6 = w(par, tab - 0.2), s7 = w(tab, gua - 0.2), s8 = w(gua, cor - 0.2), s9 = w(cor, cel - 0.2), s10 = w(cel, ult - 0.2), s11 = w(ult, fim - 0.2), s12 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const br = 0.5 + 0.5 * Math.sin(t * 5);
  const H = (p: { v?: boolean }) => <Halo x={540} y={880} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_linha, s: 1.0, e: ease.inOut }, { t: c.h_t, s: 1.02, e: ease.inOut }, { t: c.t_baixo, s: 1.0, e: ease.inOut }, { t: c.t_parede, s: 1.02, e: ease.inOut }, { t: c.p_dois, s: 1.0, e: ease.inOut }, { t: c.p_t, s: 1.02, e: ease.inOut }, { t: c.p_aviso, s: 1.0, e: ease.inOut }, { t: c.v_saber, s: 1.02, e: ease.inOut }, { t: c.a_planta, s: 1.0, e: ease.inOut }, { t: c.a_pequena, s: 1.02, e: ease.inOut }, { t: c.a_maiores, s: 1.0, e: ease.inOut }, { t: c.a_baloes, s: 1.02, e: ease.inOut }, { t: c.a_chaves, s: 1.0, e: ease.inOut }, { t: c.a_tabela, s: 1.02, e: ease.inOut }, { t: c.a_marque, s: 1.0, e: ease.inOut }, { t: c.a_guardar, s: 1.02, e: ease.inOut }, { t: c.a_corrigido, s: 1.0, e: ease.inOut }, { t: c.a_celular, s: 1.02, e: ease.inOut }, { t: c.a_ultima, s: 1.0, e: ease.inOut }, { t: c.d_pequena, s: 1.02, e: ease.inOut }, { t: c.d_grande, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o T */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Rai k={ac(c.h_t)} p={NOIR.branco} /></g> : null}
          {/* 2 · não vê a parede */}
          {s2 > 0.01 ? <g opacity={s2}><H v /><Rai k={NOIR.cinza} p={vv(c.t_parede)} semT /><Nad x={540} y={1060 - 250 * prog(t, olh, 3.2, ease.linear)} s={0.94} b={br} k={ac(c.t_baixo)} /></g> : null}
          {/* 3 · dois metros antes */}
          {s3 > 0.01 ? <g opacity={s3}><H /><Rai k={ac(c.p_t)} p={NOIR.branco} /><g opacity={li(c.p_dois)}><path d="M800 660 V798 M772 660 H828 M772 798 H828" {...L} stroke={A.hex} strokeWidth={13} /><Tx x={908} y={752} s={62} cor={A.hex}>2 m</Tx></g><Nad x={540} y={1100 - 130 * prog(t, avi, 5, ease.linear)} s={0.8} b={br} k={NOIR.branco} /></g> : null}
          {/* 4 · chegar sem saber */}
          {s4 > 0.01 ? <g opacity={s4}><H v={li(c.v_saber) < 0.5} /><path d="M230 650 H850" {...L} stroke={li(c.v_saber) > 0.5 ? VIVA : NOIR.branco} strokeWidth={42} /><Nad x={540} y={800} s={1.24} b={0.5} k={NOIR.branco} /><g opacity={li(c.v_saber)} {...L} stroke={VIVA} strokeWidth={16}><path d="M420 730 L360 772 M660 730 L720 772 M400 690 H330 M680 690 H750" /></g></g> : null}
          {/* 5 · imóvel na planta */}
          {s5 > 0.01 ? <g opacity={s5}><H /><Obr x={540} y={1160} s={1.08} n={1 + 2 * prog(t, aca + 0.3, 2)} k={ac(c.a_planta)} /></g> : null}
          {/* 6 · parcelas, balões e chaves */}
          {s6 > 0.01 ? <g opacity={s6}><H v={li(c.a_maiores) > 0.5} /><Bar v={prog(t, par, 1.2, ease.linear)} m={prog(t, c.a_maiores - 0.3, 0.5)} c={prog(t, c.a_chaves - 0.4, 0.5)} /><g opacity={li(c.a_baloes)}><Tx x={432} y={770} s={56} cor={VIVA}>balão</Tx><Tx x={704} y={770} s={56} cor={VIVA}>balão</Tx></g><g opacity={li(c.a_chaves)}><Tx x={862} y={664} s={56} cor={VIVA}>chaves</Tx></g></g> : null}
          {/* 7 · tabela marcada */}
          {s7 > 0.01 ? <g opacity={s7}><H /><rect x={200} y={630} width={680} height={540} rx={24} {...L} stroke={ac(c.a_tabela)} strokeWidth={17} fill={FUNDO} />{[0, 1, 2, 3, 4, 5].map((i) => { const g = i === 2 || i === 4 || i === 5, o = g && li(c.a_marque + (i === 2 ? 0 : i === 4 ? 0.35 : 0.7)) > 0.5; return <g key={i} {...L} stroke={o ? A.hex : NOIR.cinza} strokeWidth={15}><path d={`M260 ${690 + i * 84} H${g ? 660 : 480}`} />{o ? <path d={`M770 ${672 + i * 84} V${712 + i * 84} M738 ${672 + i * 84} H802`} strokeWidth={17} /> : null}</g>; })}</g> : null}
          {/* 8 · guardar por mês */}
          {s8 > 0.01 ? <g opacity={s8}><H /><g {...L} stroke={ac(gua + 0.7)} strokeWidth={16}><rect x={150} y={680} width={340} height={360} rx={22} fill={FUNDO} /><path d="M150 780 H490 M236 640 V710 M404 640 V710" /><path d="M244 910 l50 54 l100 -112" strokeWidth={22} /></g><Tx x={320} y={1130} s={62} cor={ac(gua + 0.7)}>data</Tx><Moe x={760} y={1050} n={1 + 6 * prog(t, c.a_guardar - 0.4, 1.0)} k={ac(c.a_guardar)} /><Tx x={760} y={1130} s={62} cor={ac(c.a_guardar)}>por mês</Tx></g> : null}
          {/* 9 · corrigido na obra */}
          {s9 > 0.01 ? <g opacity={s9}><H v={li(c.a_corrigido) > 0.5} /><g {...L} strokeWidth={17}><rect x={250} y={880} width={170} height={270} rx={12} stroke={NOIR.branco} fill={FUNDO} /><rect x={560} y={880 - 180 * prog(t, c.a_corrigido - 0.4, 0.7)} width={170} height={270 + 180 * prog(t, c.a_corrigido - 0.4, 0.7)} rx={12} stroke={vv(c.a_corrigido)} fill={FUNDO} /><path d="M840 1130 V740 m-58 58 l58 -58 l58 58" stroke={vv(c.a_corrigido)} strokeWidth={26} /></g></g> : null}
          {/* 10 · aviso no celular */}
          {s10 > 0.01 ? <g opacity={s10}><H /><g {...L} stroke={NOIR.branco} strokeWidth={17}><rect x={385} y={630} width={310} height={550} rx={46} fill={FUNDO} /><path d="M500 1130 H580" /></g><g transform={`translate(540 800) rotate(${8 * Math.sin(t * 16) * li(c.a_celular)})`} {...L} stroke={ac(c.a_celular)} strokeWidth={16}><path d="M-66 56 Q-52 30 -52 -16 Q-52 -76 0 -76 Q52 -76 52 -16 Q52 30 66 56 Z M-20 80 Q0 98 20 80 M0 -76 V-94" fill={FUNDO} /></g><g opacity={li(c.a_celular + 0.7)}><Tx x={540} y={990} s={60} cor={A.hex}>6 meses</Tx><Tx x={540} y={1058} s={60} cor={A.hex}>antes</Tx></g></g> : null}
          {/* 11 · se a última subir */}
          {s11 > 0.01 ? <g opacity={s11}><H v /><Bar v={1} m={0} c={1} g={prog(t, c.a_ultima - 0.3, 0.7)} /><g opacity={li(c.a_ultima + 0.7)}><circle cx={380} cy={790} r={130} {...L} stroke={VIVA} strokeWidth={17} fill={FUNDO} /><Tx x={380} y={826} s={100} cor={VIVA}>R$?</Tx></g></g> : null}
          {/* 12 · bate na grande */}
          {s12 > 0.01 ? <g opacity={s12}><H v={li(c.d_grande) > 0.5} /><g {...L}><path d="M120 1150 H960" stroke={NOIR.cinza} strokeWidth={13} />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={140 + i * 92} y={1040} width={58} height={98} rx={8} stroke={ac(c.d_pequena)} strokeWidth={14} fill={FUNDO} />)}<rect x={720} y={650} width={190} height={488} rx={14} stroke={vv(c.d_grande)} strokeWidth={20} fill={FUNDO} /></g><Figura t={t} x={260 + 340 * prog(t, fim, Math.max(0.8, c.d_grande - fim), ease.linear)} y={1024} s={0.86} pose="andando" tom="luz" /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={olh - 0.2} linhas={[{ texto: "A LINHA ACABA", size: 96 }, { texto: "EM T", cor: "verde", size: 136 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={olh + 0.25} ate={avi - 0.2} linhas={[{ texto: "ELE NÃO VÊ", size: 108 }, { texto: "A PAREDE", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={avi + 0.25} ate={vir - 0.2} linhas={[{ texto: "DOIS METROS", size: 100 }, { texto: "ANTES", cor: "verde", size: 132 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={aca - 0.2} linhas={[{ texto: "O PROBLEMA", size: 104 }, { texto: "É NÃO SABER", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.25} ate={par - 0.2} linhas={[{ texto: "NA PLANTA", size: 116 }, { texto: "TEM PAREDE", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={par + 0.25} ate={tab - 0.2} linhas={[{ texto: "A PARCELA É", size: 104 }, { texto: "PEQUENA. E ESTAS?", cor: "verde", size: 82 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tab + 0.25} ate={gua - 0.2} linhas={[{ texto: "MARQUE", size: 124 }, { texto: "AS GRANDES", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={gua + 0.25} ate={cor - 0.2} linhas={[{ texto: "QUANTO", size: 124 }, { texto: "GUARDAR?", cor: "verde", size: 120 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cor + 0.25} ate={cel - 0.2} linhas={[{ texto: "NA OBRA,", size: 116 }, { texto: "O VALOR SOBE", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cel + 0.25} ate={ult - 0.2} linhas={[{ texto: "PONHA UM", size: 116 }, { texto: "AVISO", cor: "verde", size: 136 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ult + 0.25} ate={fim - 0.2} linhas={[{ texto: "DE ONDE SAI", size: 104 }, { texto: "O DINHEIRO?", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "NÃO BATA", size: 116 }, { texto: "NA GRANDE", cor: "verde", size: 112 }]} top={250} respiro={20} />
    </div>
  );
};
