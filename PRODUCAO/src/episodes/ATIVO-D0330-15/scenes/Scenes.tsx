import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0330-15 — "O lençol branco do hotel" (grade 30/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Cama e lençol → colcha que esconde a mancha → hotel inteiro de branco → mancha à vista → quarto que parece novo → não limpa, deixa conferir → cliente duvida → armário embaixo da pia → canto do teto → janela da chuva → quadro de luz → véspera → mancha e resposta do dono → foto do canto → confiança × lugar.
 * Desenho ilustrativo, sem marca de hotel. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Cama de frente (base em 0, ~560 × 400): `f` pano, `k` linha, `p` estampa, `m` mancha (0–1). */
export const Cma: React.FC<{ x: number; y: number; s?: number; k?: string; f?: string; p?: string; m?: number }> = ({ x, y, s = 1, k = NOIR.branco, f = FUNDO, p, m = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M-250 -60 V-390 H250 V-60" fill={FUNDO} /><rect x={-210} y={-300} width={190} height={100} rx={34} fill={FUNDO} /><rect x={20} y={-300} width={190} height={100} rx={34} fill={FUNDO} /><path d="M-244 -210 H244 L286 -40 H-286 Z" fill={f} />{p ? <g fill={p} stroke="none">{[[-170, -160], [-60, -160], [60, -160], [170, -160], [-215, -95], [-105, -95], [0, -95], [110, -95], [215, -95]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={20} />)}</g> : null}{m > 0 ? <path d="M40 -150 q50 -30 92 4 q34 40 -14 62 q-40 26 -80 4 q-44 -34 2 -70 Z" fill={VIVA} stroke="none" opacity={m} /> : null}<path d="M-262 -40 V0 M262 -40 V0" /></g>;
/** Olho (centro em 0, ~260 × 150). */
const Olh: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M-130 0 Q0 -140 130 0 Q0 140 -130 0 Z" fill={FUNDO} /><circle r={42} fill={k} stroke="none" /></g>;
/** Balão de fala com rabicho embaixo (canto em 0). */
const Bla: React.FC<{ x: number; y: number; w: number; h: number; k: string; r?: number }> = ({ x, y, w, h, k, r = 90 }) => <g transform={`translate(${x} ${y})`} {...L} stroke={k} strokeWidth={14}><rect width={w} height={h} rx={34} fill={FUNDO} /><path d={`M${r} ${h} L${r - 30} ${h + 50} L${r + 62} ${h}`} fill={FUNDO} /></g>;
/** Pia com armário (base em 0, 520 × 520): `a` abertura da porta (0–1). */
const Pia: React.FC<{ x: number; y: number; a: number; k: string }> = ({ x, y, a, k }) => <g transform={`translate(${x} ${y})`} {...L} strokeWidth={15}><path d="M-60 -400 V-490 Q-60 -540 -10 -540 Q40 -540 40 -500" /><rect x={-270} y={-400} width={540} height={50} rx={10} fill={FUNDO} /><rect x={-240} y={-350} width={480} height={350} fill={FUNDO} /><path d="M0 -350 V-250 Q0 -220 40 -220 H70 Q100 -220 100 -190 V-120" stroke={k} strokeWidth={18} opacity={a} /><path d="M-190 -34 H190" stroke={k} strokeWidth={12} strokeDasharray="26 20" opacity={a} /><g transform={`translate(-240 0) scale(${1 - 0.72 * a} 1)`}><rect y={-350} width={240} height={350} fill={FUNDO} /><path d="M200 -200 V-150" /></g><g transform={`translate(240 0) scale(${-(1 - 0.72 * a)} 1)`}><rect y={-350} width={240} height={350} fill={FUNDO} /><path d="M200 -200 V-150" /></g></g>;
/** Quadro de luz aberto (canto em 0, 420 × 480): `n` disjuntores acesos. */
const Qdl: React.FC<{ x: number; y: number; n: number }> = ({ x, y, n }) => <g transform={`translate(${x} ${y})`} {...L} strokeWidth={15}><path d="M0 0 L-150 -40 V520 L0 480" fill={FUNDO} /><rect width={420} height={480} rx={14} fill={FUNDO} />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${64 + (i % 3) * 112} ${60 + Math.floor(i / 3) * 200})`}><rect width={68} height={150} rx={10} stroke={n > i ? A.hex : NOIR.cinza} strokeWidth={12} /><path d={n > i ? "M34 34 V70" : "M34 80 V116"} stroke={n > i ? A.hex : NOIR.cinza} strokeWidth={18} /></g>)}</g>;
/** Certo ou xis pequeno (centro em 0). */
const Sin: React.FC<{ x: number; y: number; ok: boolean; o?: number; s?: number }> = ({ x, y, ok, o = 1, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={ok ? A.hex : VIVA} strokeWidth={15} opacity={o}><circle r={42} fill={FUNDO} /><path d={ok ? "M-18 2 l13 14 l24 -30" : "M-15 -15 L15 15 M15 -15 L-15 15"} /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const col = seg("colorida") - 0.05, red = c.t_rede - 1.5, bra = seg("branco") - 0.05, nov = c.p_novo - 1.9, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, lug = c.a_lugar - 1.0, tet = c.a_teto - 2.0, cor = c.a_cortina - 0.25, qua = c.a_quadro - 0.95, ves = c.a_vespera - 2.3, man = c.a_mancha - 0.35, anu = c.a_anuncio - 0.95, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, col - 0.2), s2 = w(col, red - 0.2), s3 = w(red, bra - 0.2), s4 = w(bra, nov - 0.2), s5 = w(nov, vir - 0.2), s6 = w(vir, aca - 0.2), s7 = w(aca, lug - 0.2), s8 = w(lug, tet - 0.2), s9 = w(tet, cor - 0.15), s10 = w(cor, qua - 0.2), s11 = w(qua, ves - 0.2), s12 = w(ves, man - 0.15), s13 = w(man, anu - 0.2), s14 = w(anu, fim - 0.2), s15 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={860} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_lencol, s: 1.0, e: ease.inOut }, { t: c.h_branco, s: 1.02, e: ease.inOut }, { t: c.t_colorida, s: 1.0, e: ease.inOut }, { t: c.t_sumia, s: 1.02, e: ease.inOut }, { t: c.t_rede, s: 1.0, e: ease.inOut }, { t: c.p_aparece, s: 1.02, e: ease.inOut }, { t: c.p_veria, s: 1.0, e: ease.inOut }, { t: c.p_novo, s: 1.02, e: ease.inOut }, { t: c.v_limpa, s: 1.0, e: ease.inOut }, { t: c.v_conferir, s: 1.02, e: ease.inOut }, { t: c.a_ordem, s: 1.0, e: ease.inOut }, { t: c.a_lugar, s: 1.02, e: ease.inOut }, { t: c.a_armario, s: 1.0, e: ease.inOut }, { t: c.a_teto, s: 1.02, e: ease.inOut }, { t: c.a_cortina, s: 1.0, e: ease.inOut }, { t: c.a_quadro, s: 1.02, e: ease.inOut }, { t: c.a_vespera, s: 1.0, e: ease.inOut }, { t: c.a_mancha, s: 1.02, e: ease.inOut }, { t: c.a_anuncio, s: 1.0, e: ease.inOut }, { t: c.d_confianca, s: 1.02, e: ease.inOut }, { t: c.d_problema, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · cama e lençol */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Cma x={540} y={1110} s={1.3} k={ac(c.h_lencol)} f={li(c.h_branco) > 0.5 ? NOIR.branco : FUNDO} /></g> : null}
          {/* 2 · a colcha esconde */}
          {s2 > 0.01 ? <g opacity={s2}><H v /><Cma x={540} y={1060} s={1.2} f={li(c.t_colorida) > 0.5 ? "#59606E" : FUNDO} p={li(c.t_colorida) > 0.5 ? VIVA : undefined} m={0.95 * li(c.t_colorida + 0.7) * (1 - prog(t, c.t_sumia - 0.4, 0.5))} /><Tx x={540} y={1170} s={62} cor={VIVA} o={li(c.t_sumia)}>cadê a mancha?</Tx></g> : null}
          {/* 3 · o hotel inteiro */}
          {s3 > 0.01 ? <g opacity={s3}><H /><rect x={230} y={560} width={620} height={600} rx={12} {...L} strokeWidth={16} fill={FUNDO} />{Array.from({ length: 12 }, (_, i) => { const z = prog(t, c.t_rede - 0.6 + i * 0.12, 0.2); return <g key={i} transform={`translate(${280 + (i % 4) * 134} ${610 + Math.floor(i / 4) * 150})`}><rect width={116} height={106} rx={8} {...L} strokeWidth={9} stroke={NOIR.cinza} /><path d="M18 88 V40 M18 60 H98 V88" {...L} stroke={z > 0.5 ? A.hex : NOIR.cinza} strokeWidth={10} /><rect x={26} y={60} width={66} height={18} fill={z > 0.5 ? NOIR.branco : FUNDO} stroke="none" /></g>; })}<path d="M490 1160 V1080 H590 V1160" {...L} strokeWidth={13} fill={FUNDO} /></g> : null}
          {/* 4 · a sujeira aparece */}
          {s4 > 0.01 ? <g opacity={s4}><H v /><Cma x={540} y={1160} s={1.15} f={NOIR.branco} m={li(c.p_aparece)} /><Olh x={540} y={620} s={0.8} k={ac(c.p_veria)} /></g> : null}
          {/* 5 · parecia novo */}
          {s5 > 0.01 ? <g opacity={s5}><H /><path d="M150 1140 V580 H930 V1140 Z" {...L} strokeWidth={15} fill={FUNDO} /><Cma x={440} y={1120} s={0.86} k={ac(c.p_novo)} f={NOIR.branco} /><g {...L} stroke={ac(c.p_novo)} strokeWidth={14}><rect x={730} y={660} width={150} height={170} fill={FUNDO} /><path d="M805 660 V830" /><path d="M740 1120 V1000 H880 V1120" fill={FUNDO} /></g>{[[250, 660], [560, 640], [680, 930]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y}) scale(${li(c.p_novo - 0.1 + i * 0.12) * (1 + 0.12 * Math.sin(t * 5 + i))})`} d="M0 -44 L10 -10 L44 0 L10 10 L0 44 L-10 10 L-44 0 L-10 -10 Z" fill={A.hex} />)}</g> : null}
          {/* 6 · não limpa, deixa conferir */}
          {s6 > 0.01 ? <g opacity={s6}><H /><g opacity={0.4 + 0.6 * li(c.v_limpa)} {...L} stroke={vv(c.v_limpa)} strokeWidth={16}><path d="M290 590 V900" /><path d="M200 900 H380 L410 1050 H170 Z" fill={FUNDO} /><path d="M230 960 V1050 M290 960 V1050 M350 960 V1050" strokeWidth={11} /></g><Sin x={290} y={1130} ok={false} o={li(c.v_limpa)} /><g opacity={0.4 + 0.6 * li(c.v_conferir)}><Olh x={750} y={840} s={1.3} k={ac(c.v_conferir)} /><Sin x={750} y={1130} ok o={li(c.v_conferir)} /></g></g> : null}
          {/* 7 · a frase que não convence */}
          {s7 > 0.01 ? <g opacity={s7}><H v /><Bla x={110} y={570} w={560} h={170} k={vv(c.a_ordem)} r={150} /><Tx x={390} y={676} s={60} cor={vv(c.a_ordem)}>tudo em ordem</Tx><Figura t={t} x={280} y={1170} s={1.2} pose="pe" tom="luz" /><Figura t={t} x={790} y={1170} s={1.2} pose="pe" tom="cinza" /><Tx x={790} y={740} s={150} cor={VIVA} o={li(c.a_ordem + 0.9)}>?</Tx></g> : null}
          {/* 8 · embaixo da pia */}
          {s8 > 0.01 ? <g opacity={s8}><H /><Pia x={480} y={1160} a={prog(t, c.a_armario - 0.35, 0.5, ease.inOut)} k={ac(c.a_armario)} /><g opacity={li(c.a_armario + 1.4)}><Sin x={870} y={900} ok s={1.3} /><Tx x={870} y={1040} s={68} cor={A.hex}>seco</Tx></g></g> : null}
          {/* 9 · canto do teto */}
          {s9 > 0.01 ? <g opacity={s9}><H /><path d="M170 1140 V600 H930 M170 600 L330 720 H930 M330 720 V1140" {...L} strokeWidth={15} /><g {...L} stroke={ac(tet + 0.7)} strokeWidth={14}><path d="M660 600 V760" /><path d="M590 850 Q590 760 660 760 Q730 760 730 850 Z" fill={li(tet + 0.7) > 0.5 ? A.hex : FUNDO} /></g><circle cx={320} cy={706} r={96} {...L} stroke={ac(c.a_teto)} strokeWidth={16} strokeDasharray="30 22" opacity={li(c.a_teto)} /><Figura t={t} x={690} y={1170} s={0.98} pose="apontando" flip tom={li(c.a_teto) > 0.5 ? "verde" : "luz"} /></g> : null}
          {/* 10 · a janela que pega chuva */}
          {s10 > 0.01 ? <g opacity={s10}><H /><rect x={300} y={600} width={480} height={460} {...L} strokeWidth={16} fill={FUNDO} /><path d="M540 600 V1060 M300 830 H780" {...L} strokeWidth={12} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${360 + i * 72} ${640 + ((t * 300 + i * 83) % 360)} l-12 40`} {...L} stroke={NOIR.cinza} strokeWidth={9} />)}<path d="M200 570 H880" {...L} strokeWidth={18} />{[0, 1].map((i) => { const q = prog(t, c.a_cortina, 0.6, ease.inOut), W = 330 - 210 * q; return <path key={i} transform={i ? "translate(1080 0) scale(-1 1)" : undefined} d={`M210 576 H${210 + W} V1130 H210 Z M${210 + W * 0.33} 576 V1130 M${210 + W * 0.66} 576 V1130`} {...L} stroke={ac(c.a_cortina)} strokeWidth={13} fill={FUNDO} />; })}</g> : null}
          {/* 11 · quadro de luz */}
          {s11 > 0.01 ? <g opacity={s11}><H /><Qdl x={360} y={610} n={li(c.a_quadro) > 0.5 ? Math.floor(1 + 5.9 * prog(t, c.a_quadro, 0.6, ease.linear)) : 0} /></g> : null}
          {/* 12 · na véspera */}
          {s12 > 0.01 ? <g opacity={s12}><H />{["véspera", "visita"].map((a, i) => { const z = i ? ves + 0.5 : c.a_vespera, k = i ? NOIR.branco : ac(z); return <g key={a} opacity={i ? 0.8 : 0.45 + 0.55 * li(z)}><rect x={130 + i * 430} y={640} width={390} height={440} rx={26} {...L} stroke={k} strokeWidth={15} fill={FUNDO} /><path d={`M${130 + i * 430} 760 H${520 + i * 430} M${230 + i * 430} 600 V680 M${420 + i * 430} 600 V680`} {...L} stroke={k} strokeWidth={15} /><Tx x={325 + i * 430} y={1040} s={72} cor={k}>{a}</Tx>{i ? <g transform="translate(755 880)" {...L} strokeWidth={14}><path d="M-76 60 V-20 L0 -80 L76 -20 V60 Z" /><path d="M-18 60 V6 H18 V60" strokeWidth={11} /></g> : <path d="M255 880 L305 926 L400 820" {...L} stroke={k} strokeWidth={22} />}</g>; })}</g> : null}
          {/* 13 · mancha e resposta */}
          {s13 > 0.01 ? <g opacity={s13}><H /><path d="M150 620 H470 V1080 H150 Z" {...L} strokeWidth={15} fill={FUNDO} /><path d="M250 760 q60 -40 110 6 q44 54 -18 84 q-54 36 -100 4 q-52 -46 8 -94 Z" fill={VIVA} opacity={li(c.a_mancha)} /><path d="M500 850 H590 m-30 -30 l30 30 l-30 30" {...L} strokeWidth={15} opacity={li(c.a_mancha + 0.7)} /><g opacity={0.4 + 0.6 * li(c.a_mancha + 0.7)}><rect x={640} y={620} width={270} height={460} rx={44} {...L} stroke={ac(c.a_mancha + 0.7)} strokeWidth={16} fill={FUNDO} /><path d="M740 670 H810" {...L} strokeWidth={11} /><Tx x={775} y={830} s={76} cor={ac(c.a_mancha + 0.7)}>dono</Tx><g opacity={li(c.a_mancha + 1.6)}><Sin x={775} y={950} ok s={1.2} /></g></g></g> : null}
          {/* 14 · a foto de um canto */}
          {s14 > 0.01 ? <g opacity={s14}><H /><rect x={210} y={580} width={660} height={580} rx={30} {...L} strokeWidth={16} fill={FUNDO} /><g transform="translate(540 1010) scale(0.62)"><Pia x={0} y={0} a={1} k={ac(c.a_anuncio)} /></g><path d="M260 1040 H820" {...L} stroke={NOIR.cinza} strokeWidth={11} /><Tx x={540} y={1122} s={56} cor={ac(c.a_anuncio)}>aqui está seco</Tx><path d="M210 670 V580 H300 M780 580 H870 V670" {...L} stroke={ac(c.a_anuncio)} strokeWidth={24} /></g> : null}
          {/* 15 · confiança × lugar */}
          {s15 > 0.01 ? <g opacity={s15}><H /><g opacity={0.9 - 0.45 * li(c.d_problema)}><Bla x={90} y={690} w={380} h={170} k={vv(c.d_confianca)} r={120} /><Tx x={280} y={792} s={47} cor={vv(c.d_confianca)}>confie em mim</Tx><Sin x={280} y={1060} ok={false} o={li(c.d_confianca)} /></g><g opacity={0.45 + 0.55 * li(c.d_problema)}><g transform="translate(740 960) scale(0.72)"><Pia x={0} y={0} a={li(c.d_problema)} k={ac(c.d_problema)} /></g><Sin x={740} y={1060} ok o={li(c.d_problema)} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={col - 0.2} linhas={[{ texto: "POR QUE", size: 104 }, { texto: "É BRANCO?", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={col + 0.25} ate={red - 0.2} linhas={[{ texto: "A COLCHA", size: 100 }, { texto: "ESCONDIA", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={red + 0.25} ate={bra - 0.2} linhas={[{ texto: "ANOS NOVENTA:", size: 80 }, { texto: "TUDO BRANCO", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={bra + 0.25} ate={nov - 0.2} linhas={[{ texto: "A SUJEIRA", size: 100 }, { texto: "APARECE", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={nov + 0.25} ate={vir - 0.2} linhas={[{ texto: "PARECIA", size: 106 }, { texto: "TUDO NOVO", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={aca - 0.2} linhas={[{ texto: "NÃO LIMPA:", size: 96 }, { texto: "DEIXA CONFERIR", cor: "verde", size: 74 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.25} ate={lug - 0.2} linhas={[{ texto: "A FRASE QUE", size: 86 }, { texto: "NÃO CONVENCE", cor: "verde", size: 80 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lug + 0.25} ate={tet - 0.2} linhas={[{ texto: "EMBAIXO", size: 104 }, { texto: "DA PIA", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tet + 0.25} ate={cor - 0.2} linhas={[{ texto: "NO CANTO", size: 100 }, { texto: "DO TETO", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cor + 0.25} ate={qua - 0.2} linhas={[{ texto: "NA JANELA", size: 100 }, { texto: "DA CHUVA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={qua + 0.25} ate={ves - 0.2} linhas={[{ texto: "NO QUADRO", size: 98 }, { texto: "DE LUZ", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ves + 0.25} ate={man - 0.2} linhas={[{ texto: "PASSE LÁ", size: 104 }, { texto: "NA VÉSPERA", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={man + 0.25} ate={anu - 0.2} linhas={[{ texto: "CHEGUE COM", size: 92 }, { texto: "A RESPOSTA", cor: "verde", size: 94 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={anu + 0.25} ate={fim - 0.2} linhas={[{ texto: "E PONHA", size: 106 }, { texto: "NO ANÚNCIO", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "NÃO PEÇA:", size: 100 }, { texto: "MOSTRE ONDE", cor: "verde", size: 86 }]} top={250} respiro={20} />
    </div>
  );
};
