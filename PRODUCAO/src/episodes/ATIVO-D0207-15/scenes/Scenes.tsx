import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0207-15 — "O bico do trem-bala" (grade 07/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * O trem entra no túnel e estoura do outro lado → o martim-pescador mergulha sem espirrar → o trem ganha um bico → a notícia ruim também: aviso, fato, amanhã.
 * Desenhos e mensagens ilustrativos; fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Martim-pescador de perfil, bico para a direita (~460 × 280), centro em 0. */
export const Ave: React.FC<{ cor?: string; bico?: string }> = ({ cor = NOIR.branco, bico = A.hex }) => <g {...L} stroke={cor} strokeWidth={11}><path d="M-150 66 L-222 116 L-196 136 L-112 106" fill={FUNDO} /><path d="M-168 86 Q-150 -26 -20 -66 Q24 -122 82 -98 Q120 -80 116 -34 Q112 24 40 72 Q-60 138 -168 86 Z" fill={FUNDO} /><path d="M-134 66 Q-90 -18 24 -14 Q0 66 -134 66 Z" /><path d="M-2 -104 L-34 -132 M26 -116 L4 -150" /><path d="M116 -72 L300 -36 L112 -18 Z" stroke={bico} fill={bico} /><circle cx={74} cy={-56} r={12} fill={cor} strokeWidth={4} /></g>;
/** Trem de perfil, ponta em (0,0), corpo para a esquerda; `b` 0 = frente reta, 1 = bico comprido. */
export const Trem: React.FC<{ b: number; cor?: string; w?: number }> = ({ b, cor = NOIR.branco, w = 620 }) => { const n = 90 + 250 * b; return <g {...L} stroke={cor} strokeWidth={12}><path d={`M${-w} -150 H${-n} Q${-n * 0.42} ${-146 + 40 * b} 0 ${-22 + 14 * b} Q-6 34 -52 34 H${-w} Z`} fill={FUNDO} />{b > 0.02 ? <path d={`M${-n} -146 Q${-n * 0.42} ${-146 + 40 * b} 0 ${-22 + 14 * b} Q-6 34 -52 34 H${-n} Z`} stroke={A.hex} fill={DS.cor.acento.deep} opacity={b} /> : null}<path d={`M${-n - 30} -110 L${-n - 24} -62 H${-n - 96} V-110 Z`} />{Array.from({ length: 4 }, (_, i) => -n - 150 - i * 92).filter((x) => x > -w + 20).map((x) => <rect key={x} x={x - 26} y={-110} width={52} height={46} rx={8} strokeWidth={8} />)}<path d={`M${-w} -14 H${-n * 0.75}`} strokeWidth={7} /></g>; };
/** Morro do túnel, com as duas bocas; tapa o trem que está dentro. */
export const Morro: React.FC = () => <g {...L} strokeWidth={12}><path d="M330 1130 V890 Q440 690 545 690 Q650 690 760 890 V1130 Z" fill={FUNDO} /><path d="M330 940 H372 M330 1000 H356 M760 940 H718 M760 1000 H734" stroke={NOIR.cinza} strokeWidth={8} /></g>;
/** Ondas do estrondo saindo para a direita. */
export const Boom: React.FC<{ t: number; p: number; cor?: string }> = ({ t, p, cor = VIVA }) => p < 0.01 ? null : <g {...L} stroke={cor} strokeWidth={15} opacity={p}>{[0, 1, 2].map((i) => { const k = (t * 1.5 + i / 3) % 1, r = 60 + 150 * k; return <path key={i} opacity={1 - k * 0.8} d={`M${r * 0.7} ${-r * 0.8} Q${r * 1.25} 0 ${r * 0.7} ${r * 0.8}`} />; })}</g>;
/** Casa pequena em linha, centro da base em 0. */
const Cas: React.FC<{ cor?: string }> = ({ cor = NOIR.branco }) => <g {...L} stroke={cor} strokeWidth={9}><path d="M-46 0 V-60 L0 -100 L46 -60 V0 Z M-14 0 V-36 H14 V0" fill={FUNDO} /></g>;
/** Balão de mensagem de largura `w`, centro em 0. */
const Msg: React.FC<{ w: number; h?: number; cor: string; children: React.ReactNode }> = ({ w, h = 150, cor, children }) => <g><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={40} {...L} stroke={cor} strokeWidth={11} fill={cor === A.hex ? DS.cor.acento.deep : FUNDO} />{children}</g>;

export const Martim: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const tun = c.t_tunel - 1.1, pas = c.p_engenheiro - 0.75, mer = c.p_mergulha - 0.6, bic = c.p_bico - 0.85, gan = c.p_ganhou - 0.75, not = c.v_ruim - 0.45, bom = c.a_bico - 0.55, fim = c.d_mesma - 0.9;
  const s1 = w(-0.5, tun - 0.2), s2 = w(tun, pas - 0.2), s3 = w(pas, mer - 0.2), s4 = w(mer, bic - 0.2), s5 = w(bic, gan - 0.2), s6 = w(gan, not - 0.2), s7 = w(not, bom - 0.2), s8 = w(bom, fim - 0.2), s9 = prog(t, fim, 0.3);
  const nx = 120 + 210 * prog(t, tun, c.t_tunel - tun, ease.in) + 360 * prog(t, c.t_tunel, c.t_estrondo - c.t_tunel + 0.4, ease.out), bu = prog(t, c.t_estrondo - 0.3, 0.15) * (1 - 0.45 * prog(t, c.t_vizinhos + 0.6, 0.4));
  const dive = prog(t, c.p_mergulha - 0.25, 0.7, ease.in), rec = prog(t, c.v_recusou - 0.2, 0.15);
  const pt: [string, string, number][] = [["1", "o aviso", c.a_aviso], ["2", "o fato, numa frase", c.a_fato], ["3", "o que fazem amanhã", c.a_amanha]];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.04, y: 0 },
        { t: c.h_passarinho, s: 1.0, e: ease.inOut },
        { t: c.h_consertou, s: 1.03, e: ease.inOut },
        { t: c.t_tunel, s: 1.0, e: ease.inOut },
        { t: c.t_ar, s: 1.03, e: ease.inOut },
        { t: c.t_estrondo, s: 1.0, e: ease.inOut },
        { t: c.p_engenheiro, s: 1.03, e: ease.inOut },
        { t: c.p_lembrou, s: 1.0, e: ease.inOut },
        { t: c.p_mergulha, s: 1.03, e: ease.inOut },
        { t: c.p_bico, s: 1.0, e: ease.inOut },
        { t: c.p_ganhou, s: 1.03, e: ease.inOut },
        { t: c.v_ruim, s: 1.0, e: ease.inOut },
        { t: c.v_recusou, s: 1.03, e: ease.inOut },
        { t: c.a_bico, s: 1.0, e: ease.inOut },
        { t: c.a_aviso, s: 1.03, e: ease.inOut },
        { t: c.a_fato, s: 1.0, e: ease.inOut },
        { t: c.a_amanha, s: 1.03, e: ease.inOut },
        { t: c.d_mesma, s: 1.0, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o passarinho e o trem */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={460} p={0.5} cor={A.hex} /><g transform={`translate(${500 + 6 * Math.sin(t * 3)} ${710 - 30 * Math.abs(Math.sin(t * 5)) * (1 - prog(t, c.h_consertou, 0.3))}) scale(0.9)`}><Ave /></g><g transform={`translate(${930 - 320 * (1 - prog(t, c.h_consertou - 0.35, 0.6, ease.out))} 1060)`} opacity={prog(t, c.h_consertou - 0.35, 0.3)}><Trem b={prog(t, c.h_consertou + 0.5, 0.6, ease.inOut)} w={790} /></g><path d="M70 1110 H1010" {...L} stroke={NOIR.cinza} strokeWidth={8} /></g> : null}
          {/* 2 · o túnel e o estrondo */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={880} r={460} p={0.45} /><g transform={`translate(${nx} 1080)`}><Trem b={0} w={700} /></g><g {...L} stroke={NOIR.cinza} strokeWidth={9} opacity={1 - prog(t, c.t_tunel + 0.4, 0.4)}>{[0, 1, 2].map((i) => <path key={i} d={`M${70 - 30 * i} ${860 - i * 44} h${150 + 30 * i}`} />)}</g><Morro />
            {prog(t, c.t_ar - 0.3, 0.2) > 0.01 ? <g opacity={prog(t, c.t_ar - 0.3, 0.2) * (1 - prog(t, c.t_estrondo - 0.2, 0.2))} {...L} stroke={VIVA} strokeWidth={13}>{[0, 1, 2].map((i) => { const x = 440 + ((t * 260 + i * 90) % 270); return <path key={i} d={`M${x} 950 l26 50 l-26 50`} />; })}</g> : null}
            <g transform="translate(748 1000)"><Boom t={t} p={bu} /></g>
            {prog(t, c.t_vizinhos - 0.5, 0.3) > 0.01 ? <g opacity={prog(t, c.t_vizinhos - 0.5, 0.3)}>{[870, 975].map((x, i) => <g key={x} transform={`translate(${x + 5 * Math.sin(t * 40 + i)} 1126)`}><Cas /></g>)}<Tx x={905} y={850} s={72} cor={VIVA}>ei!</Tx></g> : null}
            <path d="M70 1132 H1010" {...L} stroke={NOIR.cinza} strokeWidth={8} /></g> : null}
          {/* 3 · o engenheiro que olhava pássaros */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={460} p={0.45} /><path d="M70 1138 H1010" {...L} stroke={NOIR.cinza} strokeWidth={8} opacity={0.6} /><Figura t={t} x={270} y={1130} s={1.3} pose="apontando" tom="luz" /><path d="M1010 880 Q860 850 600 890 M760 868 Q750 820 700 800" {...L} stroke={NOIR.cinza} strokeWidth={12} /><g transform={`translate(760 ${780 + 4 * Math.sin(t * 3)}) scale(${0.72 + 0.1 * prog(t, c.p_lembrou - 0.3, 0.3)})`}><Ave bico={t > c.p_lembrou - 0.3 ? A.hex : NOIR.branco} /></g></g> : null}
          {/* 4 · o mergulho */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={460} p={0.5} /><g transform={`translate(520 ${720 + 170 * dive}) rotate(${20 + 70 * prog(t, c.p_mergulha - 0.5, 0.35)}) scale(0.95)`}><Ave /></g><rect x={0} y={990} width={1080} height={240} fill="rgba(9,9,9,0.88)" /><path d={`M70 992${" q34 -20 68 0 t68 0".repeat(7)}`} {...L} strokeWidth={11} />{t > c.p_espirra - 0.5 ? <g {...L} stroke={A.hex} strokeWidth={10} opacity={prog(t, c.p_espirra - 0.4, 0.2)}><path d="M430 960 q-16 -26 -34 -30 M610 960 q16 -26 34 -30" /></g> : null}</g> : null}
          {/* 5 · o bico */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><g transform={`translate(${400 - 40 * prog(t, c.p_bico - 0.3, 0.4)} 930) scale(${1.5 + 0.28 * prog(t, c.p_bico - 0.3, 0.4, ease.out)})`}><Ave cor={NOIR.cinza} /></g></g> : null}
          {/* 6 · o trem de bico */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={900} r={480} p={0.55} cor={A.hex} /><g transform="translate(960 960) scale(1.14)"><Trem b={prog(t, c.p_ganhou - 0.3, 0.6, ease.inOut)} w={790} /></g><path d="M50 1010 H1030" {...L} stroke={NOIR.cinza} strokeWidth={8} /></g> : null}
          {/* 7 · a notícia de frente */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={460} p={0.45} /><g transform={`translate(${380 + 6 * rec * Math.sin(t * 46) * (1 - prog(t, c.v_recusou + 0.5, 0.4))} 760)`} opacity={prog(t, not, 0.3)}><Msg w={580} h={170} cor={rec > 0.5 ? VIVA : NOIR.branco}><Tx x={0} y={24} s={68} o={rec}>O dono recusou.</Tx>{rec < 0.5 ? [-60, 0, 60].map((x) => <circle key={x} cx={x} cy={0} r={13} fill={NOIR.cinza} />) : null}</Msg></g><g transform="translate(676 760)"><Boom t={t} p={rec} /></g><Figura t={t} x={860} y={1130} s={1.15} pose={rec > 0.5 ? "cabisbaixo" : "pe"} tom="cinza" /><path d="M70 1138 H1010" {...L} stroke={NOIR.cinza} strokeWidth={8} opacity={0.6} /><g opacity={prog(t, c.v_seco - 0.2, 0.2)}><Tx x={360} y={1000} s={84} cor={VIVA}>seco</Tx></g></g> : null}
          {/* 8 · o bico da notícia: três partes */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} />{(() => { const e = prog(t, c.a_aviso - 0.6, 0.35, ease.inOut); return <g transform={`translate(540 ${850 - 240 * e}) scale(${1.25 - 0.4 * e})`}>{[0, 1, 2].map((i) => { const x0 = -360 + 240 * i, x1 = x0 + 226, h = (x: number) => 92 * Math.pow(Math.max(0, (360 - x) / 720), 0.8), aceso = prog(t, pt[2 - i][2] - 0.2, 0.2); return <path key={i} d={`M${x0} ${-h(x0)} L${x1} ${-h(x1)} L${x1} ${h(x1)} L${x0} ${h(x0)} Z`} {...L} stroke={A.hex} strokeWidth={11} fill={aceso > 0.5 ? A.hex : DS.cor.acento.deep} />; })}</g>; })()}
            {pt.map(([n, r, a], i) => { const k = prog(t, a - 0.3, 0.25, ease.out), y = 780 + i * 160; return k < 0.01 ? null : <g key={n} opacity={k * (t > c.a_ordem - 0.3 || t < (i < 2 ? pt[i + 1][2] : 99) - 0.2 ? 1 : 0.55)} transform={`translate(${-40 * (1 - k)} ${y})`}><circle cx={150} cy={0} r={52} fill={A.hex} /><Tx x={150} y={22} s={64} cor={DS.cor.acento.ink}>{n}</Tx><g transform="translate(590 0)"><Msg w={720} h={136} cor={A.hex}>{i === 0 && t < c.a_fato - 0.5 ? <Tx x={0} y={18} s={52}>{t < c.a_chata + 0.6 ? "Tenho uma notícia chata." : "Pode falar agora?"}</Tx> : <Tx x={0} y={22} s={64}>{r}</Tx>}</Msg></g></g>; })}</g> : null}
          {/* 9 · mesma notícia, sem estrondo */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={860} r={470} p={0.5} cor={A.hex} /><g transform={`translate(${620 + 330 * prog(t, c.d_mesma - 0.5, 1.4, ease.out)} 1080)`}><Trem b={1} w={860} /></g><Morro /><g transform="translate(830 850)" opacity={prog(t, c.d_estrondo - 0.3, 0.2)}><circle r={62} fill={A.hex} /><path d="M-28 0 L-8 22 L30 -24" {...L} stroke={DS.cor.acento.ink} strokeWidth={17} /></g><path d="M70 1132 H1010" {...L} stroke={NOIR.cinza} strokeWidth={8} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={tun - 0.2} linhas={[{ texto: "UM PASSARINHO", size: 84 }, { texto: "CONSERTOU O TREM", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tun + 0.3} ate={c.t_estrondo - 0.75} linhas={[{ texto: "NO TÚNEL,", size: 88 }, { texto: "RÁPIDO DEMAIS", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={c.t_estrondo - 0.3} ate={pas - 0.2} linhas={[{ texto: "DO OUTRO LADO,", size: 82 }, { texto: "UM ESTRONDO", cor: "verde", size: 102 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pas + 0.25} ate={bic - 0.2} linhas={[{ texto: "MERGULHA E QUASE", size: 78 }, { texto: "NÃO ESPIRRA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={bic + 0.25} ate={not - 0.2} linhas={[{ texto: "O SEGREDO", size: 88 }, { texto: "É O BICO", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={not + 0.25} ate={bom - 0.2} linhas={[{ texto: "NOTÍCIA RUIM", size: 88 }, { texto: "DE FRENTE", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={bom + 0.25} ate={fim - 0.2} linhas={[{ texto: "DÊ UM BICO", size: 88 }, { texto: "PARA ELA", cor: "verde", size: 112 }]} top={250} respiro={14} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "MESMA NOTÍCIA,", size: 82 }, { texto: "SEM ESTRONDO", cor: "verde", size: 98 }]} top={250} respiro={20} />
    </div>
  );
};
