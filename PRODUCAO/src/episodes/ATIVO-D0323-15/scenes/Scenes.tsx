import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0323-15 — "O vidro que vira pedrinha" (grade 23/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Porta do carro com o vidro que vira pedrinha → calor e jato de ar → parte de fora apertada → pedacinhos → vidro comum em pontas → box antigo → cantinho aceso → marca gravada → box, varanda e sala → vidro sem marca e vidraceiro → metal, roldana e canto lascado → doze meses → criança no box → brilho apagado e pedrinhas acesas.
 * Desenho ilustrativo. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Pedrinhas de vidro numa área w × h (centro em 0): `p` 0–1 caem e formam um monte no chão `ch`. */
export const Ped: React.FC<{ x: number; y: number; w: number; h: number; p: number; ch: number; k: string; n?: number; dentro?: (a: number, b: number) => boolean }> = ({ x, y, w, h, p, ch, k, n = 11, dentro }) => { const q = w / n, m = Math.round(h / q); return <g transform={`translate(${x} ${y})`}>{Array.from({ length: n * m }, (_, i) => { const a = i % n, b = Math.floor(i / n), ax = (a + 0.5) * q - w / 2, by = (b + 0.5) * q - h / 2; if (dentro && !dentro(ax, by)) return null; const d = ((i * 37) % 23) / 23, z = Math.max(0, Math.min(1, p * 1.7 - d * 0.7)), u = ((i * 61) % 97) / 97 - 0.5, fx = u * w * 1.25, fy = ch - 14 - (1 - Math.abs(u) * 1.7) * 90 * (((i * 29) % 13) / 13), e = z * z, r = q * 0.4; return <path key={i} d={`M${-r} ${-r * 0.7} L${-r * 0.1} ${-r} L${r} ${-r * 0.4} L${r * 0.7} ${r} L${-r * 0.7} ${r * 0.8} Z`} transform={`translate(${ax + (fx - ax) * z} ${by + (fy - by) * e}) rotate(${z * 220 * (u + 0.2)})`} fill={FUNDO} stroke={k} strokeWidth={6} strokeLinejoin="round" />; })}</g>; };
/** Porta de carro (centro em 0, ~620 × 660): `k` cor da janela. */
export const Prt: React.FC<{ x: number; y: number; s?: number; k: string; children?: React.ReactNode }> = ({ x, y, s = 1, k, children }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L}><path d="M-300 300 V-30 L-186 -310 H232 Q296 -310 296 -246 V300 Q296 326 270 326 H-274 Q-300 326 -300 300 Z" strokeWidth={15} fill={FUNDO} /><path d="M-238 -40 L-146 -256 H222 Q240 -256 240 -238 V-40 Z" strokeWidth={11} stroke={k} /><path d="M-300 20 H296 M120 84 H226" strokeWidth={13} />{children}</g>;
/** Placa de vidro vista de lado (centro em 0, 640 × 60). */
const Plc: React.FC<{ y: number; k: string; k2: string }> = ({ y, k, k2 }) => <g transform={`translate(540 ${y})`} {...L}><rect x={-330} y={-52} width={660} height={104} rx={10} strokeWidth={15} stroke={k} fill={FUNDO} /><path d="M-300 0 H300" strokeWidth={10} stroke={k2} strokeDasharray="26 22" /></g>;
/** Vidro quebrado em pontas (centro em 0, ~420 × 420). */
const Pta: React.FC<{ x: number; y: number; k: string; p: number }> = ({ x, y, k, p }) => <g transform={`translate(${x} ${y})`} {...L} stroke={k} strokeWidth={13}>{([["M-210 -210 L-30 -210 L-70 40 Z", -1, -0.6], ["M-10 -210 L210 -210 L60 -20 Z", 0.8, -0.8], ["M-210 -190 L-84 70 L-210 210 Z", -1, 0.3], ["M210 -190 L70 0 L210 120 Z", 1, 0.1], ["M-60 70 L56 10 L30 210 L-190 210 Z", -0.3, 1], ["M74 20 L210 144 L210 210 L50 210 Z", 0.8, 0.9]] as [string, number, number][]).map(([d, a, b]) => <path key={d} d={d} fill={FUNDO} transform={`translate(${a * 46 * p} ${b * 46 * p})`} />)}</g>;
/** Box de banheiro (base em 0, 420 × 560): `m` 0–1 acende o canto; `k` cor do vidro. */
export const Box: React.FC<{ x: number; y: number; s?: number; m?: number; k?: string; br?: number }> = ({ x, y, s = 1, m = 0, k = NOIR.branco, br = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L}><path d="M-230 0 V-560 H230 V0 Z" strokeWidth={15} stroke={k} fill={FUNDO} /><path d="M0 -540 V-16 M-34 -290 V-210" strokeWidth={13} stroke={k} /><path d="M-240 -560 H240" strokeWidth={24} stroke={k} /><path d="M150 -500 V-440 M104 -420 Q150 -462 196 -420 Z" strokeWidth={11} stroke={NOIR.cinza} />{[0, 1, 2].map((q) => <path key={q} d={`M${118 + q * 32} -392 V-330`} strokeWidth={9} stroke={NOIR.cinza} strokeDasharray="14 14" />)}{br > 0.02 ? <path d="M-190 -430 L-90 -520 M-190 -350 L-60 -470" strokeWidth={12} opacity={br} /> : null}{m > 0.02 ? <g opacity={m} stroke={A.hex}><rect x={-204} y={-62} width={76} height={38} rx={10} strokeWidth={9} fill={FUNDO} /><circle cx={-166} cy={-43} r={76} strokeWidth={13} /></g> : null}</g>;
/** Porta de correr da varanda com guarda-corpo (base em 0, ~280 × 380). */
const Var: React.FC<{ k: string }> = ({ k }) => <g {...L} stroke={k} strokeWidth={13}><path d="M-135 0 V-370 H135 V0 Z M0 -370 V0" fill={FUNDO} /><path d="M-100 -130 H100 M-66 -130 V0 M-22 -130 V0 M22 -130 V0 M66 -130 V0" strokeWidth={9} stroke={NOIR.cinza} /><path d="M-26 -210 V-160" /></g>;
/** Divisória de vidro com mesa atrás (base em 0, ~280 × 380). */
const Dvs: React.FC<{ k: string }> = ({ k }) => <g {...L} stroke={k} strokeWidth={13}><path d="M-94 -120 H94 M-70 -120 V0 M70 -120 V0 M0 -120 V-168 M-34 -168 H34 L20 -222 H-20 Z" strokeWidth={10} stroke={NOIR.cinza} /><path d="M-135 0 V-370 H135 V0 Z M-45 -370 V0 M45 -370 V0" /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const tem = seg("tempera") - 0.05, ape = c.t_apertada - 1.5, com = seg("comum") - 0.05, bxo = c.p_box - 0.8, vir = seg("virada") - 0.05, mar = seg("acao") - 0.05, tre = c.a_box - 1.9, sem = c.a_perigoso - 1.6, vol = c.a_roldana - 3.0, rev = c.a_revisao - 1.75, cri = c.a_crianca - 1.25, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, tem - 0.2), s2 = w(tem, ape - 0.2), s3 = w(ape, com - 0.2), s4 = w(com, bxo - 0.2), s5 = w(bxo, vir - 0.2), s6 = w(vir, mar - 0.2), s7 = w(mar, tre - 0.2), s8 = w(tre, sem - 0.2), s9 = w(sem, vol - 0.2), s10 = w(vol, rev - 0.2), s11 = w(rev, cri - 0.2), s12 = w(cri, fim - 0.2), s13 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const cai = prog(t, c.h_facas - 1.6, 0.9, ease.linear), fri = li(c.t_esquentado + 1.1), des = prog(t, c.t_pedacinhos - 0.7, 0.8, ease.linear);
  const janela = (a: number, b: number) => a > -206 + ((-b + 74) * 92) / 216;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_carro, s: 1.0, e: ease.inOut }, { t: c.h_facas, s: 1.02, e: ease.inOut }, { t: c.t_esquentado, s: 1.0, e: ease.inOut }, { t: c.t_apertada, s: 1.02, e: ease.inOut }, { t: c.t_pedacinhos, s: 1.0, e: ease.inOut }, { t: c.p_pontas, s: 1.02, e: ease.inOut }, { t: c.p_box, s: 1.0, e: ease.inOut }, { t: c.v_limpo, s: 1.02, e: ease.inOut }, { t: c.v_cantinho, s: 1.0, e: ease.inOut }, { t: c.a_marca, s: 1.02, e: ease.inOut }, { t: c.a_box, s: 1.0, e: ease.inOut }, { t: c.a_varanda, s: 1.02, e: ease.inOut }, { t: c.a_sala, s: 1.0, e: ease.inOut }, { t: c.a_perigoso, s: 1.02, e: ease.inOut }, { t: c.a_roldana, s: 1.0, e: ease.inOut }, { t: c.a_lascado, s: 1.02, e: ease.inOut }, { t: c.a_revisao, s: 1.0, e: ease.inOut }, { t: c.a_crianca, s: 1.02, e: ease.inOut }, { t: c.d_brilha, s: 1.0, e: ease.inOut }, { t: c.d_direito, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a porta do carro */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={840} r={480} p={0.55} cor={A.hex} /><Prt x={540} y={850} k={ac(c.h_carro)}><Ped x={8} y={-150} w={440} h={200} p={cai} ch={500} k={cai > 0.02 ? A.hex : NOIR.cinza} n={12} dentro={janela} /></Prt></g> : null}
          {/* 2 · esquenta e esfria de repente */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={480} p={0.5} cor={fri > 0.5 ? A.hex : VIVA} /><Plc y={860} k={fri > 0.5 ? A.hex : vv(c.t_esquentado)} k2={NOIR.cinza} />{[-240, -120, 0, 120, 240].map((q, i) => <g key={q}><path d={`M${540 + q} 1080 q ${20 * Math.sin(t * 4 + i)} -30 0 -62 q ${-20 * Math.sin(t * 4 + i)} -30 0 -62`} {...L} stroke={VIVA} strokeWidth={15} opacity={(0.25 + 0.75 * li(c.t_esquentado)) * (1 - 0.85 * fri)} /><path d={`M${540 + q} ${620 + 12 * Math.sin(t * 9 + i)} v110 m-26 -30 l26 30 l26 -30`} {...L} stroke={A.hex} strokeWidth={15} opacity={0.12 + 0.88 * fri} /></g>)}<Tx x={540} y={1170} s={60} cor={fri > 0.5 ? A.hex : vv(c.t_esquentado)}>{fri > 0.5 ? "e o ar frio" : "o forno"}</Tx></g> : null}
          {/* 3 · apertado por fora, desfaz em pedacinhos */}
          {s3 > 0.01 ? <g opacity={s3} transform="translate(0 42)"><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} />{des < 0.02 ? <rect x={330} y={640} width={420} height={420} rx={10} {...L} stroke={ac(c.t_apertada)} strokeWidth={17} fill={FUNDO} /> : null}<g opacity={des < 0.02 ? 0.25 : 1}><Ped x={540} y={850} w={400} h={400} p={des} ch={300} k={des < 0.02 ? NOIR.cinza : A.hex} n={11} /></g>{([[210, 850, 0], [870, 850, 180], [540, 570, 90], [540, 1130, 270]] as [number, number, number][]).map(([a, b, r]) => <path key={r} transform={`translate(${a} ${b}) rotate(${r})`} d="M-70 0 H60 m-34 -34 l34 34 l-34 34" {...L} stroke={A.hex} strokeWidth={17} opacity={(0.2 + 0.8 * li(c.t_apertada)) * (1 - des)} />)}</g> : null}
          {/* 4 · o comum quebra em pontas */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.5} cor={VIVA} /><Pta x={540} y={860} k={vv(c.p_pontas)} p={prog(t, c.p_pontas - 0.35, 0.35, ease.out)} /></g> : null}
          {/* 5 · no box da casa antiga */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.5} cor={VIVA} /><Box x={540} y={1130} k={vv(c.p_box)} /><Tx x={885} y={880} s={150} cor={VIVA} o={li(c.p_box + 0.4)}>?</Tx></g> : null}
          {/* 6 · o cantinho */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><Box x={560} y={1130} br={li(c.v_limpo) * (1 - 0.7 * li(c.v_cantinho))} m={li(c.v_cantinho)} /></g> : null}
          {/* 7 · a marca gravada */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><path d="M190 560 V1060 Q190 1100 230 1100 H930" {...L} strokeWidth={19} /><path d="M260 560 V1000 Q260 1030 290 1030 H930" {...L} stroke={NOIR.linha} strokeWidth={9} /><g transform="translate(590 850)" opacity={0.3 + 0.7 * li(c.a_marca)}><ellipse rx={270} ry={128} {...L} stroke={ac(c.a_marca)} strokeWidth={14} fill={FUNDO} /><Tx x={0} y={-10} s={62} cor={ac(c.a_marca)}>temperado</Tx><Tx x={0} y={62} s={46} cor={NOIR.cinza}>fabricante</Tx></g></g> : null}
          {/* 8 · três lugares */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} />{([["box", c.a_box], ["varanda", c.a_varanda], ["sala", c.a_sala]] as [string, number][]).map(([a, k], i) => <g key={a} opacity={0.4 + 0.6 * li(k)} transform={`translate(${212 + i * 328} 0)`}><g transform="translate(0 1040)">{i === 0 ? <Box x={0} y={0} s={0.64} k={ac(k)} /> : i === 1 ? <Var k={ac(k)} /> : <Dvs k={ac(k)} />}</g><Tx x={0} y={1140} s={58} cor={ac(k)}>{a}</Tx></g>)}</g> : null}
          {/* 9 · não achou */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><rect x={190} y={600} width={400} height={500} rx={10} {...L} strokeWidth={16} fill={FUNDO} /><path d="M236 760 L330 650 M236 850 L400 660" {...L} stroke={NOIR.linha} strokeWidth={12} /><ellipse cx={320} cy={1030} rx={96} ry={42} {...L} stroke={NOIR.cinza} strokeWidth={11} strokeDasharray="20 18" /><Tx x={450} y={950} s={150} cor={NOIR.branco}>?</Tx></g> : null}
          {/* 10 · em volta do vidro */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={540} y={860} r={480} p={0.5} cor={VIVA} />{([["metal encostado", c.a_roldana - 1.6], ["roldana solta", c.a_roldana], ["canto lascado", c.a_lascado]] as [string, number][]).map(([a, k], i) => { const z = vv(k); return <g key={a} transform={`translate(0 ${650 + i * 206})`} opacity={0.4 + 0.6 * li(k)}><g transform="translate(220 0)" {...L} stroke={z} strokeWidth={14}>{i === 0 ? <><path d="M-20 -80 V80 M20 -80 V80" stroke={NOIR.branco} /><path d="M24 -50 H92 V50 H24 Z" fill={FUNDO} /></> : i === 1 ? <><path d="M-100 -72 H100" stroke={NOIR.branco} strokeWidth={18} /><circle cx={0} cy={2} r={46} fill={FUNDO} /><circle cx={0} cy={2} r={9} /><path d="M-60 72 H60" stroke={NOIR.branco} /></> : <><path d="M-80 -80 V80 H34 L48 52 L76 44 L84 14 V-80" stroke={NOIR.branco} /><path d="M34 80 L48 52 L76 44 L84 14" strokeWidth={18} /></>}</g><Tx x={390} y={22} s={64} cor={z} anchor="start">{a}</Tx></g>; })}</g> : null}
          {/* 11 · uma por ano */}
          {s11 > 0.01 ? <g opacity={s11}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} />{Array.from({ length: 12 }, (_, i) => { const g = (i / 12) * Math.PI * 2 - Math.PI / 2, z = t > rev + 0.35 + i * 0.13; return <circle key={i} cx={540 + 260 * Math.cos(g)} cy={860 + 260 * Math.sin(g)} r={36} {...L} stroke={z ? A.hex : NOIR.cinza} strokeWidth={12} fill={FUNDO} />; })}<Tx x={540} y={850} s={78} cor={ac(c.a_revisao)}>revisão</Tx><Tx x={540} y={930} s={54} cor={NOIR.branco} o={0.35 + 0.65 * li(c.a_revisao + 1.4)}>1 por ano</Tx></g> : null}
          {/* 12 · criança */}
          {s12 > 0.01 ? <g opacity={s12}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><Box x={360} y={1130} s={0.95} m={li(c.a_crianca + 0.8)} /></g> : null}
          {/* 13 · brilha × quebra direito */}
          {s13 > 0.01 ? <g opacity={s13}><Halo x={540} y={850} r={480} p={0.55} cor={A.hex} /><g opacity={1 - 0.55 * li(c.d_direito - 0.7)}><rect x={150} y={620} width={320} height={420} rx={10} {...L} stroke={li(c.d_brilha) > 0.5 ? NOIR.branco : NOIR.cinza} strokeWidth={15} fill={FUNDO} /><path d="M200 780 L300 670 M200 870 L370 680" {...L} strokeWidth={12} opacity={0.35 + 0.65 * li(c.d_brilha)} /><path d="M430 560 v60 m-30 -30 h60" {...L} strokeWidth={11} opacity={li(c.d_brilha)} /><Tx x={310} y={1140} s={60} cor={NOIR.branco}>brilha</Tx></g><g opacity={0.4 + 0.6 * li(c.d_direito - 0.7)}><Ped x={770} y={830} w={320} h={400} p={prog(t, c.d_direito - 0.9, 0.8, ease.linear)} ch={212} k={ac(c.d_direito - 0.7)} n={9} /><Tx x={770} y={1140} s={60} cor={ac(c.d_direito - 0.7)}>quebra direito</Tx></g></g> : null}
        </svg>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s9 * (0.35 + 0.65 * li(c.a_perigoso + 1.4)) }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={800} y={1110} s={1.75} pose="apontando" flip tom={li(c.a_perigoso + 1.4) > 0.5 ? "verde" : "luz"} /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s12 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={790} y={1130} s={1.05} pose={li(c.a_crianca) > 0.5 ? "bracosAbertos" : "pe"} tom="verde" /></svg></div>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={tem - 0.2} linhas={[{ texto: "POR QUE VIRA", size: 88 }, { texto: "PEDRINHA?", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tem + 0.25} ate={ape - 0.2} linhas={[{ texto: "ESQUENTA", size: 100 }, { texto: "E ESFRIA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ape + 0.25} ate={com - 0.2} linhas={[{ texto: "APERTADO", size: 100 }, { texto: "POR FORA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={com + 0.25} ate={bxo - 0.2} linhas={[{ texto: "O COMUM", size: 104 }, { texto: "FAZ PONTAS", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={bxo + 0.25} ate={vir - 0.2} linhas={[{ texto: "E NO BOX", size: 104 }, { texto: "DA CASA?", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={mar - 0.2} linhas={[{ texto: "NINGUÉM LÊ", size: 94 }, { texto: "O CANTINHO", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={mar + 0.25} ate={tre - 0.2} linhas={[{ texto: "PROCURE", size: 104 }, { texto: "A MARCA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tre + 0.25} ate={sem - 0.2} linhas={[{ texto: "EM TRÊS", size: 104 }, { texto: "LUGARES", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sem + 0.25} ate={vol - 0.2} linhas={[{ texto: "NÃO ACHOU?", size: 94 }, { texto: "VIDRACEIRO", cor: "verde", size: 94 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vol + 0.25} ate={rev - 0.2} linhas={[{ texto: "ACHOU? OLHE", size: 88 }, { texto: "EM VOLTA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={rev + 0.25} ate={cri - 0.2} linhas={[{ texto: "E A ÚLTIMA", size: 94 }, { texto: "REVISÃO?", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cri + 0.25} ate={fim - 0.2} linhas={[{ texto: "TEM CRIANÇA?", size: 84 }, { texto: "COMECE AQUI", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "VIDRO BOM", size: 98 }, { texto: "É ESTE", cor: "verde", size: 104 }]} top={250} respiro={20} />
    </div>
  );
};
