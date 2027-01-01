import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0108-08 — "A linha do cartório" (grade 08/01/2027 · 08h · AGORA · Planta técnica v2).
 * Folha 1: folha de custos de dezembro, estados com tabela nova, dez mil e a diferença, o susto na mesa.
 * Folha 2 (mergulho): a linha na proposta antiga, a pergunta ao cartório, qual data vale, número trocado, aviso ao comprador, mesmo preço × conta nova.
 * Fontes na Parte A do roteiro. R$ 463 = 4,63% de dez mil (exemplo).
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Calendário (300 × 320, centro em 0): mês em cima e palavra embaixo; `k` 0–1 acende. */
export const Cal: React.FC<{ x: number; y: number; s?: number; mes: string; pal?: string; k?: number; cor?: string }> = ({ x, y, s = 1, mes, pal, k = 1, cor = A.hex }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-160} y={-160} width={320} height={330} rx={24} {...LJ} stroke={k > 0.5 ? cor : C.text} strokeWidth={13} fill={ESC} /><path d="M-160 -72 H160 M-80 -196 V-134 M80 -196 V-134" {...LJ} stroke={k > 0.5 ? cor : C.text} strokeWidth={12} /><Tt x={0} y={66} s={112} cor={C.text}>{mes}</Tt>{pal ? <Tt x={0} y={138} s={50} cor={cor} o={k}>{pal}</Tt> : null}</g>;
/** Banco de frente (300 × 270; base em 0). */
const Bnc: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={12}><path d="M-160 -180 L0 -274 L160 -180 Z M-160 0 H160 M-140 -34 H140" fill={ESC} />{[-100, -34, 34, 100].map((k) => <path key={k} d={`M${k} -176 V-38`} />)}</g>;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;
/** Casa em linha (base em 0, 420 × 400). */
export const Csa: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={13}><path d="M-170 -252 L0 -390 L170 -252 V0 H-170 Z" fill={ESC} /><path d="M-210 -220 L0 -390 L210 -220" /><path d="M-50 0 V-130 H50 V0" /></g>;
/** Folha de custos (440 × 560, centro em 0): linha do cartório em destaque `k`, valor `v`, `r` riscado. */
export const Cst: React.FC<{ x: number; y: number; s?: number; k?: number; v?: string; cor?: string; r?: number; tit?: string }> = ({ x, y, s = 1, k = 0, v = "R$ 10.000", cor = A.hex, r = 0, tit = "custos" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-230 -290 H170 L230 -230 V290 H-230 Z" {...LJ} stroke={C.text} strokeWidth={13} fill={ESC} /><Tt x={-10} y={-196} s={58} cor={C.text}>{tit}</Tt><path d="M-180 -150 H180 M-180 -96 H60 M130 -96 H180" {...LJ} stroke={C.muted} strokeWidth={10} /><rect x={-206} y={-50} width={412} height={180} rx={18} {...LJ} stroke={k > 0.5 ? cor : C.muted} strokeWidth={11} fill={k > 0.5 && cor === A.hex ? aa(0.12) : ESC} /><Tt x={0} y={16} s={52} cor={C.text}>cartório</Tt><Tt x={0} y={98} s={68} cor={k > 0.5 ? cor : C.text}>{v}</Tt><path d="M-176 78 H176" {...LJ} stroke={C.warn} strokeWidth={13} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - r} opacity={r > 0.02 ? 1 : 0} /><path d="M-180 186 H60 M130 186 H180 M-180 234 H-20" {...LJ} stroke={C.muted} strokeWidth={10} /></g>;

/* ------------------------------------------------ 1 · a tabela virou ------------------------------------------------ */
const EST: [string, string][] = [["Minas", "+4,6%"], ["Mato G. do Sul", "+2,4%"], ["Bahia", "mudou"], ["seu estado", "?"]];
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.7;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const tab = seg("tabela") - 0.05, pes = seg("peso") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, tab), q2 = w(tab, pes), q3 = w(pes, vir), q4 = prog(t, vir, 0.25);
  const er = li(c.h_errada), est = [c.t_minas, c.t_sul - 0.8, c.t_bahia, c.t_estado - 0.3];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_cartorio, s: 1.0, e: ease.inOut }, { t: c.h_dezembro, s: 1.02, e: ease.inOut }, { t: c.h_errada, s: 1.0, e: ease.inOut }, { t: c.t_tabela, s: 1.02, e: ease.inOut }, { t: c.t_minas, s: 1.0, e: ease.inOut }, { t: c.t_sul, s: 1.02, e: ease.inOut }, { t: c.t_bahia, s: 1.0, e: ease.inOut }, { t: c.t_estado, s: 1.02, e: ease.inOut }, { t: c.p_dez, s: 1.0, e: ease.inOut }, { t: c.p_quatrocentos, s: 1.02, e: ease.inOut }, { t: c.v_valor, s: 1.0, e: ease.inOut }, { t: c.v_assinatura, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Cst x={320} y={440} s={1.1} k={li(c.h_cartorio)} cor={er > 0.5 ? C.warn : A.hex} /><g opacity={0.3 + 0.7 * li(c.h_dezembro)}><Cal x={790} y={350} s={1.08} mes={er > 0.5 ? "JAN" : "DEZ"} k={li(c.h_dezembro)} cor={er > 0.5 ? A.hex : C.text} /></g><Tt x={790} y={680} s={64} cor={C.warn} o={er}>e agora?</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Tt x={540} y={150} s={62} cor={li(c.t_tabela) > 0.5 ? A.hex : C.text}>tabela 2027</Tt>{EST.map(([n, v], i) => { const k = li(est[i]), q = i === 3; return <g key={n} transform={`translate(0 ${254 + i * 144})`} opacity={0.25 + 0.75 * k}><rect x={110} y={-58} width={860} height={118} rx={20} {...LJ} stroke={k > 0.5 ? (q ? C.text : A.hex) : C.muted} strokeWidth={11} fill={ESC} /><Tt x={360} y={20} s={56} cor={C.text}>{n}</Tt><Tt x={800} y={22} s={64} cor={q ? C.text : A.hex} o={k}>{v}</Tt></g>; })}</g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Tt x={540} y={200} s={60} cor={C.text}>despesa em dezembro</Tt><Tt x={540} y={320} s={118} cor={C.text} o={li(c.p_dez)}>R$ 10.000</Tt><rect x={110} y={400} width={800 * prog(t, pes, 0.7, ease.inOut)} height={120} rx={14} {...LJ} stroke={C.text} strokeWidth={13} fill={ESC} /><g opacity={li(c.p_quatrocentos)}><rect x={918} y={400} width={52} height={120} rx={8} fill={C.warn} stroke={C.warn} strokeWidth={6} /><path d="M944 548 V640 H880" {...LJ} stroke={C.warn} strokeWidth={11} /><Tt x={620} y={672} s={112} cor={C.warn}>+ R$ 463</Tt><Tt x={620} y={752} s={50} cor={C.text}>em Minas, +4,63%</Tt></g></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><path d="M430 560 H960 M490 564 V760 M900 564 V760 M90 764 H990" {...LJ} stroke={C.text} strokeWidth={13} /><Gt x={240} y={758} s={4.4} cor={li(c.v_assinatura) > 0.5 ? C.warn : C.text} /><g transform="translate(690 430)"><path d="M-170 -210 H170 V120 H-170 Z" {...LJ} stroke={C.text} strokeWidth={12} fill={ESC} /><Tt x={0} y={-130} s={52} cor={C.text}>cartório</Tt><Tt x={0} y={-36} s={66} cor={C.warn} o={li(c.v_valor)}>+ R$ 463</Tt><path d="M-120 70 H120" {...LJ} stroke={C.muted} strokeWidth={9} /></g><g opacity={li(c.v_assinatura - 0.8)}><path d="M330 170 V290" {...LJ} stroke={C.warn} strokeWidth={26} /><circle cx={330} cy={344} r={17} fill={C.warn} /></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={58} cor={C.text}>propostas</Tt><Tt x={540} y={730} s={58} cor={C.text}>abertas</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, tab - 0.12, 0.2))} size={58}>A CONTA <G>DE DEZEMBRO</G></TituloFolha>
      <TituloFolha p={prog(t, tab + 0.13, 0.3) * (1 - prog(t, pes - 0.12, 0.2))} size={58}>CARTÓRIO <G>MUDOU</G></TituloFolha>
      <TituloFolha p={prog(t, pes + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>QUANTO <G>PESA?</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>O SUSTO <G>NA MESA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a linha corrigida ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.25, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const lig = c.a_ligue - 0.3, dat = c.a_data - 1.0, tro = c.a_troque - 0.25, man = c.a_mande - 0.5, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, lig), q2 = w(lig, dat), q3 = w(dat, tro), q4 = w(tro, man), q5 = w(man, des), q6 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const ho = li(c.a_hoje), nv = li(c.a_troque + 0.9);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_linha, s: 1.0, e: ease.inOut }, { t: c.a_ligue, s: 1.02, e: ease.inOut }, { t: c.a_hoje, s: 1.0, e: ease.inOut }, { t: c.a_data, s: 1.02, e: ease.inOut }, { t: c.a_papel, s: 1.0, e: ease.inOut }, { t: c.a_troque, s: 1.02, e: ease.inOut }, { t: c.a_dia, s: 1.0, e: ease.inOut }, { t: c.a_mande, s: 1.02, e: ease.inOut }, { t: c.d_mesmo, s: 1.0, e: ease.inOut }, { t: c.d_mudou, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><g opacity={0.5}><Cst x={350} y={410} s={1.0} tit="" v="" /></g><Cst x={560} y={450} s={1.16} k={li(c.a_linha)} tit="proposta" /></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><rect x={110} y={130} width={860} height={270} rx={36} {...LJ} stroke={ho > 0.5 ? A.hex : C.text} strokeWidth={13} fill={ESC} /><Tt x={540} y={240} s={68} cor={ho > 0.5 ? A.hex : C.text}>qual o valor de hoje?</Tt><Tt x={540} y={336} s={56} cor={C.text} o={li(c.a_hoje + 0.9)}>escritura e registro</Tt><path d="M260 402 L290 462 L340 402" {...LJ} stroke={ho > 0.5 ? A.hex : C.text} strokeWidth={13} /><path d="M90 760 H990" {...LJ} stroke={C.text} strokeWidth={12} /><Gt x={290} y={754} s={2.5} cor={A.hex} /><Bnc x={740} y={754} s={1.0} cor={C.text} /></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Tt x={540} y={180} s={64} cor={C.text}>qual data vale?</Tt>{([["assinatura", 300, c.a_papel - 1.7], ["entrada", 780, c.a_papel]] as [string, number, number][]).map(([a, x, k], i) => <g key={a} opacity={0.3 + 0.7 * li(k)}><Cal x={x} y={450} s={1.12} mes={i ? "15" : "8"} k={li(k)} /><Tt x={x} y={722} s={62} cor={li(k) > 0.5 ? A.hex : C.text}>{a}</Tt></g>)}<Tt x={540} y={480} s={64} cor={C.text}>ou</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Cst x={330} y={440} s={1.08} k={1} cor={nv > 0.5 ? A.hex : C.text} v={nv > 0.5 ? "R$ 10.463" : "R$ 10.000"} r={li(c.a_troque) * (1 - nv)} tit="proposta" /><g opacity={li(c.a_dia)}><path d="M578 470 H650" {...LJ} stroke={A.hex} strokeWidth={12} /><rect x={656} y={360} width={320} height={220} rx={22} {...LJ} stroke={A.hex} strokeWidth={12} fill={aa(0.12)} /><Tt x={816} y={446} s={48} cor={C.text}>consulta</Tt><Tt x={816} y={532} s={72} cor={A.hex}>8 de jan</Tt></g></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><rect x={160} y={130} width={760} height={270} rx={36} {...LJ} stroke={li(c.a_mande) > 0.5 ? A.hex : C.text} strokeWidth={13} fill={ESC} /><Tt x={540} y={240} s={62} cor={C.text}>cartório atualizado:</Tt><Tt x={540} y={342} s={84} cor={A.hex}>R$ 10.463</Tt><path d="M300 402 L330 462 L380 402" {...LJ} stroke={li(c.a_mande) > 0.5 ? A.hex : C.text} strokeWidth={13} /><path d="M90 760 H990" {...LJ} stroke={C.text} strokeWidth={12} /><Gt x={320} y={754} s={2.5} cor={A.hex} /><Gt x={760} y={754} s={2.5} cor={C.text} /></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><Csa x={290} y={600} s={0.95} cor={C.text} /><Tt x={290} y={704} s={56} cor={C.text} o={li(c.d_mesmo)}>mesmo preço</Tt><g opacity={0.3 + 0.7 * li(c.d_mudou - 0.6)}><Cst x={790} y={400} s={0.8} k={li(c.d_mudou)} v="R$ 10.463" /><Tt x={790} y={704} s={56} cor={A.hex} o={li(c.d_mudou)}>conta nova</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, lig - 0.12, 0.2))} size={58}>ACHE <G>ESTA LINHA</G></TituloFolha>
      <TituloFolha p={prog(t, lig + 0.13, 0.3) * (1 - prog(t, dat - 0.12, 0.2))} size={58}>LIGUE <G>HOJE</G></TituloFolha>
      <TituloFolha p={prog(t, dat + 0.13, 0.3) * (1 - prog(t, tro - 0.12, 0.2))} size={58}>PERGUNTE <G>A DATA</G></TituloFolha>
      <TituloFolha p={prog(t, tro + 0.13, 0.3) * (1 - prog(t, man - 0.12, 0.2))} size={58}>TROQUE <G>O NÚMERO</G></TituloFolha>
      <TituloFolha p={prog(t, man + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>AVISE <G>O COMPRADOR</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>MESMO PREÇO, <G>CONTA NOVA</G></TituloFolha>
    </div>
  );
};
