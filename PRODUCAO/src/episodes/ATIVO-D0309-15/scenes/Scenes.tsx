import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0309-15 — "O que cada número do CEP conta?" (grade 09/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * CEP e mapa do Brasil → 8, 9 e 3 acendem no mapa → região, cidade e rua → a matrícula parou no tempo → a rua mudou de nome → o banco compara e trava → matrícula, IPTU e luz lado a lado → igual? → certidão da prefeitura → matrícula corrigida → CEP e papel.
 * Mapa e endereços simplificados e inventados. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
const BR = "M-89 -291 L-84 -264 L-68 -232 L-26 -243 L-3 -249 L21 -248 L40 -278 L66 -236 L55 -213 L90 -201 L124 -196 L150 -174 L188 -171 L222 -168 L255 -142 L285 -133 L292 -100 L285 -75 L259 -48 L237 -18 L229 12 L226 52 L214 82 L199 117 L166 132 L139 138 L117 150 L88 174 L85 207 L61 237 L34 270 L13 293 L-18 250 L-50 240 L-22 210 L8 194 L-5 171 L0 147 L-21 123 L-54 119 L-52 87 L-50 57 L-62 32 L-87 30 L-90 -6 L-128 -18 L-161 -34 L-167 -66 L-214 -46 L-244 -48 L-244 -70 L-276 -70 L-294 -102 L-281 -138 L-236 -148 L-227 -198 L-232 -238 L-194 -244 L-180 -225 L-146 -241 L-137 -271 L-116 -274 Z";
const REG = ["M-5 171 L0 147 L19 126 L49 128 L70 142 L88 174 L85 207 L68 227 L42 207 L8 194 Z", "M68 227 L61 237 L34 270 L13 293 L-18 250 L-50 240 L-22 210 L8 194 L42 207 Z", "M49 85 L79 62 L103 50 L124 11 L154 0 L192 20 L214 30 L199 80 L186 99 L162 117 L120 129 L106 89 L64 87 Z"];
/** Mapa simplificado do Brasil (~590 × 585): `r` região acesa (0 = 8, 1 = 9, 2 = 3, -1 nenhuma). */
export const Mbr: React.FC<{ x: number; y: number; s?: number; r?: number; cor?: string }> = ({ x, y, s = 1, r = -1, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={12 / Math.sqrt(s)}><path d={BR} fill={FUNDO} />{r >= 0 ? <path d={REG[r]} fill={A.hex} stroke={A.hex} strokeWidth={6} /> : null}</g>;
/** CEP em caixinhas (~920 px): `on` diz quais números estão acesos. */
export const Cep: React.FC<{ y: number; num?: string; on: (i: number) => number; s?: number }> = ({ y, num = "80010123", on, s = 1 }) => <g transform={`translate(540 ${y}) scale(${s})`}>{num.split("").map((k, i) => { const q = on(i), x = -424 + i * 110 + (i > 4 ? 78 : 0); return <g key={i} transform={`translate(${x} 0)`} opacity={0.42 + 0.58 * q}><rect x={-48} y={-70} width={96} height={140} rx={18} {...L} stroke={q > 0.5 ? A.hex : NOIR.cinza} strokeWidth={12} fill={FUNDO} /><Tx x={0} y={33} s={94} cor={q > 0.5 ? A.hex : NOIR.branco}>{k}</Tx></g>; })}<path d="M94 0 H124" {...L} stroke={NOIR.branco} strokeWidth={15} /></g>;
/** Papel em linha com título e endereço em duas linhas. */
const Pap: React.FC<{ x: number; y: number; l?: number; h?: number; tit: string; a: string; b: string; cor?: string; ce?: string; st?: number; se?: number }> = ({ x, y, l = 290, h = 400, tit, a, b, cor = NOIR.branco, ce = NOIR.branco, st = 46, se = 48 }) => <g transform={`translate(${x} ${y})`}><rect x={-l / 2} y={-h / 2} width={l} height={h} rx={18} {...L} stroke={cor} strokeWidth={14} fill={FUNDO} /><Tx x={0} y={-h / 2 + 76} s={st}>{tit}</Tx><path d={`M${-l / 2 + 40} ${-h / 2 + 108} H${l / 2 - 40}`} {...L} stroke={NOIR.cinza} strokeWidth={9} /><Tx x={0} y={24} s={se} cor={ce}>{a}</Tx><Tx x={0} y={24 + se * 1.2} s={se} cor={ce}>{b}</Tx><path d={`M${-l / 2 + 40} ${h / 2 - 50} H${l / 2 - 90}`} {...L} stroke={NOIR.cinza} strokeWidth={9} /></g>;
/** Placa de rua em poste. */
const Pla: React.FC<{ x: number; y: number; txt: string; cor?: string; ris?: number }> = ({ x, y, txt, cor = NOIR.branco, ris = 0 }) => <g transform={`translate(${x} ${y})`}><rect x={-215} y={-66} width={430} height={132} rx={18} {...L} stroke={cor} strokeWidth={14} fill={FUNDO} /><Tx x={0} y={22} s={62}>{txt}</Tx>{ris > 0.02 ? <path d="M-190 40 L190 -40" {...L} stroke={VIVA} strokeWidth={20} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - ris)} /> : null}</g>;
/** Casa em linha (~200 × 220; chão em 0). */
const Csa: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={14 / Math.sqrt(s)}><path d="M-84 0 V-118 H84 V0 Z" fill={FUNDO} /><path d="M-112 -108 L0 -212 L112 -108" /><path d="M-24 0 V-66 H24 V0" /></g>;
/** Prédio público em linha (~320 × 250; chão em 0). */
const Pub: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={14 / Math.sqrt(s)}><path d="M-160 -170 L0 -262 L160 -170 Z" fill={FUNDO} /><path d="M-116 -150 V-40 M-40 -150 V-40 M40 -150 V-40 M116 -150 V-40" /><path d="M-150 -20 H150 M-172 0 H172" /></g>;
/** Envelope em linha (420 × 280) com o CEP. */
const Env: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-210} y={-140} width={420} height={280} rx={20} {...L} stroke={cor} strokeWidth={14} fill={FUNDO} /><path d="M-204 -126 L0 20 L204 -126" {...L} stroke={cor} strokeWidth={12} /><Tx x={0} y={106} s={58} cor={cor}>80010-123</Tx></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const reg = seg("regiao") - 0.05, per = seg("perto") - 0.05, vir = seg("virada") - 0.05, mud = seg("acao") - 0.05, ban = c.a_banco - 0.5, tre = c.a_tres - 1.4, igu = c.a_igual - 1.0, cer = c.a_certidao - 1.9, cor = c.a_corrigir - 1.6, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, reg - 0.2), s2 = w(reg, per - 0.2), s3 = w(per, vir - 0.2), s4 = w(vir, mud - 0.2), s5 = w(mud, ban - 0.2), s6 = w(ban, tre - 0.2), s7 = w(tre, igu - 0.2), s8 = w(igu, cer - 0.2), s9 = w(cer, cor - 0.2), s10 = w(cor, fim - 0.2), s11 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const qual = t > c.t_tres - 0.3 ? 2 : t > c.t_nove - 0.3 ? 1 : 0;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_numero, s: 1.0, e: ease.inOut }, { t: c.h_brasil, s: 1.02, e: ease.inOut }, { t: c.t_oito, s: 1.0, e: ease.inOut }, { t: c.t_nove, s: 1.02, e: ease.inOut }, { t: c.t_tres, s: 1.0, e: ease.inOut }, { t: c.p_cidade, s: 1.02, e: ease.inOut }, { t: c.p_rua, s: 1.0, e: ease.inOut }, { t: c.v_matricula, s: 1.02, e: ease.inOut }, { t: c.a_mudou, s: 1.0, e: ease.inOut }, { t: c.a_cartorio, s: 1.02, e: ease.inOut }, { t: c.a_banco, s: 1.0, e: ease.inOut }, { t: c.a_trava, s: 1.02, e: ease.inOut }, { t: c.a_tres, s: 1.0, e: ease.inOut }, { t: c.a_iptu, s: 1.02, e: ease.inOut }, { t: c.a_luz, s: 1.0, e: ease.inOut }, { t: c.a_igual, s: 1.02, e: ease.inOut }, { t: c.a_certidao, s: 1.0, e: ease.inOut }, { t: c.a_corrigir, s: 1.02, e: ease.inOut }, { t: c.d_cep, s: 1.0, e: ease.inOut }, { t: c.d_papel, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o primeiro número */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><Cep y={620} on={(i) => (i === 0 ? li(c.h_numero) : 0)} /><Mbr x={540} y={965} s={0.8} cor={li(c.h_brasil) > 0.5 ? A.hex : NOIR.branco} /></g> : null}
          {/* 2 · 8, 9 e 3 */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Tx x={205} y={920} s={330} cor={A.hex}>{["8", "9", "3"][qual]}</Tx><Mbr x={680} y={845} s={1.0} r={li(c.t_oito) > 0.5 ? qual : -1} /><Tx x={540} y={1236} s={62} o={li(c.t_oito + 0.4)}>{["Paraná e Santa Catarina", "Rio Grande do Sul", "Minas Gerais"][qual]}</Tx></g> : null}
          {/* 3 · do país até a rua */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Cep y={620} on={(i) => (i < 5 ? li(c.p_perto - 0.6 + i * 0.35) : li(c.p_rua - 1.6 + (i - 5) * 0.25))} /><g opacity={0.4 + 0.6 * li(c.p_perto - 0.6)}><Mbr x={200} y={940} s={0.42} r={0} /><Tx x={200} y={1160} s={52}>região</Tx></g><path d="M330 940 H385 M365 918 L387 940 L365 962" {...L} stroke={NOIR.cinza} strokeWidth={12} /><g opacity={0.4 + 0.6 * li(c.p_cidade)}><g {...L} stroke={NOIR.branco} strokeWidth={13}><path d="M440 1050 V900 H510 V1050 M510 1050 V830 H590 V1050 M590 1050 V930 H650 V1050 M425 1050 H665" fill="none" /><path d="M466 940 H484 M466 990 H484 M540 880 H560 M540 930 H560 M540 980 H560 M612 970 H628" /></g><Tx x={545} y={1160} s={52}>cidade</Tx></g><path d="M695 940 H750 M730 918 L752 940 L730 962" {...L} stroke={NOIR.cinza} strokeWidth={12} /><g opacity={0.4 + 0.6 * li(c.p_rua - 0.2)}><Csa x={885} y={1045} s={0.95} cor={li(c.p_rua - 0.2) > 0.5 ? A.hex : NOIR.branco} /><Tx x={885} y={1160} s={52} cor={li(c.p_rua - 0.2) > 0.5 ? A.hex : NOIR.branco}>rua</Tx></g></g> : null}
          {/* 4 · a matrícula */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><Pap x={540} y={850} l={560} h={560} tit="matrícula" a="Rua das" b="Flores, 20" st={78} se={78} cor={li(c.v_matricula) > 0.5 ? VIVA : NOIR.branco} /><g transform="translate(870 620)"><circle r={86} {...L} stroke={VIVA} strokeWidth={14} fill={FUNDO} /><path d={`M0 0 V-52 M0 0 L${40 * Math.cos(-t * 1.2)} ${40 * Math.sin(-t * 1.2)}`} {...L} stroke={NOIR.branco} strokeWidth={12} /></g></g> : null}
          {/* 5 · a rua mudou */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><g><path d="M300 700 V1180" {...L} stroke={NOIR.cinza} strokeWidth={16} /><Pla x={300} y={650} txt="das Flores" ris={li(c.a_mudou)} /><g opacity={li(c.a_mudou + 0.4)}><Pla x={300} y={830} txt="Rua Nova" cor={A.hex} /></g></g><g opacity={0.35 + 0.65 * li(c.a_cartorio)}><Pap x={765} y={870} l={390} h={480} tit="matrícula" a="Rua das" b="Flores" st={62} se={66} ce={VIVA} cor={li(c.a_cartorio) > 0.5 ? VIVA : NOIR.branco} /></g><path d="M140 1184 H470" {...L} stroke={NOIR.cinza} strokeWidth={10} /></g> : null}
          {/* 6 · o banco compara */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><Pap x={255} y={880} l={330} h={440} tit="matrícula" a="Rua das" b="Flores" ce={VIVA} st={56} se={60} /><Pap x={825} y={880} l={330} h={440} tit="IPTU" a="Rua" b="Nova" st={56} se={60} /><g opacity={li(c.a_banco + 0.5)}><path d="M488 850 H592 M488 910 H592 M578 806 L502 954" {...L} stroke={VIVA} strokeWidth={18} /></g><Pub x={540} y={690} s={0.62} /><g opacity={li(c.a_trava)} transform="translate(540 1130) rotate(-4)"><rect x={-300} y={-62} width={600} height={124} rx={20} {...L} stroke={VIVA} strokeWidth={15} fill={FUNDO} /><Tx x={0} y={26} s={72} cor={VIVA}>CRÉDITO TRAVA</Tx></g></g> : null}
          {/* 7 · três papéis */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} />{([["matrícula", c.a_iptu - 1.4], ["IPTU", c.a_iptu], ["conta de luz", c.a_luz]] as [string, number][]).map(([k, q], i) => <g key={k} opacity={0.35 + 0.65 * li(q)}><Pap x={215 + i * 325} y={860} l={292} h={420} tit={k} a="Rua" b="______" st={i === 2 ? 40 : 50} se={58} cor={li(q) > 0.5 ? A.hex : NOIR.cinza} /><circle cx={215 + i * 325} cy={1140} r={42} {...L} stroke={li(q) > 0.5 ? A.hex : NOIR.cinza} strokeWidth={12} fill={FUNDO} /><Tx x={215 + i * 325} y={1159} s={54}>{String(i + 1)}</Tx></g>)}</g> : null}
          {/* 8 · é igual? */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} />{([["matrícula", "das Flores, 20"], ["IPTU", "Rua Nova, 20"], ["luz", "Rua Nova, 20"]] as [string, string][]).map(([a, b], i) => { const ruim = i === 0 && li(c.a_igual) > 0.5; return <g key={a} transform={`translate(540 ${650 + i * 200})`}><rect x={-450} y={-80} width={900} height={160} rx={24} {...L} stroke={ruim ? VIVA : i ? A.hex : NOIR.branco} strokeWidth={13} fill={FUNDO} /><Tx x={-275} y={19} s={54}>{a}</Tx><path d="M-100 -44 V44" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Tx x={165} y={20} s={62} cor={ruim ? VIVA : NOIR.branco}>{b}</Tx></g>; })}</g> : null}
          {/* 9 · certidão */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Pub x={250} y={1010} s={1.15} /><Tx x={250} y={1110} s={56}>prefeitura</Tx><path d="M470 860 H560 M530 826 L564 860 L530 894" {...L} stroke={NOIR.cinza} strokeWidth={15} /><g opacity={0.35 + 0.65 * li(c.a_certidao)}><Pap x={775} y={860} l={370} h={480} tit="certidão" a="das Flores" b="→ Nova" st={62} se={60} cor={A.hex} ce={A.hex} /></g></g> : null}
          {/* 10 · matrícula corrigida */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Pap x={540} y={850} l={560} h={560} tit="matrícula" a={li(c.a_corrigir) > 0.5 ? "Rua" : "Rua das"} b={li(c.a_corrigir) > 0.5 ? "Nova, 20" : "Flores, 20"} st={78} se={78} cor={li(c.a_corrigir) > 0.5 ? A.hex : NOIR.branco} ce={li(c.a_corrigir) > 0.5 ? A.hex : NOIR.branco} /><g opacity={li(c.a_corrigir + 0.4)}><circle cx={800} cy={1080} r={80} {...L} stroke={A.hex} strokeWidth={15} fill={FUNDO} /><path d="M764 1082 L790 1108 L840 1050" {...L} stroke={A.hex} strokeWidth={19} /></g></g> : null}
          {/* 11 · CEP e papel */}
          {s11 > 0.01 ? <g opacity={s11}><Halo x={540} y={860} r={480} p={0.65} cor={A.hex} /><Env x={285} y={840} s={0.92} cor={li(c.d_cep) > 0.5 ? A.hex : NOIR.branco} /><g opacity={0.4 + 0.6 * li(c.d_papel - 0.9)}><Pap x={800} y={840} l={340} h={450} tit="matrícula" a="Rua" b="Nova, 20" st={58} se={62} cor={li(c.d_papel - 0.9) > 0.5 ? A.hex : NOIR.branco} /></g><Tx x={285} y={1140} s={60}>carteiro</Tx><Tx x={800} y={1140} s={60}>cartório</Tx></g> : null}
        </svg>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s4 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={170} y={1180} s={0.95} pose="apontando" tom="verde" /></svg></div>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={reg - 0.2} linhas={[{ texto: "O PRIMEIRO", size: 92 }, { texto: "NÚMERO DO CEP", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={reg + 0.25} ate={per - 0.2} linhas={[{ texto: "DIZ EM QUE", size: 92 }, { texto: "PARTE DO BRASIL", cor: "verde", size: 82 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={per + 0.25} ate={vir - 0.2} linhas={[{ texto: "OS OUTROS", size: 94 }, { texto: "CHEGAM PERTO", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={mud - 0.2} linhas={[{ texto: "UM PAPEL", size: 98 }, { texto: "PAROU NO TEMPO", cor: "verde", size: 80 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={mud + 0.25} ate={ban - 0.2} linhas={[{ texto: "A RUA MUDOU", size: 88 }, { texto: "DE NOME", cor: "verde", size: 106 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ban + 0.25} ate={tre - 0.2} linhas={[{ texto: "O BANCO", size: 98 }, { texto: "COMPARA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tre + 0.25} ate={igu - 0.2} linhas={[{ texto: "TRÊS PAPÉIS", size: 90 }, { texto: "LADO A LADO", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={igu + 0.25} ate={cer - 0.2} linhas={[{ texto: "O ENDEREÇO", size: 90 }, { texto: "É IGUAL?", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cer + 0.25} ate={cor - 0.2} linhas={[{ texto: "PEÇA A", size: 98 }, { texto: "CERTIDÃO", cor: "verde", size: 106 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cor + 0.25} ate={fim - 0.2} linhas={[{ texto: "E CORRIJA", size: 96 }, { texto: "NO CARTÓRIO", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "UM ACHA PELO CEP", size: 72 }, { texto: "O OUTRO, PELO PAPEL", cor: "verde", size: 64 }]} top={250} respiro={20} />
    </div>
  );
};
