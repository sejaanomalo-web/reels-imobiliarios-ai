import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A } from "../../NOV26/kit";
import { LINHA, Prancha, TRACO, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0128-18 — "A rua que ficou torta de propósito" (grade 28/01/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a rua reta que se dobra em oito curvas; o corte da ladeira e o carro que não sobe; 27% → 16%. Folha 2: a mensagem com doze
 * documentos. Folha 3 (mergulho): a lista em curvas, um pedido por dia. Desenho simplificado; fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 390, y: 600, w: 300, h: 220 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

/** Ponto da rua: `u` 0 embaixo → 1 em cima; `a` 0 reta → 1 oito curvas. */
const pt = (u: number, a: number, x0 = 540, w = 300, y0 = 760, y1 = 50): [number, number] => [x0 + w * a * Math.sin(Math.PI * 8 * u) * Math.min(1, u * 9, (1 - u) * 9), y0 + (y1 - y0) * u];
const via = (a: number, x0?: number, w?: number, y0?: number, y1?: number, ate = 1) => Array.from({ length: 200 }, (_, i) => { const [x, y] = pt((i / 199) * ate, a, x0, w, y0, y1); return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; }).join(" ");
/** Rua vista de cima. */
export const Rua: React.FC<{ a: number; x0?: number; w?: number; y0?: number; y1?: number; cor?: string; e?: number }> = ({ a, x0, w, y0, y1, cor = C.text, e = 62 }) => { const d = via(a, x0, w, y0, y1); return <g fill="none" strokeLinejoin="round"><path d={d} stroke={cor} strokeWidth={e} /><path d={d} stroke={ESC} strokeWidth={e - 18} /><path d={d} stroke={C.muted} strokeWidth={5} strokeDasharray="18 18" opacity={0.7} /></g>; };
/** Carro antigo de lado (centro nas rodas, ~210 × 130). */
export const Carro: React.FC<{ cor?: string; s?: number }> = ({ cor = C.text, s = 1 }) => <g transform={`scale(${s})`} fill={ESC} stroke={cor} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round"><path d="M-104 0 V-46 H-72 V-116 H28 V-46 H92 Q106 -44 106 -26 V0 Z" /><path d="M-48 -96 H4 V-50 H-48 Z" strokeWidth={7} /><circle cx={-62} cy={4} r={30} /><circle cx={66} cy={4} r={30} /><circle cx={-62} cy={4} r={8} fill={cor} strokeWidth={0} /><circle cx={66} cy={4} r={8} fill={cor} strokeWidth={0} /></g>;
/** Ponto que anda na rua. */
const Pino: React.FC<{ u: number; a: number; x0?: number; w?: number }> = ({ u, a, x0, w }) => { const [x, y] = pt(u, a, x0, w); return <circle cx={x} cy={y} r={24} fill={A.hex} stroke={ESC} strokeWidth={8} />; };

/* ------------------------------------------------ 1 · a rua e a ladeira ------------------------------------------------ */
export const Ladeira: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.p_dezesseis + 1.45;
  if (t > fim + 0.4) return null;
  const a = prog(t, c.h_curvas - 0.5, 1.1, ease.inOut), rua = 1 - prog(t, c.t_francisco - 0.55, 0.3), cor = prog(t, c.t_francisco - 0.3, 0.3) * (1 - prog(t, c.p_longo - 1.3, 0.3)), r2 = prog(t, c.p_longo - 1.0, 0.35), i2 = prog(t, c.t_ingreme - 0.3, 0.3), dz = prog(t, c.p_dezesseis - 0.25, 0.25), vt = prog(t, c.p_vinte - 0.3, 0.25);
  const sobe = prog(t, c.t_francisco + 0.6, 1.9, ease.out) * 0.42, desce = prog(t, c.t_subiam - 0.5, 1.0, ease.in) * 0.34, q = 0.1 + sobe - desce + (t > c.t_ingreme && t < c.t_subiam - 0.5 ? 0.004 * Math.sin(t * 34) : 0);
  const A0: [number, number] = [120, 700], A1: [number, number] = [900, 150], ang = (Math.atan2(A1[1] - A0[1], A1[0] - A0[0]) * 180) / Math.PI;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_curvas, s: 1.0, e: ease.inOut }, { t: c.t_francisco, s: 1.03, e: ease.inOut }, { t: c.t_ingreme, s: 1.0, e: ease.inOut }, { t: c.t_subiam, s: 1.04, e: ease.inOut }, { t: c.p_longo, s: 1.0, e: ease.inOut }, { t: c.p_dezesseis, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {rua > 0.01 ? <g opacity={rua}><Rua a={a} cor={a > 0.6 ? A.hex : C.text} /><Tt x={860} y={150} s={64} cor={A.hex} o={prog(t, c.h_curvas + 0.2, 0.3)}>8 curvas</Tt><Tt x={760} y={420} s={60} cor={C.muted} o={prog(t, 0.2, 0.3) * (1 - prog(t, c.h_curvas - 0.6, 0.2))}>reta</Tt></g> : null}
          {cor > 0.01 ? <g opacity={cor}><path d={`M${A0[0]} ${A0[1]} L${A1[0]} ${A1[1]} V${A0[1]} Z`} fill={i2 > 0.5 ? C.warn : C.muted} opacity={0.14} /><Tr d={`M60 ${A0[1]} H${A0[0]} L${A1[0]} ${A1[1]} H1010`} p={prog(t, c.t_francisco - 0.4, 0.8)} w={15} cor={i2 > 0.5 ? C.warn : C.text} /><Tr d={`M${A1[0]} ${A1[1]} V${A0[1]} H${A0[0]}`} p={prog(t, c.t_francisco - 0.1, 0.8)} w={7} cor={C.muted} /><g transform={`translate(${A0[0] + (A1[0] - A0[0]) * q} ${A0[1] + (A1[1] - A0[1]) * q}) rotate(${ang}) translate(0 -42)`}><Carro cor={t > c.t_subiam - 0.5 ? C.warn : C.text} s={1.05} /></g><Tt x={690} y={610} s={112} cor={C.warn} o={i2}>27%</Tt><Tt x={250} y={160} s={72} cor={A.hex} o={prog(t, c.t_francisco + 0.7, 0.3) * (1 - 0.6 * i2)}>1922</Tt></g> : null}
          {r2 > 0.01 ? <g opacity={r2}><Rua a={1} x0={330} w={230} cor={A.hex} e={58} /><Pino u={0.03 + 0.94 * prog(t, c.p_longo - 0.8, 4.2, ease.linear)} a={1} x0={330} w={230} /><g opacity={vt}><Tt x={810} y={280} s={120} cor={dz > 0.5 ? C.muted : C.warn}>27%</Tt><path d="M680 240 H940" stroke={C.warn} strokeWidth={12} strokeLinecap="round" opacity={dz} /></g><Tt x={810} y={470} s={170} cor={A.hex} o={dz}>16%</Tt><Tt x={810} y={600} s={50} cor={C.muted} o={dz}>inclinação</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_francisco - 0.6, 0.2))} size={58}>TORTA <G>DE PROPÓSITO</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_francisco - 0.25, 0.3) * (1 - prog(t, c.p_longo - 1.3, 0.2))} size={58}>O CARRO <G>NÃO SUBIA</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_longo - 0.95, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>MAIS LONGA, <G>MAIS FÁCIL</G></TituloFolha>
    </div>
  );
};

