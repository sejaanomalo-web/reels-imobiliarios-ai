import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Contorno, LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0106-12 — "O grupo dos interessados" (grade 06/01/2027 · 12h · E SE…? · Planta técnica v2).
 * Folha 1: quatro cômodos, quatro clientes do mesmo imóvel; as paredes somem e as respostas se contradizem → o cliente ligado a vizinho, porteiro
 * e outro corretor (alvo do mergulho). Folha 2: a ficha única do imóvel, quatro linhas, uma atualização e a mesma resposta para todos.
 * Premissa hipotética; imóvel e valores ilustrativos.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const TELA = { x: 90, y: 60, w: 900, h: 744 };
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 24, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.04em" opacity={fade(p)}>{texto}</text>
);
/** Pessoa em símbolo de planta: cabeça e ombros. */
export const Gente: React.FC<{ x: number; y: number; s?: number; cor?: string; cheio?: boolean; o?: number }> = ({ x, y, s = 1, cor = C.text, cheio = false, o = 1 }) => o < 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-25 28 C-25 -3 25 -3 25 28 Z" fill={cheio ? cor : "#07080A"} stroke={cor} strokeWidth={5} strokeLinejoin="round" /><circle cy={-16} r={13} fill={cheio ? cor : "#07080A"} stroke={cor} strokeWidth={5} /></g>
);
/** Balão de resposta com uma ou duas linhas; o bico aponta para baixo. */
export const Fala: React.FC<{ x: number; y: number; p: number; l: string[]; cor?: string; w?: number; size?: number }> = ({ x, y, p, l, cor = C.text, w = 380, size = 42 }) => { if (p < 0.01) return null; const h = 38 + l.length * (size + 10); return (
  <g transform={`translate(${x} ${y}) scale(${0.8 + 0.2 * p})`} opacity={fade(p)}><path d={`M${-w / 2 + 22} ${-h} H${w / 2 - 22} q22 0 22 22 V-22 q0 22 -22 22 H26 L0 34 L-26 0 H${-w / 2 + 22} q-22 0 -22 -22 V${-h + 22} q0 -22 22 -22 Z`} fill="rgba(7,8,10,0.92)" stroke={cor} strokeWidth={6} strokeLinejoin="round" />
    {l.map((k, i) => <text key={k} y={-h + 24 + size * 0.82 + i * (size + 10)} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={size}>{k}</text>)}</g>
); };
const P4 = [{ x: 315, y: 336 }, { x: 765, y: 336 }, { x: 315, y: 708 }, { x: 765, y: 708 }];

