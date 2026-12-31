import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0406-15 — "Os pontinhos do para-brisa" (grade 06/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Para-brisa com pontinhos → corte com cola e sol → faixa que faz sombra → janela sem sombra → a janela do sol → borracha → massa rachada → bolha na tinta → olhar de dentro → última troca e preço → só a vedação → carro e apartamento.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Para-brisa (centro em 0, ~780 × 420): `p` faixa acesa 0–1. */
export const Pbr: React.FC<{ x: number; y: number; s?: number; p: number }> = ({ x, y, s = 1, p }) => { const k = p > 0.5 ? A.hex : NOIR.branco; return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-250 -200 Q0 -236 250 -200 L390 190 Q0 240 -390 190 Z" {...L} stroke={k} strokeWidth={34} fill={FUNDO} /><path d="M-250 -200 Q0 -236 250 -200 L390 190 Q0 240 -390 190 Z" {...L} stroke={NOIR.branco} strokeWidth={9} />{Array.from({ length: 17 }, (_, i) => { const u = i / 16, a = -224 + 448 * u; return <g key={i} fill={k}><circle cx={a} cy={-172 - 28 * (1 - (2 * u - 1) ** 2)} r={8.5} /><circle cx={a * 0.96} cy={-146 - 28 * (1 - (2 * u - 1) ** 2)} r={5.5} /></g>; })}{Array.from({ length: 21 }, (_, i) => { const u = i / 20, a = -346 + 692 * u; return <g key={i} fill={k}><circle cx={a} cy={156 + 36 * (1 - (2 * u - 1) ** 2)} r={8.5} /><circle cx={a * 0.97} cy={130 + 36 * (1 - (2 * u - 1) ** 2)} r={5.5} /></g>; })}</g>; };
/** Sol (centro em 0). */
const Sol: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><circle r={46} fill={FUNDO} />{Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 -68 V-96" transform={`rotate(${i * 45})`} />)}</g>;
/** Corte do vidro: `f` faixa 0–1, `q` cola queimando 0–1. */
const Cor: React.FC<{ f: number; q: number; t: number }> = ({ f, q, t }) => <g><Sol x={250} y={668} s={1.1} k={q > 0.5 && f < 0.5 ? VIVA : NOIR.branco} />{[0, 1, 2].map((i) => <path key={i} d={`M${340 + i * 62} ${716 + i * 4} L${500 + i * 90} ${f > 0.5 ? 852 : 920}`} {...L} stroke={f > 0.5 ? NOIR.cinza : q > 0.5 ? VIVA : NOIR.branco} strokeWidth={13} strokeDasharray="34 24" strokeDashoffset={-t * 60} />)}<rect x={180} y={872} width={720} height={44} rx={8} {...L} strokeWidth={14} fill={FUNDO} />{f > 0.02 ? <rect x={440} y={852} width={330 * f} height={26} rx={6} fill={A.hex} /> : null}<rect x={470} y={922} width={270} height={92} rx={10} {...L} stroke={f > 0.5 ? A.hex : q > 0.5 ? VIVA : NOIR.branco} strokeWidth={16} fill={FUNDO} /><path d="M180 1030 H900 V1096 H180 Z" {...L} stroke={NOIR.cinza} strokeWidth={14} fill={FUNDO} /><Tx x={270} y={982} s={54}>vidro</Tx><Tx x={605} y={988} s={58} cor={f > 0.5 ? A.hex : q > 0.5 ? VIVA : NOIR.branco}>cola</Tx><Tx x={540} y={1172} s={54} cor={NOIR.cinza}>carro</Tx></g>;
/** Janela (centro em 0, ~420 × 420): `k` moldura, `v` vedação. */
export const Jan: React.FC<{ x: number; y: number; s?: number; k: string; v?: string }> = ({ x, y, s = 1, k, v }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} strokeWidth={17}>{v ? <rect x={-236} y={-236} width={472} height={472} rx={18} stroke={v} strokeWidth={20} /> : null}<rect x={-206} y={-206} width={412} height={412} rx={10} stroke={k} fill={FUNDO} /><path d="M0 -206 V206 M-206 0 H206" stroke={k} strokeWidth={14} /></g>;
/** Trinca curta (centro em 0). */
const Tri: React.FC<{ x: number; y: number; r?: number; o: number }> = ({ x, y, r = 0, o }) => <path transform={`translate(${x} ${y}) rotate(${r})`} d="M0 -46 L16 -16 L-12 8 L10 42" {...L} stroke={VIVA} strokeWidth={14} opacity={o} />;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const col = seg("cola") - 0.05, fai = seg("faixa") - 0.05, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, bor = c.a_borracha - 0.6, mas = c.a_massa - 1.1, bol = c.a_bolha - 1.8, deb = c.a_debruce - 1.0, tro = c.a_troca - 2.2, ved = c.a_vedacao - 1.5, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, col - 0.2), s2 = w(col, vir - 0.2), s4 = w(vir, aca - 0.2), s5 = w(aca, bor - 0.2), s6 = w(bor, mas - 0.2), s7 = w(mas, bol - 0.2), s8 = w(bol, deb - 0.2), s9 = w(deb, tro - 0.2), s10 = w(tro, ved - 0.2), s11 = w(ved, fim - 0.2), s12 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={870} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_pontinhos, s: 1.0, e: ease.inOut }, { t: c.h_cola, s: 1.02, e: ease.inOut }, { t: c.t_colado, s: 1.0, e: ease.inOut }, { t: c.t_sol, s: 1.02, e: ease.inOut }, { t: c.p_faixa, s: 1.0, e: ease.inOut }, { t: c.p_sombra, s: 1.02, e: ease.inOut }, { t: c.v_janela, s: 1.0, e: ease.inOut }, { t: c.v_sombra, s: 1.02, e: ease.inOut }, { t: c.a_sol, s: 1.0, e: ease.inOut }, { t: c.a_borracha, s: 1.02, e: ease.inOut }, { t: c.a_massa, s: 1.0, e: ease.inOut }, { t: c.a_rachada, s: 1.02, e: ease.inOut }, { t: c.a_bolha, s: 1.0, e: ease.inOut }, { t: c.a_debruce, s: 1.02, e: ease.inOut }, { t: c.a_troca, s: 1.0, e: ease.inOut }, { t: c.a_preco, s: 1.02, e: ease.inOut }, { t: c.a_vedacao, s: 1.0, e: ease.inOut }, { t: c.d_carro, s: 1.02, e: ease.inOut }, { t: c.d_apartamento, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · pontinhos */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Pbr x={540} y={880} s={1.08} p={li(c.h_cola)} /></g> : null}
          {/* 2 e 3 · corte da cola */}
          {s2 > 0.01 ? <g opacity={s2}><H v={li(c.t_sol) > 0.5 && li(c.p_faixa) < 0.5} /><Cor t={t} q={li(c.t_sol)} f={prog(t, c.p_faixa - 0.4, 0.6, ease.out)} /></g> : null}
          {/* 4 · janela sem sombra */}
          {s4 > 0.01 ? <g opacity={s4}><H v={li(c.v_sombra) > 0.5} /><Sol x={210} y={650} s={1.1} k={vv(c.v_sombra)} />{[0, 1, 2].map((i) => <path key={i} d={`M${300 - i * 10} ${700 + i * 46} L${412 - i * 4} ${770 + i * 74}`} {...L} stroke={vv(c.v_sombra)} strokeWidth={14} strokeDasharray="34 24" strokeDashoffset={-t * 60} />)}<Jan x={690} y={900} s={1.06} k={ac(c.v_janela)} v={li(c.v_sombra) > 0.5 ? VIVA : NOIR.cinza} /></g> : null}
          {/* 5 · a janela que pega mais sol */}
          {s5 > 0.01 ? <g opacity={s5}><H /><Sol x={850} y={640} s={1.15} k={ac(c.a_sol - 1.2)} /><path d="M150 1180 V680 H700 V1180 Z" {...L} strokeWidth={18} fill={FUNDO} />{[0, 1, 2, 3].map((i) => { const u = i === 1 && li(c.a_sol - 0.6) > 0.5; return <rect key={i} x={210 + (i % 2) * 250} y={740 + Math.floor(i / 2) * 210} width={180} height={150} rx={10} {...L} stroke={u ? A.hex : NOIR.cinza} strokeWidth={u ? 22 : 13} fill={u ? A.hex : FUNDO} fillOpacity={u ? 0.35 : 1} />; })}{li(c.a_sol - 0.6) > 0.5 ? <path d="M770 700 L672 770" {...L} stroke={A.hex} strokeWidth={16} strokeDasharray="30 22" /> : null}</g> : null}
          {/* 6 · borracha em volta do vidro */}
          {s6 > 0.01 ? <g opacity={s6}><H /><path d="M190 1180 V600 H890" {...L} strokeWidth={30} /><path d="M262 1180 V672 H890" {...L} stroke={ac(c.a_borracha)} strokeWidth={li(c.a_borracha) > 0.5 ? 32 : 20} /><path d="M420 1100 L640 820 M560 1120 L700 940" {...L} stroke={NOIR.cinza} strokeWidth={13} /><Tx x={620} y={770} s={72} cor={ac(c.a_borracha)}>borracha</Tx></g> : null}
          {/* 7 · massa entre a janela e a parede */}
          {s7 > 0.01 ? <g opacity={s7} transform="translate(54 112) scale(0.9)"><H v={li(c.a_rachada) > 0.5} />{[0, 1, 2, 3, 4].map((y) => <path key={y} d={`M120 ${640 + y * 120} H420 M${y % 2 ? 220 : 300} ${640 + y * 120} V${760 + y * 120 > 1180 ? 1180 : 760 + y * 120}`} {...L} stroke={NOIR.cinza} strokeWidth={13} />)}<rect x={440} y={600} width={110} height={580} rx={14} {...L} stroke={li(c.a_rachada) > 0.5 ? VIVA : ac(c.a_massa)} strokeWidth={18} fill={FUNDO} /><rect x={580} y={600} width={60} height={580} {...L} strokeWidth={16} fill={FUNDO} /><path d="M640 620 H950 M640 1160 H950 M740 1040 L880 840" {...L} strokeWidth={14} />{[[495, 700, 0], [490, 860, 160], [500, 1040, 20]].map(([x, y, r], i) => <Tri key={i} x={x} y={y} r={r} o={li(c.a_rachada + i * 0.25)} />)}<Tx x={260} y={572} s={52}>parede</Tx><Tx x={800} y={572} s={52}>janela</Tx></g> : null}
          {/* 8 · bolha na tinta */}
          {s8 > 0.01 ? <g opacity={s8}><H v={li(c.a_bolha) > 0.5} /><Jan x={540} y={710} s={0.62} k={NOIR.branco} /><path d="M360 860 H720" {...L} strokeWidth={22} /><path d="M110 1186 H970" {...L} strokeWidth={18} />{[[420, 960, 46], [530, 1030, 62], [650, 950, 38], [450, 1090, 34], [660, 1080, 46]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y}) scale(${prog(t, c.a_bolha - 0.35 + i * 0.12, 0.35, ease.out)})`}><circle r={r} {...L} stroke={VIVA} strokeWidth={14} fill={FUNDO} /><path d={`M${-r * 0.45} ${-r * 0.1} Q${-r * 0.3} ${-r * 0.5} ${r * 0.1} ${-r * 0.5}`} {...L} stroke={VIVA} strokeWidth={9} /></g>)}</g> : null}
          {/* 9 · olhar de dentro */}
          {s9 > 0.01 ? <g opacity={s9}><H /><path d="M600 560 V760 M600 1040 V1180" {...L} strokeWidth={30} /><path d="M600 760 V1040" {...L} stroke={ac(c.a_debruce)} strokeWidth={14} strokeDasharray="30 22" /><path d="M110 1180 H600" {...L} strokeWidth={18} /><Figura t={t} x={360} y={1172} s={1.3} pose="pe" tom={li(c.a_debruce + 1.0) > 0.5 ? "verde" : "luz"} /><g opacity={li(c.a_debruce)} {...L} stroke={VIVA} strokeWidth={26}><path d="M720 820 L860 960 M860 820 L720 960" /></g><Tx x={340} y={640} s={60} cor={ac(c.a_debruce + 1.0)}>dentro</Tx><Tx x={800} y={640} s={60} cor={vv(c.a_debruce)}>fora</Tx></g> : null}
          {/* 10 · última troca e preço */}
          {s10 > 0.01 ? <g opacity={s10}><H />{([["última troca", c.a_troca], ["preço", c.a_preco]] as [string, number][]).map(([a, k], i) => <g key={a} transform={`translate(0 ${i * 290})`} opacity={0.35 + 0.65 * li(k)}><rect x={170} y={610} width={740} height={230} rx={30} {...L} stroke={ac(k)} strokeWidth={18} fill={FUNDO} /><Tx x={540} y={756} s={92} cor={ac(k)}>{a}</Tx></g>)}</g> : null}
          {/* 11 · só a vedação */}
          {s11 > 0.01 ? <g opacity={s11}><H /><Jan x={540} y={880} s={1.12} k={li(c.a_vedacao) > 0.5 ? NOIR.cinza : NOIR.branco} v={li(c.a_vedacao) > 0.5 ? A.hex : NOIR.cinza} /></g> : null}
          {/* 12 · carro e apartamento */}
          {s12 > 0.01 ? <g opacity={s12}><H /><g opacity={li(c.d_apartamento) > 0.5 ? 0.45 : 1}><Pbr x={300} y={850} s={0.5} p={li(c.d_carro)} /><Tx x={300} y={1080} s={58}>carro</Tx></g><g opacity={0.35 + 0.65 * li(c.d_apartamento)}><Jan x={700} y={880} s={0.6} k={NOIR.branco} v={ac(c.d_apartamento)} /><Figura t={t} x={930} y={1040} s={1.0} pose="pe" tom={li(c.d_apartamento) > 0.5 ? "verde" : "luz"} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={col - 0.2} linhas={[{ texto: "OS PONTINHOS", size: 96 }, { texto: "DO VIDRO", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={col + 0.25} ate={fai - 0.2} linhas={[{ texto: "O SOL", size: 120 }, { texto: "ESTRAGA A COLA", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fai + 0.25} ate={vir - 0.2} linhas={[{ texto: "A FAIXA", size: 112 }, { texto: "FAZ SOMBRA", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={aca - 0.2} linhas={[{ texto: "E A JANELA", size: 104 }, { texto: "DE CASA?", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.25} ate={bor - 0.2} linhas={[{ texto: "ESCOLHA A QUE", size: 92 }, { texto: "PEGA MAIS SOL", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={bor + 0.25} ate={mas - 0.2} linhas={[{ texto: "OLHE", size: 120 }, { texto: "A BORRACHA", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={mas + 0.25} ate={bol - 0.2} linhas={[{ texto: "OLHE", size: 120 }, { texto: "A MASSA", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={bol + 0.25} ate={deb - 0.2} linhas={[{ texto: "TINTA", size: 116 }, { texto: "COM BOLHA", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={deb + 0.25} ate={tro - 0.2} linhas={[{ texto: "NÃO SE", size: 112 }, { texto: "DEBRUCE", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tro + 0.25} ate={ved - 0.2} linhas={[{ texto: "PERGUNTE", size: 112 }, { texto: "AO DONO", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ved + 0.25} ate={fim - 0.2} linhas={[{ texto: "ÀS VEZES,", size: 108 }, { texto: "SÓ A VEDAÇÃO", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "QUEM PENSA", size: 104 }, { texto: "É VOCÊ", cor: "verde", size: 124 }]} top={250} respiro={20} />
    </div>
  );
};
