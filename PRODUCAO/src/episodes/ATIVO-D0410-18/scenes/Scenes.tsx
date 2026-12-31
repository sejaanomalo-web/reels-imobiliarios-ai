import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0410-18 — "O prédio alugado por um grão de pimenta" (grade 10/04/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: casarão e grão; Bermudas, parlamento e capital que mudou; um grão por ano; bandeja em abril; dois lados que se encontram.
 * Folha 2 (mergulho): assinatura e briga, data com café, quatro perguntas, respostas aos dois e comprador, boleto e data marcada.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Casarão antigo (base em 0, ~420 × 330). */
export const Cso: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><path d="M-200 0 V-250 H200 V0 Z" fill={ESC} /><path d="M-224 -250 H224 L190 -302 H-190 Z" fill={ESC} />{[-130, 0, 130].map((q) => <rect key={q} x={q - 28} y={-212} width={56} height={70} rx={5} strokeWidth={10} />)}{[-130, 130].map((q) => <rect key={q} x={q - 28} y={-104} width={56} height={70} rx={5} strokeWidth={10} />)}<path d="M-38 0 V-84 Q0 -122 38 -84 V0" strokeWidth={11} /></g>;
/** Grão de pimenta (centro em 0, raio 40). */
export const Gro: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k}><circle r={40} strokeWidth={13} fill={ESC} /><path d="M-24 -12 Q-8 -26 8 -14 Q20 -4 28 -12 M-28 10 Q-12 0 2 10 Q14 20 26 10 M-8 28 Q2 22 12 28" strokeWidth={7} /></g>;
/** Pessoa (base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><circle cy={-226} r={42} fill={ESC} /><path d="M-70 0 V-96 Q-70 -156 0 -156 Q70 -156 70 -96 V0 Z" fill={ESC} /></g>;
/** Folha de calendário (centro em 0, 360 × 340): `m` texto do alto, `d` dia marcado (0–11), `k` cor. */
const Cal: React.FC<{ x: number; y: number; s?: number; m: string; d: number; k: string; on: boolean }> = ({ x, y, s = 1, m, d, k, on }) => <g transform={`translate(${x} ${y}) scale(${s})`}><g {...LJ} stroke={k} strokeWidth={14}><rect x={-180} y={-170} width={360} height={340} rx={18} fill={ESC} /><path d="M-180 -84 H180" /></g><Tt x={0} y={-106} s={52} cor={k}>{m}</Tt>{Array.from({ length: 12 }, (_, i) => <circle key={i} cx={-120 + (i % 4) * 80} cy={-34 + Math.floor(i / 4) * 78} r={on && i === d ? 30 : 13} {...LJ} stroke={on && i === d ? A.hex : C.muted} strokeWidth={on && i === d ? 13 : 8} fill={on && i === d ? aa(0.25) : "none"} />)}</g>;
/** Xícara com vapor (base em 0). */
const Xic: React.FC<{ x: number; y: number; s?: number; k: string; t: number }> = ({ x, y, s = 1, k, t }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={15}><path d="M-90 -130 H90 V-60 Q90 0 30 0 H-30 Q-90 0 -90 -60 Z" fill={ESC} /><path d="M90 -110 Q150 -110 146 -66 Q142 -28 84 -34 M-120 24 H120" />{[-36, 36].map((q) => <path key={q} d={`M${q} -160 q${16 * Math.sin(t * 2)} -26 0 -50 q${-16 * Math.sin(t * 2)} -24 0 -48`} strokeWidth={9} />)}</g>;
/** Papel com linhas (centro em 0, 240 × 300). */
const Pap: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={k} strokeWidth={14}><rect x={-120} y={-150} width={240} height={300} rx={14} fill={ESC} /><path d="M-76 -84 H76 M-76 -26 H76 M-76 32 H76 M-76 90 H20" strokeWidth={10} /></g>;

/* ------------------------------------------------ 1 · o grão ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.75;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 0.95, 0.2);
  const ber = seg("bermudas") - 0.05, ban = seg("bandeja") - 0.05, abr = c.p_abril - 1.0, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q0 = w(-0.5, ber), q1 = w(ber, ban), q2 = w(ban, abr), q3 = w(abr, vir), q4 = prog(t, vir, 0.25);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const mv = prog(t, c.t_capital - 0.5, 0.9, ease.inOut), en = prog(t, c.v_encontrarem - 0.7, 0.8, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_predio, s: 1.0, e: ease.inOut }, { t: c.h_pimenta, s: 1.02, e: ease.inOut }, { t: c.t_bermudas, s: 1.0, e: ease.inOut }, { t: c.t_parlamento, s: 1.02, e: ease.inOut }, { t: c.t_capital, s: 1.0, e: ease.inOut }, { t: c.p_maconica, s: 1.02, e: ease.inOut }, { t: c.p_abril, s: 1.0, e: ease.inOut }, { t: c.p_prata, s: 1.02, e: ease.inOut }, { t: c.v_paga, s: 1.0, e: ease.inOut }, { t: c.v_encontrarem, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q0 > 0.01 ? <g opacity={q0}><Cso x={340} y={690} s={1.18} k={on(c.h_predio)} /><g opacity={0.25 + 0.75 * li(c.h_pimenta)}><rect x={640} y={270} width={340} height={360} rx={24} {...LJ} stroke={on(c.h_pimenta)} strokeWidth={16} fill={ESC} /><Tt x={810} y={350} s={56} cor={C.text}>aluguel</Tt><Gro x={810} y={460} s={1.4} k={on(c.h_pimenta)} /><Tt x={810} y={596} s={54} cor={on(c.h_pimenta)}>1 grão</Tt></g></g> : null}
            {q1 > 0.01 ? <g opacity={q1}><path d="M150 600 Q190 520 300 540 Q360 470 470 480 Q560 400 680 380 Q740 300 860 270 Q950 280 930 350 Q850 400 790 440 Q700 520 580 540 Q520 620 400 610 Q300 690 200 670 Q140 650 150 600 Z" {...LJ} stroke={on(c.t_bermudas)} strokeWidth={16} fill={ESC} /><g opacity={li(c.t_parlamento)}><circle cx={820} cy={336} r={18} fill={C.text} /><Cso x={820} y={250} s={0.36} k={C.text} /></g><circle cx={450} cy={556} r={18} fill={C.text} opacity={li(c.t_capital - 0.5)} /><g opacity={li(c.t_parlamento + 0.5)} transform={`translate(${820 - 370 * mv} ${336 + 220 * mv})`}><path d="M0 0 V-120 M0 -118 L78 -90 L0 -62" {...LJ} stroke={A.hex} strokeWidth={13} fill={aa(0.3)} /></g><Tt x={290} y={760} s={58} cor={on(c.t_bermudas)}>Bermudas</Tt><g opacity={li(c.t_capital)}><Tt x={760} y={700} s={56} cor={A.hex}>capital mudou</Tt><Tt x={760} y={764} s={50} cor={C.text}>1815</Tt></g></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Cso x={310} y={640} s={1.08} k={on(c.p_maconica)} /><path d="M560 480 H640 m-30 -30 l30 30 l-30 30" {...LJ} stroke={C.text} strokeWidth={15} /><g opacity={0.25 + 0.75 * li(c.p_maconica + 1.2)}><Gro x={810} y={400} s={2} k={on(c.p_maconica + 1.2)} /><Tt x={810} y={590} s={62} cor={on(c.p_maconica + 1.2)}>1 grão</Tt><Tt x={810} y={660} s={54} cor={C.text}>por ano</Tt></g></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Cal x={270} y={460} m="abril" d={6} k={on(c.p_abril)} on={li(c.p_abril) > 0.5} /><g opacity={0.25 + 0.75 * li(c.p_prata)}><Gro x={740} y={470} s={1.3} k={on(c.p_prata)} /><path d="M520 560 H960 Q940 620 860 620 H620 Q540 620 520 560 Z" {...LJ} stroke={li(c.p_prata) > 0.5 ? C.text : C.muted} strokeWidth={16} fill={ESC} /><path d="M740 624 V684 M660 690 H820" {...LJ} stroke={C.text} strokeWidth={15} /></g></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Gt x={230 + 110 * en} y={690} s={1.3} k={on(c.v_encontrarem)} /><Gt x={850 - 110 * en} y={690} s={1.3} k={on(c.v_encontrarem)} /><Gro x={540} y={430} s={1.3} k={on(c.v_encontrarem)} /><g opacity={li(c.v_paga) * (1 - li(c.v_encontrarem - 0.4))}><Tt x={540} y={330} s={70} cor={C.warn}>vale R$ 0</Tt></g><g opacity={li(c.v_encontrarem)}><Tt x={540} y={290} s={66} cor={A.hex}>todo ano</Tt></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>e os seus</Tt><Tt x={540} y={730} s={58} cor={C.text}>aluguéis?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.3) * (1 - prog(t, ber - 0.12, 0.2))} size={56}>ALUGADO POR <G>UMA PIMENTA</G></TituloFolha>
      <TituloFolha p={prog(t, ber + 0.13, 0.3) * (1 - prog(t, ban - 0.12, 0.2))} size={56}>A CAPITAL <G>FOI EMBORA</G></TituloFolha>
      <TituloFolha p={prog(t, ban + 0.13, 0.3) * (1 - prog(t, abr - 0.12, 0.2))} size={56}>O ALUGUEL <G>É UM GRÃO</G></TituloFolha>
      <TituloFolha p={prog(t, abr + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={56}>ENTREGA <G>NA BANDEJA</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 0.95, 0.2))} size={56}>NÃO PAGA NADA, <G>MAS JUNTA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · uma data por ano ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.35, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const dat = c.a_data - 0.7, per = c.a_quebrou - 1.5, res = c.a_respostas - 0.7, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, dat), q2 = w(dat, per), q3 = w(per, res), q4 = w(res, des), q5 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const on = (k: number) => (li(k) > 0.5 ? A.hex : C.text);
  const al = (k: number) => (li(k) > 0.5 ? C.warn : C.text);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_assinatura, s: 1.0, e: ease.inOut }, { t: c.a_briga, s: 1.02, e: ease.inOut }, { t: c.a_data, s: 1.0, e: ease.inOut }, { t: c.a_cafe, s: 1.02, e: ease.inOut }, { t: c.a_quebrou, s: 1.0, e: ease.inOut }, { t: c.a_bom, s: 1.02, e: ease.inOut }, { t: c.a_justo, s: 1.0, e: ease.inOut }, { t: c.a_continuar, s: 1.02, e: ease.inOut }, { t: c.a_respostas, s: 1.0, e: ease.inOut }, { t: c.a_comprador, s: 1.02, e: ease.inOut }, { t: c.d_boleto, s: 1.0, e: ease.inOut }, { t: c.d_marcar, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Gt x={200} y={440} s={0.92} k={C.text} /><Gt x={880} y={440} s={0.92} k={C.text} /><path d="M300 330 H780" {...LJ} stroke={C.muted} strokeWidth={12} strokeDasharray="26 24" /><Tt x={200} y={510} s={52} cor={C.text}>dono</Tt><Tt x={880} y={510} s={52} cor={C.text}>inquilino</Tt><g opacity={0.3 + 0.7 * li(c.a_assinatura)}><Pap x={400} y={590} s={0.72} k={on(c.a_assinatura)} /><path d="M400 660 q20 -30 34 0 t34 -6" {...LJ} stroke={on(c.a_assinatura)} strokeWidth={10} /><Tt x={400} y={762} s={50} cor={on(c.a_assinatura)}>assinatura</Tt></g><g opacity={0.3 + 0.7 * li(c.a_briga)}><path d="M700 480 L620 600 H690 L650 700 L770 560 H700 L740 480 Z" {...LJ} stroke={al(c.a_briga)} strokeWidth={15} fill={ESC} /><Tt x={690} y={762} s={50} cor={al(c.a_briga)}>briga</Tt></g></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><Cal x={280} y={430} s={1.1} m="1 por ano" d={5} k={on(c.a_data)} on={li(c.a_data) > 0.5} /><g opacity={0.25 + 0.75 * li(c.a_cafe)}><Xic x={760} y={590} s={1.24} k={on(c.a_cafe)} t={t} /></g><g opacity={li(c.a_cafe + 1.2)}><Tt x={760} y={712} s={62} cor={A.hex}>30 minutos</Tt></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}>{([["O que quebrou?", c.a_quebrou], ["O que está bom?", c.a_bom], ["O valor é justo?", c.a_justo], ["Vai continuar?", c.a_continuar]] as [string, number][]).map(([a, k], i) => <g key={a} opacity={0.3 + 0.7 * li(k)}><rect x={150} y={176 + i * 140} width={780} height={116} rx={20} {...LJ} stroke={on(k)} strokeWidth={14} fill={ESC} /><circle cx={226} cy={234 + i * 140} r={34} {...LJ} stroke={on(k)} strokeWidth={11} fill="none" /><Tt x={226} y={252 + i * 140} s={48} cor={on(k)}>{String(i + 1)}</Tt><Tt x={580} y={256 + i * 140} s={62} cor={on(k)}>{a}</Tt></g>)}</g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Pap x={540} y={320} s={0.96} k={on(c.a_respostas)} /><Gt x={210} y={690} s={0.96} k={C.text} /><Gt x={870} y={690} s={0.96} k={C.text} /><path d="M410 350 Q250 340 214 420 m-24 -34 l24 34 l34 -22 M670 350 Q830 340 866 420 m-34 -22 l34 22 l24 -34" {...LJ} stroke={A.hex} strokeWidth={15} opacity={li(c.a_respostas + 0.6)} /><Tt x={210} y={762} s={50} cor={C.text}>dono</Tt><Tt x={870} y={762} s={50} cor={C.text}>inquilino</Tt><g opacity={li(c.a_comprador - 0.4)}><Gt x={540} y={700} s={0.72} k={A.hex} /><Tt x={540} y={762} s={50} cor={A.hex}>comprador?</Tt></g></g> : null}
          {q5 > 0.01 ? <g opacity={q5}>{Array.from({ length: 12 }, (_, i) => <g key={i} transform={`translate(${150 + (i % 4) * 100} ${250 + Math.floor(i / 4) * 160})`} opacity={li(c.d_boleto - 0.2 + i * 0.05)} {...LJ} stroke={C.text}><rect x={-38} y={-56} width={76} height={112} rx={8} strokeWidth={10} fill={ESC} /><path d="M-18 -22 V24 M-4 -22 V24 M10 -22 V24 M22 -22 V24" strokeWidth={6} /></g>)}<Tt x={300} y={724} s={54} cor={C.text}>todo mês</Tt><g opacity={0.3 + 0.7 * li(c.d_marcar)}><Cal x={760} y={420} s={1.04} m="conversa" d={5} k={on(c.d_marcar)} on={li(c.d_marcar) > 0.5} /><Tt x={760} y={724} s={54} cor={on(c.d_marcar)}>marque</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, dat - 0.12, 0.2))} size={56}>SE ENCONTRAM <G>QUANDO?</G></TituloFolha>
      <TituloFolha p={prog(t, dat + 0.13, 0.3) * (1 - prog(t, per - 0.12, 0.2))} size={56}>CRIE <G>UMA DATA</G></TituloFolha>
      <TituloFolha p={prog(t, per + 0.13, 0.3) * (1 - prog(t, res - 0.12, 0.2))} size={56}>LEVE <G>QUATRO PERGUNTAS</G></TituloFolha>
      <TituloFolha p={prog(t, res + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={56}>MANDE <G>AOS DOIS</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>CONVERSA <G>TEM HORA</G></TituloFolha>
    </div>
  );
};
