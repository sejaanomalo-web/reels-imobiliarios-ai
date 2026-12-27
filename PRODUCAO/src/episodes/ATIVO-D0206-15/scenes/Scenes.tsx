import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0206-15 — "A mosca no mictório" (grade 06/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * A mosca → os homens passam a mirar → o chão seca → "me manda os documentos" não tem alvo → uma coisa, com nome e hora → cai no chão.
 * Desenhos e mensagens ilustrativos; fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Mosca vista de cima (~160 px). */
export const Mosca: React.FC<{ s?: number; t?: number; cor?: string }> = ({ s = 1, t = 0, cor = A.hex }) => <g transform={`scale(${s})`} {...L} stroke={cor} strokeWidth={9}><path d="M-30 -6 L-66 -34 M-34 14 L-74 14 M-28 34 L-60 62 M30 -6 L66 -34 M34 14 L74 14 M28 34 L60 62" /><ellipse cx={0} cy={22} rx={30} ry={42} fill={cor} /><circle cx={0} cy={-36} r={24} fill={cor} /><g transform={`rotate(${4 * Math.sin(t * 30)})`}><ellipse cx={-34} cy={34} rx={19} ry={50} transform="rotate(28 -34 34)" fill={FUNDO} /><ellipse cx={34} cy={34} rx={19} ry={50} transform="rotate(-28 34 34)" fill={FUNDO} /></g></g>;
/** Mictório de frente (centro em 0, ~360 × 540). */
export const Mict: React.FC<{ cor?: string }> = ({ cor = NOIR.branco }) => <g {...L} stroke={cor} strokeWidth={13}><path d="M-24 -318 V-262 M24 -318 V-262" strokeWidth={10} /><path d="M-150 -262 H150 Q180 -262 180 -226 V120 Q180 250 0 262 Q-180 250 -180 120 V-226 Q-180 -262 -150 -262 Z" fill={FUNDO} /><path d="M-124 -190 Q0 -236 124 -190 V96 Q120 178 0 190 Q-120 178 -124 96 Z" strokeWidth={9} />{[-36, 0, 36].map((x) => <circle key={x} cx={x} cy={146} r={6} fill={cor} strokeWidth={4} />)}</g>;
/** Alvo de três anéis. */
const Alvo: React.FC<{ r?: number; cor?: string }> = ({ r = 190, cor = NOIR.branco }) => <g {...L} stroke={cor} strokeWidth={13}><circle r={r} fill={FUNDO} /><circle r={r * 0.62} /><circle r={r * 0.24} /></g>;
/** Mensagem enviada (largura `w`), centro em 0. */
const Msg: React.FC<{ w: number; h?: number; cor: string; children: React.ReactNode }> = ({ w, h = 150, cor, children }) => <g><path d={`M${-w / 2 + 40} ${-h / 2} H${w / 2 - 40} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 40} V${h / 2 - 40} Q${w / 2} ${h / 2} ${w / 2 - 40} ${h / 2} H${-w / 2 + 40} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 40} V${-h / 2 + 40} Q${-w / 2} ${-h / 2} ${-w / 2 + 40} ${-h / 2} Z`} {...L} stroke={cor} strokeWidth={11} fill={cor === A.hex ? DS.cor.acento.deep : FUNDO} />{children}</g>;
/** Documento com retrato (220 × 150), centro em 0. */
const Doc: React.FC<{ cor?: string }> = ({ cor = NOIR.branco }) => <g {...L} stroke={cor} strokeWidth={10}><rect x={-140} y={-90} width={280} height={180} rx={18} fill={FUNDO} /><circle cx={-72} cy={-22} r={26} /><path d="M-114 54 Q-108 16 -72 16 Q-36 16 -30 54 M12 -34 H104 M12 6 H104 M12 46 H72" /></g>;

export const Mosquinha: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const ban = 1 - prog(t, c.v_mensagem - 0.95, 0.25), msg = w(c.v_mensagem - 0.7, c.a_desenhe - 0.75), ped = w(c.a_desenhe - 0.5, c.d_alvo - 0.95), fim = prog(t, c.d_alvo - 0.7, 0.3);
  const some = prog(t, c.t_amsterda - 0.9, 0.3), pousa = prog(t, c.t_mosquinha - 0.5, 0.6, ease.out), tem = t < c.t_amsterda - 0.6 ? prog(t, c.h_mosca - 0.35, 0.3, ease.out) : pousa, seca = prog(t, c.p_seco - 0.9, 0.9, ease.inOut);
  const poca = prog(t, c.t_molhado - 0.7, 0.4) * (1 - seca), placa = w(c.t_placa - 0.6, c.t_mosquinha - 0.7), mira = prog(t, c.t_mirar - 0.6, 0.4) * (1 - prog(t, c.p_seco - 0.8, 0.3));
  const cheg = prog(t, c.a_chegou - 0.35, 0.4, ease.out), prox = prog(t, c.a_proxima - 0.4, 0.3), fac = prog(t, c.a_facil - 0.6, 0.25), cai = prog(t, c.d_chao - 0.55, 0.45, ease.in);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.04, y: 0 },
        { t: c.h_mosca, s: 1.0, e: ease.inOut },
        { t: c.t_amsterda, s: 1.03, e: ease.inOut },
        { t: c.t_molhado, s: 1.0, e: ease.inOut },
        { t: c.t_placa, s: 1.03, e: ease.inOut },
        { t: c.t_mosquinha, s: 1.0, e: ease.inOut },
        { t: c.t_mirar, s: 1.03, e: ease.inOut },
        { t: c.p_seco, s: 1.0, e: ease.inOut },
        { t: c.v_mensagem, s: 1.03, e: ease.inOut },
        { t: c.v_quais, s: 1.0, e: ease.inOut },
        { t: c.v_mirar, s: 1.03, e: ease.inOut },
        { t: c.a_desenhe, s: 1.0, e: ease.inOut },
        { t: c.a_nome, s: 1.03, e: ease.inOut },
        { t: c.a_rg, s: 1.0, e: ease.inOut },
        { t: c.a_chegou, s: 1.03, e: ease.inOut },
        { t: c.a_facil, s: 1.0, e: ease.inOut },
        { t: c.d_alvo, s: 1.03, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 e 2 · o banheiro do aeroporto */}
          {ban > 0.01 ? <g opacity={ban}><Halo x={540} y={860} r={460} p={0.5} cor={tem > 0.5 ? A.hex : NOIR.branco} /><path d="M70 1150 H1010" {...L} stroke={NOIR.cinza} strokeWidth={7} opacity={0.6} /><g transform="translate(540 850)"><Mict /></g>
            {tem > 0.01 ? <g transform={`translate(${540 + (some > 0.5 ? 330 * (1 - pousa) : 0)} ${890 - (some > 0.5 ? 220 * (1 - pousa) : 120 * (1 - tem))})`} opacity={tem}><Mosca t={t} s={0.82 + 0.1 * Math.max(0, mira)} /></g> : null}
            {poca > 0.01 ? <g opacity={poca}><path d="M300 1150 Q330 1120 430 1130 Q540 1112 640 1130 Q760 1118 790 1150 Q720 1176 540 1174 Q360 1176 300 1150 Z" {...L} strokeWidth={9} fill={FUNDO} />{[[250, 1040], [820, 1060], [860, 970], [220, 950]].map(([x, y], i) => <path key={i} d={`M${x} ${y} q-18 30 0 42 q18 -12 0 -42 Z`} {...L} strokeWidth={8} />)}</g> : null}
            {placa > 0.01 ? <g transform="translate(870 760)" opacity={placa}><rect x={-120} y={-120} width={240} height={190} rx={18} {...L} stroke={NOIR.cinza} fill={FUNDO} /><Tx x={0} y={-30} s={50} cor={NOIR.cinza}>favor</Tx><Tx x={0} y={28} s={50} cor={NOIR.cinza}>mirar</Tx><path d="M-100 -106 L100 56 M100 -106 L-100 56" {...L} stroke={VIVA} strokeWidth={15} opacity={prog(t, c.t_placa - 0.1, 0.12)} /></g> : null}
            {mira > 0.01 ? <g opacity={mira} {...L} stroke={A.hex} strokeWidth={10}><circle cx={540} cy={900} r={118} strokeDasharray="30 22" /><path d="M540 744 V790 M540 1010 V1056 M386 900 H430 M650 900 H694" /></g> : null}
            {seca > 0.6 ? <g opacity={prog(t, c.p_seco - 0.2, 0.25)}><circle cx={860} cy={980} r={74} fill={A.hex} /><path d="M822 980 L850 1010 L900 950" {...L} stroke={DS.cor.acento.ink} strokeWidth={18} /><Tx x={860} y={1112} s={56} cor={A.hex}>seco</Tx></g> : null}</g> : null}
          {/* 3 · a mensagem sem alvo */}
          {msg > 0.01 ? <g opacity={msg}><Halo x={540} y={860} r={460} p={0.45} /><g transform="translate(540 700)"><Msg w={840} cor={NOIR.branco}><Tx x={0} y={24} s={62}>me manda os documentos</Tx></Msg></g><g transform={`translate(540 ${1010 - 10 * prog(t, c.v_mirar - 0.4, 0.3)})`}><g opacity={prog(t, c.v_mirar - 0.4, 0.3)}><Alvo r={160} cor={NOIR.cinza} /><Tx x={0} y={50} s={140} cor={VIVA}>?</Tx></g></g>{[["quais?", c.v_quais, 230], ["de quem?", c.v_quem, 540], ["até quando?", c.v_quando, 850]].map(([x, a, px], i) => <g key={String(x)} opacity={prog(t, Number(a) - 0.2, 0.12) * (1 - prog(t, c.v_mirar - 0.55, 0.2))}><Tx x={Number(px)} y={940 + (i % 2) * 70} s={64} cor={VIVA}>{String(x)}</Tx></g>)}</g> : null}
          {/* 4 · o pedido com alvo */}
          {ped > 0.01 ? <g opacity={ped}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><g opacity={1 - fac}><g transform={`translate(540 ${800 - 70 * cheg})`}><Msg w={820} h={250} cor={A.hex}><Tx x={0} y={t > c.a_nome - 0.2 ? -14 : 24} s={66} o={prog(t, c.a_nome - 0.2, 0.15)}>a foto do seu RG</Tx><Tx x={0} y={74} s={66} cor={A.hex} o={prog(t, c.a_hora - 0.2, 0.15)}>até as 18h</Tx></Msg><g transform={`translate(${390 + 200 * (1 - prog(t, c.a_desenhe - 0.3, 0.45, ease.out))} -128)`}><Mosca t={t} s={0.72} /></g></g>{t > c.a_uma - 0.3 && t < c.a_nome - 0.1 ? <Tx x={540} y={836} s={84} o={prog(t, c.a_uma - 0.2, 0.12)}>uma coisa só</Tx> : null}
            {cheg > 0.01 ? <g transform={`translate(${330 - 220 * (1 - cheg)} 1010)`} opacity={cheg}><Doc /><g transform="translate(140 -80)"><circle r={42} fill={A.hex} /><path d="M-18 0 L-4 14 L20 -14" {...L} stroke={DS.cor.acento.ink} strokeWidth={12} /></g></g> : null}{prox > 0.01 ? <g transform="translate(740 1010)" opacity={prox}><Msg w={400} h={150} cor={A.hex}><Tx x={0} y={22} s={56}>a próxima</Tx></Msg></g> : null}</g>
            {fac > 0.01 ? <g opacity={fac}>{["RG", "holerite", "extrato"].map((x, i) => <g key={x} transform={`translate(${240 + i * 60} ${640 + i * 180})`}><rect x={0} y={0} width={620} height={136} rx={30} {...L} stroke={i === 0 ? A.hex : NOIR.cinza} strokeWidth={11} fill={i === 0 ? DS.cor.acento.deep : FUNDO} /><Tx x={70} y={92} s={70} cor={i === 0 ? A.hex : NOIR.cinza}>{String(i + 1)}</Tx><Tx x={140} y={90} s={60} anchor="start" cor={i === 0 ? NOIR.branco : NOIR.cinza}>{x}</Tx></g>)}</g> : null}</g> : null}
          {/* 5 · cai no chão */}
          {fim > 0.01 ? <g opacity={fim}><Halo x={540} y={860} r={460} p={0.5} /><path d="M70 1150 H1010" {...L} stroke={NOIR.cinza} strokeWidth={8} /><g transform="translate(300 850)"><Alvo r={190} cor={A.hex} /><Mosca t={t} s={0.7} /></g><g transform={`translate(${740} ${700 + 300 * cai}) rotate(${14 + 70 * cai})`}><Doc cor={VIVA} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_amsterda - 1.0} linhas={[{ texto: "UM AEROPORTO", size: 84 }, { texto: "E UMA MOSCA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={c.t_amsterda - 0.5} ate={c.t_mosquinha - 0.8} linhas={[{ texto: "AMSTERDÃ", size: 88 }, { texto: "CHÃO MOLHADO", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={c.t_mosquinha - 0.5} ate={c.p_seco - 0.9} linhas={[{ texto: "ELES PASSARAM", size: 84 }, { texto: "A MIRAR", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={c.p_seco - 0.6} ate={c.v_mensagem - 0.95} linhas={[{ texto: "SEM PEDIR", size: 88 }, { texto: "NADA", cor: "verde", size: 120 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={c.v_mensagem - 0.65} ate={c.a_desenhe - 0.75} linhas={[{ texto: "O SEU PEDIDO", size: 88 }, { texto: "NÃO TEM ALVO", cor: "verde", size: 98 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_desenhe - 0.45} ate={c.d_alvo - 0.95} linhas={[{ texto: "DESENHE", size: 92 }, { texto: "A MOSCA", cor: "verde", size: 112 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_alvo - 0.65} ate={c.cta_quer - 0.2} linhas={[{ texto: "PEDIDO SEM ALVO", size: 78 }, { texto: "CAI NO CHÃO", cor: "verde", size: 104 }]} top={270} respiro={20} />
    </div>
  );
};
