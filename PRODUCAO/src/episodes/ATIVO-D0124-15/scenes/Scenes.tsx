import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, IconeTraco, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0124-15 — "A pergunta do bibliotecário" (grade 24/01/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * O balcão e a pergunta → o pedido não conta tudo → o livro de plantas que era sobre o gato → três portas de quarto →
 * para que serve a terceira → a linha com o motivo. Entrevista de referência (Robert S. Taylor, 1968). Cena do gato ilustrativa.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;
const Ic: React.FC<{ n: React.ComponentProps<typeof IconeTraco>["nome"]; x: number; y: number; s: number; cor: string }> = ({ n, x, y, s, cor }) => <g transform={`translate(${x} ${y}) scale(${s / 40})`}><IconeTraco nome={n} cor={cor} w={3.4} /></g>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
/** Estante em linha fina; `ox` = canto esquerdo. */
const Estante: React.FC<{ ox: number; o: number }> = ({ ox, o }) => <g {...L} strokeWidth={6} opacity={o}>{[0, 1, 2].map((r) => <g key={r} transform={`translate(${ox} ${560 + r * 150})`}><path d="M0 130 H440" />{Array.from({ length: 11 }, (_, i) => { const h = 74 + ((i * 37 + r * 23) % 40); return <rect key={i} x={12 + i * 39} y={130 - h} width={28} height={h} rx={4} />; })}</g>)}</g>;
/** Livro fechado de frente (240 × 310), com uma folha na capa. */
export const Livro: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor}><rect x={-120} y={-155} width={240} height={310} rx={18} fill={FUNDO} /><path d="M-78 -155 V155 M-78 112 H120" strokeWidth={6} /><path d="M20 70 V-20 M20 20 C-40 20 -46 -40 -40 -70 C0 -66 24 -40 20 0 M20 -10 C24 -60 60 -84 92 -84 C96 -44 70 -14 20 -4" strokeWidth={8} /></g>;
/** Gato sentado (base no chão, 270 de altura). */
export const Gato: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor}><path d="M66 -14 C140 -10 146 -90 112 -104" strokeWidth={16} /><path d="M-72 0 C-94 -80 -64 -140 -42 -156 C-66 -184 -68 -226 -62 -270 L-28 -240 H28 L62 -270 C68 -226 66 -184 42 -156 C64 -140 94 -80 72 0 Z" fill={FUNDO} /><path d="M-24 0 V-54 M24 0 V-54" strokeWidth={7} /><circle cx={-24} cy={-202} r={8} fill={cor} strokeWidth={0} /><circle cx={24} cy={-202} r={8} fill={cor} strokeWidth={0} /><path d="M-8 -182 H8 L0 -172 Z M-44 -178 H-88 M-44 -170 L-86 -158 M44 -178 H88 M44 -170 L86 -158" strokeWidth={5} /></g>;
/** Vaso; `m` acende a folha mordida. */
export const Vaso: React.FC<{ x: number; y: number; s?: number; m?: number }> = ({ x, y, s = 1, m = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L}><path d="M0 -96 V-250 M0 -150 C-60 -150 -104 -190 -110 -240 C-56 -240 -10 -210 0 -160 M0 -240 C-34 -280 -30 -330 0 -360 C30 -330 34 -280 0 -240" fill={FUNDO} /><path d="M0 -140 C30 -206 84 -236 130 -230 a24 24 0 0 0 4 42 a24 24 0 0 0 -22 32 C76 -124 34 -124 0 -140 Z" fill={m > 0.5 ? A.hex : FUNDO} fillOpacity={m > 0.5 ? 0.25 : 1} stroke={m > 0.5 ? A.hex : NOIR.branco} strokeWidth={m > 0.5 ? 13 : 10} /><path d="M-62 0 L-76 -96 H76 L62 0 Z" fill={FUNDO} /></g>;
/** Porta de quarto (base no chão, 210 × 400); `ab` abre a folha e solta luz. */
export const PortaQ: React.FC<{ x: number; n: string; s?: number; cor?: string; ab?: number; o?: number }> = ({ x, n, s = 1, cor = NOIR.branco, ab = 0, o = 1 }) => <g transform={`translate(${x} ${CHAO}) scale(${s})`} {...L} stroke={cor} opacity={o}><rect x={-105} y={-400} width={210} height={400} fill={ab > 0.05 ? A.hex : FUNDO} fillOpacity={ab > 0.05 ? 0.16 + 0.2 * ab : 1} /><path d={`M-105 -400 L${105 - 160 * ab} ${-400 + 34 * ab} V${-34 * ab} L-105 0 Z`} fill={FUNDO} /><circle cx={78 - 150 * ab} cy={-190} r={9} fill={cor} strokeWidth={0} /><Tx x={-6 - 74 * ab} y={-250} s={ab > 0.05 ? 74 : 96} cor={cor}>{n}</Tx></g>;
const Berco: React.FC = () => <g {...L}><path d="M-170 -210 V0 M170 -210 V0 M-170 -190 H170 M-170 -50 H170" />{[-120, -72, -24, 24, 72, 120].map((x) => <path key={x} d={`M${x} -190 V-50`} strokeWidth={7} />)}<path d="M0 -430 V-360 M-90 -350 H90 M-90 -350 V-310 M0 -360 V-290 M90 -350 V-310" strokeWidth={6} /><g fill={A.hex} strokeWidth={0}><circle cx={-90} cy={-292} r={18} /><circle cx={0} cy={-272} r={18} /><circle cx={90} cy={-292} r={18} /></g></g>;
const Mesa: React.FC = () => <g {...L}><path d="M-200 -190 H200 M-176 -190 V0 M176 -190 V0" strokeWidth={13} /><path d="M-90 -204 L-70 -330 H90 L70 -204 Z" fill={FUNDO} stroke={A.hex} /><path d="M-20 -276 L10 -252 L46 -296" stroke={A.hex} strokeWidth={8} /><path d="M130 -200 V-300 L96 -340 M80 -326 L118 -354" strokeWidth={8} /></g>;
const Escada: React.FC<{ x: number; r: number }> = ({ x, r }) => <g transform={`translate(${x} ${CHAO})`} {...L}><path d="M-110 0 V-60 H-50 V-120 H10 V-180 H70 V-240 H130 V0" strokeWidth={10} />{r > 0.02 ? <path d="M-110 -250 L130 10 M130 -250 L-110 10" pathLength={1} strokeDasharray={`${r} 1.01`} stroke={NOIR.vermelho} strokeWidth={16} /> : null}</g>;
/** Ficha com o pedido na primeira linha e o motivo na segunda. */
export const Ficha: React.FC<{ y: number; m: number; pd: number }> = ({ y, m, pd }) => <g transform={`translate(540 ${y})`} {...L}><rect x={-410} y={-190} width={820} height={380} rx={28} fill={FUNDO} stroke={m > 0.5 ? A.hex : NOIR.branco} /><g opacity={0.4 + 0.6 * pd}><Tx x={-350} y={-60} s={84} anchor="start">3 quartos</Tx></g><path d="M-350 0 H350" strokeWidth={5} opacity={0.4} /><Tx x={-350} y={112} s={72} anchor="start" cor={NOIR.branco} o={0.55 * (1 - m)}>o 3º é para…</Tx><Tx x={-350} y={112} s={72} anchor="start" cor={A.hex} o={m}>o 3º é para a mãe</Tx></g>;

export const Biblioteca: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.35) * (1 - prog(t, b, 0.3));
  const bal = 1 - prog(t, c.t_pedido - 0.65, 0.3), ped = w(c.t_pedido - 0.4, c.p_plantas - 1.15), gat = w(c.p_plantas - 0.85, c.v_cliente - 0.75), por = w(c.v_cliente - 0.45, c.a_anote - 0.6), fic = prog(t, c.a_anote - 0.3, 0.35);
  const perg = prog(t, c.h_pergunta - 0.3, 0.3, ease.out), prec = prog(t, c.t_precisa - 0.3, 0.35), foc = prog(t, c.a_pergunte - 0.2, 0.7, ease.inOut), ab = prog(t, c.a_berco - 0.7, 0.45, ease.out);
  const bc = w(c.a_berco - 0.3, c.a_trabalho - 0.45), tb = w(c.a_trabalho - 0.3, c.a_mae - 0.55), ma = prog(t, c.a_mae - 0.3, 0.3), g2 = prog(t, c.p_gato - 0.3, 0.35, ease.out), fo = prog(t, c.p_folha - 0.2, 0.25), mot = prog(t, c.a_motivo + 0.1, 0.35), des = prog(t, c.d_motivo - 0.25, 0.4);
  const k2 = prog(t, c.p_perguntas - 0.2, 0.6, ease.linear);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.04, y: 0 },
        { t: c.h_bibliotecari, s: 1.0, e: ease.inOut },
        { t: c.h_pergunta, s: 1.05, e: ease.inOut },
        { t: c.t_estuda, s: 1.0, e: ease.inOut },
        { t: c.t_precisa, s: 1.04, e: ease.inOut },
        { t: c.p_plantas, s: 1.0, e: ease.inOut },
        { t: c.p_gato, s: 1.05, e: ease.inOut },
        { t: c.p_venenosa, s: 1.0, e: ease.inOut },
        { t: c.v_quartos, s: 1.04, e: ease.inOut },
        { t: c.a_terceiro, s: 1.0, e: ease.inOut },
        { t: c.a_mae, s: 1.03, e: ease.inOut },
        { t: c.a_anote, s: 1.0, e: ease.inOut },
        { t: c.d_motivo, s: 1.04, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o balcão */}
          {bal > 0.01 ? <g opacity={bal}><Halo x={600} y={860} r={440} p={0.55} cor={perg > 0.5 ? A.hex : undefined} /><Estante ox={550} o={0.4} />
            <Figura t={t} x={790} y={CHAO} s={1.3} pose="pe" /><rect x={560} y={CHAO - 180} width={430} height={180} rx={14} fill={FUNDO} stroke={NOIR.branco} strokeWidth={12} /><Tx x={775} y={CHAO - 68} s={52} cor={A.hex} o={prog(t, c.t_estuda - 0.25, 0.3)}>estuda isso</Tx>
            <Figura t={t} x={300} y={CHAO} s={1.3} pose="apontando" />
            <g opacity={prog(t, c.h_livro - 0.3, 0.3)}><Livro x={270} y={690} s={0.62} /><path d="M276 800 V826" stroke={NOIR.branco} strokeWidth={8} strokeLinecap="round" /></g>
            {perg > 0.02 ? <g transform={`translate(790 700) scale(${perg})`}><circle r={112} fill={FUNDO} stroke={A.hex} strokeWidth={11} /><Tx x={0} y={62} s={176} cor={A.hex}>?</Tx></g> : null}</g> : null}
          {/* 2 · o pedido e a necessidade */}
          {ped > 0.01 ? <g opacity={ped}><Halo x={540} y={880} r={440} p={0.55} /><rect x={270} y={600} width={540} height={150} rx={26} fill={FUNDO} stroke={NOIR.branco} strokeWidth={10} /><Tx x={540} y={696} s={64}>o pedido</Tx>
            <path d="M540 770 V900" stroke={prec > 0.5 ? A.hex : NOIR.branco} strokeWidth={9} strokeDasharray="4 24" strokeLinecap="round" /><rect x={150} y={920} width={780} height={230} rx={30} fill={FUNDO} stroke={prec > 0.5 ? A.hex : NOIR.branco} strokeWidth={10} strokeDasharray={prec > 0.5 ? undefined : "30 24"} opacity={0.4 + 0.6 * prec} /><Tx x={540} y={1062} s={78} cor={A.hex} o={prec}>o que precisa</Tx></g> : null}
          {/* 3 · o gato */}
          {gat > 0.01 ? <g opacity={gat}><Halo x={600} y={900} r={440} p={0.55} cor={fo > 0.5 ? A.hex : undefined} /><path d={`M80 ${CHAO} H1000`} stroke={NOIR.branco} strokeWidth={6} opacity={0.35} />
            <g opacity={1 - 0.55 * g2}><Livro x={540 - 320 * g2} y={860} s={1.2 - 0.3 * g2} /><Tx x={540 - 320 * g2} y={1110} s={58} o={prog(t, c.p_plantas - 0.2, 0.3)}>plantas</Tx></g>
            {g2 < 0.5 ? <><Tx x={250} y={900} s={190} cor={A.hex} o={prog(t, c.p_perguntas - 0.2, 0.25) * (1 - g2 * 2)}>?</Tx><Tx x={840} y={900} s={190} cor={A.hex} o={(k2 > 0.5 ? 1 : 0) * (1 - g2 * 2)}>?</Tx></> : null}
            <g opacity={g2}><Vaso x={560} y={CHAO} s={1.0} m={fo} /><Gato x={830} y={CHAO} s={1.35 + 0.05 * Math.sin(t * 2)} /></g>
            <Tx x={600} y={640} s={76} cor={NOIR.vermelho} o={prog(t, c.p_venenosa - 0.3, 0.3)}>é venenosa?</Tx></g> : null}
          {/* 4 e 5 · as três portas */}
          {por > 0.01 ? <g opacity={por}><Halo x={540} y={900} r={440} p={0.55} cor={foc > 0.5 ? A.hex : undefined} /><path d={`M80 ${CHAO} H1000`} stroke={NOIR.branco} strokeWidth={6} opacity={0.35} />
            <PortaQ x={210 - 260 * foc} n="1" o={1 - foc} /><PortaQ x={540 - 330 * foc} n="2" o={1 - foc} /><PortaQ x={870 - 600 * foc} n="3" s={1 + 0.22 * foc} cor={prog(t, c.v_quartos - 0.2, 0.2) > 0.5 && foc < 0.5 ? NOIR.branco : foc > 0.5 ? A.hex : NOIR.branco} ab={ab} />
            <Tx x={740} y={870} s={260} cor={A.hex} o={prog(t, c.a_terceiro - 0.3, 0.3) * (1 - ab)}>?</Tx>
            {bc > 0.01 ? <g opacity={bc} transform={`translate(725 ${CHAO})`}><Berco /></g> : null}<Tx x={725} y={660} s={64} cor={A.hex} o={bc}>o berço</Tx>
            {tb > 0.01 ? <g opacity={tb} transform={`translate(740 ${CHAO})`}><Mesa /></g> : null}<Tx x={725} y={660} s={64} cor={A.hex} o={tb}>o trabalho</Tx><Tx x={725} y={740} s={48} o={tb * prog(t, c.a_sala - 0.25, 0.3)}>uma sala maior resolve</Tx>
            {ma > 0.01 ? <g opacity={ma}><Figura t={t} x={580} y={CHAO} s={1.2} pose="pe" /><Escada x={840} r={prog(t, c.a_escada - 0.25, 0.4)} /></g> : null}<Tx x={725} y={660} s={64} cor={A.hex} o={ma}>a mãe</Tx><Tx x={725} y={740} s={48} o={prog(t, c.a_escada - 0.2, 0.3)}>sem escada</Tx></g> : null}
          {/* 6 · a ficha com o motivo */}
          {fic > 0.01 ? <g opacity={fic}><Halo x={540} y={860} r={440} p={0.55} cor={mot > 0.5 ? A.hex : undefined} /><Ficha y={860 - 80 * prog(t, c.d_pedido - 0.5, 0.4, ease.inOut)} m={mot} pd={1} />
            {[290, 540, 790].map((x, i) => { const p = prog(t, c.d_pedido - 0.2 + i * 0.1, 0.3), lit = i === 2 ? des : 0; return p < 0.02 ? null : <g key={x} opacity={p * (i === 2 ? 1 : 1 - 0.6 * des)}><Ic n="casa" x={x} y={1090} s={130 + 24 * lit} cor={lit > 0.5 ? A.hex : NOIR.branco} /></g>; })}</g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_estuda - 0.7} linhas={[{ texto: "ELE RESPONDE", size: 86 }, { texto: "COM PERGUNTA", cor: "verde", size: 88 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_estuda - 0.3} ate={c.p_plantas - 1.15} linhas={[{ texto: "O PEDIDO", size: 92 }, { texto: "NÃO CONTA TUDO", cor: "verde", size: 80 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_plantas - 0.75} ate={c.p_gato - 0.75} linhas={[{ texto: "ELA PEDIU", size: 90 }, { texto: "PLANTAS", cor: "verde", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_gato - 0.35} ate={c.v_cliente - 0.75} linhas={[{ texto: "ERA SOBRE", size: 90 }, { texto: "O GATO", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_cliente - 0.35} ate={c.a_pergunte - 0.7} linhas={[{ texto: "E O SEU CLIENTE?", size: 78 }, { texto: "TRÊS QUARTOS", cor: "verde", size: 90 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_pergunte - 0.3} ate={c.a_anote - 0.6} linhas={[{ texto: "PARA QUE SERVE", size: 82 }, { texto: "O TERCEIRO?", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_anote - 0.2} ate={c.d_pedido - 0.8} linhas={[{ texto: "ANOTE", size: 96 }, { texto: "O MOTIVO", cor: "verde", size: 102 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_pedido - 0.4} ate={c.cta_quer - 0.2} linhas={[{ texto: "O MOTIVO", size: 92 }, { texto: "MUDA A BUSCA", cor: "verde", size: 88 }]} top={270} respiro={20} />
    </div>
  );
};
