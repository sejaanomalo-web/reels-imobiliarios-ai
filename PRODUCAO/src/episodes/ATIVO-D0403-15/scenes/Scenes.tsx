import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0403-15 — "A terceira casa da gasolina" (grade 03/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Placa com três números depois da vírgula → um milésimo num litro → milhões de litros → 2022, o número sai → pequeno × grande → dois bancos, meio ponto → cem reais por mês → trinta e seis mil → taxa, seguro e tarifa → CET → mesmo valor, prazo e dia → lado a lado → vírgula e casa.
 * Preço e bancos ilustrativos; simulação da ATIVO. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Gota (centro em 0, ~90 × 130). */
const Got: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <path transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={14} fill={FUNDO} d="M0 -70 C28 -28 46 -4 46 22 A46 46 0 0 1 -46 22 C-46 -4 -28 -28 0 -70 Z" />;
/** Placa de posto (centro em 0, 640 × 420): `k` cor do terceiro número, `q` queda 0–1. */
export const Plc: React.FC<{ x: number; y: number; s?: number; k: string; q?: number }> = ({ x, y, s = 1, k, q = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-120 210 V330 M120 210 V330" {...L} stroke={NOIR.cinza} strokeWidth={18} /><rect x={-330} y={-210} width={660} height={420} rx={36} {...L} strokeWidth={17} fill={FUNDO} /><Got x={-190} y={-116} s={0.72} k={NOIR.cinza} /><Tx x={50} y={-90} s={76} cor={NOIR.cinza}>gasolina</Tx><Tx x={-62} y={138} s={210}>5,99</Tx><g transform={`translate(${60 * q} ${290 * q}) rotate(${40 * q} 232 90)`} opacity={1 - 0.65 * q}><Tx x={232} y={138} s={150} cor={k}>9</Tx></g></g>;
/** Banco (base em 0, ~300 × 260). */
const Bnc: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M-150 -170 L0 -260 L150 -170 Z" fill={FUNDO} /><path d="M-100 -160 V-34 M0 -160 V-34 M100 -160 V-34 M-150 -8 H150" /></g>;
/** Casa (base em 0, ~280 × 300). */
const Csa: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M-110 0 V-160 H110 V0 Z" fill={FUNDO} /><path d="M-150 -150 L0 -290 L150 -150" /><rect x={-28} y={-90} width={56} height={90} /></g>;
/** Certo (centro em 0). */
const Sin: React.FC<{ x: number; y: number; o?: number; s?: number }> = ({ x, y, o = 1, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={A.hex} strokeWidth={15} opacity={o}><circle r={42} fill={FUNDO} /><path d="M-18 2 l13 14 l24 -30" /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const mil = seg("milesimo") - 0.05, mih = seg("milhoes") - 0.05, sai = c.p_placa - 2.6, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, cem = c.a_cem - 0.35, fin = c.a_seis - 1.2, sgr = c.a_seguro - 1.9, cet = c.a_cet - 1.9, igu = c.a_prazo - 1.5, lad = c.a_lado - 0.8, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, mil - 0.2), s2 = w(mil, mih - 0.2), s3 = w(mih, sai - 0.2), s4 = w(sai, vir - 0.2), s5 = w(vir, aca - 0.2), s6 = w(aca, cem - 0.2), s7 = w(cem, fin - 0.2), s8 = w(fin, sgr - 0.2), s9 = w(sgr, cet - 0.2), s10 = w(cet, igu - 0.2), s11 = w(igu, lad - 0.2), s12 = w(lad, fim - 0.2), s13 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={870} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  const enche = Math.floor(35 * prog(t, c.p_milhoes - 0.2, 1.6, ease.linear));
  const pilha = Math.floor(12 * prog(t, c.a_seis - 0.9, 1.1, ease.linear));
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_gasolina, s: 1.0, e: ease.inOut }, { t: c.h_virgula, s: 1.02, e: ease.inOut }, { t: c.t_milesimo, s: 1.0, e: ease.inOut }, { t: c.t_nada, s: 1.02, e: ease.inOut }, { t: c.p_milhoes, s: 1.0, e: ease.inOut }, { t: c.p_placa, s: 1.02, e: ease.inOut }, { t: c.v_pequeno, s: 1.0, e: ease.inOut }, { t: c.v_grande, s: 1.02, e: ease.inOut }, { t: c.v_financiament, s: 1.0, e: ease.inOut }, { t: c.a_bancos, s: 1.02, e: ease.inOut }, { t: c.a_onze, s: 1.0, e: ease.inOut }, { t: c.a_meio, s: 1.02, e: ease.inOut }, { t: c.a_cem, s: 1.0, e: ease.inOut }, { t: c.a_seis, s: 1.02, e: ease.inOut }, { t: c.a_seguro, s: 1.0, e: ease.inOut }, { t: c.a_cet, s: 1.02, e: ease.inOut }, { t: c.a_prazo, s: 1.0, e: ease.inOut }, { t: c.a_lado, s: 1.02, e: ease.inOut }, { t: c.d_virgula, s: 1.0, e: ease.inOut }, { t: c.d_mora, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a placa do posto */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Plc x={540} y={830} s={1.1} k={ac(c.h_virgula - 0.6)} /></g> : null}
          {/* 2 · um milésimo */}
          {s2 > 0.01 ? <g opacity={s2}><H /><Tx x={540} y={830} s={210} cor={ac(c.t_milesimo)}>0,001</Tx><Tx x={540} y={920} s={62} cor={NOIR.cinza}>de real</Tx><g opacity={li(c.t_nada - 1.0)}><Got x={330} y={1086} s={1.1} k={NOIR.branco} /><Tx x={500} y={1108} s={60}>1 litro</Tx><Tx x={764} y={1108} s={60} cor={NOIR.cinza} o={li(c.t_nada)}>= nada</Tx></g></g> : null}
          {/* 3 · milhões de litros */}
          {s3 > 0.01 ? <g opacity={s3}><H />{Array.from({ length: 35 }, (_, i) => i < enche ? <Got key={i} x={186 + (i % 7) * 118} y={630 + Math.floor(i / 7) * 128} s={0.66} k={i % 3 ? NOIR.branco : A.hex} /> : null)}</g> : null}
          {/* 4 · 2022, o número sai */}
          {s4 > 0.01 ? <g opacity={s4}><H v={li(c.p_placa) > 0.5} /><Plc x={540} y={765} s={0.98} k={vv(c.p_placa - 0.5)} q={prog(t, c.p_placa - 0.35, 0.8, ease.inOut)} /><Tx x={540} y={1186} s={104} cor={A.hex} o={li(sai + 0.9)}>2022</Tx></g> : null}
          {/* 5 · pequeno × grande */}
          {s5 > 0.01 ? <g opacity={s5}><H /><g opacity={1 - 0.75 * li(c.v_financiament)}><circle cx={210} cy={850} r={26} {...L} strokeWidth={0} fill={ac(c.v_pequeno)} /><Tx x={340} y={884} s={110} cor={NOIR.cinza}>×</Tx><g opacity={0.3 + 0.7 * li(c.v_grande - 0.6)}>{Array.from({ length: 16 }, (_, i) => <circle key={i} cx={440 + (i % 4) * 46} cy={781 + Math.floor(i / 4) * 46} r={14} {...L} strokeWidth={0} fill={NOIR.branco} />)}</g><Tx x={682} y={884} s={110} cor={NOIR.cinza}>=</Tx><circle cx={850} cy={850} r={10 + 110 * li(c.v_grande + 0.2)} {...L} strokeWidth={0} fill={A.hex} /></g><g opacity={li(c.v_financiament)}><Csa x={540} y={1160} s={1.5} k={A.hex} /></g></g> : null}
          {/* 6 · dois bancos */}
          {s6 > 0.01 ? <g opacity={s6}><H /><Bnc x={300} y={870} s={1.06} k={ac(c.a_onze)} /><Bnc x={780} y={870} s={1.06} k={ac(c.a_meio)} /><Tx x={300} y={1010} s={120} cor={ac(c.a_onze)} o={li(c.a_onze)}>11%</Tx><Tx x={780} y={1010} s={120} cor={ac(c.a_meio)} o={li(c.a_meio)}>11,5%</Tx><Tx x={540} y={1150} s={60} cor={NOIR.cinza} o={li(c.a_bancos + 0.7)}>R$ 300 mil · 30 anos</Tx></g> : null}
          {/* 7 · cem reais por mês */}
          {s7 > 0.01 ? <g opacity={s7}><H v /><rect x={250} y={610} width={580} height={540} rx={36} {...L} stroke={VIVA} strokeWidth={17} fill={FUNDO} /><path d="M250 740 H830 M400 560 V660 M680 560 V660" {...L} stroke={VIVA} strokeWidth={17} /><Tx x={540} y={950} s={140} cor={VIVA}>+ R$ 100</Tx><Tx x={540} y={1070} s={72}>por mês</Tx></g> : null}
          {/* 8 · trinta e seis mil */}
          {s8 > 0.01 ? <g opacity={s8}><H v />{Array.from({ length: 12 }, (_, i) => i < pilha ? <ellipse key={i} cx={280} cy={1130 - i * 44} rx={130} ry={36} {...L} stroke={VIVA} strokeWidth={13} fill={FUNDO} /> : null)}<g opacity={li(c.a_seis)}><Tx x={715} y={850} s={148} cor={VIVA}>36 mil</Tx><Tx x={700} y={970} s={62}>a mais</Tx></g><Tx x={700} y={1100} s={54} cor={NOIR.cinza} o={li(c.a_seis - 0.6)}>em 360 meses</Tx></g> : null}
          {/* 9 · a taxa não conta tudo */}
          {s9 > 0.01 ? <g opacity={s9}><H /><rect x={330} y={580} width={420} height={150} rx={24} {...L} strokeWidth={16} fill={FUNDO} /><Tx x={540} y={682} s={92}>taxa</Tx><path d="M150 790 H930" {...L} stroke={NOIR.cinza} strokeWidth={14} strokeDasharray="34 30" />{["seguro", "tarifa"].map((a, i) => <g key={a} opacity={0.25 + 0.75 * li(c.a_seguro + i * 0.6)}><rect x={150 + i * 410} y={850} width={370} height={280} rx={26} {...L} stroke={vv(c.a_seguro + i * 0.6)} strokeWidth={17} fill={FUNDO} /><Tx x={335 + i * 410} y={1018} s={88} cor={vv(c.a_seguro + i * 0.6)}>{a}</Tx></g>)}</g> : null}
          {/* 10 · CET */}
          {s10 > 0.01 ? <g opacity={s10}><H /><rect x={190} y={600} width={700} height={540} rx={40} {...L} stroke={ac(c.a_cet)} strokeWidth={20} fill={FUNDO} /><Tx x={540} y={900} s={260} cor={ac(c.a_cet)}>CET</Tx><Tx x={540} y={1020} s={58} o={li(c.a_cet + 0.7)}>custo efetivo total</Tx></g> : null}
          {/* 11 · tudo igual */}
          {s11 > 0.01 ? <g opacity={s11}><H />{["mesmo valor", "mesmo prazo", "mesmo dia"].map((a, i) => { const k = c.a_prazo - 0.8 + i * 0.85; return <g key={a} opacity={0.3 + 0.7 * li(k)}><rect x={170} y={590 + i * 200} width={740} height={165} rx={28} {...L} stroke={ac(k)} strokeWidth={16} fill={FUNDO} /><Sin x={270} y={672 + i * 200} o={li(k)} /><Tx x={590} y={698 + i * 200} s={78} cor={ac(k)}>{a}</Tx></g>; })}</g> : null}
          {/* 12 · lado a lado */}
          {s12 > 0.01 ? <g opacity={s12}><H />{[0, 1].map((i) => <g key={i} transform={`translate(${i * 420} 0)`}><rect x={150} y={580} width={360} height={360} rx={22} {...L} stroke={ac(c.a_lado)} strokeWidth={17} fill={FUNDO} /><Tx x={330} y={690} s={62} cor={NOIR.cinza}>{i ? "banco 2" : "banco 1"}</Tx><Tx x={330} y={840} s={120} cor={ac(c.a_lado)}>CET</Tx></g>)}<g opacity={li(c.a_lado + 1.6)}><path d="M330 960 V1010 H750 V960 M540 1010 V1050" {...L} stroke={NOIR.branco} strokeWidth={14} /><Tx x={540} y={1160} s={100} cor={A.hex}>diferença em R$</Tx></g></g> : null}
          {/* 13 · a vírgula e a casa */}
          {s13 > 0.01 ? <g opacity={s13}><H /><Tx x={250} y={1050} s={620} cor={ac(c.d_virgula)}>,</Tx><Csa x={650} y={1140} s={1.7} k={ac(c.d_virgula + 0.7)} /><g opacity={li(c.d_mora)}><Figura t={t} x={930} y={1140} s={0.9} pose="comemorando" tom="verde" /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={mil - 0.2} linhas={[{ texto: "POR QUE", size: 120 }, { texto: "TRÊS NÚMEROS?", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={mil + 0.25} ate={mih - 0.2} linhas={[{ texto: "O ÚLTIMO", size: 112 }, { texto: "VALIA ISSO", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={mih + 0.25} ate={sai - 0.2} linhas={[{ texto: "EM MILHÕES", size: 100 }, { texto: "DE LITROS", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sai + 0.25} ate={vir - 0.2} linhas={[{ texto: "ATÉ QUE", size: 116 }, { texto: "ELE SAIU", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={aca - 0.2} linhas={[{ texto: "PEQUENO", size: 112 }, { texto: "VEZES GRANDE", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.25} ate={cem - 0.2} linhas={[{ texto: "DOIS", size: 124 }, { texto: "BANCOS", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cem + 0.25} ate={fin - 0.2} linhas={[{ texto: "PARECE", size: 116 }, { texto: "IGUAL. É ISSO", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fin + 0.25} ate={sgr - 0.2} linhas={[{ texto: "NO FIM", size: 120 }, { texto: "É TUDO ISSO", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sgr + 0.25} ate={cet - 0.2} linhas={[{ texto: "A TAXA NÃO", size: 100 }, { texto: "CONTA TUDO", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cet + 0.25} ate={igu - 0.2} linhas={[{ texto: "PEÇA", size: 120 }, { texto: "O CET", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={igu + 0.25} ate={lad - 0.2} linhas={[{ texto: "COMPARE", size: 112 }, { texto: "NO MESMO DIA", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lad + 0.25} ate={fim - 0.2} linhas={[{ texto: "LADO", size: 124 }, { texto: "A LADO", cor: "verde", size: 120 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "DEPOIS", size: 112 }, { texto: "DA VÍRGULA", cor: "verde", size: 104 }]} top={250} respiro={20} />
    </div>
  );
};
