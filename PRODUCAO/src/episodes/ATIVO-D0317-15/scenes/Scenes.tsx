import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0317-15 — "O ponteiro do corredor" (grade 17/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Corredor com um círculo aceso → extintor e relógio de pressão, verde e vermelho → etiqueta com a data → o que mais esqueceram → cinco minutos antes → quatro coisas para olhar → vencido e síndico → mostrar ao cliente → fachada × corredor.
 * Relógio e etiqueta simplificados. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Relógio de pressão (raio 150): `a` ângulo do ponteiro em graus (0 = meio, no verde). */
export const Man: React.FC<{ x: number; y: number; s?: number; a: number; o?: number }> = ({ x, y, s = 1, a, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} {...L}><circle r={158} stroke={NOIR.branco} strokeWidth={16} fill={FUNDO} /><path d="M-101 20 A103 103 0 0 1 -46 -92" stroke={VIVA} strokeWidth={34} strokeLinecap="butt" /><path d="M-38 -96 A103 103 0 0 1 38 -96" stroke={A.hex} strokeWidth={34} strokeLinecap="butt" /><path d="M46 -92 A103 103 0 0 1 101 20" stroke={VIVA} strokeWidth={34} strokeLinecap="butt" opacity={0.55} /><path transform={`rotate(${a})`} d="M0 26 V-94" stroke={NOIR.branco} strokeWidth={17} /><circle r={17} fill={NOIR.branco} stroke="none" /></g>;
/** Extintor (~260 × 560, base em 0): `k` cor do traço; `a` ângulo do ponteiro. */
export const Ext: React.FC<{ x: number; y: number; s?: number; k?: string; a?: number; et?: number }> = ({ x, y, s = 1, k = NOIR.branco, a = 0, et = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M-92 -300 Q-92 -384 -34 -392 V-428 H34 V-392 Q92 -384 92 -300 V-24 Q92 0 68 0 H-68 Q-92 0 -92 -24 Z" fill={FUNDO} /><path d="M-34 -440 L104 -500 M-34 -448 H92" /><path d="M-38 -420 Q-160 -420 -156 -290 V-130 L-176 -84 H-134 L-154 -130" strokeWidth={13} /><g transform="translate(0 -300) scale(0.32)"><circle r={150} strokeWidth={34} stroke={NOIR.branco} fill={FUNDO} /><path d="M-60 -86 A105 105 0 0 1 60 -86" stroke={A.hex} strokeWidth={48} /><path transform={`rotate(${a})`} d="M0 30 V-80" strokeWidth={36} stroke={Math.abs(a) > 25 ? VIVA : NOIR.branco} /></g><g opacity={0.35 + 0.65 * et}><rect x={-60} y={-200} width={120} height={120} rx={10} stroke={et > 0.5 ? A.hex : NOIR.cinza} strokeWidth={11} /><path d="M-34 -160 H34 M-34 -120 H14" stroke={et > 0.5 ? A.hex : NOIR.cinza} strokeWidth={10} /></g></g>;
/** Corredor em perspectiva: portas, piso e luz; `o` 0–1 acende o ponto do extintor. */
export const Cor: React.FC<{ o: number; x?: number; y?: number; s?: number }> = ({ o, x = 540, y = 860, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={NOIR.cinza} strokeWidth={12}><path d="M-430 -300 L-130 -110 V120 L-430 320 M430 -300 L130 -110 V120 L430 320 M-130 -110 H130 M-130 120 H130" /><path d="M-360 274 V-120 L-250 -78 V200 M-210 174 V-62 L-160 -42 V140" stroke={NOIR.branco} strokeWidth={12} /><path d="M210 174 V-62 L160 -42 V140" stroke={NOIR.branco} strokeWidth={12} /><path d="M-70 120 V-50 H70 V120 M0 -50 V120" stroke={NOIR.branco} strokeWidth={11} /><g transform="translate(320 60)"><circle r={78} fill={A.hex} stroke="none" opacity={0.18 * o} /><circle r={52} stroke={o > 0.5 ? A.hex : NOIR.cinza} strokeWidth={14} fill={FUNDO} /><path d="M0 10 V-28" stroke={o > 0.5 ? A.hex : NOIR.cinza} strokeWidth={13} /></g></g>;
/** Lâmpada de teto. */
const Lmp: React.FC<{ k: string }> = ({ k }) => <g {...L} stroke={k} strokeWidth={13}><path d="M0 -92 V-56 M-52 0 A52 52 0 0 1 52 0 Z M-22 16 Q0 34 22 16" fill={FUNDO} /><path d="M-70 40 L-92 66 M0 54 V88 M70 40 L92 66" /></g>;
/** Elevador. */
const Elv: React.FC<{ k: string }> = ({ k }) => <g {...L} stroke={k} strokeWidth={13}><rect x={-72} y={-86} width={144} height={172} rx={8} fill={FUNDO} /><path d="M0 -86 V86 M-46 -10 l14 -18 l14 18 M18 4 l14 18 l14 -18" /></g>;
/** Quadro de avisos. */
const Avs: React.FC<{ k: string }> = ({ k }) => <g {...L} stroke={k} strokeWidth={13}><rect x={-108} y={-80} width={216} height={160} rx={10} fill={FUNDO} /><path d="M-78 -46 H-14 V26 H-78 Z M18 -46 H78 V-4 H18 Z M18 28 H78" strokeWidth={10} /></g>;
/** Prédio de frente. */
const Pdo: React.FC<{ x: number; y: number; k: string }> = ({ x, y, k }) => <g transform={`translate(${x} ${y})`} {...L} stroke={k} strokeWidth={15}><path d="M-140 0 V-440 H140 V0 Z" fill={FUNDO} />{[0, 1, 2, 3].map((r) => [-1, 0, 1].map((q) => <rect key={`${r}${q}`} x={q * 82 - 25} y={-400 + r * 82} width={50} height={48} rx={5} strokeWidth={10} />))}<path d="M-30 0 V-62 H30 V0" strokeWidth={12} /><path d="M-190 0 H190" /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const rel = seg("relogio") - 0.05, eti = seg("etiqueta") - 0.05, vir = seg("virada") - 0.05, arm = seg("acao") - 0.05, olh = c.a_ponteiro - 1.0, ven = c.a_vencida - 0.85, cli = c.a_cliente - 2.1, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, rel - 0.2), s2 = w(rel, eti - 0.2), s3 = w(eti, vir - 0.2), s4 = w(vir, arm - 0.2), s5 = w(arm, olh - 0.2), s6 = w(olh, ven - 0.2), s7 = w(ven, cli - 0.2), s8 = w(cli, fim - 0.2), s10 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const ang = -78 + 78 * prog(t, c.t_verde - 0.6, 0.5, ease.inOut) - 78 * prog(t, c.t_vermelho - 0.5, 0.5, ease.inOut), ruim = li(c.t_vermelho) > 0.5, bom = li(c.t_verde) > 0.5;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_ponteiro, s: 1.0, e: ease.inOut }, { t: c.h_condominio, s: 1.02, e: ease.inOut }, { t: c.t_extintor, s: 1.0, e: ease.inOut }, { t: c.t_verde, s: 1.02, e: ease.inOut }, { t: c.t_vermelho, s: 1.0, e: ease.inOut }, { t: c.p_etiqueta, s: 1.02, e: ease.inOut }, { t: c.p_revisao, s: 1.0, e: ease.inOut }, { t: c.v_fogo, s: 1.02, e: ease.inOut }, { t: c.v_mais, s: 1.0, e: ease.inOut }, { t: c.a_cinco, s: 1.02, e: ease.inOut }, { t: c.a_ponteiro, s: 1.0, e: ease.inOut }, { t: c.a_lampada, s: 1.02, e: ease.inOut }, { t: c.a_elevador, s: 1.0, e: ease.inOut }, { t: c.a_avisos, s: 1.02, e: ease.inOut }, { t: c.a_vencida, s: 1.0, e: ease.inOut }, { t: c.a_sindico, s: 1.02, e: ease.inOut }, { t: c.a_cliente, s: 1.0, e: ease.inOut }, { t: c.d_fachada, s: 1.02, e: ease.inOut }, { t: c.d_corredor, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o corredor e o ponto aceso */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={860} y={920} r={420} p={0.4 + 0.3 * li(c.h_ponteiro)} cor={A.hex} /><Cor o={li(c.h_ponteiro)} /><Tx x={540} y={1190} s={60} cor={A.hex} o={li(c.h_condominio - 1.4)}>conta sobre o condomínio</Tx></g> : null}
          {/* 2 · extintor e relógio */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={680} y={840} r={460} p={0.55} cor={ruim ? VIVA : A.hex} /><Ext x={285} y={1110} s={0.98} k={ac(c.t_extintor)} a={ang} /><g opacity={0.25 + 0.75 * li(c.t_extintor + 1.2)}><Man x={730} y={800} s={1.32} a={ang} /></g><path d="M330 815 L520 800" {...L} stroke={NOIR.cinza} strokeWidth={9} strokeDasharray="16 18" /><Tx x={730} y={1110} s={66} cor={ruim ? VIVA : A.hex} o={bom ? 1 : 0}>{ruim ? "sem pressão" : "pressão boa"}</Tx></g> : null}
          {/* 3 · a etiqueta */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={840} r={480} p={0.55} cor={A.hex} /><path d="M540 560 V640" {...L} stroke={NOIR.cinza} strokeWidth={12} /><path d="M270 640 H810 V1080 H270 Z" {...L} stroke={ac(c.p_etiqueta)} strokeWidth={16} fill={FUNDO} /><circle cx={540} cy={676} r={14} fill={NOIR.branco} /><Tx x={540} y={782} s={58}>próxima revisão</Tx><rect x={330} y={840} width={420} height={150} rx={18} {...L} stroke={ac(c.p_revisao)} strokeWidth={13} /><Tx x={540} y={944} s={82} cor={ac(c.p_revisao)} o={0.3 + 0.7 * li(c.p_revisao - 0.8)}>dia / mês</Tx><path d="M330 1036 H690" {...L} stroke={NOIR.cinza} strokeWidth={11} /></g> : null}
          {/* 4 · o que mais esqueceram */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><Ext x={330} y={1130} s={0.98} k={li(c.v_fogo) > 0.5 ? VIVA : NOIR.branco} a={-78} />{([[700, 700, 0], [880, 890, 0.2], [690, 1050, 0.4]] as [number, number, number][]).map(([x, y, d], i) => <g key={i} transform={`translate(${x} ${y})`} opacity={0.3 + 0.7 * li(c.v_mais - 0.4 + d)}><circle r={84} {...L} stroke={li(c.v_mais - 0.4 + d) > 0.5 ? VIVA : NOIR.cinza} strokeWidth={13} fill={FUNDO} /><Tx x={0} y={36} s={104} cor={li(c.v_mais - 0.4 + d) > 0.5 ? VIVA : NOIR.cinza}>?</Tx></g>)}</g> : null}
          {/* 5 · cinco minutos antes */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={700} y={840} r={460} p={0.55} cor={A.hex} /><g transform="translate(700 830)" {...L}><circle r={220} stroke={NOIR.branco} strokeWidth={17} fill={FUNDO} />{Array.from({ length: 12 }, (_, i) => <path key={i} transform={`rotate(${i * 30})`} d="M0 -190 V-162" stroke={NOIR.cinza} strokeWidth={11} />)}<path d="M0 0 L-75 -130 A150 150 0 0 1 0 -150 Z" fill={A.hex} stroke="none" opacity={0.9 * li(c.a_cinco)} /><path d="M0 0 V-140 M0 0 L-88 0" stroke={NOIR.branco} strokeWidth={17} /></g><Tx x={700} y={1140} s={60} cor={ac(c.a_cinco)}>5 minutos antes</Tx></g> : null}
          {/* 6 · quatro coisas para olhar */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} />{([["extintor", c.a_ponteiro], ["lâmpada", c.a_lampada], ["elevador", c.a_elevador], ["avisos", c.a_avisos]] as [string, number][]).map(([a, k], i) => <g key={a} transform={`translate(${300 + (i % 2) * 480} ${710 + Math.floor(i / 2) * 320})`} opacity={0.4 + 0.6 * li(k)}><rect x={-215} y={-150} width={430} height={300} rx={26} {...L} stroke={ac(k)} strokeWidth={14} fill={FUNDO} /><g transform="translate(0 -36) scale(0.92)">{i === 0 ? <Man x={0} y={0} s={0.56} a={0} /> : i === 1 ? <Lmp k={ac(k)} /> : i === 2 ? <Elv k={ac(k)} /> : <Avs k={ac(k)} />}</g><Tx x={0} y={122} s={50} cor={ac(k)}>{a}</Tx></g>)}</g> : null}
          {/* 7 · vencido? pergunte */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.55} cor={li(c.a_sindico) > 0.5 ? A.hex : VIVA} /><g opacity={1 - 0.5 * li(c.a_sindico)}><rect x={90} y={600} width={330} height={250} rx={18} {...L} stroke={VIVA} strokeWidth={14} fill={FUNDO} /><Tx x={255} y={700} s={60} cor={VIVA}>vencida</Tx><path d="M140 760 H370 M140 804 H300" {...L} stroke={NOIR.cinza} strokeWidth={11} /></g><g opacity={0.2 + 0.8 * li(c.a_sindico)}><path d="M500 570 H950 Q980 570 980 600 V800 Q980 830 950 830 H800 L740 890 L748 830 H500 Q470 830 470 800 V600 Q470 570 500 570 Z" {...L} stroke={A.hex} strokeWidth={14} fill={FUNDO} /><Tx x={725} y={684} s={52} o={li(c.a_sindico)}>quando arruma?</Tx><Tx x={725} y={766} s={54} cor={A.hex} o={li(c.a_sindico + 2.0)}>e quem paga?</Tx></g></g> : null}
          {/* 8 · mostre ao cliente */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={780} y={860} r={440} p={0.55} cor={A.hex} /><Ext x={850} y={1120} s={0.98} k={A.hex} a={0} et={1} /><Tx x={400} y={630} s={58} cor={A.hex} o={li(c.a_cliente - 1.6)}>tudo em dia</Tx></g> : null}
          {/* 10 · fachada × corredor */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={540} y={840} r={480} p={0.6} cor={A.hex} /><g opacity={1 - 0.45 * li(c.d_corredor)}><Pdo x={285} y={1050} k={NOIR.branco} /><Tx x={285} y={1150} s={56}>o prédio</Tx></g><g opacity={0.35 + 0.65 * li(c.d_corredor)}><Cor o={li(c.d_corredor)} x={775} y={850} s={0.52} /><Tx x={775} y={1150} s={56} cor={ac(c.d_corredor)}>quem cuida</Tx></g></g> : null}
        </svg>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s5 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={250} y={1110} s={1.2} pose="andando" fase={t * 6} tom="luz" /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s7 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={380} y={1180} s={0.9} pose={t > c.a_sindico - 0.4 ? "apontando" : "pe"} tom="luz" /><Figura t={t} x={720} y={1180} s={0.9} pose="pe" tom="cinza" /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s8 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={500} y={1120} s={1.0} pose={t > c.a_cliente - 0.9 ? "apontando" : "pe"} tom="luz" /><Figura t={t} x={250} y={1120} s={1.0} pose="pe" tom="cinza" /></svg></div>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={rel - 0.2} linhas={[{ texto: "QUASE NINGUÉM", size: 86 }, { texto: "OLHA", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={rel + 0.25} ate={eti - 0.2} linhas={[{ texto: "O EXTINTOR", size: 96 }, { texto: "TEM UM RELÓGIO", cor: "verde", size: 80 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={eti + 0.25} ate={vir - 0.2} linhas={[{ texto: "E TEM", size: 98 }, { texto: "A ETIQUETA", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={arm - 0.2} linhas={[{ texto: "O QUE MAIS", size: 92 }, { texto: "ESQUECERAM?", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={arm + 0.25} ate={olh - 0.2} linhas={[{ texto: "CHEGUE", size: 98 }, { texto: "UM POUCO ANTES", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={olh + 0.25} ate={ven - 0.2} linhas={[{ texto: "OLHE", size: 98 }, { texto: "QUATRO COISAS", cor: "verde", size: 82 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ven + 0.25} ate={cli - 0.2} linhas={[{ texto: "NÃO ESCONDA", size: 86 }, { texto: "PERGUNTE", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cli + 0.25} ate={fim - 0.2} linhas={[{ texto: "MOSTRE", size: 98 }, { texto: "AO CLIENTE", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "OLHE TAMBÉM", size: 86 }, { texto: "O CORREDOR", cor: "verde", size: 96 }]} top={250} respiro={20} />
    </div>
  );
};
