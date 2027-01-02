import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0423-15 — "A lata veio antes do abridor" (grade 23/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Lata sem abridor → martelo e talhadeira → baioneta → contrato dentro da lata → anexo → some → três linhas → o que é, onde olhar, o que fazer → gravar a tela → quem explica → 1858 → comer → lata fechada.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Lata (centro em 0, 320 × 440): `k` cor do rótulo, `q` tampa aberta 0–1. */
export const Lat: React.FC<{ x: number; y: number; s?: number; k: string; q?: number; children?: React.ReactNode }> = ({ x, y, s = 1, k, q = 0, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-160 -170 V170 Q-160 220 0 220 Q160 220 160 170 V-170" {...L} stroke={NOIR.branco} strokeWidth={19} fill={FUNDO} /><ellipse cx={0} cy={-170} rx={160} ry={48} {...L} stroke={NOIR.branco} strokeWidth={19} fill={FUNDO} />{q > 0 ? <ellipse cx={-150 * q} cy={-170 - 96 * q} rx={150} ry={42} transform={`rotate(${-34 * q} ${-150 * q} ${-170 - 96 * q})`} {...L} stroke={k} strokeWidth={17} fill={FUNDO} /> : <ellipse cx={0} cy={-170} rx={112} ry={28} {...L} stroke={NOIR.cinza} strokeWidth={11} />}<path d="M-160 -70 Q0 -26 160 -70 V90 Q0 134 -160 90 Z" {...L} stroke={k} strokeWidth={17} fill={FUNDO} />{children}</g>;
/** Abridor (centro em 0, ~300 de comprimento). */
const Abd: React.FC<{ x: number; y: number; s?: number; r?: number; k: string; d?: boolean }> = ({ x, y, s = 1, r = 0, k, d = false }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...L} stroke={k} strokeWidth={19} strokeDasharray={d ? "26 24" : undefined}><path d="M-30 20 L-130 190 M30 20 L130 190" strokeWidth={28} /><circle cx={0} cy={-20} r={50} fill={FUNDO} /><path d="M0 -50 V10 M-30 -20 H30" strokeWidth={13} /><path d="M60 -60 H130" /></g>;
/** Folha com título (centro em 0, 360 × 460): `f` linha acesa. */
const Flh: React.FC<{ x: number; y: number; s?: number; k: string; f?: number; children?: React.ReactNode }> = ({ x, y, s = 1, k, f = -1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-180 -230 H100 L180 -150 V230 H-180 Z M100 -230 V-150 H180" {...L} stroke={NOIR.branco} strokeWidth={17} fill={FUNDO} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-124 ${-120 + i * 70} H${i % 2 ? 60 : 124}`} {...L} stroke={i === f ? k : NOIR.cinza} strokeWidth={i === f ? 30 : 15} />)}{children}</g>;
/** Celular (centro em 0, 320 × 520). */
const Cel: React.FC<{ x: number; y: number; s?: number; children?: React.ReactNode }> = ({ x, y, s = 1, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-160} y={-260} width={320} height={520} rx={48} {...L} stroke={NOIR.branco} strokeWidth={17} fill={FUNDO} /><path d="M-40 -216 H40" {...L} stroke={NOIR.cinza} strokeWidth={13} />{children}</g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const mar = seg("martelo") - 0.05, bai = seg("baioneta") - 0.05, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, olh = c.a_olhos - 1.9, lin = c.a_linhas - 0.8, his = c.a_historia - 1.7, nom = c.a_nome - 2.4, ok = c.a_ok - 1.9, tel = c.a_tela - 1.4, lei = c.a_lei - 1.3, abr = c.a_veio - 2.6, com = c.a_comer - 2.5, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, mar - 0.2), s2 = w(mar, bai - 0.2), s3 = w(bai, vir - 0.2), s4 = w(vir, aca - 0.2), s5 = w(aca, olh - 0.2), s6 = w(olh, lin - 0.2), s7 = w(lin, his - 0.2), s8 = w(his, nom - 0.2), s9 = w(nom, ok - 0.2), s10 = w(ok, tel - 0.2), s11 = w(tel, lei - 0.2), s12 = w(lei, abr - 0.2), s13 = w(abr, com - 0.2), s14 = w(com, fim - 0.2), s15 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const av = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const H = () => <Halo x={540} y={880} r={480} p={0.55} cor={A.hex} />;
  const bat = Math.max(0, Math.sin(t * 7)), ent = prog(t, c.v_contrato - 0.4, 0.8, ease.inOut), dedo = prog(t, c.a_tela + 0.2, 1.2, ease.inOut), tam = prog(t, c.a_veio, 0.9, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_lata, s: 1.0, e: ease.inOut }, { t: c.h_abridor, s: 1.02, e: ease.inOut }, { t: c.t_corte, s: 1.0, e: ease.inOut }, { t: c.t_martelo, s: 1.02, e: ease.inOut }, { t: c.p_baioneta, s: 1.0, e: ease.inOut }, { t: c.p_luta, s: 1.02, e: ease.inOut }, { t: c.v_manda, s: 1.0, e: ease.inOut }, { t: c.v_contrato, s: 1.02, e: ease.inOut }, { t: c.v_abridor, s: 1.0, e: ease.inOut }, { t: c.a_anexo, s: 1.02, e: ease.inOut }, { t: c.a_olhos, s: 1.0, e: ease.inOut }, { t: c.a_some, s: 1.02, e: ease.inOut }, { t: c.a_linhas, s: 1.0, e: ease.inOut }, { t: c.a_historia, s: 1.02, e: ease.inOut }, { t: c.a_nome, s: 1.0, e: ease.inOut }, { t: c.a_ok, s: 1.02, e: ease.inOut }, { t: c.a_tela, s: 1.0, e: ease.inOut }, { t: c.a_lei, s: 1.02, e: ease.inOut }, { t: c.a_banco, s: 1.0, e: ease.inOut }, { t: c.a_veio, s: 1.02, e: ease.inOut }, { t: c.a_comer, s: 1.0, e: ease.inOut }, { t: c.d_explicacao, s: 1.02, e: ease.inOut }, { t: c.d_fechada, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · lata sem abridor */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Lat x={370} y={920} s={1.06} k={ac(c.h_lata)} /><g opacity={0.35 + 0.65 * li(c.h_abridor)}><Abd x={770} y={880} s={1.0} k={av(c.h_abridor)} d /></g></g> : null}
          {/* 2 · martelo e talhadeira */}
          {s2 > 0.01 ? <g opacity={s2}><H /><Lat x={440} y={960} s={0.96} k={NOIR.branco} /><path d="M540 790 L610 690" {...L} stroke={NOIR.cinza} strokeWidth={32} /><g transform={`translate(640 660) rotate(${38 - 30 * bat})`}><path d="M0 0 H230" {...L} stroke={NOIR.branco} strokeWidth={24} /><rect x={-46} y={-66} width={72} height={132} rx={14} fill={ac(c.t_martelo)} /></g></g> : null}
          {/* 3 · soldado e baioneta */}
          {s3 > 0.01 ? <g opacity={s3}><Figura t={t} x={270} y={1150} s={1.44} pose="pe" tom="luz" /><path d="M196 766 Q270 672 344 766 Z" fill={NOIR.branco} /><Lat x={760} y={980} s={0.78} k={NOIR.branco} /><path d="M370 930 L560 850" {...L} stroke={NOIR.cinza} strokeWidth={26} /><path d={`M560 850 L${690 + 14 * bat} ${796 + 14 * bat}`} {...L} stroke={av(c.p_baioneta)} strokeWidth={22} /></g> : null}
          {/* 4 · o contrato entra na lata */}
          {s4 > 0.01 ? <g opacity={s4}><g transform={`translate(0 ${-90 + 90 * ent})`} opacity={1 - 0.9 * prog(t, c.v_contrato + 0.3, 0.2)}><Flh x={540} y={800} s={0.56} k={NOIR.branco} /></g><Lat x={540} y={930} s={1.06} k={av(c.v_contrato)}><Tx x={0} y={38} s={58} cor={av(c.v_contrato)}>contrato</Tx></Lat></g> : null}
          {/* 5 · segue em anexo */}
          {s5 > 0.01 ? <g opacity={s5}><Cel x={540} y={900} s={1.0}><rect x={-110} y={-150} width={220} height={190} rx={18} {...L} stroke={NOIR.cinza} strokeWidth={13} /><path d="M-30 -110 h40 l24 24 v86 h-64 Z" {...L} stroke={NOIR.branco} strokeWidth={11} /><rect x={-126} y={74} width={252} height={84} rx={22} fill={av(c.a_anexo)} /><Tx x={0} y={130} s={29} cor={FUNDO}>segue em anexo</Tx></Cel></g> : null}
          {/* 6 · aperta os olhos e some */}
          {s6 > 0.01 ? <g opacity={s6}><g opacity={1 - 0.82 * li(c.a_some)}><Figura t={t} x={330} y={1150} s={1.5} pose="pe" tom="luz" /></g><Flh x={730} y={900} s={0.86} k={NOIR.branco} /><path d="M520 660 L940 1140" {...L} stroke={VIVA} strokeWidth={28} opacity={li(c.a_some)} /></g> : null}
          {/* 7 · três linhas */}
          {s7 > 0.01 ? <g opacity={s7}><H />{["o que é", "onde olhar", "o que fazer"].map((a, i) => <g key={a} transform={`translate(0 ${650 + i * 178})`} opacity={0.3 + 0.7 * li(c.a_linhas + i * 0.3)}><rect x={190} y={0} width={700} height={150} rx={28} {...L} stroke={ac(c.a_linhas + i * 0.3)} strokeWidth={17} fill={FUNDO} /><Tx x={290} y={102} s={76} cor={ac(c.a_linhas + i * 0.3)}>{i + 1}</Tx><Tx x={600} y={100} s={68} cor={NOIR.branco}>{a}</Tx></g>)}</g> : null}
          {/* 8 · o que é */}
          {s8 > 0.01 ? <g opacity={s8}><H /><Flh x={330} y={900} s={0.98} k={A.hex} f={0} /><path d="M545 900 H628 m-32 -30 l32 30 l-32 30" {...L} stroke={ac(c.a_historia)} strokeWidth={19} /><path d="M712 1040 V880 H912 V1040 Z M682 890 L812 770 L942 890" {...L} stroke={ac(c.a_historia)} strokeWidth={19} /><path d="M790 1040 V960 H838 V1040" {...L} stroke={ac(c.a_historia)} strokeWidth={15} /></g> : null}
          {/* 9 · onde olhar */}
          {s9 > 0.01 ? <g opacity={s9}><H /><g opacity={0.4}><Flh x={420} y={860} s={1.0} k={NOIR.cinza} /></g><Flh x={520} y={910} s={1.04} k={A.hex} f={li(c.a_nome) > 0.5 ? 3 : -1} /><path d="M860 1005 H760 m34 -32 l-34 32 l34 32" {...L} stroke={A.hex} strokeWidth={22} opacity={li(c.a_nome)} /></g> : null}
          {/* 10 · o que fazer */}
          {s10 > 0.01 ? <g opacity={s10}><H />{([["ok", c.a_ok, A.hex], ["dúvida", c.a_ok + 0.9, NOIR.branco]] as [string, number, string][]).map(([a, k, q], i) => <g key={a} transform={`translate(${i ? 90 : -90} ${660 + i * 260})`} opacity={0.3 + 0.7 * li(k)}><path d="M290 0 H790 Q830 0 830 40 V150 Q830 190 790 190 H420 L340 240 L350 190 H290 Q250 190 250 150 V40 Q250 0 290 0 Z" {...L} stroke={q} strokeWidth={17} fill={FUNDO} /><Tx x={540} y={126} s={92} cor={q}>{a}</Tx></g>)}</g> : null}
          {/* 11 · grave a tela */}
          {s11 > 0.01 ? <g opacity={s11}><H /><Cel x={540} y={900} s={1.0}>{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M-104 ${-130 + i * 70} H${i % 2 ? 50 : 104}`} {...L} stroke={Math.round(dedo * 4) === i ? A.hex : NOIR.cinza} strokeWidth={17} />)}<circle cx={0} cy={212} r={24} fill={VIVA} /></Cel><path d={`M${860} ${790 + 280 * dedo + 130} L${690} ${790 + 280 * dedo}`} {...L} stroke={NOIR.branco} strokeWidth={46} /></g> : null}
          {/* 12 · quem explica */}
          {s12 > 0.01 ? <g opacity={s12}><H />{["banco", "cartório", "advogado"].map((a, i) => <g key={a} transform={`translate(0 ${650 + i * 178})`} opacity={0.3 + 0.7 * li(c.a_banco + i * 0.55)}><rect x={190} y={0} width={700} height={150} rx={28} {...L} stroke={ac(c.a_banco + i * 0.55)} strokeWidth={17} fill={FUNDO} /><circle cx={290} cy={75} r={34} {...L} stroke={ac(c.a_banco + i * 0.55)} strokeWidth={13} /><path d="M276 76 l11 12 l20 -25" {...L} stroke={ac(c.a_banco + i * 0.55)} strokeWidth={11} /><Tx x={600} y={100} s={72} cor={NOIR.branco}>{a}</Tx></g>)}</g> : null}
          {/* 13 · 1858 */}
          {s13 > 0.01 ? <g opacity={s13}><H /><Lat x={440} y={980} s={0.94} k={ac(c.a_veio)} q={tam} /><Abd x={790} y={900} s={0.96} r={20 - 20 * tam} k={ac(c.a_veio)} /></g> : null}
          {/* 14 · agora come */}
          {s14 > 0.01 ? <g opacity={s14}><H /><Figura t={t} x={290} y={1150} s={1.46} pose="pe" tom={li(c.a_comer) > 0.5 ? "verde" : "luz"} /><Lat x={690} y={990} s={0.74} k={A.hex} q={1} /><path d="M880 690 V1140 M850 690 V780 Q850 810 880 810 Q910 810 910 780 V690" {...L} stroke={ac(c.a_comer)} strokeWidth={17} /></g> : null}
          {/* 15 · com e sem explicação */}
          {s15 > 0.01 ? <g opacity={s15}><Flh x={310} y={880} s={0.84} k={VIVA} /><path d="M540 900 h64 m-28 -26 l28 26 l-28 26" {...L} stroke={NOIR.branco} strokeWidth={19} /><Lat x={790} y={900} s={0.84} k={av(c.d_fechada)} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={mar - 0.2} linhas={[{ texto: "A LATA VEIO", size: 114 }, { texto: "SEM ABRIDOR", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={mar + 0.2} ate={bai - 0.2} linhas={[{ texto: "COMO ABRIAM?", size: 104 }, { texto: "NO MARTELO", cor: "verde", size: 118 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={bai + 0.2} ate={vir - 0.2} linhas={[{ texto: "SOLDADO USAVA", size: 98 }, { texto: "A BAIONETA", cor: "verde", size: 120 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.2} ate={aca - 0.2} linhas={[{ texto: "VOCÊ TAMBÉM", size: 106 }, { texto: "MANDA LATA", cor: "verde", size: 118 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.2} ate={olh - 0.2} linhas={[{ texto: "VINTE PÁGINAS,", size: 96 }, { texto: "UMA FRASE", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={olh + 0.2} ate={lin - 0.2} linhas={[{ texto: "ELE ABRE, FECHA", size: 92 }, { texto: "E SOME", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lin + 0.2} ate={his - 0.2} linhas={[{ texto: "MANDE JUNTO", size: 106 }, { texto: "TRÊS LINHAS", cor: "verde", size: 114 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={his + 0.2} ate={nom - 0.2} linhas={[{ texto: "LINHA 1:", size: 130 }, { texto: "O QUE É", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={nom + 0.2} ate={ok - 0.2} linhas={[{ texto: "LINHA 2:", size: 130 }, { texto: "ONDE OLHAR", cor: "verde", size: 118 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ok + 0.2} ate={tel - 0.2} linhas={[{ texto: "LINHA 3:", size: 130 }, { texto: "O QUE FAZER", cor: "verde", size: 110 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tel + 0.2} ate={lei - 0.2} linhas={[{ texto: "É COMPRIDO?", size: 108 }, { texto: "GRAVE A TELA", cor: "verde", size: 106 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lei + 0.2} ate={abr - 0.2} linhas={[{ texto: "A LEI, NÃO:", size: 112 }, { texto: "QUEM EXPLICA?", cor: "verde", size: 94 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={abr + 0.2} ate={com - 0.2} linhas={[{ texto: "1858:", size: 130 }, { texto: "O ABRIDOR", cor: "verde", size: 126 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={com + 0.2} ate={fim - 0.2} linhas={[{ texto: "MESMA COMIDA.", size: 96 }, { texto: "AGORA ELE COME", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.2} ate={c.cta_quer - 0.2} linhas={[{ texto: "SEM EXPLICAR,", size: 100 }, { texto: "É LATA FECHADA", cor: "verde", size: 88 }]} top={250} respiro={20} />
    </div>
  );
};