const DOCS = ["RG ou CNH", "CPF", "certidão civil", "renda 1", "renda 2", "renda 3", "extrato 1", "extrato 2", "extrato 3", "endereço", "imposto", "FGTS"];
/* ------------------------------------------------ 2 · doze numa mensagem só ------------------------------------------------ */
export const Doze: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_lista - 0.95;
  const mg = prog(t, c.a_curvas - 0.75, 0.6, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.a_curvas - 1.1, 0.25), lad = prog(t, c.a_ladeira - 0.4, 0.35), dep = prog(t, c.a_ladeira + 1.6, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_doze, s: 1.01, e: ease.inOut }, { t: c.a_ladeira, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.85 * card)}>
            {DOCS.map((k, i) => { const p = prog(t, c.v_lista - 0.8 + i * 0.2, 0.2), y = 722 - i * 58; return <g key={k} opacity={p}><rect x={110} y={y - 44} width={270 + i * 44} height={52} rx={12} fill={ESC} stroke={lad > 0.5 ? C.warn : C.muted} strokeWidth={6} /><Tt x={245} y={y - 4} s={40} cor={lad > 0.5 ? C.warn : C.text}>{k}</Tt></g>; })}
            <g opacity={prog(t, c.v_doze - 0.2, 0.25) * (1 - lad)}><Tt x={850} y={540} s={210} cor={C.warn}>12</Tt></g><Tt x={850} y={640} s={50} cor={C.warn} o={prog(t, c.v_doze + 0.3, 0.3) * (1 - lad)}>de uma vez</Tt>
            <g opacity={lad}><Tr d="M400 730 L930 40" p={lad} w={13} cor={C.warn} /><g transform="translate(610 456) rotate(-52) translate(0 -36)"><Carro cor={C.warn} s={0.72} /></g></g><Tt x={850} y={600} s={54} cor={C.warn} o={dep}>“depois eu</Tt><Tt x={850} y={664} s={54} cor={C.warn} o={dep}>mando”</Tt></g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={540} y={736} s={80} cor={A.hex}>curvas</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_ladeira - 0.5, 0.2))} size={58}>DOZE <G>DE UMA VEZ</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_ladeira - 0.25, 0.3) * (1 - prog(t, c.a_curvas - 0.8, 0.2))} size={58}>É UMA <G>LADEIRA RETA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 3 · um por dia ------------------------------------------------ */
