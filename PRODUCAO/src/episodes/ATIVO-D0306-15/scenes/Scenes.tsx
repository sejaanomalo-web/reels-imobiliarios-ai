import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0306-15 — "A folha que não muda de formato" (grade 06/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Folha dobrada com a mesma forma → medidas encaixadas → cartaz vira folheto → carta de 1786 e norma de 1922 → foto do imóvel → três recortes → janela e piscina somem → deitado e em pé → passo atrás e folga → anúncio no celular → escolha o que sobra.
 * Desenhos simplificados, sem marca. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
const R2 = Math.SQRT2;
/** Folha em pé centrada em (x, y), largura `l`: `casa` desenha o cartaz com a casinha. */
export const Fol: React.FC<{ x: number; y: number; l: number; r?: number; cor?: string; casa?: boolean; w?: number }> = ({ x, y, l, r = 0, cor = NOIR.branco, casa, w = 14 }) => { const h = l * R2; return <g transform={`translate(${x} ${y}) rotate(${r})`} {...L} stroke={cor}><rect x={-l / 2} y={-h / 2} width={l} height={h} rx={5} strokeWidth={w} fill={FUNDO} />{casa ? <g transform={`scale(${l / 360})`} strokeWidth={(w * 0.85 * 360) / l}><path d="M-100 20 V-70 M100 20 V-70 M-130 -60 L0 -170 L130 -60 M-100 20 H100 M-28 20 V-44 H28 V20" /><path d="M-110 90 H110 M-110 150 H40" /></g> : null}</g>; };
/** Folha dobrando ao meio: `d` 0–1 dobra · `g` 0–1 gira. */
export const Dob: React.FC<{ x: number; y: number; l: number; d: number; g: number }> = ({ x, y, l, d, g }) => { const h = l * R2, q = Math.cos(Math.PI * d); return <g transform={`translate(${x} ${y}) rotate(${90 * g}) translate(0 ${(h / 4) * g})`} {...L} stroke={A.hex} strokeWidth={14}><path d={`M${-l / 2} 0 V${-h / 2} H${l / 2} V0 Z`} fill={FUNDO} /><path d={`M${-l / 2} 0 L${-l / 2 - 26 * Math.sin(Math.PI * d)} ${(h / 2) * q} H${l / 2 + 26 * Math.sin(Math.PI * d)} L${l / 2} 0 Z`} fill={FUNDO} /></g>; };
/** Sala na foto (660 × 440, centro em 0): janela à esquerda, sofá no meio, piscina atrás do vidro à direita. */
const Sla: React.FC<{ jan?: string; pis?: string; w?: number }> = ({ jan = NOIR.branco, pis = NOIR.branco, w = 11 }) => <g {...L} strokeWidth={w}><path d="M-330 130 H330" stroke={NOIR.cinza} /><g stroke={jan}><rect x={-300} y={-150} width={130} height={170} rx={4} /><path d="M-235 -150 V20 M-300 -65 H-170" /></g><g stroke={NOIR.branco}><path d="M-110 130 V40 Q-110 18 -88 18 H76 Q98 18 98 40 V130 M-110 84 H98 M-6 18 V84 M-86 130 V152 M74 130 V152" /></g><g stroke={pis}><path d="M160 130 V-150 H304 V130" /><path d="M172 66 q15 -14 30 0 t30 0 t30 0 t30 0 M172 100 q15 -14 30 0 t30 0 t30 0 t30 0" /></g></g>;
/** Foto recortada: `l` × `h` centrados, com a sala na escala `s`. */
const Rec: React.FC<{ id: string; x: number; y: number; l: number; h: number; s: number; cor?: string; dx?: number }> = ({ id, x, y, l, h, s, cor = NOIR.branco, dx = 0 }) => <g transform={`translate(${x} ${y})`}><defs><clipPath id={id}><rect x={-l / 2} y={-h / 2} width={l} height={h} rx={14} /></clipPath></defs><rect x={-l / 2} y={-h / 2} width={l} height={h} rx={14} fill={FUNDO} /><g clipPath={`url(#${id})`}><g transform={`translate(${dx} 0) scale(${s})`}><Sla w={9 / s} /></g></g><rect x={-l / 2} y={-h / 2} width={l} height={h} rx={14} {...L} stroke={cor} strokeWidth={15} /></g>;
/** Celular em linha (centro em 0), `r` graus. */
const Clr: React.FC<{ x: number; y: number; s?: number; r?: number; cor?: string; children?: React.ReactNode }> = ({ x, y, s = 1, r = 0, cor = NOIR.branco, children }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-125} y={-230} width={250} height={460} rx={34} {...L} stroke={cor} strokeWidth={15} fill={FUNDO} /><path d="M-24 200 H24" {...L} stroke={cor} strokeWidth={11} />{children}</g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const cal = seg("calculada") - 0.05, fl = c.t_folheto - 1.3, nor = seg("norma") - 0.05, fot = seg("virada") - 0.05, tel = seg("acao") - 0.05, som = c.a_janela - 0.85, dua = c.a_duas - 0.55, pas = c.a_passo - 0.75, abr = c.a_abra - 0.65, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, cal - 0.2), s2 = w(cal, fl - 0.2), s3 = w(fl, nor - 0.2), s4 = w(nor, fot - 0.2), s5 = w(fot, tel - 0.2), s6 = w(tel, som - 0.2), s7 = w(som, dua - 0.2), s8 = w(dua, pas - 0.2), s9 = w(pas, abr - 0.2), s10 = w(abr, fim - 0.2), s11 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const cor = li(c.a_corta), anda = prog(t, c.a_passo - 0.4, 1.0, ease.inOut), fol = li(c.a_folga), esc = prog(t, c.d_sobra - 1.4, 1.0, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_formato, s: 1.0, e: ease.inOut }, { t: c.t_calculada, s: 1.02, e: ease.inOut }, { t: c.t_folheto, s: 1.0, e: ease.inOut }, { t: c.t_borda, s: 1.02, e: ease.inOut }, { t: c.p_carta, s: 1.0, e: ease.inOut }, { t: c.p_norma, s: 1.02, e: ease.inOut }, { t: c.v_foto, s: 1.0, e: ease.inOut }, { t: c.a_portal, s: 1.02, e: ease.inOut }, { t: c.a_status, s: 1.0, e: ease.inOut }, { t: c.a_quadrada, s: 1.02, e: ease.inOut }, { t: c.a_corta, s: 1.0, e: ease.inOut }, { t: c.a_janela, s: 1.02, e: ease.inOut }, { t: c.a_piscina, s: 1.0, e: ease.inOut }, { t: c.a_duas, s: 1.02, e: ease.inOut }, { t: c.a_outra, s: 1.0, e: ease.inOut }, { t: c.a_passo, s: 1.02, e: ease.inOut }, { t: c.a_folga, s: 1.0, e: ease.inOut }, { t: c.a_abra, s: 1.02, e: ease.inOut }, { t: c.a_sumiu, s: 1.0, e: ease.inOut }, { t: c.d_cortar, s: 1.02, e: ease.inOut }, { t: c.d_sobra, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · dobra e continua igual */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><rect x={340} y={577} width={400} height={566} rx={5} {...L} stroke={NOIR.cinza} strokeWidth={10} strokeDasharray="26 22" /><path d="M340 1143 L740 577" {...L} stroke={NOIR.cinza} strokeWidth={8} opacity={li(c.h_formato - 0.2)} /><g transform={`translate(${-58 * prog(t, 2.2, 0.6)} ${141 * prog(t, 2.2, 0.6)})`}><Dob x={540} y={860} l={400} d={prog(t, 0.35, 0.8, ease.inOut)} g={prog(t, 1.35, 0.7, ease.inOut)} /></g></g> : null}
          {/* 2 · folhas encaixadas */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><rect x={330} y={563} width={420} height={594} rx={5} {...L} strokeWidth={14} fill={FUNDO} />{([["M330 860 H750", 0], ["M540 860 V1157", 0.22], ["M540 1008 H750", 0.44], ["M645 1008 V1157", 0.66]] as [string, number][]).map(([d, k]) => <path key={d} d={d} {...L} stroke={A.hex} strokeWidth={13} opacity={prog(t, cal + 0.35 + k, 0.2)} />)}<Tx x={540} y={742} s={130} cor={A.hex} o={li(c.t_calculada)}>A4</Tx></g> : null}
          {/* 3 · cartaz vira folheto */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Fol x={330} y={850} l={380} casa /><g opacity={0.2 + 0.8 * li(c.t_folheto)}><Fol x={760} y={984} l={190} casa cor={A.hex} w={11} /></g><path d="M548 984 H632 M604 956 L632 984 L604 1012" {...L} stroke={A.hex} strokeWidth={16} opacity={li(c.t_folheto)} /><Tx x={760} y={1190} s={54} cor={A.hex} o={li(c.t_borda)}>borda inteira</Tx></g> : null}
          {/* 4 · carta e norma */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.5} />{([["1786", 300, c.p_carta, "a carta"], ["1922", 780, c.p_norma, "a norma"]] as [string, number, number, string][]).map(([x, px, k, n], i) => { const q = li(k), co = q > 0.5 ? (i ? A.hex : NOIR.branco) : NOIR.cinza; return <g key={x} opacity={0.4 + 0.6 * q}><rect x={px - 175} y={590} width={350} height={440} rx={14} {...L} stroke={co} strokeWidth={14} fill={FUNDO} />{i ? <path d="M690 680 H870 M690 740 H870 M690 800 H800" {...L} stroke={co} strokeWidth={11} /> : <path d="M180 680 q20 -24 40 0 t40 0 t40 0 t40 0 t40 0 M180 740 q20 -24 40 0 t40 0 t40 0 t40 0 M180 800 q20 -24 40 0 t40 0 t40 0" {...L} stroke={co} strokeWidth={10} />}<Tx x={px} y={968} s={110} cor={co}>{x}</Tx><Tx x={px} y={1120} s={62} cor={co}>{n}</Tx></g>; })}</g> : null}
          {/* 5 · a foto do imóvel */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><Rec id="d0306f5" x={540} y={840} l={800} h={540} s={1.14} />{[-1, 1].map((k) => <path key={k} d={`M${540 + k * 215} 520 V1160`} {...L} stroke={VIVA} strokeWidth={14} strokeDasharray="30 24" opacity={li(c.v_foto)} />)}</g> : null}
          {/* 6 · três recortes */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.55} /><g opacity={0.35 + 0.65 * li(c.a_portal)}><Rec id="d0306a" x={330} y={690} l={440} h={250} s={0.66} cor={li(c.a_portal) > 0.5 && cor < 0.5 ? A.hex : cor > 0.5 ? VIVA : NOIR.cinza} /><Tx x={330} y={880} s={54}>portal</Tx></g><g opacity={0.35 + 0.65 * li(c.a_status)}><Rec id="d0306b" x={770} y={800} l={250} h={470} s={1.05} cor={li(c.a_status) > 0.5 && cor < 0.5 ? A.hex : cor > 0.5 ? VIVA : NOIR.cinza} /><Tx x={770} y={1100} s={54}>status</Tx></g><g opacity={0.35 + 0.65 * li(c.a_quadrada)}><Rec id="d0306c" x={330} y={1010} l={230} h={210} s={0.6} cor={li(c.a_quadrada) > 0.5 && cor < 0.5 ? A.hex : cor > 0.5 ? VIVA : NOIR.cinza} /><Tx x={330} y={1180} s={54}>Instagram</Tx></g></g> : null}
          {/* 7 · o que some */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><g transform="translate(540 840) scale(1.22)"><Sla jan={li(c.a_janela) > 0.5 ? VIVA : NOIR.branco} pis={li(c.a_piscina) > 0.5 ? VIVA : NOIR.branco} /></g><rect x={388} y={570} width={290} height={530} rx={14} {...L} stroke={NOIR.branco} strokeWidth={14} /><Tx x={236} y={1150} s={58} cor={VIVA} o={li(c.a_janela)}>janela</Tx><Tx x={824} y={1150} s={58} cor={VIVA} o={li(c.a_piscina)}>piscina</Tx></g> : null}
          {/* 8 · duas fotos */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><g opacity={0.4 + 0.6 * li(c.a_duas + 0.6)}><Clr x={320} y={820} r={-90} s={0.94} cor={li(c.a_duas + 0.6) > 0.5 ? A.hex : NOIR.cinza} /><g transform="translate(300 820) scale(0.48)"><Sla w={16} /></g><Tx x={320} y={1060} s={60}>deitado</Tx></g><g opacity={0.4 + 0.6 * li(c.a_outra)}><Clr x={780} y={800} s={0.94} cor={li(c.a_outra) > 0.5 ? A.hex : NOIR.cinza} /><g transform="translate(780 715) scale(0.29)"><Sla w={24} /></g><g transform="translate(780 880) scale(0.29)"><Sla w={24} /></g><Tx x={780} y={1120} s={60}>em pé</Tx></g></g> : null}
          {/* 9 · passo atrás e folga */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={600} y={860} r={480} p={0.55} cor={A.hex} /><path d="M80 1150 H1000" {...L} stroke={NOIR.cinza} strokeWidth={10} /><Figura t={t} x={360 - 150 * anda} y={1146} s={1.45} pose={anda > 0.02 && anda < 0.98 ? "andando" : "celular"} fase={t * 2.4} tom="verde" /><path d="M420 1090 H330 M358 1064 L330 1090 L358 1116" {...L} stroke={A.hex} strokeWidth={14} opacity={anda} /><g><rect x={470} y={610} width={480} height={400} rx={14} {...L} strokeWidth={14} fill={FUNDO} /><g transform={`translate(710 810) scale(${0.72 - 0.17 * anda})`}><Sla w={14} /></g>{fol > 0.02 ? <rect x={506} y={646} width={408} height={328} rx={8} {...L} stroke={A.hex} strokeWidth={11} strokeDasharray="24 20" opacity={fol} /> : null}<Tx x={710} y={1100} s={60} cor={A.hex} o={fol}>folga</Tx></g></g> : null}
          {/* 10 · o anúncio no seu celular */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={540} y={860} r={480} p={0.55} /><Clr x={540} y={860} s={1.32} cor={li(c.a_abra) > 0.5 ? A.hex : NOIR.branco}><path d="M-86 60 H86 M-86 100 H40 M-86 140 H70" {...L} stroke={NOIR.cinza} strokeWidth={11} /></Clr><Rec id="d0306g" x={540} y={750} l={286} h={250} s={0.78} cor={NOIR.branco} />{li(c.a_sumiu) > 0.02 ? <g opacity={li(c.a_sumiu)}>{[-1, 1].map((k) => <g key={k}><rect x={540 + k * 312 - 90} y={660} width={180} height={180} rx={12} {...L} stroke={VIVA} strokeWidth={12} strokeDasharray="22 18" /><Tx x={540 + k * 312} y={788} s={110} cor={VIVA}>?</Tx></g>)}</g> : null}</g> : null}
          {/* 11 · escolha o que sobra */}
          {s11 > 0.01 ? <g opacity={s11}><Halo x={540} y={860} r={480} p={0.65} cor={A.hex} /><g transform="translate(540 840) scale(1.22)"><Sla jan={esc > 0.6 ? A.hex : NOIR.cinza} pis={NOIR.cinza} /></g><rect x={395 - 245 * esc} y={570} width={290 + 235 * esc} height={530} rx={14} {...L} stroke={esc > 0.6 ? A.hex : VIVA} strokeWidth={18} /><Tx x={540} y={1180} s={64} cor={A.hex} o={li(c.d_sobra)}>você escolhe</Tx></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={cal - 0.2} linhas={[{ texto: "DOBROU AO MEIO", size: 82 }, { texto: "MESMO FORMATO", cor: "verde", size: 84 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cal + 0.25} ate={fl - 0.2} linhas={[{ texto: "FOI", size: 90 }, { texto: "CALCULADA", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fl + 0.25} ate={nor - 0.2} linhas={[{ texto: "NÃO PERDE", size: 92 }, { texto: "NENHUMA BORDA", cor: "verde", size: 84 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={nor + 0.25} ate={fot - 0.2} linhas={[{ texto: "DE UMA CARTA", size: 84 }, { texto: "A UMA NORMA", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fot + 0.25} ate={tel - 0.2} linhas={[{ texto: "E A FOTO DO", size: 88 }, { texto: "SEU IMÓVEL?", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tel + 0.25} ate={som - 0.2} linhas={[{ texto: "CADA APP", size: 94 }, { texto: "CORTA UM PEDAÇO", cor: "verde", size: 76 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={som + 0.25} ate={dua - 0.2} linhas={[{ texto: "LÁ SE VAI", size: 94 }, { texto: "O MELHOR", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={dua + 0.25} ate={pas - 0.2} linhas={[{ texto: "FAÇA DUAS", size: 94 }, { texto: "DE CADA CÔMODO", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pas + 0.25} ate={abr - 0.2} linhas={[{ texto: "UM PASSO", size: 94 }, { texto: "PARA TRÁS", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={abr + 0.25} ate={fim - 0.2} linhas={[{ texto: "ABRA NO SEU", size: 88 }, { texto: "CELULAR", cor: "verde", size: 106 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "VÃO CORTAR?", size: 90 }, { texto: "ESCOLHA ANTES", cor: "verde", size: 84 }]} top={250} respiro={20} />
    </div>
  );
};
