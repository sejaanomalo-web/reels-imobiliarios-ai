import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0331-15 — "O clique da tampa do pote" (grade 31/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Pote e tampa que estala → corte do pote com o ar puxando a tampa → dedo que confere → não leva → porta aberta com gente entrando → armário, chuveiro, risco → vídeo com data → lista do que fica → porta com prazo → manhã da entrega → dez minutos → dono ao telefone → tampa e porta conferidas.
 * Desenho ilustrativo. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Pote de vidro (base em 0, ~340 × 460): `k` tampa, `b` botão da tampa (0 baixo, 1 alto), `f` conteúdo. */
export const Pot: React.FC<{ x: number; y: number; s?: number; k: string; b?: number; v?: string }> = ({ x, y, s = 1, k, b = 0, v = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={v} strokeWidth={15}><path d="M-130 -330 Q-170 -300 -170 -250 V-40 Q-170 0 -130 0 H130 Q170 0 170 -40 V-250 Q170 -300 130 -330 Z" fill={FUNDO} /><path d="M-134 -190 V-56 Q-134 -34 -112 -34 H112 Q134 -34 134 -56 V-190 Z" fill="#59606E" stroke="none" /><rect x={-150} y={-410} width={300} height={80} rx={16} stroke={k} fill={FUNDO} /><path d={`M-70 -410 Q0 ${-410 - 74 * b + 24 * (1 - b)} 70 -410`} stroke={k} /></g>;
/** Dedo apontando para baixo (ponta em 0). */
const Ded: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={14}><path d="M-30 -34 Q-30 0 0 0 Q30 0 30 -34 V-140 H112 Q140 -140 140 -168 V-250 H-60 V-170 Q-60 -140 -30 -140 Z" fill={FUNDO} /><path d="M66 -140 V-184 M102 -140 V-184" strokeWidth={10} /></g>;
/** Porta (base em 0, 260 × 540): `a` abertura (0–1), `k` batente. */
const Pta: React.FC<{ x: number; y: number; s?: number; a?: number; k: string }> = ({ x, y, s = 1, a = 0, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M-130 0 V-540 H130 V0" fill={FUNDO} /><path d={`M-130 0 V-540 L${130 - 190 * a} ${-540 + 46 * a} V${46 * a} Z`} fill={FUNDO} /><circle cx={92 - 176 * a} cy={-250 + 24 * a} r={12} fill={k} stroke="none" /></g>;
/** Guarda-roupa (base em 0, 220 × 300). */
const Arm: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={14}><rect x={-110} y={-300} width={220} height={284} rx={8} fill={FUNDO} /><path d="M0 -300 V-16 M-24 -176 V-130 M24 -176 V-130 M-84 -14 V4 M84 -14 V4" /></g>;
/** Chuveiro (centro em 0, ~200 × 260). */
const Chu: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={14}><path d="M-110 -120 H10 Q50 -120 50 -80 V-60" /><path d="M-30 -10 Q-30 -60 50 -60 Q130 -60 130 -10 Z" fill={FUNDO} /><path d="M-10 26 l-10 40 M50 26 V68 M110 26 l10 40" strokeWidth={11} /></g>;
/** Celular em pé (centro em 0, 300 × 560) gravando um cômodo. */
const Cel: React.FC<{ x: number; y: number; s?: number; k: string; r?: number; children?: React.ReactNode }> = ({ x, y, s = 1, k, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-150} y={-280} width={300} height={560} rx={44} {...L} stroke={k} strokeWidth={16} fill={FUNDO} /><path d="M-36 -240 H36" {...L} strokeWidth={11} />{children}</g>;
/** Certo ou xis pequeno (centro em 0). */
const Sin: React.FC<{ x: number; y: number; ok: boolean; o?: number; s?: number }> = ({ x, y, ok, o = 1, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={ok ? A.hex : VIVA} strokeWidth={15} opacity={o}><circle r={42} fill={FUNDO} /><path d={ok ? "M-18 2 l13 14 l24 -30" : "M-15 -15 L15 15 M15 -15 L-15 15"} /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const vac = seg("vacuo") - 0.05, mer = seg("mercado") - 0.05, lev = c.p_leva - 1.2, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, vid = c.a_video - 2.2, pec = c.a_pecas - 0.95, ent = c.a_entra - 1.1, man = c.a_manha - 0.45, dez = c.a_resolve - 3.0, don = c.a_resolve - 0.75, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, vac - 0.2), s2 = w(vac, mer - 0.2), s3 = w(mer, lev - 0.2), s4 = w(lev, vir - 0.2), s5 = w(vir, aca - 0.2), s6 = w(aca, vid - 0.2), s7 = w(vid, pec - 0.2), s8 = w(pec, ent - 0.2), s9 = w(ent, man - 0.15), s10 = w(man, dez - 0.2), s11 = w(dez, don - 0.2), s12 = w(don, fim - 0.2), s13 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={860} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  const est = prog(t, c.t_estala - 0.12, 0.16, ease.out), clq = prog(t, c.h_clique - 0.12, 0.16, ease.out);
  const ape = 0.5 + 0.5 * Math.sin((t - mer) * 4.4);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_tampa, s: 1.0, e: ease.inOut }, { t: c.h_clique, s: 1.02, e: ease.inOut }, { t: c.t_vacuo, s: 1.0, e: ease.inOut }, { t: c.t_estala, s: 1.02, e: ease.inOut }, { t: c.p_mercado, s: 1.0, e: ease.inOut }, { t: c.p_leva, s: 1.02, e: ease.inOut }, { t: c.v_imovel, s: 1.0, e: ease.inOut }, { t: c.v_chave, s: 1.02, e: ease.inOut }, { t: c.a_armario, s: 1.0, e: ease.inOut }, { t: c.a_chuveiro, s: 1.02, e: ease.inOut }, { t: c.a_risco, s: 1.0, e: ease.inOut }, { t: c.a_video, s: 1.02, e: ease.inOut }, { t: c.a_pecas, s: 1.0, e: ease.inOut }, { t: c.a_entra, s: 1.02, e: ease.inOut }, { t: c.a_manha, s: 1.0, e: ease.inOut }, { t: c.a_resolve, s: 1.02, e: ease.inOut }, { t: c.d_desconfianca, s: 1.0, e: ease.inOut }, { t: c.d_prova, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a tampa estala */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Pot x={540} y={1170} s={1.2} k={ac(c.h_tampa)} b={clq} />{[-1, 0, 1].map((i) => <path key={i} d={`M${540 + i * 76} ${600 - 10 * Math.abs(i) + 20 * Math.abs(i)} l${i * 26} ${-34 + 8 * Math.abs(i)}`} {...L} stroke={A.hex} strokeWidth={16} opacity={clq} />)}</g> : null}
          {/* 2 · quase sem ar */}
          {s2 > 0.01 ? <g opacity={s2}><H /><path d="M200 760 V1110 Q200 1160 250 1160 H830 Q880 1160 880 1110 V760" {...L} strokeWidth={17} fill={FUNDO} /><path d={`M150 800 V720 H330 Q540 ${720 + 150 * li(c.t_vacuo) * (1 - est) - 110 * est} 750 720 H930 V800`} {...L} stroke={est > 0.5 ? A.hex : ac(c.t_vacuo)} strokeWidth={24} />{[400, 540, 680].map((x, i) => <path key={x} d={est > 0.5 ? `M${x} 1010 V${900 - 6 * Math.sin(t * 6 + i)} m-26 28 l26 -28 l26 28` : `M${x} 600 V${676 + 8 * Math.sin(t * 5 + i)} m-26 -28 l26 28 l26 -28`} {...L} stroke={est > 0.5 ? A.hex : NOIR.cinza} strokeWidth={14} opacity={est > 0.5 ? est : li(c.t_vacuo) * (1 - est)} />)}<Tx x={540} y={1110} s={68} cor={NOIR.branco} o={1 - est}>quase sem ar</Tx><Tx x={540} y={1110} s={68} cor={A.hex} o={est}>o ar entrou</Tx></g> : null}
          {/* 3 · o dedo na tampa */}
          {s3 > 0.01 ? <g opacity={s3}><H /><path d="M150 1176 H930" {...L} strokeWidth={16} />{[260, 820].map((x) => <Pot key={x} x={x} y={1168} s={0.68} k={NOIR.cinza} v={NOIR.cinza} />)}<Pot x={540} y={1168} s={0.86} k={ac(c.p_mercado)} b={0.9 * (1 - ape)} /><Ded x={540} y={800 + 26 * ape} s={0.86} k={ac(c.p_mercado)} /></g> : null}
          {/* 4 · não leva */}
          {s4 > 0.01 ? <g opacity={s4}><H v /><Pot x={400} y={1170} s={1.12} k={vv(c.p_leva - 0.4)} b={0.9} v={vv(c.p_leva - 0.4)} /><Sin x={790} y={900} ok={false} s={2.4} o={li(c.p_leva)} /></g> : null}
          {/* 5 · o imóvel não avisa */}
          {s5 > 0.01 ? <g opacity={s5}><H v /><path d="M90 1172 H990" {...L} stroke={NOIR.cinza} strokeWidth={12} /><Pta x={330} y={1172} s={1.06} a={prog(t, c.v_imovel - 0.2, 0.7, ease.inOut)} k={vv(c.v_imovel)} />{[0, 1, 2].map((i) => <g key={i} opacity={li(c.v_chave - 0.5 + i * 0.18)}><Figura t={t} x={600 + i * 150} y={1170} s={1.06} pose="andando" flip tom={i === 1 ? "luz" : "cinza"} /></g>)}</g> : null}
          {/* 6 · o que some */}
          {s6 > 0.01 ? <g opacity={s6}><H v />{["armário", "chuveiro", "risco"].map((a, i) => { const k = [c.a_armario, c.a_chuveiro, c.a_risco][i], x = 220 + i * 320; return <g key={a} opacity={0.35 + 0.65 * li(k)}>{i === 0 ? <g strokeDasharray={li(k) > 0.5 ? "26 20" : undefined}><Arm x={x} y={980} s={1.1} k={vv(k)} /></g> : i === 1 ? <g strokeDasharray={li(k) > 0.5 ? "26 20" : undefined}><Chu x={x - 10} y={840} s={1.1} k={vv(k)} /></g> : <g {...L} strokeWidth={13}><path d={`M${x - 130} 980 L${x - 90} 700 H${x + 90} L${x + 130} 980 Z`} fill={FUNDO} /><path d={`M${x} 700 V980 M${x - 110} 840 H${x + 110}`} strokeWidth={8} stroke={NOIR.cinza} /><path d={`M${x - 70} 930 L${x + 6} 850 L${x + 20} 880 L${x + 84} 760`} stroke={VIVA} strokeWidth={17} opacity={li(k)} /></g>}<Tx x={x} y={1110} s={56} cor={vv(k)}>{a}</Tx></g>; })}</g> : null}
          {/* 7 · vídeo com data */}
          {s7 > 0.01 ? <g opacity={s7}><H /><Cel x={400} y={880} s={1.02} k={ac(c.a_video)}><g {...L} strokeWidth={12}><path d="M-120 130 V-150 H120 V130 Z" /><path d="M-80 130 V-60 H0 V130" /><rect x={34} y={-100} width={62} height={76} /></g><circle cx={-92} cy={-192} r={16} fill={VIVA} opacity={Math.floor(t * 2.4) % 2 ? 1 : 0.35} /><circle cy={208} r={34} {...L} stroke={ac(c.a_video)} strokeWidth={13} fill={VIVA} /></Cel><g opacity={li(c.a_video + 0.9)}><rect x={640} y={690} width={300} height={290} rx={22} {...L} stroke={A.hex} strokeWidth={15} fill={FUNDO} /><path d="M640 775 H940 M720 656 V722 M860 656 V722" {...L} stroke={A.hex} strokeWidth={15} /><Tx x={790} y={905} s={78} cor={A.hex}>data</Tx></g></g> : null}
          {/* 8 · peças que ficam */}
          {s8 > 0.01 ? <g opacity={s8}><H /><rect x={200} y={560} width={680} height={600} rx={26} {...L} strokeWidth={16} fill={FUNDO} />{["chuveiro", "armário", "luminária"].map((a, i) => { const k = c.a_pecas - 0.2 + i * 0.32; return <g key={a} opacity={0.35 + 0.65 * li(k)}><Sin x={300} y={680 + i * 180} ok s={1.1} o={li(k)} /><Tx x={580} y={704 + i * 180} s={76} cor={ac(k)}>{a}</Tx></g>; })}</g> : null}
          {/* 9 · quem ainda entra */}
          {s9 > 0.01 ? <g opacity={s9}><H /><path d="M90 1172 H990" {...L} stroke={NOIR.cinza} strokeWidth={12} /><Pta x={320} y={1172} s={1.06} a={0} k={ac(c.a_entra + 0.6)} /><rect x={560} y={690} width={400} height={370} rx={24} {...L} stroke={ac(c.a_entra)} strokeWidth={16} fill={FUNDO} /><path d="M560 790 H960 M660 654 V726 M860 654 V726" {...L} stroke={ac(c.a_entra)} strokeWidth={16} /><Tx x={760} y={900} s={64}>só entra</Tx><Tx x={760} y={990} s={64} cor={ac(c.a_entra)}>até aqui</Tx></g> : null}
          {/* 10 · na manhã da entrega */}
          {s10 > 0.01 ? <g opacity={s10}><H /><path d="M90 1172 H990" {...L} stroke={NOIR.cinza} strokeWidth={12} /><circle cx={300} cy={690} r={70} {...L} stroke={ac(c.a_manha)} strokeWidth={16} fill={FUNDO} />{Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4 + t * 0.2; return <path key={i} d={`M${300 + 98 * Math.cos(a)} ${690 + 98 * Math.sin(a)} L${300 + 128 * Math.cos(a)} ${690 + 128 * Math.sin(a)}`} {...L} stroke={ac(c.a_manha)} strokeWidth={14} />; })}<Pta x={820} y={1172} s={0.96} a={0} k={NOIR.branco} /><Figura t={t} x={240 + 260 * prog(t, c.a_manha, 1.6, ease.inOut)} y={1170} s={1.2} pose="celular" tom="verde" /></g> : null}
          {/* 11 · dez minutos */}
          {s11 > 0.01 ? <g opacity={s11}><H /><circle cx={540} cy={870} r={280} {...L} stroke={NOIR.cinza} strokeWidth={20} fill={FUNDO} /><path d={`M540 590 A280 280 0 0 1 ${540 + 280 * Math.sin(1.05)} ${870 - 280 * Math.cos(1.05)}`} {...L} stroke={A.hex} strokeWidth={30} /><Tx x={540} y={910} s={210} cor={A.hex}>10</Tx><Tx x={540} y={1010} s={72}>minutos</Tx></g> : null}
          {/* 12 · com o dono, ali */}
          {s12 > 0.01 ? <g opacity={s12}><H /><Cel x={320} y={880} s={0.94} k={ac(c.a_resolve)}><Tx x={0} y={-30} s={86} cor={ac(c.a_resolve)}>dono</Tx><path d="M-56 96 q56 56 112 0" {...L} stroke={ac(c.a_resolve)} strokeWidth={16} /></Cel><g opacity={0.35 + 0.65 * li(c.a_resolve + 0.7)}><Pta x={760} y={1150} s={1.0} a={0} k={NOIR.branco} /><Sin x={760} y={880} ok s={2.0} o={li(c.a_resolve + 0.7)} /></g></g> : null}
          {/* 13 · prova */}
          {s13 > 0.01 ? <g opacity={s13}><H /><Pot x={310} y={1150} s={0.98} k={ac(c.d_desconfianca)} b={0} /><Pta x={770} y={1150} s={1.0} a={0} k={ac(c.d_prova)} /><Sin x={540} y={660} ok s={1.7} o={li(c.d_prova)} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={vac - 0.2} linhas={[{ texto: "POR QUE", size: 104 }, { texto: "FAZ CLIQUE?", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vac + 0.25} ate={mer - 0.2} linhas={[{ texto: "O AR PUXA", size: 98 }, { texto: "A TAMPA", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={mer + 0.25} ate={lev - 0.2} linhas={[{ texto: "TEM GENTE", size: 98 }, { texto: "QUE APERTA", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lev + 0.25} ate={vir - 0.2} linhas={[{ texto: "AFUNDOU:", size: 104 }, { texto: "NÃO LEVA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={aca - 0.2} linhas={[{ texto: "O IMÓVEL", size: 104 }, { texto: "NÃO AVISA", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.25} ate={vid - 0.2} linhas={[{ texto: "E ALGO", size: 112 }, { texto: "SUMIU", cor: "verde", size: 120 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vid + 0.25} ate={pec - 0.2} linhas={[{ texto: "CRIE O", size: 108 }, { texto: "SEU CLIQUE", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pec + 0.25} ate={ent - 0.2} linhas={[{ texto: "LISTE O", size: 108 }, { texto: "QUE FICA", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ent + 0.25} ate={man - 0.2} linhas={[{ texto: "QUEM", size: 116 }, { texto: "AINDA ENTRA?", cor: "verde", size: 84 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={man + 0.25} ate={dez - 0.2} linhas={[{ texto: "CHEGUE", size: 112 }, { texto: "ANTES", cor: "verde", size: 120 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={dez + 0.25} ate={don - 0.2} linhas={[{ texto: "CONFIRA", size: 106 }, { texto: "COM O VÍDEO", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={don + 0.25} ate={fim - 0.2} linhas={[{ texto: "RESOLVA", size: 106 }, { texto: "COM O DONO", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "NINGUÉM", size: 106 }, { texto: "MEXEU", cor: "verde", size: 120 }]} top={250} respiro={20} />
    </div>
  );
};
