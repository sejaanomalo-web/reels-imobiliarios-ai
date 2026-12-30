import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0318-15 — "A rede da janela vence" (grade 18/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Janela com rede e calendário sem data → criança, gato e sol no fio → três a cinco anos → família aliviada diante de oito anos → três perguntas ao dono → três sinais de perto → a verdade ao comprador → aviso por escrito → criança antes da vista → não protege, só acalma.
 * Rede e janela simplificadas. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Janela com rede (520 × 560, centro em 0): `k` cor da rede; `q` 0–1 rede rompida. */
export const Jan: React.FC<{ x: number; y: number; s?: number; k?: string; q?: number; o?: number; cid?: boolean }> = ({ x, y, s = 1, k = NOIR.branco, q = 0, o = 1, cid = true }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} {...L}>{cid ? <g stroke={NOIR.apagado} strokeWidth={9}><path d="M-236 250 V60 H-120 V250 M-90 250 V-20 H30 V250 M70 250 V110 H190 V250" /><circle cx={150} cy={-170} r={46} /></g> : null}<path d={Array.from({ length: 9 }, (_, i) => `M${-208 + i * 52} -262 V262`).join(" ") + " " + Array.from({ length: 10 }, (_, i) => `M-242 ${-234 + i * 52} H242`).join(" ")} stroke={k} strokeWidth={6} opacity={0.75} />{q > 0.03 ? <g opacity={q}><path d="M-60 -70 L30 -96 L110 -40 L120 60 L40 108 L-64 70 L-92 0 Z" fill={FUNDO} stroke="none" /><path d="M-52 -78 q18 26 2 44 M0 -92 q-6 26 14 40 M58 -86 q16 20 -2 40 M116 -22 q-26 6 -34 24 M112 44 q-28 -4 -40 12 M46 104 q-8 -26 8 -40 M-4 96 q14 -18 0 -38 M-70 58 q24 -4 34 -20 M-90 -10 q24 8 38 -4" stroke={VIVA} strokeWidth={8} /></g> : null}<rect x={-260} y={-280} width={520} height={560} rx={10} stroke={NOIR.branco} strokeWidth={18} /><path d="M-292 300 H292" stroke={NOIR.branco} strokeWidth={18} />{[-208, -104, 0, 104, 208].map((h) => <g key={h}><circle cx={h} cy={-256} r={10} stroke={k} strokeWidth={6} fill={FUNDO} /><circle cx={h} cy={256} r={10} stroke={k} strokeWidth={6} fill={FUNDO} /></g>)}</g>;
/** Gato sentado (~170 × 220, base em 0). */
const Gat: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={13}><path d="M-58 0 Q-74 -90 -30 -126 Q-52 -150 -44 -214 L-18 -190 H18 L44 -214 Q52 -150 30 -126 Q74 -90 58 0 Z" fill={FUNDO} /><path d="M58 -8 Q118 -10 112 -74" /><circle cx={-17} cy={-164} r={6} fill={k} stroke="none" /><circle cx={17} cy={-164} r={6} fill={k} stroke="none" /></g>;
/** Sol com raios. */
const Sol: React.FC<{ x: number; y: number; s?: number; k: string; t: number }> = ({ x, y, s = 1, k, t }) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${t * 8})`} {...L} stroke={k} strokeWidth={14}><circle r={56} fill={FUNDO} />{Array.from({ length: 8 }, (_, i) => <path key={i} transform={`rotate(${i * 45})`} d="M0 -84 V-116" />)}</g>;
/** Calendário (260 × 260, centro em 0) com texto grande. */
const Cal: React.FC<{ x: number; y: number; s?: number; k: string; tx: string; sz?: number }> = ({ x, y, s = 1, k, tx, sz = 130 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g {...L} stroke={k} strokeWidth={14}><rect x={-130} y={-120} width={260} height={250} rx={18} fill={FUNDO} /><path d="M-130 -56 H130 M-66 -146 V-96 M66 -146 V-96" /></g><Tx x={0} y={86} s={sz} cor={k}>{tx}</Tx></g>;
/** Lupa (raio 130) com conteúdo. */
const Lup: React.FC<{ x: number; y: number; k: string; o: number; children: React.ReactNode }> = ({ x, y, k, o, children }) => <g transform={`translate(${x} ${y})`} opacity={o} {...L}><circle r={134} stroke={k} strokeWidth={16} fill={FUNDO} /><path d="M96 98 L160 168" stroke={k} strokeWidth={26} />{children}</g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const sol = seg("sol") - 0.05, ano = seg("anos") - 0.05, vir = seg("virada") - 0.05, per = seg("acao") - 0.05, olh = c.a_fio - 1.55, ver = c.a_verdade - 1.95, esc = c.a_escrito - 0.85, fil = c.a_filho - 1.45, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, sol - 0.2), s2 = w(sol, ano - 0.2), s3 = w(ano, vir - 0.2), s4 = w(vir, per - 0.2), s5 = w(per, olh - 0.2), s6 = w(olh, ver - 0.2), s7 = w(ver, esc - 0.2), s8 = w(esc, fil - 0.2), s9 = w(fil, fim - 0.2), s10 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const an = (n: number) => 170 + n * 106;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_rede, s: 1.0, e: ease.inOut }, { t: c.h_data, s: 1.02, e: ease.inOut }, { t: c.t_crianca, s: 1.0, e: ease.inOut }, { t: c.t_gato, s: 1.02, e: ease.inOut }, { t: c.t_sol, s: 1.0, e: ease.inOut }, { t: c.p_cinco, s: 1.02, e: ease.inOut }, { t: c.p_nova, s: 1.0, e: ease.inOut }, { t: c.v_aliviada, s: 1.02, e: ease.inOut }, { t: c.v_oito, s: 1.0, e: ease.inOut }, { t: c.a_instalou, s: 1.02, e: ease.inOut }, { t: c.a_empresa, s: 1.0, e: ease.inOut }, { t: c.a_nota, s: 1.02, e: ease.inOut }, { t: c.a_fio, s: 1.0, e: ease.inOut }, { t: c.a_gancho, s: 1.02, e: ease.inOut }, { t: c.a_canto, s: 1.0, e: ease.inOut }, { t: c.a_verdade, s: 1.02, e: ease.inOut }, { t: c.a_escrito, s: 1.0, e: ease.inOut }, { t: c.a_filho, s: 1.02, e: ease.inOut }, { t: c.d_velha, s: 1.0, e: ease.inOut }, { t: c.d_acalma, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a janela e a data */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={400} y={860} r={460} p={0.5} cor={A.hex} /><Jan x={380} y={860} s={0.98} k={ac(c.h_rede + 0.6)} /><g opacity={0.35 + 0.65 * li(c.h_data)}><Cal x={825} y={840} s={0.96} k={li(c.h_data) > 0.5 ? VIVA : NOIR.cinza} tx="?" sz={150} /></g><Tx x={825} y={1080} s={54} cor={VIVA} o={li(c.h_data - 0.3)}>que dia?</Tx></g> : null}
          {/* 2 · criança, gato e sol */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={760} y={640} r={420} p={0.35 + 0.35 * li(c.t_sol)} cor={li(c.t_sol) > 0.5 ? VIVA : A.hex} /><Jan x={540} y={840} s={1.02} k={li(c.t_sol) > 0.5 ? VIVA : NOIR.branco} cid={false} /><Sol x={905} y={650} s={0.95} k={li(c.t_sol) > 0.5 ? VIVA : NOIR.cinza} t={t} /><Gat x={680} y={1140} s={0.98} k={ac(c.t_gato)} /></g> : null}
          {/* 3 · três a cinco anos */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><path d={`M${an(0)} 900 H${an(7)}`} {...L} stroke={NOIR.cinza} strokeWidth={14} /><path d={`M${an(0)} 900 H${an(0) + (an(5) - an(0)) * prog(t, c.p_cinco - 1.2, 1.1, ease.inOut)}`} {...L} stroke={A.hex} strokeWidth={22} />{[0, 1, 2, 3, 4, 5, 6, 7].map((n) => <g key={n}><path d={`M${an(n)} 868 V932`} {...L} stroke={n >= 3 && n <= 5 && li(c.p_cinco) > 0.5 ? A.hex : NOIR.cinza} strokeWidth={12} /><Tx x={an(n)} y={1010} s={n >= 3 && n <= 5 ? 70 : 50} cor={n >= 3 && n <= 5 && li(c.p_cinco) > 0.5 ? A.hex : NOIR.cinza}>{String(n)}</Tx></g>)}<Tx x={540} y={1130} s={58}>anos de uso</Tx><g opacity={0.35 + 0.65 * li(c.p_nova)}><Jan x={an(6) + 20} y={690} s={0.42} k={li(c.p_nova) > 0.5 ? VIVA : NOIR.cinza} cid={false} /></g><Tx x={390} y={700} s={56} cor={VIVA} o={li(c.p_nova - 0.3)}>parece nova</Tx></g> : null}
          {/* 4 · alívio e oito anos */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={720} y={840} r={460} p={0.55} cor={li(c.v_oito) > 0.5 ? VIVA : A.hex} /><Jan x={730} y={840} s={0.92} k={li(c.v_oito) > 0.5 ? VIVA : A.hex} />{li(c.v_oito) > 0.03 ? <g transform={`translate(730 850) rotate(-7) scale(${1.25 - 0.25 * li(c.v_oito)})`} opacity={li(c.v_oito)}><rect x={-185} y={-84} width={370} height={168} rx={24} {...L} stroke={VIVA} strokeWidth={16} fill={FUNDO} /><Tx x={0} y={36} s={96} cor={VIVA}>8 anos</Tx></g> : null}</g> : null}
          {/* 5 · três perguntas */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={600} y={860} r={480} p={0.5} cor={A.hex} />{([["quando?", c.a_instalou], ["que empresa?", c.a_empresa], ["tem a nota?", c.a_nota]] as [string, number][]).map(([a, k], i) => <g key={a} transform={`translate(390 ${600 + i * 196})`} opacity={0.45 + 0.55 * li(k)}><rect x={0} y={0} width={580} height={160} rx={26} {...L} stroke={ac(k)} strokeWidth={14} fill={FUNDO} /><Tx x={290} y={104} s={70} cor={ac(k)}>{a}</Tx></g>)}</g> : null}
          {/* 6 · três sinais */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.5} cor={VIVA} /><Lup x={300} y={700} k={vv(c.a_fio)} o={0.45 + 0.55 * li(c.a_fio)}><path d="M-100 40 L-20 10 M20 -10 L100 -40" stroke={NOIR.branco} strokeWidth={18} /><path d="M-20 10 q22 -34 8 -58 M-20 10 q30 -6 36 -30 M20 -10 q-28 14 -26 44 M20 -10 q-6 32 18 56" stroke={vv(c.a_fio)} strokeWidth={9} /></Lup><Lup x={770} y={700} k={vv(c.a_gancho)} o={0.45 + 0.55 * li(c.a_gancho)}><path d="M0 -104 V-20 Q0 46 44 46 Q80 46 78 4" stroke={vv(c.a_gancho)} strokeWidth={22} /><path d="M-50 -104 H50" stroke={NOIR.branco} strokeWidth={18} />{[[-46, 10], [-28, 60], [6, 88]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={8} fill={vv(c.a_gancho)} stroke="none" />)}</Lup><Lup x={540} y={1000} k={vv(c.a_canto)} o={0.45 + 0.55 * li(c.a_canto)}><path d="M-92 -86 H88 V92" stroke={NOIR.branco} strokeWidth={18} /><path d="M-80 -40 L10 20 L36 100 M-30 -80 L-18 0 M-96 20 L10 20 M-40 104 L-18 0" stroke={vv(c.a_canto)} strokeWidth={10} /></Lup><Tx x={262} y={905} s={50} cor={vv(c.a_fio)}>desfiado</Tx><Tx x={835} y={935} s={48} cor={vv(c.a_gancho)}>ferrugem</Tx><Tx x={236} y={1040} s={46} cor={vv(c.a_canto)}>canto solto</Tx></g> : null}
          {/* 7 · a verdade */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={820} r={480} p={0.55} cor={A.hex} /><g opacity={0.35 + 0.65 * li(c.a_verdade)}><path d="M150 560 H930 Q965 560 965 595 V785 Q965 820 930 820 H400 L330 890 L336 820 H150 Q115 820 115 785 V595 Q115 560 150 560 Z" {...L} stroke={ac(c.a_verdade)} strokeWidth={15} fill={FUNDO} /><Tx x={540} y={666} s={68} o={0.4 + 0.6 * li(c.a_verdade + 0.5)}>tem rede,</Tx><Tx x={540} y={766} s={68} cor={A.hex} o={0.2 + 0.8 * li(c.a_verdade + 1.2)}>mas troque antes</Tx></g></g> : null}
          {/* 8 · por escrito */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><rect x={300} y={550} width={480} height={630} rx={54} {...L} stroke={NOIR.branco} strokeWidth={17} fill={FUNDO} /><path d="M480 600 H600" {...L} stroke={NOIR.cinza} strokeWidth={13} /><rect x={345} y={660} width={390} height={330} rx={28} {...L} stroke={ac(c.a_escrito)} strokeWidth={13} fill={FUNDO} /><Tx x={540} y={740} s={48}>rede antiga:</Tx><Tx x={540} y={806} s={48}>trocar antes</Tx><Tx x={540} y={872} s={48}>da mudança</Tx><Tx x={540} y={958} s={52} cor={A.hex} o={li(c.a_escrito + 0.9)}>18/03</Tx><path d="M610 1070 l26 28 l54 -62" {...L} stroke={A.hex} strokeWidth={18} opacity={li(c.a_escrito + 0.5)} /></g> : null}
          {/* 9 · antes da vista */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={420} y={960} r={460} p={0.6} cor={A.hex} /><Jan x={690} y={830} s={0.94} k={A.hex} o={0.8} /></g> : null}
          {/* 10 · só acalma */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={330} y={820} r={440} p={0.55} cor={VIVA} /><Jan x={325} y={800} s={0.8} k={vv(c.d_velha)} q={li(c.d_velha)} cid={false} /><Tx x={325} y={1130} s={58} cor={VIVA} o={li(c.d_velha + 0.4)}>não protege</Tx><Tx x={775} y={1185} s={58} o={li(c.d_acalma)}>só acalma</Tx></g> : null}
        </svg>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s2 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={420} y={1140} s={0.72} pose="apontando" tom={li(c.t_crianca) > 0.5 ? "verde" : "luz"} /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s4 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={190} y={1150} s={1.02} pose={t > c.v_aliviada - 0.4 && t < c.v_oito - 0.3 ? "bracosAbertos" : "pe"} tom="luz" /><Figura t={t} x={370} y={1150} s={0.62} pose="pe" tom="cinza" /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s5 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={215} y={1160} s={1.2} pose="apontando" tom="luz" /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s7 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={300} y={1185} s={0.9} pose="apontando" tom="luz" /><Figura t={t} x={740} y={1185} s={0.9} pose="pe" tom="cinza" /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s9 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={250} y={1170} s={1.2} pose="pe" tom="luz" /><Figura t={t} x={440} y={1170} s={0.78} pose={t > c.a_filho - 0.3 ? "bracosAbertos" : "pe"} tom="verde" /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s10 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={775} y={1090} s={1.15} pose={t > c.d_acalma - 0.4 ? "bracosAbertos" : "pe"} tom="cinza" /></svg></div>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={sol - 0.2} linhas={[{ texto: "A REDE", size: 104 }, { texto: "TEM PRAZO", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sol + 0.25} ate={ano - 0.2} linhas={[{ texto: "O SOL", size: 104 }, { texto: "RESSECA O FIO", cor: "verde", size: 84 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ano + 0.25} ate={vir - 0.2} linhas={[{ texto: "MUITAS DURAM", size: 86 }, { texto: "DE 3 A 5 ANOS", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={per - 0.2} linhas={[{ texto: "NINGUÉM", size: 98 }, { texto: "CONTOU A IDADE", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={per + 0.25} ate={olh - 0.2} linhas={[{ texto: "PERGUNTE", size: 98 }, { texto: "AO DONO", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={olh + 0.25} ate={ver - 0.2} linhas={[{ texto: "OLHE DE PERTO", size: 84 }, { texto: "SEM SE APOIAR", cor: "verde", size: 84 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ver + 0.25} ate={esc - 0.2} linhas={[{ texto: "NINGUÉM SABE?", size: 84 }, { texto: "DIGA A VERDADE", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={esc + 0.25} ate={fil - 0.2} linhas={[{ texto: "MANDE", size: 98 }, { texto: "POR ESCRITO", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fil + 0.25} ate={fim - 0.2} linhas={[{ texto: "VALE MAIS", size: 98 }, { texto: "DO QUE A VISTA", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "REDE VELHA", size: 96 }, { texto: "SÓ ACALMA", cor: "verde", size: 98 }]} top={250} respiro={20} />
    </div>
  );
};
