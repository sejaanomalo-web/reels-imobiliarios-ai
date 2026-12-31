import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0414-15 — "A bola de tênis já foi branca" (grade 14/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Bola branca → quadra → some na TV → nova cor em 1972 → quem vê de longe → computador × celular → braço esticado → branco no branco, escuro, letra miúda → cortina e luz, tirar texto, objeto de cor → colega → trocar → foto inteira.
 * A cor viva da bola aparece no verde da marca. Desenhos ilustrativos. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Bola de tênis (centro em 0, raio 150): `k` cor, `f` preenchimento 0–1. */
export const Bol: React.FC<{ x: number; y: number; s?: number; k: string; f?: number; o?: number; r?: number }> = ({ x, y, s = 1, k, f = 0, o = 1, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...L} stroke={k} strokeWidth={17} opacity={o}><circle r={150} fill={FUNDO} /><circle r={150} fill={k} fillOpacity={0.28 * f} /><path d="M-112 -100 Q-20 0 -112 100 M112 -100 Q20 0 112 100" /></g>;
/** Televisão (centro em 0, 620 × 400): `k` cor. */
const Tev: React.FC<{ x: number; y: number; s?: number; k: string; children?: React.ReactNode }> = ({ x, y, s = 1, k, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g {...L} stroke={k} strokeWidth={17}><rect x={-310} y={-200} width={620} height={400} rx={34} fill={FUNDO} /><path d="M-120 262 H120 M0 200 V262" /></g>{children}</g>;
/** Quadra em linhas (centro em 0, 480 × 260). */
const Qdr: React.FC<{ k: string }> = ({ k }) => <g {...L} stroke={k} strokeWidth={9}><path d="M-170 -130 H170 L250 130 H-250 Z M-206 -14 H206 M0 -130 V130" /></g>;
/** Foto de uma sala (centro em 0, 400 × 300): `k` cor do quadro, `c` cor dos traços, `v` objeto aceso. */
const Fot: React.FC<{ x: number; y: number; s?: number; k: string; c?: string; v?: string }> = ({ x, y, s = 1, k, c = NOIR.branco, v }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L}><rect x={-200} y={-150} width={400} height={300} rx={18} stroke={k} strokeWidth={17} fill={FUNDO} /><g stroke={c} strokeWidth={11}><path d="M-180 84 H180" /><rect x={-150} y={-104} width={110} height={104} /><path d="M-95 -104 V0" /><path d="M-30 84 V30 Q-30 8 -8 8 H110 Q132 8 132 30 V84" /></g>{v ? <path d="M-150 84 V34 H-88 V84 M-119 34 V-4 M-119 14 L-146 -8 M-119 14 L-92 -8" stroke={v} strokeWidth={14} fill={FUNDO} /> : null}</g>;
/** Celular (centro em 0, 230 × 440). */
const Tel: React.FC<{ x: number; y: number; s?: number; k: string; children?: React.ReactNode }> = ({ x, y, s = 1, k, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g {...L} stroke={k} strokeWidth={17}><rect x={-115} y={-220} width={230} height={440} rx={36} fill={FUNDO} /><path d="M-28 184 H28" strokeWidth={13} /></g>{children}</g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const qua = seg("tela") - 0.05, tev = c.t_sumia - 1.8, reg = seg("regra") - 0.05, lon = c.p_longe - 1.8, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, com = c.a_computador - 1.9, bra = c.a_braco - 1.9, por = c.a_porta + 0.1, coz = c.a_cozinha - 0.4, miu = c.a_miuda - 0.4, cor = c.a_cortina - 1.1, tex = c.a_texto - 0.5, obj = c.a_objeto - 1.7, col = c.a_colega - 1.6, tro = c.a_troque - 1.2, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, qua - 0.2), s2 = w(qua, tev - 0.2), s3 = w(tev, reg - 0.2), s4 = w(reg, lon - 0.2), s5 = w(lon, vir - 0.2), s6 = w(vir, aca - 0.2), s7 = w(aca, com - 0.2), s8 = w(com, bra - 0.2), s9 = w(bra, por - 0.2), s10 = w(por, coz - 0.2), s11 = w(coz, miu - 0.2), s12 = w(miu, cor - 0.2), s13 = w(cor, tex - 0.2), s14 = w(tex, obj - 0.2), s15 = w(obj, col - 0.2), s16 = w(col, tro - 0.2), s17 = w(tro, fim - 0.2), s18 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const q = Math.abs(Math.sin(t * 2.6));
  const H = (p: { v?: boolean }) => <Halo x={540} y={880} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_bola, s: 1.0, e: ease.inOut }, { t: c.h_branca, s: 1.02, e: ease.inOut }, { t: c.t_quadra, s: 1.0, e: ease.inOut }, { t: c.t_sumia, s: 1.02, e: ease.inOut }, { t: c.p_regra, s: 1.0, e: ease.inOut }, { t: c.p_amarelo, s: 1.02, e: ease.inOut }, { t: c.p_longe, s: 1.0, e: ease.inOut }, { t: c.v_mesmo, s: 1.02, e: ease.inOut }, { t: c.v_tela, s: 1.0, e: ease.inOut }, { t: c.a_anuncio, s: 1.02, e: ease.inOut }, { t: c.a_computador, s: 1.0, e: ease.inOut }, { t: c.a_celular, s: 1.02, e: ease.inOut }, { t: c.a_braco, s: 1.0, e: ease.inOut }, { t: c.a_cozinha, s: 1.02, e: ease.inOut }, { t: c.a_miuda, s: 1.0, e: ease.inOut }, { t: c.a_cortina, s: 1.02, e: ease.inOut }, { t: c.a_texto, s: 1.0, e: ease.inOut }, { t: c.a_objeto, s: 1.02, e: ease.inOut }, { t: c.a_colega, s: 1.0, e: ease.inOut }, { t: c.a_troque, s: 1.02, e: ease.inOut }, { t: c.d_boa, s: 1.0, e: ease.inOut }, { t: c.d_inteira, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · bola branca */}
          {s1 > 0.01 ? <g opacity={s1}><H /><path d="M280 1160 H800" {...L} stroke={NOIR.cinza} strokeWidth={13} /><Bol x={540} y={980 - 130 * q} s={1.14} k={NOIR.branco} f={li(c.h_branca) * 2} r={t * 40} /></g> : null}
          {/* 2 · na quadra */}
          {s2 > 0.01 ? <g opacity={s2}><H /><g transform="translate(540 960) scale(1.7)"><Qdr k={ac(c.t_quadra)} /></g><Bol x={420 + 230 * q} y={900 - 90 * Math.sin(q * Math.PI)} s={0.34} k={NOIR.branco} f={1} /></g> : null}
          {/* 3 · some na televisão */}
          {s3 > 0.01 ? <g opacity={s3}><H v /><Tev x={540} y={870} s={1.16} k={NOIR.branco}><Qdr k={NOIR.cinza} /><Bol x={-110 + 220 * q} y={-30} s={0.18} k={NOIR.branco} o={1 - 0.94 * prog(t, c.t_sumia - 0.7, 0.7)} /><g opacity={li(c.t_sumia + 0.2)}><Tx x={0} y={-22} s={150} cor={VIVA}>?</Tx></g></Tev></g> : null}
          {/* 4 · a regra aceita a cor viva */}
          {s4 > 0.01 ? <g opacity={s4}><H /><Bol x={540} y={850} s={1.2} k={ac(c.p_amarelo)} f={li(c.p_amarelo) * 2.4} r={t * 20} /><Tx x={540} y={1150} s={96} cor={ac(c.p_regra)}>1972</Tx></g> : null}
          {/* 5 · quem via de longe */}
          {s5 > 0.01 ? <g opacity={s5}><H /><Tev x={690} y={800} s={0.82} k={NOIR.branco}><Qdr k={NOIR.cinza} /><Bol x={-110 + 220 * q} y={-30} s={0.26} k={A.hex} f={2.6} /></Tev><Figura t={t} x={260} y={1110} s={0.9} pose="sentado" tom={li(c.p_longe) > 0.5 ? "verde" : "luz"} /><path d="M330 850 H400" {...L} stroke={ac(c.p_longe)} strokeWidth={13} strokeDasharray="4 26" /></g> : null}
          {/* 6 · mudou para a tela */}
          {s6 > 0.01 ? <g opacity={s6}><H /><Tev x={540} y={870} s={1.16} k={ac(c.v_tela)}><Qdr k={li(c.v_mesmo) > 0.5 ? NOIR.branco : NOIR.cinza} /><Bol x={-110 + 220 * q} y={-30} s={0.24} k={A.hex} f={2.6} /></Tev></g> : null}
          {/* 7 · o anúncio tem plateia */}
          {s7 > 0.01 ? <g opacity={s7}><H /><Fot x={540} y={790} s={1.0} k={ac(c.a_anuncio)} />{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${220 + i * 160} 1110)`} opacity={prog(t, c.a_anuncio + 0.3 + i * 0.14, 0.3)} {...L} stroke={A.hex} strokeWidth={13}><path d="M-52 0 Q0 -58 52 0 Q0 58 -52 0 Z" fill={FUNDO} /><circle r={15} /></g>)}</g> : null}
          {/* 8 · computador × celular */}
          {s8 > 0.01 ? <g opacity={s8}><H v={li(c.a_celular) > 0.5} /><g {...L} stroke={ac(c.a_computador)} strokeWidth={17}><rect x={130} y={640} width={560} height={400} rx={24} fill={FUNDO} /><path d="M410 1040 V1120 M290 1130 H530" /></g><Fot x={410} y={840} s={1.12} k={NOIR.cinza} /><g opacity={0.3 + 0.7 * li(c.a_celular)}><Tel x={840} y={960} s={0.78} k={li(c.a_celular) > 0.5 ? VIVA : NOIR.branco}><Fot x={0} y={-20} s={0.44} k={NOIR.cinza} /></Tel></g></g> : null}
          {/* 9 · estique o braço */}
          {s9 > 0.01 ? <g opacity={s9}><H /><g {...L} stroke={NOIR.branco} strokeWidth={18}><circle cx={250} cy={770} r={66} fill={FUNDO} /><path d="M250 836 V1070 M250 1070 L190 1180 M250 1070 L310 1180" /><path d={`M250 890 L${250 + 210 * prog(t, c.a_braco - 0.7, 0.7)} ${890 - 40 * prog(t, c.a_braco - 0.7, 0.7)} L${360 + 330 * prog(t, c.a_braco - 0.7, 0.7)} 860`} stroke={ac(c.a_braco)} strokeWidth={22} /></g><Tel x={440 + 330 * prog(t, c.a_braco - 0.7, 0.7)} y={850} s={0.62} k={ac(c.a_braco)}><Fot x={0} y={-10} s={0.42} k={NOIR.cinza} /></Tel></g> : null}
          {/* 10 · branco no branco */}
          {s10 > 0.01 ? <g opacity={s10}><H v /><rect x={220} y={630} width={640} height={540} rx={20} {...L} stroke={NOIR.branco} strokeWidth={17} fill={NOIR.branco} fillOpacity={0.86} /><g {...L} stroke="#C9CDD4" strokeWidth={13} opacity={1 - 0.86 * prog(t, por + 0.5, 0.8)}><rect x={430} y={730} width={220} height={440} /><circle cx={614} cy={960} r={12} /></g></g> : null}
          {/* 11 · cozinha escura */}
          {s11 > 0.01 ? <g opacity={s11}><H v /><rect x={220} y={630} width={640} height={540} rx={20} {...L} stroke={li(c.a_cozinha) > 0.5 ? VIVA : NOIR.branco} strokeWidth={17} fill={DS.cor.fundo.preto} /><g {...L} stroke={NOIR.cinza} strokeWidth={13} opacity={1 - 0.8 * prog(t, c.a_cozinha + 0.1, 0.8)}><path d="M270 960 H810 V1150 H270 Z M450 960 V1150 M630 960 V1150 M300 700 H500 V830 H300 Z M580 700 H780 V830 H580 Z" /></g></g> : null}
          {/* 12 · letra miúda */}
          {s12 > 0.01 ? <g opacity={s12}><H v /><Fot x={540} y={900} s={1.6} k={NOIR.branco} c={NOIR.cinza} /><g {...L} stroke={li(c.a_miuda) > 0.5 ? VIVA : NOIR.branco} strokeWidth={7}>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M300 ${790 + i * 40} ${Array.from({ length: 24 }, (_, j) => `l10 ${j % 2 ? 12 : -12} l${i % 2 ? 8 : 10} 0`).join(" ")}`} />)}</g></g> : null}
          {/* 13 · cortina e luz */}
          {s13 > 0.01 ? <g opacity={s13}><H /><g {...L} strokeWidth={16}><rect x={190} y={680} width={360} height={470} stroke={NOIR.branco} fill={FUNDO} /><path d="M370 680 V1150 M190 915 H550" stroke={NOIR.cinza} strokeWidth={11} />{[0, 1].map((i) => { const l = 180 - 120 * prog(t, c.a_cortina - 0.3, 0.7, ease.inOut); return <rect key={i} x={i ? 550 - l : 190} y={650} width={l} height={530} stroke={ac(c.a_cortina)} fill={FUNDO} />; })}<path d="M150 650 H590" stroke={ac(c.a_cortina)} strokeWidth={20} /></g><g transform="translate(790 640)" {...L} stroke={ac(c.a_cortina + 1.2)} strokeWidth={16}><path d="M0 0 V150 M-100 260 Q-84 150 0 150 Q84 150 100 260 Z" fill={FUNDO} /><g opacity={li(c.a_cortina + 1.2)}><path d="M0 310 V400 M-80 306 L-124 384 M80 306 L124 384" /></g></g></g> : null}
          {/* 14 · tire o texto */}
          {s14 > 0.01 ? <g opacity={s14}><H /><Fot x={540} y={900} s={1.6} k={ac(c.a_texto + 0.6)} c={NOIR.branco} /><g transform={`translate(${520 * prog(t, c.a_texto - 0.1, 0.8, ease.in)} ${-60 * prog(t, c.a_texto - 0.1, 0.8)}) rotate(${10 * prog(t, c.a_texto - 0.1, 0.8)} 540 860)`} opacity={1 - prog(t, c.a_texto + 0.3, 0.4)}><rect x={270} y={790} width={540} height={150} rx={14} {...L} stroke={VIVA} strokeWidth={14} fill={FUNDO} /><path d="M310 840 H770 M310 892 H640" {...L} stroke={VIVA} strokeWidth={14} /></g></g> : null}
          {/* 15 · objeto de cor */}
          {s15 > 0.01 ? <g opacity={s15}><H /><Fot x={540} y={900} s={1.6} k={NOIR.branco} c={NOIR.cinza} v={li(c.a_objeto) > 0.5 ? A.hex : undefined} /></g> : null}
          {/* 16 · colega de longe */}
          {s16 > 0.01 ? <g opacity={s16}><H /><Figura t={t} x={220} y={1130} s={0.92} pose="celular" tom="luz" /><path d="M330 1150 H740" {...L} stroke={NOIR.cinza} strokeWidth={13} strokeDasharray="4 30" /><Figura t={t} x={850} y={1130} s={0.92} pose="pe" tom={li(c.a_colega) > 0.5 ? "verde" : "luz"} /><g opacity={li(c.a_colega + 0.5)}><path d="M400 630 H880 V760 H800 L820 812 L744 760 H400 Z" {...L} stroke={A.hex} strokeWidth={14} fill={FUNDO} /><Tx x={640} y={718} s={64} cor={A.hex}>é a sala?</Tx></g></g> : null}
          {/* 17 · troque a foto */}
          {s17 > 0.01 ? <g opacity={s17}><H /><g opacity={1 - 0.6 * li(c.a_troque)}><Fot x={290} y={880} s={0.86} k={VIVA} c={NOIR.cinza} /></g><path d="M494 880 H590 m-34 -34 l34 34 l-34 34" {...L} stroke={ac(c.a_troque)} strokeWidth={20} /><g opacity={0.35 + 0.65 * li(c.a_troque)}><Fot x={790} y={880} s={0.86} k={ac(c.a_troque)} v={A.hex} /></g></g> : null}
          {/* 18 · chega inteira */}
          {s18 > 0.01 ? <g opacity={s18}><H /><Tel x={540} y={900} s={1.24} k={ac(c.d_inteira)}><Fot x={0} y={-20} s={0.47} k={ac(c.d_boa)} v={A.hex} /></Tel><g opacity={li(c.d_inteira)}><path d="M300 700 L252 660 M780 700 L828 660 M280 900 H220 M800 900 H860" {...L} stroke={A.hex} strokeWidth={16} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={qua - 0.2} linhas={[{ texto: "A BOLA JÁ FOI", size: 100 }, { texto: "BRANCA", cor: "verde", size: 136 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={qua + 0.2} ate={tev - 0.2} linhas={[{ texto: "NA QUADRA,", size: 112 }, { texto: "DAVA PARA VER", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tev + 0.2} ate={reg - 0.2} linhas={[{ texto: "NA TV,", size: 124 }, { texto: "ELA SUMIA", cor: "verde", size: 120 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={reg + 0.2} ate={lon - 0.2} linhas={[{ texto: "A REGRA MUDOU", size: 96 }, { texto: "A COR", cor: "verde", size: 140 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lon + 0.2} ate={vir - 0.2} linhas={[{ texto: "PARA QUEM VIA", size: 96 }, { texto: "DE LONGE", cor: "verde", size: 128 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.2} ate={aca - 0.2} linhas={[{ texto: "MUDOU PARA", size: 108 }, { texto: "A TELA", cor: "verde", size: 140 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.2} ate={com - 0.2} linhas={[{ texto: "O SEU ANÚNCIO", size: 96 }, { texto: "TEM PLATEIA", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={com + 0.2} ate={bra - 0.2} linhas={[{ texto: "VOCÊ VÊ GRANDE", size: 92 }, { texto: "ELE, PEQUENO", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={bra + 0.2} ate={por - 0.2} linhas={[{ texto: "ESTIQUE", size: 124 }, { texto: "O BRAÇO", cor: "verde", size: 128 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={por + 0.2} ate={coz - 0.2} linhas={[{ texto: "BRANCO NO", size: 112 }, { texto: "BRANCO SOME", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={coz + 0.2} ate={miu - 0.2} linhas={[{ texto: "O ESCURO", size: 120 }, { texto: "VIRA MANCHA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={miu + 0.2} ate={cor - 0.2} linhas={[{ texto: "LETRA MIÚDA", size: 108 }, { texto: "NINGUÉM LÊ", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cor + 0.2} ate={tex - 0.2} linhas={[{ texto: "1 · ABRA", size: 120 }, { texto: "E ACENDA", cor: "verde", size: 120 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tex + 0.2} ate={obj - 0.2} linhas={[{ texto: "2 · TIRE", size: 120 }, { texto: "O TEXTO", cor: "verde", size: 128 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={obj + 0.2} ate={col - 0.2} linhas={[{ texto: "3 · UM OBJETO", size: 96 }, { texto: "DE COR", cor: "verde", size: 136 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={col + 0.2} ate={tro - 0.2} linhas={[{ texto: "4 · PERGUNTE", size: 104 }, { texto: "A UM COLEGA", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tro + 0.2} ate={fim - 0.2} linhas={[{ texto: "DEMOROU?", size: 120 }, { texto: "TROQUE A FOTO", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.2} ate={c.cta_quer - 0.2} linhas={[{ texto: "TEM QUE CHEGAR", size: 88 }, { texto: "INTEIRA", cor: "verde", size: 136 }]} top={250} respiro={20} />
    </div>
  );
};
