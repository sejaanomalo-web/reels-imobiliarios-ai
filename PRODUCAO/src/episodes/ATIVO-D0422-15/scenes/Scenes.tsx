import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0422-15 — "A setinha do tanque" (grade 22/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Marcador com a seta → lado do tanque → lado errado da bomba na chuva → escreve molhado → você também → portão, interfone, chave → esquece → uma linha → topo da ficha → ler antes → colega → três anos × próxima visita → tropeço vira seta.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Bomba de combustível (centro em 0, ~150 × 190). */
const Bmb: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={14}><path d="M-62 90 V-76 Q-62 -94 -44 -94 H24 Q42 -94 42 -76 V90 M-82 90 H62" fill={FUNDO} /><path d="M-38 -66 H18 V-16 H-38 Z" /><path d="M42 10 H58 Q72 10 72 26 V50 Q72 66 86 66 Q98 66 98 50 V-34 L72 -62" /></g>;
/** Triângulo que aponta para a esquerda (centro em 0). */
const Tri: React.FC<{ x: number; y: number; s?: number; k: string; d?: number }> = ({ x, y, s = 1, k, d = 0 }) => <path transform={`translate(${x} ${y}) rotate(${d}) scale(${s})`} d="M-40 0 L30 -46 V46 Z" fill={k} stroke={k} strokeWidth={10} strokeLinejoin="round" />;
/** Marcador de combustível com a bombinha e a seta (centro em 0, ~720 × 480): `k` cor da seta. */
export const Pnl: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-340 210 A340 340 0 0 1 340 210" {...L} stroke={NOIR.branco} strokeWidth={22} />{[0, 1, 2, 3, 4].map((i) => { const a = Math.PI * (1 - i / 4); return <path key={i} d={`M${330 * Math.cos(a)} ${210 - 330 * Math.sin(a)} L${276 * Math.cos(a)} ${210 - 276 * Math.sin(a)}`} {...L} stroke={NOIR.branco} strokeWidth={17} />; })}<path d="M0 210 L176 -6" {...L} stroke={VIVA} strokeWidth={17} /><circle cx={0} cy={210} r={27} fill={NOIR.branco} /><Bmb x={20} y={20} s={0.9} k={NOIR.branco} /><Tri x={-120} y={24} s={1.1} k={k} /></g>;
/** Carro visto de cima (centro em 0, ~280 × 520): `k` cor da tampa do tanque. */
const Ctp: React.FC<{ x: number; y: number; s?: number; r?: number; k: string }> = ({ x, y, s = 1, r = 0, k }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-120} y={-250} width={240} height={500} rx={76} {...L} stroke={NOIR.branco} strokeWidth={17} fill={FUNDO} /><path d="M-84 -116 Q0 -156 84 -116 L70 -56 H-70 Z M-70 130 H70 L84 176 Q0 204 -84 176 Z" {...L} stroke={NOIR.branco} strokeWidth={13} /><rect x={-138} y={30} width={38} height={62} rx={9} fill={k} /></g>;
/** Chuva: `t` corre, dentro da caixa. */
const Chv: React.FC<{ t: number; o: number }> = ({ t, o }) => <g opacity={o}>{Array.from({ length: 16 }, (_, i) => { const u = (t * 1.3 + (i * 0.37) % 1) % 1; return <path key={i} d={`M${200 + i * 46} ${620 + 460 * u} l-12 46`} {...L} stroke={NOIR.cinza} strokeWidth={10} opacity={u > 0.9 ? 0 : 1} />; })}</g>;
/** Ficha (centro em 0, 420 × 520) com a linha do topo em `k`. */
const Fch: React.FC<{ x: number; y: number; s?: number; k: string; n?: number }> = ({ x, y, s = 1, k, n = 3 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-210} y={-260} width={420} height={520} rx={26} {...L} stroke={NOIR.branco} strokeWidth={17} fill={FUNDO} /><rect x={-164} y={-212} width={328} height={84} rx={14} fill={k} />{[0, 1, 2, 3].map((i) => n > i ? <path key={i} d={`M-160 ${-60 + i * 80} H${i % 2 ? 60 : 160}`} {...L} stroke={NOIR.cinza} strokeWidth={17} /> : null)}</g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const lad = seg("lado") - 0.05, chu = seg("chuva") - 0.05, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, por = c.a_portao - 0.6, itf = c.a_interfone - 0.6, cha = c.a_chave - 0.4, esq = c.a_esquece - 1.5, lin = c.a_linha - 2.9, top = c.a_topo - 0.7, lei = c.a_leia - 0.5, col = c.a_colega - 0.4, car = c.a_carros - 3.3, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, lad - 0.2), s2 = w(lad, chu - 0.2), s3 = w(chu, vir - 0.2), s4 = w(vir, aca - 0.2), s5 = w(aca, por - 0.2), s6 = w(por, itf - 0.2), s7 = w(itf, cha - 0.2), s8 = w(cha, esq - 0.2), s9 = w(esq, lin - 0.2), s10 = w(lin, top - 0.2), s11 = w(top, lei - 0.2), s12 = w(lei, col - 0.2), s13 = w(col, car - 0.2), s14 = w(car, fim - 0.2), s15 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const av = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const H = () => <Halo x={540} y={880} r={480} p={0.55} cor={A.hex} />;
  const pis = li(c.h_seta) > 0.5 ? A.hex : NOIR.cinza, esc = prog(t, c.v_escreveu - 0.5, 1.1, ease.inOut), sol = prog(t, c.a_linha - 0.3, 1.0, ease.inOut), pa = prog(t, c.a_colega + 0.3, 0.8, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_painel, s: 1.0, e: ease.inOut }, { t: c.h_seta, s: 1.02, e: ease.inOut }, { t: c.t_tanque, s: 1.0, e: ease.inOut }, { t: c.t_viu, s: 1.02, e: ease.inOut }, { t: c.p_ford, s: 1.0, e: ease.inOut }, { t: c.p_bomba, s: 1.02, e: ease.inOut }, { t: c.p_chuva, s: 1.0, e: ease.inOut }, { t: c.v_molhado, s: 1.02, e: ease.inOut }, { t: c.v_escreveu, s: 1.0, e: ease.inOut }, { t: c.a_portao, s: 1.02, e: ease.inOut }, { t: c.a_interfone, s: 1.0, e: ease.inOut }, { t: c.a_chave, s: 1.02, e: ease.inOut }, { t: c.a_esquece, s: 1.0, e: ease.inOut }, { t: c.a_linha, s: 1.02, e: ease.inOut }, { t: c.a_topo, s: 1.0, e: ease.inOut }, { t: c.a_leia, s: 1.02, e: ease.inOut }, { t: c.a_colega, s: 1.0, e: ease.inOut }, { t: c.a_carros, s: 1.02, e: ease.inOut }, { t: c.d_anotado, s: 1.0, e: ease.inOut }, { t: c.d_rotina, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a seta no painel */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Pnl x={540} y={920} k={pis} /></g> : null}
          {/* 2 · o lado do tanque */}
          {s2 > 0.01 ? <g opacity={s2}><H /><Ctp x={600} y={900} k={ac(c.t_tanque)} s={1.08} /><Tri x={588} y={966} s={1.1} k={ac(c.t_tanque)} /></g> : null}
          {/* 3 · do lado errado, na chuva */}
          {s3 > 0.01 ? <g opacity={s3}><Chv t={t} o={0.35 + 0.65 * li(c.p_chuva)} /><Bmb x={290} y={930} s={1.7} k={NOIR.branco} /><g transform="translate(740 910) scale(-1 1)"><Ctp x={0} y={0} k={av(c.p_bomba)} s={0.94} /></g><path d="M466 930 H590" {...L} stroke={VIVA} strokeWidth={17} strokeDasharray="22 24" opacity={li(c.p_bomba)} /></g> : null}
          {/* 4 · molhado, escreve na hora */}
          {s4 > 0.01 ? <g opacity={s4}><H /><Figura t={t} x={300} y={1150} s={1.3} pose="pe" tom="luz" />{[0, 1, 2].map((i) => <path key={i} d={`M${210 + i * 90} ${700 + (i % 2) * 24} l-8 40`} {...L} stroke={NOIR.cinza} strokeWidth={11} opacity={li(c.v_molhado)} />)}<rect x={520} y={690} width={360} height={440} rx={22} {...L} stroke={NOIR.branco} strokeWidth={17} fill={FUNDO} /><path d={`M576 800 H${577 + 246 * esc}`} {...L} stroke={A.hex} strokeWidth={24} /><path d={`M576 880 H${577 + 180 * Math.max(0, esc * 2 - 1)}`} {...L} stroke={A.hex} strokeWidth={24} /><path d="M640 1040 h120 m-28 -26 l28 26 l-28 26" {...L} stroke={NOIR.branco} strokeWidth={17} /></g> : null}
          {/* 5 · você também se molha */}
          {s5 > 0.01 ? <g opacity={s5}><Chv t={t} o={1} /><Figura t={t} x={540} y={1160} s={1.6} pose="pe" tom="luz" /></g> : null}
          {/* 6 · o portão certo é o de trás */}
          {s6 > 0.01 ? <g opacity={s6}><H />{[0, 1].map((i) => <g key={i} transform={`translate(${320 + i * 440} 0)`}><path d="M-150 1130 V720 H150 V1130 M-90 740 V1120 M-30 740 V1120 M30 740 V1120 M90 740 V1120 M-180 1140 H180" {...L} stroke={i ? ac(c.a_portao + 0.8) : NOIR.cinza} strokeWidth={17} />{i ? null : <path d="M-110 820 L110 1040 M110 820 L-110 1040" {...L} stroke={VIVA} strokeWidth={28} opacity={li(c.a_portao)} />}</g>)}</g> : null}
          {/* 7 · interfone mudo */}
          {s7 > 0.01 ? <g opacity={s7}><rect x={380} y={640} width={320} height={510} rx={36} {...L} stroke={NOIR.branco} strokeWidth={17} fill={FUNDO} /><path d="M450 720 H630 M450 770 H630 M450 820 H630" {...L} stroke={NOIR.cinza} strokeWidth={15} />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={450 + (i % 3) * 90} cy={920 + Math.floor(i / 3) * 100} r={27} fill={NOIR.branco} />)}<path d="M330 620 L750 1170" {...L} stroke={VIVA} strokeWidth={28} opacity={li(c.a_interfone)} /></g> : null}
          {/* 8 · a chave que pede puxão */}
          {s8 > 0.01 ? <g opacity={s8}><H /><g {...L} stroke={ac(c.a_chave)} strokeWidth={22}><circle cx={340} cy={860} r={110} /><path d="M450 860 H800 M700 860 V940 M780 860 V920" /></g><path d="M800 1080 H420 m44 -44 l-44 44 l44 44" {...L} stroke={NOIR.branco} strokeWidth={24} /></g> : null}
          {/* 9 · e esquece */}
          {s9 > 0.01 ? <g opacity={s9}><Figura t={t} x={360} y={1150} s={1.36} pose="pe" tom="luz" /><g opacity={1 - 0.8 * li(c.a_esquece)}><path d="M540 660 H860 Q890 660 890 690 V860 Q890 890 860 890 H620 L540 950 L550 890 Q510 890 510 860 V690 Q510 660 540 660 Z" {...L} stroke={NOIR.branco} strokeWidth={17} fill={FUNDO} /><path d="M580 740 H820 M580 810 H740" {...L} stroke={NOIR.branco} strokeWidth={17} /></g><path d="M520 980 L880 640" {...L} stroke={VIVA} strokeWidth={26} opacity={li(c.a_esquece)} /></g> : null}
          {/* 10 · uma linha só */}
          {s10 > 0.01 ? <g opacity={s10}><H /><rect x={190} y={680} width={700} height={430} rx={30} {...L} stroke={NOIR.branco} strokeWidth={17} fill={FUNDO} /><Tx x={540} y={800} s={66} cor={NOIR.branco}>o que me</Tx><Tx x={540} y={884} s={66} cor={NOIR.branco}>atrapalhou hoje?</Tx><path d={`M260 1010 H${261 + 560 * sol}`} {...L} stroke={A.hex} strokeWidth={28} /></g> : null}
          {/* 11 · no topo da ficha */}
          {s11 > 0.01 ? <g opacity={s11}><H /><Fch x={540} y={895} k={ac(c.a_topo)} n={4} /><path d="M210 720 H286 m-34 -32 l34 32 l-34 32" {...L} stroke={A.hex} strokeWidth={22} opacity={li(c.a_topo)} /></g> : null}
          {/* 12 · leia antes de voltar */}
          {s12 > 0.01 ? <g opacity={s12}><H /><Figura t={t} x={270} y={1150} s={1.3} pose="pe" tom="luz" /><Fch x={510} y={960} s={0.56} k={ac(c.a_leia)} n={2} /><path d="M700 1150 V700 H900 V1150 M660 1160 H940" {...L} stroke={NOIR.branco} strokeWidth={19} /><circle cx={740} cy={940} r={13} fill={NOIR.branco} /></g> : null}
          {/* 13 · o colega também */}
          {s13 > 0.01 ? <g opacity={s13}><H /><Figura t={t} x={270} y={1150} s={1.36} pose="pe" tom="luz" /><Figura t={t} x={810} y={1150} s={1.36} pose="pe" tom={li(c.a_colega) > 0.5 ? "verde" : "luz"} /><Fch x={440 + 200 * pa} y={900} s={0.42} k={A.hex} n={2} /></g> : null}
          {/* 14 · três anos × próxima visita */}
          {s14 > 0.01 ? <g opacity={s14}><H />{([["Ford", "3 anos", c.a_carros - 1.2, NOIR.branco], ["você", "1 visita", c.a_carros + 1.3, A.hex]] as [string, string, number, string][]).map(([a, b, k, q], i) => <g key={a} transform={`translate(0 ${660 + i * 260})`} opacity={0.3 + 0.7 * li(k)}><rect x={180} y={0} width={720} height={210} rx={28} {...L} stroke={q} strokeWidth={17} fill={FUNDO} /><Tx x={350} y={134} s={80} cor={NOIR.branco}>{a}</Tx><Tx x={670} y={138} s={92} cor={q}>{b}</Tx></g>)}</g> : null}
          {/* 15 · tropeço vira seta */}
          {s15 > 0.01 ? <g opacity={s15}><H /><g opacity={0.3 + 0.7 * li(c.d_anotado)}><Tri x={320} y={880} s={2.3} k={A.hex} /><Tx x={320} y={1120} s={72} cor={A.hex}>anotado</Tx></g><g opacity={0.3 + 0.7 * li(c.d_rotina)}><path d="M846 830 A104 104 0 1 0 870 894 M852 748 L852 838 L764 830" {...L} stroke={VIVA} strokeWidth={22} /><Tx x={766} y={1120} s={72} cor={VIVA}>esquecido</Tx></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={lad - 0.2} linhas={[{ texto: "TEM UMA SETA", size: 104 }, { texto: "NO PAINEL", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lad + 0.2} ate={chu - 0.2} linhas={[{ texto: "ELA MOSTRA", size: 114 }, { texto: "O LADO DO TANQUE", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={chu + 0.2} ate={vir - 0.2} linhas={[{ texto: "1986:", size: 130 }, { texto: "LADO ERRADO", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.2} ate={aca - 0.2} linhas={[{ texto: "ESCREVEU", size: 126 }, { texto: "NA MESMA HORA", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.2} ate={por - 0.2} linhas={[{ texto: "VOCÊ TAMBÉM", size: 106 }, { texto: "SE MOLHA", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={por + 0.2} ate={itf - 0.2} linhas={[{ texto: "O PORTÃO CERTO", size: 88 }, { texto: "É O DE TRÁS", cor: "verde", size: 114 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={itf + 0.2} ate={cha - 0.2} linhas={[{ texto: "O INTERFONE", size: 108 }, { texto: "NÃO TOCA", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cha + 0.2} ate={esq - 0.2} linhas={[{ texto: "A CHAVE", size: 130 }, { texto: "PEDE PUXÃO", cor: "verde", size: 110 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={esq + 0.2} ate={lin - 0.2} linhas={[{ texto: "VERGONHA.", size: 114 }, { texto: "E ESQUECE", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lin + 0.2} ate={top - 0.2} linhas={[{ texto: "ESCREVA", size: 126 }, { texto: "UMA LINHA", cor: "verde", size: 126 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={top + 0.2} ate={lei - 0.2} linhas={[{ texto: "NO TOPO", size: 130 }, { texto: "DA FICHA", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lei + 0.2} ate={col - 0.2} linhas={[{ texto: "LEIA ANTES", size: 112 }, { texto: "DE VOLTAR", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={col + 0.2} ate={car - 0.2} linhas={[{ texto: "MANDE", size: 130 }, { texto: "PARA O COLEGA", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={car + 0.2} ate={fim - 0.2} linhas={[{ texto: "A SUA CHEGA", size: 108 }, { texto: "MAIS RÁPIDO", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.2} ate={c.cta_quer - 0.2} linhas={[{ texto: "TROPEÇO", size: 126 }, { texto: "VIRA SETA", cor: "verde", size: 126 }]} top={250} respiro={20} />
    </div>
  );
};