export const Curvas: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_curvas - 0.2, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const D: [string, string, number][] = [["HOJE", "documento com foto", c.a_hoje], ["AMANHÃ", "renda", c.a_amanha], ["DEPOIS", "endereço", c.a_endereco - 0.9]];
  const nk = D.reduce((n, d) => n + prog(t, d[2] - 0.1, 0.6, ease.inOut), 0), fa = prog(t, c.d_mesma - 0.5, 0.35), topo = prog(t, c.d_subir - 0.9, 0.9, ease.inOut), u = 0.04 + 0.2 * nk + (0.94 - 0.64) * topo, um = prog(t, c.a_dia - 0.4, 0.3) * (1 - prog(t, c.a_recebi - 0.6, 0.2)), re = prog(t, c.a_recebi - 0.3, 0.25) * (1 - fa);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_hoje, s: 1.03, e: ease.inOut }, { t: c.a_endereco, s: 1.0, e: ease.inOut }, { t: c.a_recebi, s: 1.03, e: ease.inOut }, { t: c.d_mesma, s: 1.0, e: ease.inOut }, { t: c.d_subir, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Rua a={1} x0={270} w={165} cor={topo > 0.5 ? A.hex : C.text} e={56} /><Pino u={u} a={1} x0={270} w={165} />
          <g opacity={1 - fa}>{D.map(([q, k, at], i) => { const p = prog(t, at - 0.25, 0.25), rc = re > 0.5; return <g key={q} opacity={p}><rect x={490} y={580 - i * 220} width={500} height={150} rx={20} fill={ESC} stroke={A.hex} strokeWidth={8} /><Tt x={740} y={638 - i * 220} s={48} cor={A.hex}>{rc ? "recebi ✓" : q}</Tt><Tt x={740} y={700 - i * 220} s={46}>{k}</Tt></g>; })}<Tt x={740} y={100} s={76} cor={A.hex} o={um}>1 por dia</Tt><Tt x={740} y={100} s={68} cor={A.hex} o={re}>falta pouco</Tt></g>
          {fa > 0.01 ? <g opacity={fa}>{Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={560 + (i % 3) * 145} y={600 - Math.floor(i / 3) * 120} width={120} height={92} rx={14} fill={topo > (i + 1) / 13 ? A.hex : ESC} stroke={topo > (i + 1) / 13 ? A.hex : C.muted} strokeWidth={7} /><Tt x={620 + (i % 3) * 145} y={662 - Math.floor(i / 3) * 120} s={48} cor={topo > (i + 1) / 13 ? DS.cor.acento.ink : C.text}>{String(i + 1)}</Tt></g>)}<Tt x={765} y={180} s={60} cor={topo > 0.7 ? A.hex : C.text}>{topo > 0.7 ? "chegou" : "a mesma lista"}</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.d_mesma - 0.8, 0.2))} size={58}>FAÇA <G>CURVAS</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_mesma - 0.5, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>AGORA <G>DÁ PARA SUBIR</G></TituloFolha>
    </div>
  );
};
