import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { aa } from "../../NOV26/kit";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0401-15 — "Para que serve o rodapé?" (grade 01/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Canto da sala com o rodapé aceso → corte com o vão do piso → vassoura e aspirador batendo → água descendo para o ponto baixo → corretor agachado → inchado, manchado, abrindo → banheiro do outro lado → mão na parede → sofá que esconde → pergunta ao dono → balde × cano → encanador e corretor → teto × chão.
 * Desenho ilustrativo. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Canto de sala (x 120–960, chão em y 1120): `k` cor do rodapé. */
export const Cnt: React.FC<{ k: string }> = ({ k }) => <g {...L} strokeWidth={14}><path d="M540 600 V1000 M540 1000 L130 1130 M540 1000 L950 1130" stroke={NOIR.cinza} /><path d="M540 930 L130 1056 V1130 L540 1000 Z M540 930 L950 1056 V1130 L540 1000 Z" stroke={k} strokeWidth={17} fill={k === A.hex ? aa(0.22) : FUNDO} /></g>;
/** Trecho de parede com rodapé (centro em 0, 280 × 360): `m` 0 normal, 1 inchado, 2 manchado, 3 abrindo. */
const Trc: React.FC<{ x: number; y: number; s?: number; m: number; k: string; on: number }> = ({ x, y, s = 1, m, k, on }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} strokeWidth={13}><path d="M-130 -190 V70 M130 -190 V70 M-130 170 H130" stroke={NOIR.cinza} />{m === 1 ? <path d={`M-130 70 H-70 Q0 ${70 - 66 * on} 70 70 H130 V160 H-130 Z`} stroke={k} fill={FUNDO} strokeWidth={16} /> : m === 2 ? <><path d="M-130 70 H130 V160 H-130 Z" stroke={k} fill={FUNDO} strokeWidth={16} /><path d="M-96 70 Q-90 -30 -40 0 Q0 -96 46 -20 Q92 -40 100 70 Z" fill={VIVA} stroke="none" opacity={0.75 * on} /></> : <><path d="M-130 70 H130 V160 H-130 Z" stroke={NOIR.cinza} fill={FUNDO} /><path d="M-130 70 H130 V160 H-130 Z" stroke={k} fill={FUNDO} strokeWidth={16} transform={`translate(${-14 * on} ${20 * on}) rotate(${12 * on} -130 160)`} /></>}</g>;
/** Vassoura (cerdas em 0, ~520 de altura). */
const Vas: React.FC<{ x: number; y: number; s?: number; r?: number; k: string }> = ({ x, y, s = 1, r = 0, k }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M0 -110 V-520" /><path d="M-60 -110 H60 L84 0 H-84 Z" fill={FUNDO} /><path d="M-30 -80 l-8 70 M0 -80 V-10 M30 -80 l8 70" strokeWidth={10} /></g>;
/** Aspirador (base em 0, ~230 × 420). */
const Asp: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M40 -60 L-60 -400 q-14 -40 -60 -34" /><rect x={-40} y={-300} width={86} height={170} rx={34} fill={FUNDO} transform="rotate(-16)" /><path d="M-30 0 L-6 -60 H110 L134 0 Z" fill={FUNDO} /></g>;
/** Gota (ponta em 0, ~50 × 70). */
const Got: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 0 C26 34 30 48 30 62 A30 30 0 0 1 -30 62 C-30 48 -26 34 0 0 Z" fill={k} stroke="none" />;
/** Sofá de frente (base em 0, ~420 × 230). */
const Sfa: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M-160 -90 V-190 Q-160 -224 -126 -224 H126 Q160 -224 160 -190 V-90" fill={FUNDO} /><path d="M-150 -90 H150 V-20 H-210 V-120 Q-210 -150 -180 -150 Q-150 -150 -150 -120 Z M150 -90 V-120 Q150 -150 180 -150 Q210 -150 210 -120 V-20 H150" fill={FUNDO} /><path d="M-170 -18 V0 M170 -18 V0" /></g>;
/** Chuveiro (centro em 0, ~200 × 260). */
const Chu: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={14}><path d="M130 -120 H50 Q10 -120 10 -80 V-60" /><path d="M-70 -10 Q-70 -60 10 -60 Q90 -60 90 -10 Z" fill={FUNDO} /><path d="M-50 26 l-10 40 M10 26 V68 M70 26 l10 40" strokeWidth={11} /></g>;
/** Certo ou xis pequeno (centro em 0). */
const Sin: React.FC<{ x: number; y: number; ok: boolean; o?: number; s?: number }> = ({ x, y, ok, o = 1, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={ok ? A.hex : VIVA} strokeWidth={15} opacity={o}><circle r={42} fill={FUNDO} /><path d={ok ? "M-18 2 l13 14 l24 -30" : "M-15 -15 L15 15 M15 -15 L-15 15"} /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const vao = seg("vao") - 0.05, apa = seg("apanha") - 0.05, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, tre = c.a_inchado - 0.6, out = c.a_banheiro - 2.1, mao = c.a_mao - 0.75, sof = c.a_sofa - 1.1, per = c.a_molhou - 0.55, cau = c.a_molhou + 1.9, enc = c.a_encanador - 0.85, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, vao - 0.2), s2 = w(vao, apa - 0.2), s3 = w(apa, vir - 0.2), s4 = w(vir, aca - 0.2), s5 = w(aca, tre - 0.15), s6 = w(tre, out - 0.2), s7 = w(out, mao - 0.15), s8 = w(mao, sof - 0.2), s9 = w(sof, per - 0.15), s10 = w(per, cau - 0.2), s11 = w(cau, enc - 0.15), s12 = w(enc, fim - 0.2), s13 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={860} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  const mex = li(c.t_mexer - 1.6) * Math.sin((t - c.t_mexer) * 3.4);
  const bat = Math.abs(Math.sin((t - apa) * 3.6));
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_pedacinho, s: 1.0, e: ease.inOut }, { t: c.h_parede, s: 1.02, e: ease.inOut }, { t: c.t_vao, s: 1.0, e: ease.inOut }, { t: c.t_mexer, s: 1.02, e: ease.inOut }, { t: c.p_apanha, s: 1.0, e: ease.inOut }, { t: c.p_aspirador, s: 1.02, e: ease.inOut }, { t: c.v_baixo, s: 1.0, e: ease.inOut }, { t: c.v_avisa, s: 1.02, e: ease.inOut }, { t: c.a_agache, s: 1.0, e: ease.inOut }, { t: c.a_inchado, s: 1.02, e: ease.inOut }, { t: c.a_manchado, s: 1.0, e: ease.inOut }, { t: c.a_abrindo, s: 1.02, e: ease.inOut }, { t: c.a_banheiro, s: 1.0, e: ease.inOut }, { t: c.a_mao, s: 1.02, e: ease.inOut }, { t: c.a_sofa, s: 1.0, e: ease.inOut }, { t: c.a_molhou, s: 1.02, e: ease.inOut }, { t: c.a_cano, s: 1.0, e: ease.inOut }, { t: c.a_encanador, s: 1.02, e: ease.inOut }, { t: c.d_teto, s: 1.0, e: ease.inOut }, { t: c.d_chao, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o rodapé */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Cnt k={ac(c.h_pedacinho)} /><path d={`M300 ${830 + 10 * Math.sin(t * 5)} v100 m-30 -32 l30 32 l30 -32`} {...L} stroke={A.hex} strokeWidth={17} opacity={li(c.h_pedacinho + 0.5)} /></g> : null}
          {/* 2 · o vão */}
          {s2 > 0.01 ? <g opacity={s2}><H /><path d="M170 600 V1060 H290 V600" {...L} strokeWidth={16} fill={FUNDO} /><path d="M170 1160 H960" {...L} stroke={NOIR.cinza} strokeWidth={14} /><rect x={400 - 26 * mex} y={1060} width={560 + 26 * mex} height={96} {...L} strokeWidth={16} fill="#59606E" /><path d="M290 1060 V1156" {...L} strokeWidth={16} /><rect x={296} y={860} width={74} height={194} rx={10} {...L} stroke={ac(c.t_vao - 0.6)} strokeWidth={17} fill={FUNDO} /><rect x={300} y={1066} width={Math.max(8, 92 - 26 * mex)} height={84} fill={aa(0.4)} opacity={li(c.t_vao)} /><path d="M470 980 L372 1086 m6 -40 l-6 40 l40 -6" {...L} stroke={A.hex} strokeWidth={15} opacity={li(c.t_vao)} /><Tx x={620} y={960} s={76} cor={A.hex} o={li(c.t_vao)}>o vão</Tx><path d="M590 1108 H800 m-30 -26 l30 26 l-30 26 M590 1108 m30 -26 l-30 26 l30 26" {...L} stroke={A.hex} strokeWidth={14} opacity={li(c.t_mexer - 1.6)} /></g> : null}
          {/* 3 · apanha no lugar da parede */}
          {s3 > 0.01 ? <g opacity={s3}><H v /><path d="M200 600 V1166 H960" {...L} stroke={NOIR.cinza} strokeWidth={14} /><rect x={204} y={1010} width={56} height={150} rx={8} {...L} stroke={vv(c.p_apanha)} strokeWidth={17} fill={FUNDO} /><g opacity={1 - li(c.p_aspirador - 0.5)}><Vas x={390 - 50 * bat} y={1150} r={14} k={NOIR.branco} s={1.02} /></g><g opacity={li(c.p_aspirador - 0.5)}><Asp x={330 - 30 * bat} y={1156} s={1.2} k={NOIR.branco} /></g>{[-1, 0, 1].map((i) => <path key={i} d={`M${286 + 8 * Math.abs(i)} ${1000 + i * 34 - 30} l${46} ${i * 20 - 14}`} {...L} stroke={VIVA} strokeWidth={14} opacity={bat > 0.7 ? 1 : 0} />)}<Tx x={700} y={860} s={74} cor={VIVA} o={li(c.p_apanha + 0.6)}>rodo,</Tx><Tx x={700} y={950} s={74} cor={VIVA} o={li(c.p_apanha + 1.2)}>vassoura,</Tx><Tx x={700} y={1040} s={74} cor={VIVA} o={li(c.p_aspirador)}>aspirador</Tx></g> : null}
          {/* 4 · o ponto mais baixo */}
          {s4 > 0.01 ? <g opacity={s4}><H v /><path d="M200 590 V1166 H900 V590" {...L} strokeWidth={16} /><path d="M208 1120 H892 V1158 H208 Z" fill={VIVA} opacity={0.55 * li(c.v_avisa - 1.6)} /><rect x={204} y={1040} width={48} height={118} rx={8} {...L} stroke={vv(c.v_avisa)} strokeWidth={17} fill={FUNDO} /><rect x={848} y={1040} width={48} height={118} rx={8} {...L} stroke={vv(c.v_avisa)} strokeWidth={17} fill={FUNDO} />{[0, 1, 2].map((i) => { const p = ((t - vir) * 0.62 + i * 0.33) % 1; return <Got key={i} x={[280, 540, 800][i]} y={i === 1 ? 960 + 90 * p : 620 + 430 * p} k={li(c.v_avisa - 1.6) > 0.5 ? VIVA : NOIR.branco} s={0.9} />; })}<path d="M540 640 V840 m-40 -42 l40 42 l40 -42" {...L} stroke={NOIR.branco} strokeWidth={18} opacity={li(c.v_baixo) * (1 - li(c.v_avisa - 1.2))} /><Tx x={540} y={850} s={92} cor={VIVA} o={li(c.v_avisa)}>olha eu!</Tx></g> : null}
          {/* 5 · agache */}
          {s5 > 0.01 ? <g opacity={s5}><H /><path d="M260 600 V1166 H960" {...L} stroke={NOIR.cinza} strokeWidth={14} /><rect x={264} y={1016} width={56} height={144} rx={8} {...L} stroke={ac(c.a_agache)} strokeWidth={17} fill={FUNDO} /><Figura t={t} x={620} y={1166} s={1.7} pose={li(c.a_agache) > 0.4 ? "sentado" : "pe"} tom="verde" flip /></g> : null}
          {/* 6 · três sinais */}
          {s6 > 0.01 ? <g opacity={s6}><H v />{["inchado", "manchado", "abrindo"].map((a, i) => { const k = [c.a_inchado, c.a_manchado, c.a_abrindo][i], x = 214 + i * 326; return <g key={a} opacity={0.35 + 0.65 * li(k)}><Trc x={x} y={850} m={i + 1} k={vv(k)} on={prog(t, k - 0.2, 0.5, ease.out)} /><Tx x={x} y={1140} s={58} cor={vv(k)}>{a}</Tx></g>; })}</g> : null}
          {/* 7 · o outro lado */}
          {s7 > 0.01 ? <g opacity={s7}><H v /><path d="M110 1166 H970" {...L} stroke={NOIR.cinza} strokeWidth={14} /><rect x={500} y={580} width={80} height={580} {...L} strokeWidth={16} fill="#59606E" /><rect x={440} y={1030} width={54} height={130} rx={8} {...L} stroke={VIVA} strokeWidth={17} fill={FUNDO} /><Chu x={790} y={880} s={1.2} k={vv(c.a_banheiro)} /><path d="M740 1040 Q690 1116 600 1120" {...L} stroke={VIVA} strokeWidth={15} strokeDasharray="24 22" opacity={li(c.a_banheiro + 0.2)} /><Tx x={290} y={800} s={74}>sala</Tx><Tx x={800} y={680} s={66} cor={vv(c.a_banheiro)}>banheiro</Tx></g> : null}
          {/* 8 · a mão */}
          {s8 > 0.01 ? <g opacity={s8}><H /><path d="M160 600 V1166 H930 V600" {...L} stroke={NOIR.cinza} strokeWidth={14} /><rect x={168} y={1040} width={754} height={118} rx={8} {...L} strokeWidth={16} fill={FUNDO} /><g transform={`translate(${430 + 180 * prog(t, c.a_mao, 1.8, ease.inOut)} 880)`} {...L} stroke={ac(c.a_mao)} strokeWidth={16}><path d="M-70 90 V-20 Q-70 -44 -50 -44 Q-32 -44 -32 -20 V-110 Q-32 -132 -12 -132 Q8 -132 8 -110 V-120 Q8 -142 28 -142 Q48 -142 48 -118 V-90 Q48 -110 66 -110 Q86 -110 86 -86 V30 Q86 90 40 110 H-30 Q-54 110 -70 90 Z" fill={FUNDO} /></g><Tx x={540} y={690} s={70} cor={A.hex} o={li(c.a_mao + 1.5)}>fria? descascando?</Tx></g> : null}
          {/* 9 · atrás do sofá */}
          {s9 > 0.01 ? <g opacity={s9}><H v /><path d="M110 1166 H970" {...L} stroke={NOIR.cinza} strokeWidth={14} /><rect x={150} y={1050} width={780} height={110} rx={8} {...L} strokeWidth={14} stroke={NOIR.cinza} fill={FUNDO} /><path d="M240 1048 Q250 850 330 900 Q390 780 460 890 Q540 880 550 1048 Z" fill={VIVA} opacity={0.75 * li(c.a_sofa)} /><Sfa x={400 + 330 * prog(t, c.a_sofa - 0.3, 0.6, ease.inOut)} y={1166} s={1.16} k={NOIR.branco} /></g> : null}
          {/* 10 · a pergunta */}
          {s10 > 0.01 ? <g opacity={s10}><H /><path d="M170 640 H910 Q940 640 940 670 V900 Q940 930 910 930 H420 L330 1010 V930 H170 Q140 930 140 900 V670 Q140 640 170 640 Z" {...L} stroke={ac(c.a_molhou)} strokeWidth={17} fill={FUNDO} /><Tx x={540} y={770} s={84}>Já molhou aqui?</Tx><Tx x={540} y={872} s={84} cor={A.hex} o={li(c.a_molhou + 0.9)}>Quando foi?</Tx><Figura t={t} x={760} y={1190} s={0.9} pose="apontando" tom="verde" flip /></g> : null}
          {/* 11 · balde ou cano */}
          {s11 > 0.01 ? <g opacity={s11}><H v /><g opacity={0.5 + 0.5 * (1 - li(c.a_cano))} {...L} strokeWidth={16}><g transform="translate(290 1040) rotate(-62)"><path d="M-100 -130 H100 L76 100 H-76 Z" fill={FUNDO} /><path d="M-100 -130 Q0 -260 100 -130" /></g></g><Tx x={300} y={740} s={76}>balde?</Tx><g {...L} stroke={vv(c.a_cano)} strokeWidth={17}><path d="M700 800 V940 Q700 980 740 980 H930 M800 800 V880 H930" fill="none" /><path d="M676 800 H824" strokeWidth={26} />{[0, 1].map((i) => <Got key={i} x={720 + i * 90} y={1010 + 90 * (((t - cau) * 0.9 + i * 0.5) % 1)} k={VIVA} s={0.8} />)}</g><Tx x={800} y={740} s={76} cor={vv(c.a_cano)}>cano?</Tx></g> : null}
          {/* 12 · quem descobre, quem viu */}
          {s12 > 0.01 ? <g opacity={s12}><H /><path d="M110 1130 H970" {...L} stroke={NOIR.cinza} strokeWidth={14} /><Figura t={t} x={310} y={1126} s={1.4} pose="pe" tom="luz" /><Figura t={t} x={770} y={1126} s={1.4} pose="apontando" tom={li(c.a_encanador + 1.6) > 0.5 ? "verde" : "cinza"} flip /><Tx x={310} y={660} s={60} o={li(c.a_encanador - 0.1)}>encanador</Tx><Tx x={770} y={660} s={60} cor={A.hex} o={li(c.a_encanador + 1.6)}>você viu</Tx></g> : null}
          {/* 13 · teto e chão */}
          {s13 > 0.01 ? <g opacity={s13}><H /><path d="M200 600 V1166 M880 600 V1166" {...L} stroke={NOIR.cinza} strokeWidth={14} /><path d="M200 600 H880" {...L} stroke={li(c.d_teto) > 0.5 && li(c.d_chao) < 0.5 ? NOIR.branco : NOIR.cinza} strokeWidth={24} /><rect x={206} y={1040} width={668} height={118} rx={8} {...L} stroke={ac(c.d_chao)} strokeWidth={20} fill={li(c.d_chao) > 0.5 ? aa(0.22) : FUNDO} /><path d={li(c.d_chao) > 0.5 ? "M540 860 V990 m-44 -46 l44 46 l44 -46" : "M540 860 V690 m-44 46 l44 -46 l44 46"} {...L} stroke={ac(c.d_chao)} strokeWidth={22} /><Sin x={540} y={1100} ok s={0.95} o={li(c.d_chao + 0.2)} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={vao - 0.2} linhas={[{ texto: "PARA QUE", size: 104 }, { texto: "SERVE ISSO?", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vao + 0.25} ate={apa - 0.2} linhas={[{ texto: "O PISO", size: 112 }, { texto: "SE MEXE", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={apa + 0.25} ate={vir - 0.2} linhas={[{ texto: "APANHA", size: 112 }, { texto: "PELA PAREDE", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={aca - 0.2} linhas={[{ texto: "A ÁGUA", size: 112 }, { texto: "DESCE", cor: "verde", size: 120 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.25} ate={tre - 0.2} linhas={[{ texto: "AGACHE", size: 112 }, { texto: "NO CANTO", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tre + 0.25} ate={out - 0.2} linhas={[{ texto: "TRÊS", size: 116 }, { texto: "SINAIS", cor: "verde", size: 120 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={out + 0.25} ate={mao - 0.2} linhas={[{ texto: "E DO", size: 116 }, { texto: "OUTRO LADO?", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={mao + 0.25} ate={sof - 0.2} linhas={[{ texto: "PASSE", size: 112 }, { texto: "A MÃO", cor: "verde", size: 120 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sof + 0.25} ate={per - 0.2} linhas={[{ texto: "ATRÁS", size: 112 }, { texto: "DO SOFÁ", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={per + 0.25} ate={cau - 0.2} linhas={[{ texto: "PERGUNTE", size: 104 }, { texto: "AO DONO", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cau + 0.25} ate={enc - 0.2} linhas={[{ texto: "BALDE", size: 112 }, { texto: "OU CANO?", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={enc + 0.25} ate={fim - 0.2} linhas={[{ texto: "CADA UM", size: 104 }, { texto: "NO SEU PAPEL", cor: "verde", size: 84 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "O AVISO", size: 110 }, { texto: "VEM DO CHÃO", cor: "verde", size: 92 }]} top={250} respiro={20} />
    </div>
  );
};
