import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0407-15 — "Por que o túnel tem mais luz na entrada?" (grade 07/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Boca do túnel acesa → sol e buraco preto → olho e luzes diminuindo → cliente na porta e sala escura → a casa ou o olho → cortinas → um minuto na porta e planta → pergunta da luz → verdade e lâmpada → varanda por último → túnel e porta.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
const arco = (r: number, cy = 880) => `M${540 - r} ${1180 - (300 - r) * 0.55} V${cy + (300 - r) * 0.3} A${r} ${r} 0 0 1 ${540 + r} ${cy + (300 - r) * 0.3} V${1180 - (300 - r) * 0.55}`;
/** Túnel de frente (centro x 540, y 580–1180): `e` luz da entrada 0–1, `b` buraco preto 0–1. */
export const Tun: React.FC<{ e: number; b?: number }> = ({ e, b = 0 }) => <g><path d="M120 1180 H960" {...L} strokeWidth={18} /><path d={`${arco(300)} Z`} {...L} strokeWidth={22} stroke={b > 0.5 ? VIVA : NOIR.branco} fill={FUNDO} />{b > 0.5 ? <path d={`${arco(262)} Z`} fill={NOIR.fundo} stroke={VIVA} strokeWidth={9} /> : <g>{[214, 146, 92].map((r) => <path key={r} d={arco(r)} {...L} stroke={NOIR.cinza} strokeWidth={11} />)}<path d="M540 1168 V1130 M540 1112 V1086 M540 1074 V1056" {...L} strokeWidth={13} />{[[254, 58, 1], [180, 34, 0.6], [119, 16, 0.3]].map(([r, z, o], i) => [-0.62, -0.22, 0.22, 0.62].map((a) => { const y = 880 + (300 - r) * 0.3 - r * Math.cos(a), x = 540 + r * Math.sin(a), k = e > 0.5; return <circle key={`${i}${a}`} cx={x} cy={y} r={z * 0.5} fill={k ? A.hex : NOIR.branco} opacity={k ? o : 0.35} />; }))}</g>}</g>;
/** Sol (centro em 0). */
const Sol: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><circle r={46} fill={FUNDO} />{Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 -68 V-96" transform={`rotate(${i * 45})`} />)}</g>;
/** Olho (centro em 0, ~560 × 300): `p` pupila 0 fechada–1 aberta. */
export const Olh: React.FC<{ x: number; y: number; s?: number; p: number; k: string }> = ({ x, y, s = 1, p, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L}><path d="M-270 0 Q0 -250 270 0 Q0 250 -270 0 Z" stroke={NOIR.branco} strokeWidth={20} fill={FUNDO} /><circle r={104} stroke={k} strokeWidth={17} /><circle r={24 + 52 * p} fill={k} stroke="none" /></g>;
/** Porta aberta (base em 0, ~230 × 430). */
const Prt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L}><path d="M-120 0 V-440 H120 V0" stroke={k} strokeWidth={20} /><path d="M120 -440 L196 -396 V40 L120 0" stroke={k} strokeWidth={15} fill={FUNDO} /></g>;
/** Janela com cortinas: `a` abertura 0–1. */
const Ctn: React.FC<{ a: number; k: string }> = ({ a, k }) => <g><rect x={270} y={690} width={540} height={470} {...L} strokeWidth={18} fill={FUNDO} /><path d="M540 690 V1160 M270 925 H810" {...L} strokeWidth={12} stroke={NOIR.cinza} /><Sol x={640} y={820} s={0.9 * Math.max(0.001, a)} k={A.hex} /><path d="M200 650 H880" {...L} strokeWidth={22} />{[-1, 1].map((d) => { const w = 280 - 190 * a, x0 = 540 + d * 290; return <g key={d}><path d={`M${x0} 660 H${x0 - d * w} V1176 H${x0} Z`} {...L} stroke={k} strokeWidth={15} fill={FUNDO} />{[1, 2, 3].map((i) => <path key={i} d={`M${x0 - (d * w * i) / 4} 676 V1160`} {...L} stroke={k} strokeWidth={9} />)}</g>; })}</g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const sol = seg("sol") - 0.05, olh = seg("olho") - 0.05, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, cor = c.a_cortinas - 1.0, min = c.a_minuto - 1.6, sal = c.a_sala - 1.0, ver = c.a_verdade - 2.1, vrd = c.a_varanda - 1.1, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, sol - 0.2), s2 = w(sol, olh - 0.2), s3 = w(olh, vir - 0.2), s4 = w(vir, aca - 0.2), s5 = w(aca, cor - 0.2), s6 = w(cor, min - 0.2), s7 = w(min, sal - 0.2), s8 = w(sal, ver - 0.2), s9 = w(ver, vrd - 0.2), s10 = w(vrd, fim - 0.2), s11 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={870} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_tunel, s: 1.0, e: ease.inOut }, { t: c.h_entrada, s: 1.02, e: ease.inOut }, { t: c.t_sol, s: 1.0, e: ease.inOut }, { t: c.t_buraco, s: 1.02, e: ease.inOut }, { t: c.p_olho, s: 1.0, e: ease.inOut }, { t: c.p_diminuindo, s: 1.02, e: ease.inOut }, { t: c.v_cliente, s: 1.0, e: ease.inOut }, { t: c.v_escura, s: 1.02, e: ease.inOut }, { t: c.a_olho, s: 1.0, e: ease.inOut }, { t: c.a_cortinas, s: 1.02, e: ease.inOut }, { t: c.a_minuto, s: 1.0, e: ease.inOut }, { t: c.a_planta, s: 1.02, e: ease.inOut }, { t: c.a_sala, s: 1.0, e: ease.inOut }, { t: c.a_luz, s: 1.02, e: ease.inOut }, { t: c.a_verdade, s: 1.0, e: ease.inOut }, { t: c.a_lampada, s: 1.02, e: ease.inOut }, { t: c.a_varanda, s: 1.0, e: ease.inOut }, { t: c.d_tunel, s: 1.02, e: ease.inOut }, { t: c.d_tempo, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · boca do túnel */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Tun e={li(c.h_entrada)} /></g> : null}
          {/* 2 · sol e buraco */}
          {s2 > 0.01 ? <g opacity={s2}><H v={li(c.t_buraco) > 0.5} /><Sol x={170} y={690} s={1.0} k={li(c.t_buraco) > 0.5 ? NOIR.branco : ac(c.t_sol)} /><Tun e={0} b={li(c.t_buraco - 0.8)} />{li(c.t_buraco - 0.1) > 0.5 ? <Tx x={540} y={990} s={190} cor={VIVA}>?</Tx> : null}</g> : null}
          {/* 3 · olho e luzes que diminuem */}
          {s3 > 0.01 ? <g opacity={s3}><H /><Olh x={540} y={750} s={0.92} p={prog(t, c.p_olho, 3.2, ease.inOut)} k={ac(c.p_olho)} />{[0, 1, 2, 3, 4, 5].map((i) => { const h = 200 - i * 32, q = li(c.p_diminuindo - 2.0 + i * 0.4); return <rect key={i} x={196 + i * 118} y={1180 - h} width={76} height={h} rx={12} {...L} stroke={q > 0.5 ? A.hex : NOIR.cinza} strokeWidth={13} fill={q > 0.5 ? A.hex : FUNDO} fillOpacity={q > 0.5 ? 0.9 - i * 0.15 : 1} />; })}</g> : null}
          {/* 4 · cliente na porta */}
          {s4 > 0.01 ? <g opacity={s4}><H v={li(c.v_escura) > 0.5} /><Sol x={190} y={680} s={1.0} k={ac(c.v_cliente)} /><path d="M110 1180 H970" {...L} strokeWidth={18} /><rect x={470} y={620} width={490} height={560} {...L} stroke={vv(c.v_escura)} strokeWidth={18} fill={li(c.v_escura) > 0.5 ? NOIR.fundo : FUNDO} /><path d="M470 1180 V800 H440" {...L} stroke={vv(c.v_escura)} strokeWidth={14} strokeDasharray="28 22" /><Figura t={t} x={310} y={1172} s={1.2} pose="pe" tom={li(c.v_cliente) > 0.5 ? "verde" : "luz"} />{li(c.v_escura) > 0.5 ? <Tx x={715} y={920} s={96} cor={VIVA}>escura</Tx> : <path d="M640 1160 V1060 H850 V1160 M664 1060 V990 H826 V1060" {...L} stroke={NOIR.cinza} strokeWidth={14} />}</g> : null}
          {/* 5 · a casa ou o olho */}
          {s5 > 0.01 ? <g opacity={s5}><H /><g opacity={li(c.a_olho) > 0.5 ? 0.45 : 1} {...L} strokeWidth={18}><path d="M190 1160 V900 L330 780 L470 900 V1160 Z" fill={FUNDO} /><path d="M290 1160 V1030 H370 V1160" strokeWidth={14} /></g><Olh x={730} y={960} s={0.68} p={0.5 + 0.4 * li(c.a_olho)} k={ac(c.a_olho)} /><Tx x={330} y={720} s={64} cor={NOIR.cinza}>casa?</Tx><Tx x={730} y={720} s={64} cor={ac(c.a_olho)}>olho</Tx></g> : null}
          {/* 6 · cortinas */}
          {s6 > 0.01 ? <g opacity={s6}><H /><Ctn a={prog(t, c.a_cortinas - 0.2, 1.0, ease.inOut)} k={ac(c.a_cortinas)} /></g> : null}
          {/* 7 · um minuto na porta */}
          {s7 > 0.01 ? <g opacity={s7}><H /><path d="M110 1180 H970" {...L} strokeWidth={18} /><Prt x={752} y={1172} s={0.92} k={NOIR.branco} /><Figura t={t} x={270} y={1172} s={1.2} pose="pe" tom="luz" /><Figura t={t} x={500} y={1172} s={1.2} pose="apontando" flip tom="verde" /><g {...L} stroke={ac(c.a_minuto)} strokeWidth={16}><circle cx={385} cy={690} r={84} fill={FUNDO} /><path d="M385 690 V632" transform={`rotate(${360 * prog(t, c.a_minuto - 0.2, 2.6, ease.linear)} 385 690)`} /></g>{li(c.a_planta) > 0.5 ? <g {...L} stroke={A.hex} strokeWidth={14}><rect x={318} y={900} width={134} height={104} rx={8} fill={FUNDO} /><path d="M380 900 V960 H452" strokeWidth={10} /></g> : null}</g> : null}
          {/* 8 · sala e pergunta */}
          {s8 > 0.01 ? <g opacity={s8}><H /><path d="M110 1180 H970" {...L} strokeWidth={18} /><rect x={150} y={760} width={250} height={250} {...L} stroke={ac(c.a_sala)} strokeWidth={17} fill={FUNDO} /><path d="M275 760 V1010 M150 885 H400" {...L} stroke={ac(c.a_sala)} strokeWidth={12} /><Figura t={t} x={540} y={1172} s={1.2} pose="pe" tom="verde" /><Figura t={t} x={820} y={1172} s={1.2} pose="pe" tom="luz" /><g opacity={li(c.a_luz - 0.8)}><path d="M470 600 H930 Q960 600 960 630 V730 Q960 760 930 760 H640 L574 812 L584 760 H470 Q440 760 440 730 V630 Q440 600 470 600 Z" {...L} stroke={A.hex} strokeWidth={15} fill={FUNDO} /><Tx x={700} y={708} s={76} cor={A.hex}>e a luz?</Tx></g></g> : null}
          {/* 9 · verdade e lâmpada */}
          {s9 > 0.01 ? <g opacity={s9}><H v={li(c.a_verdade) < 0.5} /><path d="M540 580 V680" {...L} strokeWidth={14} /><path d="M400 820 Q400 680 540 680 Q680 680 680 820 Z" {...L} strokeWidth={18} stroke={ac(c.a_lampada)} fill={FUNDO} />{li(c.a_lampada) > 0.5 ? <path d="M400 836 L250 1176 H830 L680 836 Z" fill={A.hex} opacity={0.24} /> : null}<path d="M110 1180 H970" {...L} strokeWidth={18} /><Figura t={t} x={430} y={1172} s={1.05} pose="apontando" tom="verde" /><Figura t={t} x={690} y={1172} s={1.05} pose="pe" tom="luz" /><Tx x={250} y={720} s={64} cor={li(c.a_verdade) > 0.5 ? A.hex : VIVA}>{li(c.a_verdade) > 0.5 ? "é escura" : "escura?"}</Tx></g> : null}
          {/* 10 · varanda por último */}
          {s10 > 0.01 ? <g opacity={s10}><H />{(["sala", "quartos", "varanda"]).map((a, i) => { const u = i === 2 && li(c.a_varanda) > 0.5; return <g key={a} transform={`translate(0 ${i * 200})`}><rect x={180} y={600} width={720} height={164} rx={28} {...L} stroke={u ? A.hex : i === 2 ? NOIR.branco : NOIR.cinza} strokeWidth={u ? 22 : 15} fill={FUNDO} /><Tx x={286} y={712} s={84} cor={u ? A.hex : NOIR.cinza}>{String(i + 1)}</Tx><Tx x={580} y={710} s={80} cor={u ? A.hex : NOIR.branco}>{a}</Tx></g>; })}</g> : null}
          {/* 11 · túnel e porta */}
          {s11 > 0.01 ? <g opacity={s11}><H /><g transform="translate(-30 330) scale(0.6)" opacity={li(c.d_tempo + 0.4) > 0.5 ? 0.5 : 1}><Tun e={li(c.d_tunel)} /></g><g opacity={0.35 + 0.65 * li(c.d_tempo)}><Prt x={760} y={1038} s={0.84} k={ac(c.d_tempo + 0.4)} /><Figura t={t} x={760} y={1032} s={0.95} pose="pe" tom={li(c.d_tempo + 0.4) > 0.5 ? "verde" : "luz"} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={sol - 0.2} linhas={[{ texto: "O TÚNEL BRILHA", size: 88 }, { texto: "NA ENTRADA", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sol + 0.25} ate={olh - 0.2} linhas={[{ texto: "SEM ESSA LUZ,", size: 92 }, { texto: "UM BURACO", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={olh + 0.25} ate={vir - 0.2} linhas={[{ texto: "O OLHO PEDE", size: 100 }, { texto: "TEMPO", cor: "verde", size: 128 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={aca - 0.2} linhas={[{ texto: "ELE TAMBÉM", size: 100 }, { texto: "VEM DO SOL", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.25} ate={cor - 0.2} linhas={[{ texto: "TALVEZ SEJA", size: 100 }, { texto: "O OLHO", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cor + 0.25} ate={min - 0.2} linhas={[{ texto: "CHEGUE ANTES", size: 92 }, { texto: "E ABRA TUDO", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={min + 0.25} ate={sal - 0.2} linhas={[{ texto: "UM MINUTO", size: 108 }, { texto: "NA PORTA", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sal + 0.25} ate={ver - 0.2} linhas={[{ texto: "SÓ AGORA,", size: 108 }, { texto: "PERGUNTE", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ver + 0.25} ate={vrd - 0.2} linhas={[{ texto: "AINDA ESCURA?", size: 88 }, { texto: "DIGA A VERDADE", cor: "verde", size: 84 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vrd + 0.25} ate={fim - 0.2} linhas={[{ texto: "A VARANDA", size: 108 }, { texto: "POR ÚLTIMO", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "DÊ TEMPO", size: 112 }, { texto: "PARA O OLHO", cor: "verde", size: 104 }]} top={250} respiro={20} />
    </div>
  );
};
