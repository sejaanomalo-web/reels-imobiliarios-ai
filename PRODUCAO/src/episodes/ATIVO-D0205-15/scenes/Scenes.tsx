import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0205-15 — "A caixa-preta é laranja" (grade 05/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * A caixa viva no escuro → feita para ser encontrada → a conversa com trezentas mensagens → uma mensagem só, fixada no topo.
 * Conversa ilustrativa; fontes na Parte A do roteiro. A caixa usa o tom de alerta do sistema visual.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Gravador de voo (centro em 0, ~420 × 220); `cor` 0 = traço branco, 1 = cor viva acesa. */
export const Caixa: React.FC<{ cor?: number; s?: number }> = ({ cor = 1, s = 1 }) => { const k = cor > 0.5 ? VIVA : NOIR.cinza; return <g transform={`scale(${s})`}>{cor > 0.5 ? <circle r={250} fill={VIVA} opacity={0.1 * cor} /> : null}<g {...L} stroke={k} strokeWidth={13}><rect x={-210} y={-70} width={250} height={140} rx={14} fill={cor > 0.5 ? VIVA : FUNDO} fillOpacity={cor > 0.5 ? 0.35 : 1} /><rect x={40} y={-90} width={160} height={180} rx={46} fill={cor > 0.5 ? VIVA : FUNDO} fillOpacity={cor > 0.5 ? 0.35 : 1} /><path d="M-240 96 H226 M-170 70 V96 M150 90 V96" /><path d="M-170 -22 H-30 M-170 22 H-70" strokeWidth={10} stroke={cor > 0.5 ? NOIR.branco : k} /></g></g>; };
const Aviao: React.FC<{ cor?: string }> = ({ cor = NOIR.branco }) => <g {...L} stroke={cor} strokeWidth={12}><path d="M-300 20 Q-320 -30 -262 -34 H170 Q262 -30 306 14 Q262 44 170 46 H-240 Q-290 46 -300 20 Z" fill={FUNDO} /><path d="M-280 -34 L-318 -130 H-262 L-190 -34" fill={FUNDO} /><path d="M10 20 L-100 150 H-36 L112 20 Z" fill={FUNDO} />{[-130, -70, -10, 50, 110, 170].map((x) => <path key={x} d={`M${x} -10 h16`} strokeWidth={14} />)}</g>;
/** Um balão da conversa (cinza) na posição `i` da rolagem. */
const Balao: React.FC<{ i: number; y: number; cor?: string; txt?: string }> = ({ i, y, cor = NOIR.cinza, txt }) => { const d = i % 3 !== 1, w = [420, 340, 500, 300, 460][((i % 5) + 5) % 5]; return <g transform={`translate(${d ? 150 : 930 - w} ${y})`}><rect width={w} height={86} rx={26} {...L} stroke={cor} strokeWidth={8} fill={FUNDO} />{txt ? <Tx x={w / 2} y={61} s={50} cor={cor}>{txt}</Tx> : <path d={`M36 32 H${w - 60} M36 58 H${w - 150}`} {...L} stroke={cor} strokeWidth={8} opacity={0.6} />}</g>; };
/** Conversa que rola entre `y0` e `y1`; `off` em px. */
const Rola: React.FC<{ off: number; y0: number; y1: number; o?: number }> = ({ off, y0, y1, o = 1 }) => <g opacity={o}>{Array.from({ length: 8 }, (_, n) => { const i = Math.floor(off / 112) + n, y = y0 + i * 112 - off; return y > y1 - 80 || y < y0 - 2 ? null : <Balao key={i} i={i} y={y} />; })}</g>;
/** Mensagem única (840 × ~400) com três linhas; `n` = quantas chegaram; `pin` mostra o alfinete. */
export const Unica: React.FC<{ n: number; pin?: number; s?: number }> = ({ n, pin = 0, s = 1 }) => <g transform={`scale(${s})`}><rect x={-400} y={-170} width={800} height={340} rx={40} {...L} stroke={A.hex} strokeWidth={12} fill={DS.cor.acento.deep} />{["Rua das Acácias, 120", "sábado, às 10h", "condomínio: 640 reais"].map((x, i) => { const k = Math.max(0, Math.min(1, n - i)); return k < 0.02 ? null : <g key={x} opacity={k} transform={`translate(${-40 * (1 - k)} ${-92 + i * 96})`}><circle cx={-330} cy={0} r={18} fill={A.hex} /><Tx x={-284} y={20} s={58} anchor="start">{x}</Tx></g>; })}{pin > 0.02 ? <g transform={`translate(384 ${-176 - 60 * (1 - pin)}) rotate(24)`} opacity={pin}><path d="M-34 -70 H34 L24 -26 L46 0 H-46 L-24 -26 Z M0 0 V56" {...L} stroke={VIVA} strokeWidth={13} fill={FUNDO} /></g> : null}</g>;

export const Laranja: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.35) * (1 - prog(t, b, 0.3));
  const voo = 1 - prog(t, c.t_encontrada - 0.95, 0.25), mar = w(c.t_encontrada - 0.7, c.v_conversa - 1.0), con = w(c.v_conversa - 0.75, c.a_junte - 0.9), uni = w(c.a_junte - 0.55, c.d_acha - 0.75), fim = prog(t, c.d_acha - 0.6, 0.3);
  const viva = prog(t, c.h_laranja - 0.15, 0.12), pin = prog(t, c.a_fixar - 0.15, 0.2, ease.out), sobe = prog(t, c.a_topo - 0.7, 0.5, ease.inOut), acha = (a: number) => prog(t, a - 0.25, 0.15) * (1 - prog(t, a + 0.75, 0.3));
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.04, y: 0 },
        { t: c.h_preta, s: 1.0, e: ease.inOut },
        { t: c.h_laranja, s: 1.03, e: ease.inOut },
        { t: c.t_guarda, s: 1.0, e: ease.inOut },
        { t: c.t_cor, s: 1.03, e: ease.inOut },
        { t: c.t_encontrada, s: 1.0, e: ease.inOut },
        { t: c.t_destrocos, s: 1.03, e: ease.inOut },
        { t: c.t_mar, s: 1.0, e: ease.inOut },
        { t: c.p_acha, s: 1.03, e: ease.inOut },
        { t: c.v_conversa, s: 1.0, e: ease.inOut },
        { t: c.v_endereco, s: 1.03, e: ease.inOut },
        { t: c.v_condominio, s: 1.0, e: ease.inOut },
        { t: c.v_trezentas, s: 1.03, e: ease.inOut },
        { t: c.a_junte, s: 1.0, e: ease.inOut },
        { t: c.a_valores, s: 1.03, e: ease.inOut },
        { t: c.a_fixar, s: 1.0, e: ease.inOut },
        { t: c.a_topo, s: 1.03, e: ease.inOut },
        { t: c.a_nova, s: 1.0, e: ease.inOut },
        { t: c.d_acha, s: 1.03, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o avião e a caixa */}
          {voo > 0.01 ? <g opacity={voo}><Halo x={540} y={880} r={440} p={0.5} /><g transform={`translate(${540 + 14 * Math.sin(t * 1.1)} ${690 + 8 * Math.sin(t * 1.7)}) scale(0.9)`}><Aviao cor={viva > 0.5 ? NOIR.cinza : NOIR.branco} /></g><path d="M470 812 V880" {...L} stroke={NOIR.cinza} strokeWidth={7} strokeDasharray="10 16" /><g transform="translate(540 1010)"><Caixa cor={viva} s={0.86 + 0.08 * viva} /></g></g> : null}
          {/* 2 · no fundo do mar */}
          {mar > 0.01 ? <g opacity={mar}><path d={`M40 640${" q31 -20 62 0 t62 0".repeat(8)}`} {...L} stroke={NOIR.branco} strokeWidth={9} opacity={prog(t, c.t_mar - 0.5, 0.3)} /><path d="M40 1130 Q200 1090 360 1120 T700 1110 T1040 1130" {...L} stroke={NOIR.cinza} strokeWidth={9} /><g {...L} stroke={NOIR.cinza} strokeWidth={9} opacity={0.75}><path d="M130 1090 L250 980 L330 1010 L240 1096 Z" fill={FUNDO} /><path d="M770 1090 L800 960 L880 950 L860 1092" fill={FUNDO} /><circle cx={940} cy={1056} r={40} fill={FUNDO} /><path d="M330 900 L430 850 M700 880 L790 820 M190 850 L240 900" /></g><g opacity={prog(t, c.t_mar - 0.4, 0.4)}><path d="M540 700 L330 1120 H750 Z" fill={NOIR.branco} opacity={0.1} /><rect x={490} y={660} width={100} height={46} rx={18} {...L} fill={FUNDO} strokeWidth={9} /></g><g transform="translate(540 1040) rotate(-6)"><Caixa cor={1} s={0.62 + 0.05 * Math.sin(t * 4)} /></g></g> : null}
          {/* 3 · trezentas mensagens */}
          {con > 0.01 ? <g opacity={con}><Halo x={540} y={860} r={460} p={0.45} /><Rola off={Math.max(0, t - c.v_conversa + 1.2) * 330} y0={560} y1={1190} o={0.75} />{[["Rua das Acácias, 120", c.v_endereco, 640], ["10h ou 11h?", c.v_horario, 800], ["cond. 640", c.v_condominio, 960]].map(([x, a, y]) => <g key={String(x)} opacity={acha(Number(a))} transform={`translate(0 ${-60 * prog(t, Number(a) + 0.3, 0.7, ease.in)})`}><rect x={230} y={Number(y)} width={620} height={110} rx={30} {...L} stroke={A.hex} fill={FUNDO} /><Tx x={540} y={Number(y) + 76} s={56} cor={A.hex}>{String(x)}</Tx></g>)}<g opacity={prog(t, c.v_trezentas - 0.3, 0.2)}><rect x={250} y={770} width={580} height={180} rx={36} fill={FUNDO} stroke={VIVA} strokeWidth={12} /><Tx x={540} y={888} s={84} cor={VIVA}>300 mensagens</Tx></g></g> : null}
          {/* 4 · uma mensagem só, fixada */}
          {uni > 0.01 ? <g opacity={uni}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} />{sobe > 0.05 ? <Rola off={Math.max(0, t - c.a_topo) * 210} y0={890} y1={1190} o={0.7 * sobe} /> : null}<g transform={`translate(540 ${860 - 170 * sobe}) scale(${1 + 0.03 * pin * (1 - prog(t, c.a_fixar + 0.2, 0.3))})`}><Unica n={prog(t, c.a_endereco - 0.25, 0.2) + prog(t, c.a_horario - 0.2, 0.2) + prog(t, c.a_valores - 0.2, 0.2)} pin={pin} s={1 - 0.1 * sobe} /></g>{[["1 dia", c.a_dia, 250], ["7 dias", c.a_sete, 540], ["30 dias", c.a_trinta, 830]].map(([x, a, px]) => <g key={String(x)} opacity={prog(t, Number(a) - 0.2, 0.12) * (1 - prog(t, c.a_nova - 0.9, 0.25))}><rect x={Number(px) - 130} y={980} width={260} height={110} rx={30} fill={FUNDO} stroke={A.hex} strokeWidth={10} /><Tx x={Number(px)} y={1056} s={62} cor={A.hex}>{String(x)}</Tx></g>)}</g> : null}
          {/* 5 · fácil de achar */}
          {fim > 0.01 ? <g opacity={fim}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><g transform="translate(540 700)"><Caixa cor={1} s={0.72} /></g><g transform="translate(540 1010)"><Unica n={3} pin={1} s={0.86} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_encontrada - 1.0} linhas={[{ texto: "A CAIXA-PRETA", size: 88 }, { texto: "NÃO É PRETA", cor: "verde", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_encontrada - 0.65} ate={c.v_conversa - 1.0} linhas={[{ texto: "FEITA PARA", size: 88 }, { texto: "SER ACHADA", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_conversa - 0.7} ate={c.a_junte - 0.9} linhas={[{ texto: "ESTÁ TUDO LÁ.", size: 88 }, { texto: "MAS ONDE?", cor: "verde", size: 108 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_junte - 0.5} ate={c.a_fixar - 0.6} linhas={[{ texto: "UMA MENSAGEM", size: 84 }, { texto: "SÓ", cor: "verde", size: 120 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_fixar - 0.3} ate={c.d_acha - 0.8} linhas={[{ texto: "FIXADA", size: 92 }, { texto: "NO TOPO", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={c.d_acha - 0.35} ate={c.cta_quer - 0.2} linhas={[{ texto: "FÁCIL", size: 88 }, { texto: "DE ACHAR", cor: "verde", size: 112 }]} top={250} respiro={20} />
    </div>
  );
};