/* ------------------------------------------------ 1 · o grupo ------------------------------------------------ */
const CARD = { x: 450, y: 358, w: 180, h: 149 };
export const Grupo: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_ficha - 1.2, 0.85, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA);
  const jun = prog(t, c.h_grupo - 0.7, 0.7, ease.inOut);
  const fim = prog(t, c.v_existe - 0.35, 0.35);
  const real = prog(t, c.v_existe + 0.1, 0.4);
  const falas: [number, number, string[]][] = [[0, c.t_pressa - 0.45, ["“O dono", "tem pressa”"]], [1, c.t_nao - 0.45, ["“O dono", "NÃO tem”"]], [2, c.p_carro - 0.4, ["“Aceita", "carro”"]], [3, c.p_nao - 0.4, ["“NÃO aceita", "carro”"]]];
  const cx = [prog(t, c.t_nao - 0.1, 0.3) * (1 - prog(t, c.p_terceiro - 0.5, 0.3)), prog(t, c.p_nao - 0.1, 0.3)];
  const nos: [string, string, number, number, number][] = [["VIZINHO", "", 250, 190, c.v_vizinho], ["PORTEIRO", "", 830, 190, c.v_porteiro], ["OUTRO", "CORRETOR", 540, 690, c.v_corretor]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.06 }, { t: c.h_grupo, s: 1.0, e: ease.inOut }, { t: c.t_primeiro, s: 1.04, y: 14, e: ease.inOut }, { t: c.p_terceiro, s: 1.04, y: -14, e: ease.inOut }, { t: c.v_existe, s: 1.0, y: 0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <Contorno {...TELA} p={prog(t, -0.5, 0.8, ease.out)} tom={jun > 0.5 && fim < 0.5 ? "accent" : "linha"} />
              {/* paredes que somem */}
              <g opacity={1 - jun}><path d={`M540 60 V${60 + 372 * (1 - jun)} M540 804 V${804 - 372 * (1 - jun)} M90 432 H${90 + 450 * (1 - jun)} M990 432 H${990 - 450 * (1 - jun)}`} stroke={LINHA} strokeWidth={TRACO + 5} fill="none" /></g>
              <g opacity={1 - fim}>
                {P4.map((q, i) => { const f = falas[i]; const on = t > f[1]; return <g key={i}><Gente x={q.x} y={q.y} s={1.75 * (0.6 + 0.4 * prog(t, -0.3 + i * 0.12, 0.3))} o={fade(prog(t, -0.3 + i * 0.12, 0.3))} cor={on ? C.text : LINHA} cheio={on} /><Rot x={q.x} y={q.y - 170} texto={`CLIENTE ${i + 1}`} p={prog(t, i * 0.12, 0.3) * (1 - jun)} cor={C.text} size={38} /></g>; })}
                {falas.map(([i, at, l]) => <Fala key={i} x={P4[i].x} y={P4[i].y - 92} p={prog(t, at, 0.25)} l={l} cor={(i < 2 ? t > c.t_nao - 0.1 : t > c.p_nao - 0.1) ? C.warn : C.text} />)}
                {[262, 634].map((y, i) => cx[i] > 0.01 ? <g key={y} transform={`translate(540 ${y})`} opacity={cx[i]} stroke={C.warn} strokeWidth={12} strokeLinecap="round"><path d="M-24 -11 H24 M-24 11 H24 M-16 30 L16 -30" /></g> : null)}
                <Rot x={540} y={446} texto="GRUPO DO IMÓVEL" p={prog(t, c.h_grupo - 0.1, 0.3)} cor={A.hex} size={36} />
              </g>
              {/* o mundo real: o cliente e com quem ele conversa */}
              {nos.map(([a, b, x, y, at]) => { const p = prog(t, at - 0.35, 0.35); const dx = x - 540, dy = y - 432, n = Math.hypot(dx, dy); return p > 0.01 ? <g key={a}><path d={`M${540 + (dx / n) * 78} ${432 + (dy / n) * 78} L${540 + (dx / n) * (78 + (n - 165) * p)} ${432 + (dy / n) * (78 + (n - 165) * p)}`} stroke={C.text} strokeWidth={6} strokeDasharray="14 10" /><Gente x={x} y={y} s={1.5} o={fade(p)} /><Rot x={x} y={y + (b ? 78 : -66)} texto={b ? `${a} ${b}` : a} p={p} cor={C.text} size={34} /></g> : null; })}
            </g>
            {real > 0.01 ? <g opacity={fade(real)}><rect {...{ x: CARD.x, y: CARD.y, width: CARD.w, height: CARD.h }} rx={4} fill={aa(0.12)} stroke={A.hex} strokeWidth={5} /><g opacity={m.outros}><Gente x={540} y={428} s={1.75} cor={A.hex} cheio /></g></g> : null}
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.h_grupo - 0.75, 0.2))} size={58}>4 CLIENTES, <G>1 IMÓVEL</G></TituloFolha>
      <TituloFolha p={prog(t, c.h_grupo - 0.45, 0.3) * (1 - prog(t, c.t_pressa - 0.5, 0.2))} size={58}>TODOS NO <G>MESMO GRUPO</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_pressa - 0.25, 0.3) * (1 - prog(t, c.v_existe - 0.5, 0.2))} size={58}>CADA UM OUVIU <R>UMA COISA</R></TituloFolha>
      <TituloFolha p={prog(t, c.v_existe - 0.2, 0.3) * (1 - prog(t, c.v_vizinho - 0.6, 0.2))} size={58}>O GRUPO <R>NÃO EXISTE</R></TituloFolha>
      <TituloFolha p={prog(t, c.v_vizinho - 0.35, 0.3) * (1 - prog(t, c.a_ficha - 1.0, 0.2))} size={58}>MAS ELE <G>CONVERSA</G></TituloFolha>
      <SeloPlanta texto="SITUAÇÃO HIPOTÉTICA" p={prog(t, 0.4, 0.4) * (1 - prog(t, c.a_ficha - 1.2, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · a ficha única ------------------------------------------------ */
export const Ficha: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_ficha - 0.6;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const base = prog(t, ini - 0.2, 0.45, ease.out);
  const sobe = prog(t, c.a_responda - 0.55, 0.6, ease.inOut);
  const mud = prog(t, c.a_mudou + 0.55, 0.3), igual = t > c.d_mesma - 0.5;
  const linhas: [string, string, number][] = [["PREÇO", "R$ 480 mil", c.a_preco], ["CONDOMÍNIO", "R$ 620", c.a_condominio], ["ACEITA TROCA", mud > 0.5 ? "SIM" : "NÃO", c.a_troca], ["O DONO AUTORIZOU", "“vai mudar”", c.a_autorizou]];
  const Y0 = 152, DY = 120;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_condominio, s: 1.04, e: ease.inOut }, { t: c.a_mudou, s: 1.05, y: -10, e: ease.inOut }, { t: c.a_responda, s: 1.0, y: 0, e: ease.inOut }, { t: c.d_lembrar, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform={`translate(540 60) scale(${1 - 0.36 * sobe}) translate(-540 -60)`}>
            <rect x={TELA.x} y={TELA.y} width={TELA.w} height={600} fill="rgba(7,8,10,0.55)" opacity={base} />
            <Contorno x={90} y={60} w={900} h={600} p={base} tom="accent" />
            <Rot x={540} y={122} texto="FICHA DO IMÓVEL" p={prog(t, c.a_ficha - 0.15, 0.3)} cor={A.hex} size={48} />
            <path d="M90 150 H990" stroke={A.hex} strokeWidth={6} pathLength={1} strokeDasharray={`${prog(t, c.a_ficha - 0.1, 0.5)} 1.01`} />
            {linhas.map(([k, v, at], i) => { const p = prog(t, at - 0.3, 0.3); const y = Y0 + i * DY; const m3 = i === 2 && mud > 0.01; return (
              <g key={k} opacity={Math.max(fade(p), 0.28 * prog(t, c.a_ficha + 0.1 + i * 0.1, 0.3))}>{m3 ? <rect x={96} y={y + 4} width={888} height={DY - 8} fill={aa(0.2 * mud)} /> : null}<path d={`M90 ${y + DY} H${90 + 900 * p}`} stroke={LINHA} strokeWidth={TRACO + 1} opacity={i === 3 ? 0 : 0.6} />
                <text x={128} y={y + 76} fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={i === 3 ? 44 : 50}>{k}</text><text x={952} y={y + 78} textAnchor="end" fill={A.hex} fontFamily={F.sans} fontWeight={800} fontSize={54} opacity={p}>{v}</text></g>
            ); })}
          </g>
          {mud > 0.01 && sobe < 0.5 ? <g transform="translate(540 742)" opacity={fade(mud) * (1 - prog(t, c.a_responda - 0.7, 0.2))}><rect x={-300} y={-44} width={600} height={84} rx={42} fill={A.hex} /><text y={15} textAnchor="middle" fill="#01290B" fontFamily={F.sans} fontWeight={800} fontSize={44}>ATUALIZADA HOJE</text></g> : null}
          {/* os quatro clientes recebem a mesma resposta */}
          {[0, 1, 2, 3].map((i) => { const x = 195 + i * 230; const p = prog(t, c.a_responda - 0.35 + i * 0.1, 0.3); const r = prog(t, c.a_responda + 0.15 + i * 0.12, 0.4); return p > 0.01 ? <g key={i}><path d={`M${360 + i * 120} 452 L${x} ${452 + 112 * r}`} stroke={A.hex} strokeWidth={6} strokeDasharray="13 9" opacity={r} />{igual ? <Fala x={x} y={650} p={prog(t, c.d_mesma - 0.45 + i * 0.08, 0.2)} l={["“sim”"]} cor={A.hex} w={190} size={46} /> : null}<Gente x={x} y={748} s={1.7} cor={r > 0.8 ? A.hex : C.text} cheio={r > 0.8} o={fade(p)} /></g> : null; })}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.a_mudou - 0.4, 0.2))} size={58}>UMA FICHA <G>SÓ</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_mudou - 0.15, 0.35) * (1 - prog(t, c.a_responda - 0.55, 0.2))} size={58}>MUDOU? <G>MUDE NELA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_responda - 0.3, 0.35) * (1 - prog(t, c.d_mesma - 0.6, 0.2))} size={58}>RESPONDA <G>POR ELA</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_mesma - 0.35, 0.35)} size={58}>A <G>MESMA RESPOSTA</G></TituloFolha>
      <SeloPlanta texto="VALORES ILUSTRATIVOS" p={prog(t, c.a_preco, 0.4) * (1 - prog(t, c.cta_quer - 0.4, 0.3))} />
    </div>
  );
};
