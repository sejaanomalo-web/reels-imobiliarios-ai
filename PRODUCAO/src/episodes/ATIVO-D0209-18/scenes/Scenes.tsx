import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0209-18 — "O degrau de Paraty" (grade 09/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: corte da rua: a maré passa pelas pedras, alaga e para no degrau; quem não sabe tropeça.
 * Folha 2 (mergulho): três coisas estranhas no imóvel, a pergunta ao dono e as duas respostas; volta ao degrau. Desenhos ilustrativos; fontes na Parte A.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Cliente em linha (pés em 0,0; ~96 de altura); `r` inclina. */
const Gente: React.FC<{ x: number; y: number; cor?: string; s?: number; b?: boolean; r?: number }> = ({ x, y, cor = C.text, s = 1, b = false, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={11}><circle cx={0} cy={-84} r={15} fill={cor} /><path d={b ? "M0 -66 V-32 M0 -58 L-30 -84 M0 -58 L30 -84 M0 -32 L-18 0 M0 -32 L18 0" : "M0 -66 V-32 M0 -58 L-22 -36 M0 -58 L22 -36 M0 -32 L-14 0 M0 -32 L14 0"} /></g>;
const PED = [[368, 62], [438, 50], [496, 70], [574, 54], [636, 66], [710, 44]];
/** Corte da rua: duas casas com piso alto, pedras e a maré. `u` 0 = seca, 1 = cheia até o degrau; `deg` acende o degrau; `lua` acende a lua. */
export const Rua: React.FC<{ u: number; t: number; deg?: number; lua?: number; cota?: number }> = ({ u, t, deg = 0, lua = 0, cota = 0 }) => { const y = 772 - 122 * u, cd = deg > 0.3 ? A.hex : C.text; return <g {...LJ}>
  {u > 0.01 ? <g><rect x={344} y={y} width={412} height={Math.max(0, 772 - y)} fill={aa(0.22)} /><path d={`M348 ${y} q25 ${-10 + 4 * Math.sin(t * 3)} 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0`} stroke={A.hex} strokeWidth={9} /></g> : null}
  {PED.map(([x, w], i) => <path key={x} d={`M${x} 760 q-4 -${34 + (i % 3) * 6} ${w * 0.4} -${40 + (i % 2) * 8} q${w * 0.5} -2 ${w * 0.6} ${40 + (i % 2) * 8} Z`} stroke={C.muted} strokeWidth={8} fill={ESC} />)}
  <path d="M340 764 H760" stroke={C.muted} strokeWidth={8} />
  {[-1, 1].map((q) => <g key={q} transform={`translate(${540 + q * 340} 0)`}><rect x={-120} y={350} width={240} height={270} stroke={C.text} strokeWidth={12} fill={ESC} /><path d="M-142 350 L-104 270 H104 L142 350 Z" stroke={C.text} strokeWidth={12} fill={ESC} /><rect x={-q * 48 - 42} y={440} width={84} height={180} stroke={C.text} strokeWidth={10} /><rect x={q * 60 - 34} y={440} width={68} height={86} stroke={C.muted} strokeWidth={9} /><path d={`M-120 620 H120 V764 H-120 Z`} stroke={cd} strokeWidth={deg > 0.3 ? 17 : 12} fill={deg > 0.3 ? DS.cor.acento.deep : ESC} /></g>)}
  <circle cx={540} cy={236} r={56} stroke={lua > 0.3 ? A.hex : C.muted} strokeWidth={10} fill={lua > 0.3 ? aa(0.35) : "none"} /><path d="M522 218 h2 M556 246 h2 M530 258 h2" stroke={lua > 0.3 ? A.hex : C.muted} strokeWidth={13} />
  {cota > 0.01 ? <g opacity={cota} stroke={A.hex} strokeWidth={9}><path d="M376 620 V764 M356 646 L376 622 L396 646 M356 738 L376 762 L396 738" /></g> : null}
</g>; };

/* ------------------------------------------------ 1 · a rua ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_estranha - 1.75, 0.55, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.a_estranha - 2.1, 0.22);
  const sec = c.v_tropeca - 1.0, u = t < c.t_lua - 0.4 ? prog(t, 0.2, c.h_mar + 0.1, ease.linear) * (1 - prog(t, c.t_lua - 0.9, 0.45, ease.inOut)) : (0.35 * prog(t, c.t_mare - 0.6, 0.8, ease.inOut) + 0.3 * prog(t, c.t_pedras - 0.3, 0.5, ease.linear) + 0.35 * prog(t, c.t_alaga - 0.25, 0.6, ease.out)) * (1 - prog(t, sec, 0.6, ease.inOut));
  const cota = prog(t, c.p_piso - 0.3, 0.25) * (1 - prog(t, sec, 0.2)), deg = prog(t, c.p_degrau - 0.3, 0.2), trop = prog(t, c.v_tropeca - 0.25, 0.25, ease.out), sabe = prog(t, c.v_historia - 1.1, 0.25);
  const rot: [string, number, number, string][] = [["maré alta", c.t_mare - 0.45, c.t_pedras - 0.75, C.text], ["pelas pedras", c.t_pedras - 0.5, c.t_alaga - 0.3, C.text], ["rua alagada", c.t_alaga - 0.1, c.p_porta - 0.5, C.warn], ["para na porta", c.p_porta - 0.3, c.p_piso - 0.35, A.hex], ["30 a 50 cm", c.p_piso - 0.15, c.p_degrau - 0.45, A.hex], ["segura o mar", c.p_degrau - 0.2, sec - 0.1, A.hex]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_paraty, s: 1.0, e: ease.inOut }, { t: c.h_mar, s: 1.02, e: ease.inOut }, { t: c.t_lua, s: 1.0, e: ease.inOut }, { t: c.t_mare, s: 1.02, e: ease.inOut }, { t: c.t_pedras, s: 1.0, e: ease.inOut }, { t: c.t_alaga, s: 1.02, e: ease.inOut }, { t: c.p_porta, s: 1.0, e: ease.inOut }, { t: c.p_piso, s: 1.02, e: ease.inOut }, { t: c.p_degrau, s: 1.0, e: ease.inOut }, { t: c.p_mar, s: 1.02, e: ease.inOut }, { t: c.v_tropeca, s: 1.0, e: ease.inOut }, { t: c.v_historia, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            <Rua u={u} t={t} deg={deg} lua={prog(t, c.t_lua - 0.25, 0.2) * (1 - prog(t, sec, 0.3))} cota={cota} />
            {trop > 0.01 || t > sec + 0.2 ? <g opacity={prog(t, sec + 0.2, 0.25)}><Gente x={t > c.v_historia - 1.2 ? 640 : 610 - 90 * trop} y={756} s={1.9} r={t > c.v_historia - 1.2 ? 0 : -34 * trop} cor={sabe > 0.5 ? A.hex : C.warn} b={trop > 0.5 && sabe < 0.5} /></g> : null}
            {rot.map(([x, a, b, cor]) => <Tt key={x} x={540} y={420} s={62} cor={cor} o={prog(t, a, 0.18) * (1 - prog(t, b, 0.18))}>{x}</Tt>)}
            <Tt x={540} y={430} s={110} cor={C.warn} o={trop * (1 - prog(t, c.v_historia - 1.3, 0.2))}>ai!</Tt>
            <Tt x={540} y={400} s={60} cor={A.hex} o={sabe}>é por causa</Tt><Tt x={540} y={472} s={60} cor={A.hex} o={sabe}>do mar</Tt>
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={540} y={688} s={56} cor={C.text}>seu imóvel</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_lua - 0.55, 0.2))} size={58}>PARATY: <G>MAR NA RUA</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_lua - 0.3, 0.3) * (1 - prog(t, c.p_porta - 0.6, 0.2))} size={58}>LUA CHEIA, <G>MARÉ ALTA</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_porta - 0.35, 0.3) * (1 - prog(t, sec, 0.2))} size={58}>A ÁGUA <G>PARA NO DEGRAU</G></TituloFolha>
      <TituloFolha p={prog(t, sec + 0.25, 0.3) * (1 - prog(t, c.a_estranha - 2.0, 0.2))} size={58}>TROPEÇA <G>OU CONTA?</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o que é estranho no seu imóvel ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_estranha - 1.4, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const per = c.a_pergunte - 0.95, des = c.d_defeito - 0.85, k = (a: number) => prog(t, a - 0.25, 0.3, ease.out), kd = k(c.a_degrau), kj = k(c.a_janela), kp = k(c.a_parede), sala = 1 - prog(t, des - 0.1, 0.25), tel = prog(t, per, 0.3) * sala, sim = k(c.a_motivo), nao = k(c.a_conte + 0.55), ok = prog(t, c.d_solucao - 0.25, 0.2);
  const est = (v: number) => v > 0.02 && t < per ? C.warn : v > 0.02 ? A.hex : C.muted;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_estranha, s: 1.0, e: ease.inOut }, { t: c.a_degrau, s: 1.02, e: ease.inOut }, { t: c.a_janela, s: 1.0, e: ease.inOut }, { t: c.a_parede, s: 1.02, e: ease.inOut }, { t: c.a_pergunte, s: 1.0, e: ease.inOut }, { t: c.a_motivo, s: 1.02, e: ease.inOut }, { t: c.a_conte, s: 1.0, e: ease.inOut }, { t: c.a_custa, s: 1.02, e: ease.inOut }, { t: c.d_defeito, s: 1.0, e: ease.inOut }, { t: c.d_solucao, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {sala > 0.01 ? <g opacity={sala * (1 - tel)} {...LJ}><path d={`M110 260 H${900} L${900 + 60 * kp} 746`} stroke={C.text} strokeWidth={12} /><path d="M110 260 V746 M90 746 H990" stroke={C.text} strokeWidth={12} />{kp > 0.02 ? <path d={`M900 260 L${900 + 60 * kp} 746`} stroke={est(kp)} strokeWidth={19} /> : null}
            <path d={`M110 746 V${746 - 90 * kd} H${330} V746`} stroke={est(kd)} strokeWidth={kd > 0.02 ? 17 : 0} fill={kd > 0.02 ? ESC : "none"} /><rect x={470} y={310} width={150} height={84} stroke={est(kj)} strokeWidth={kj > 0.02 ? 16 : 9} opacity={0.25 + 0.75 * kj} /><Gente x={545} y={740} s={1.9} />
            <Tt x={225} y={610} s={56} o={kd}>degrau</Tt><Tt x={545} y={462} s={56} o={kj}>janela alta</Tt><Tt x={760} y={600} s={50} o={kp}>parede torta</Tt></g> : null}
          {tel > 0.01 ? <g opacity={tel}><g {...LJ} stroke={C.text} strokeWidth={12}><rect x={110} y={250} width={230} height={440} rx={34} fill={ESC} /><path d="M196 296 H254" strokeWidth={9} /></g><circle cx={225} cy={430} r={52} fill={A.hex} /><path d="M203 408 q-2 48 44 46 l8 -18 l-20 -10 l-8 8 q-12 -8 -12 -18 l10 -6 l-6 -18 Z" fill={DS.cor.acento.ink} /><Tt x={225} y={560} s={50}>o dono</Tt>
            <g opacity={1 - sim}><path d="M420 330 H980 V500 H470 L400 560 L420 480 Z" {...LJ} stroke={A.hex} strokeWidth={12} fill={DS.cor.acento.deep} /><Tt x={700} y={438} s={62}>por que é assim?</Tt></g>
            {sim > 0.01 ? <g opacity={sim}><path d="M350 400 H420" {...LJ} stroke={C.muted} strokeWidth={9} /><rect x={420} y={300} width={560} height={180} rx={22} {...LJ} stroke={A.hex} strokeWidth={12} fill={DS.cor.acento.deep} /><Tt x={700} y={370} s={50} cor={C.muted}>tem motivo?</Tt><Tt x={700} y={446} s={66} cor={A.hex} o={k(c.a_conte)}>conte</Tt></g> : null}
            {nao > 0.01 ? <g opacity={nao}><path d="M350 580 H420" {...LJ} stroke={C.muted} strokeWidth={9} /><rect x={420} y={520} width={560} height={180} rx={22} {...LJ} stroke={C.text} strokeWidth={12} fill={ESC} /><Tt x={700} y={590} s={50} cor={C.muted}>não tem?</Tt><Tt x={700} y={666} s={50} o={k(c.a_custa)}>quanto custa mudar</Tt></g> : null}</g> : null}
          {sala < 0.99 ? <g opacity={1 - sala}><Rua u={0.98 * prog(t, des + 0.1, 0.7, ease.out)} t={t} deg={ok} lua={ok} /><g opacity={1 - ok}><Tt x={540} y={430} s={74} cor={C.warn}>defeito?</Tt></g><Tt x={540} y={430} s={82} cor={A.hex} o={ok}>solução</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, per, 0.2))} size={58}>O ESTRANHO <G>DO SEU IMÓVEL</G></TituloFolha>
      <TituloFolha p={prog(t, per + 0.25, 0.3) * (1 - prog(t, des - 0.1, 0.2))} size={58}>PERGUNTE <G>AO DONO</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.15, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>O DEGRAU <G>ERA A SOLUÇÃO</G></TituloFolha>
    </div>
  );
};
