import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0210-18 — "O verso do Cristo" (grade 10/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: elevação da estátua, o triângulo na palma, o tecido, o verso escrito e a estátua que se completa.
 * Folha 2 (mergulho): o cadastro em trinta casas, uma por dia, três correções e a data. Desenhos ilustrativos; fontes na Parte A.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Triângulo com a ponta para cima (lado ~2r), centro em 0. */
const tri = (x: number, y: number, r: number, inv = false) => { const k = inv ? -1 : 1; return `M${x} ${y - k * r} L${x + r * 0.95} ${y + k * r * 0.72} L${x - r * 0.95} ${y + k * r * 0.72} Z`; };
const CORPO = "M503 322 L300 334 L262 326 L256 356 L300 370 L436 392 Q464 402 464 446 L444 742 H636 L616 446 Q616 402 644 392 L780 370 L824 356 L818 326 L780 334 L577 322 Q540 306 503 322 Z";
/** Elevação simplificada da estátua (x 256–824, y 206–776); `f` 0–1 cobre de mosaico de baixo para cima; `id` do recorte. */
export const Estatua: React.FC<{ f: number; id: string; p?: number }> = ({ f, id, p = 1 }) => <g {...LJ}><defs><clipPath id={id}><path d={CORPO} /><ellipse cx={540} cy={264} rx={36} ry={46} /></clipPath></defs>
  <path d={CORPO} stroke={C.text} strokeWidth={12} fill={ESC} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} /><ellipse cx={540} cy={264} rx={36} ry={46} stroke={C.text} strokeWidth={12} fill={ESC} opacity={p} />
  {f > 0.01 ? <g clipPath={`url(#${id})`}><g>{Array.from({ length: 14 }, (_, r) => Array.from({ length: 25 }, (_, i) => { const y = 752 - r * 40, x = 250 + i * 24, on = f * 15 - r - (i % 5) * 0.12 > 0.6; return on ? <path key={`${r}-${i}`} d={tri(x, y, 21, (i + r) % 2 === 1)} fill={(i * 7 + r * 3) % 4 === 0 ? A.hex : aa(0.5)} stroke={ESC} strokeWidth={4} /> : null; }))}</g></g> : null}
  <path d="M500 420 Q488 580 484 730 M580 420 Q592 580 596 730 M540 440 V730" stroke={C.muted} strokeWidth={7} opacity={p * (1 - 0.7 * f)} /><path d="M410 776 H670 L650 742 H430 Z" stroke={C.muted} strokeWidth={9} fill={ESC} opacity={p} /></g>;
/** Mão aberta com a palma para cima (~360 × 420, centro em 0). */
const Palma: React.FC = () => <g {...LJ} stroke={C.text} strokeWidth={12}><path d="M-110 200 V60 Q-116 10 -122 -40 V-132 Q-122 -160 -96 -160 Q-70 -160 -70 -132 V-30 V-182 Q-70 -210 -43 -210 Q-16 -210 -16 -182 V-34 V-192 Q-16 -220 11 -220 Q38 -220 38 -192 V-30 V-162 Q38 -190 64 -190 Q90 -190 90 -162 V26 L132 -30 Q150 -52 172 -36 Q190 -20 176 4 L104 130 Q96 150 96 200" fill={ESC} /></g>;
/** Mulher em linha, sentada à mesa (busto; base em 0,0). */
const Moca: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={C.text} strokeWidth={11}><circle cx={0} cy={-122} r={30} fill={C.text} /><path d="M-34 -118 Q-40 -166 0 -166 Q40 -166 34 -118 L42 -84 M-34 -118 L-42 -84" /><path d="M-58 0 Q-58 -76 0 -80 Q58 -76 58 0" fill={ESC} /></g>;
/** Trinta casas (6 × 5) a partir de x,y; `n` acesas, `r` 0–1 todas em alerta. */
export const Grade30: React.FC<{ x: number; y: number; n: number; r?: number; s?: number }> = ({ x, y, n, r = 0, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ}>{Array.from({ length: 30 }, (_, i) => { const on = n > i, mal = !on && (r > 0.5 || [3, 8, 13, 16, 22, 27].includes(i)); return <g key={i} transform={`translate(${(i % 6) * 78} ${Math.floor(i / 6) * 94})`}><path d="M4 36 L34 8 L64 36 V76 H4 Z" stroke={on ? A.hex : mal ? C.warn : C.muted} strokeWidth={9} fill={on ? A.hex : ESC} />{on ? <path d="M20 52 L30 62 L50 40" stroke={DS.cor.acento.ink} strokeWidth={9} /> : null}</g>; })}</g>;

/* ------------------------------------------------ 1 · a pele da estátua ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_cadastro - 1.35, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.a_cadastro - 1.65, 0.22), w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b, 0.25));
  const pa = c.h_triangulos + 0.55, s1 = 1 - prog(t, pa - 0.12, 0.25), s2 = w(pa - 0.12, c.t_mulheres - 1.15), s3 = w(c.t_mulheres - 1.15, c.p_verso - 0.75), s4 = w(c.p_verso - 0.75, c.p_estatua - 0.65), s5 = prog(t, c.p_estatua - 0.65, 0.25);
  const cola = prog(t, c.t_mulheres - 0.3, c.t_tecido - c.t_mulheres + 1.2, ease.linear), vira = prog(t, c.p_verso - 0.35, 0.4, ease.inOut), fx = Math.cos(Math.PI * vira), nv = [c.p_nome, c.p_pedido, c.p_oracao];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_cristo, s: 1.0, e: ease.inOut }, { t: c.h_triangulos, s: 1.02, e: ease.inOut }, { t: c.h_palma, s: 1.0, e: ease.inOut }, { t: c.t_pedacinhos, s: 1.02, e: ease.inOut }, { t: c.t_mulheres, s: 1.0, e: ease.inOut }, { t: c.t_tecido, s: 1.02, e: ease.inOut }, { t: c.p_verso, s: 1.0, e: ease.inOut }, { t: c.p_nome, s: 1.02, e: ease.inOut }, { t: c.p_oracao, s: 1.0, e: ease.inOut }, { t: c.p_estatua, s: 1.02, e: ease.inOut }, { t: c.v_trinta, s: 1.0, e: ease.inOut }, { t: c.v_ninguem, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {s1 > 0.01 ? <g opacity={s1}><Estatua id="e1" p={prog(t, -0.6, 0.7)} f={prog(t, c.h_triangulos - 0.9, 0.9, ease.linear)} /></g> : null}
            {s2 > 0.01 ? <g opacity={s2}><g transform="translate(400 540) scale(1.06)"><Palma /></g><path d={tri(388, 590, 62)} {...LJ} fill={A.hex} stroke={ESC} strokeWidth={8} /><path d="M470 590 H640" {...LJ} stroke={A.hex} strokeWidth={8} strokeDasharray="16 14" /><Tt x={790} y={580} s={76} cor={A.hex}>± 3 cm</Tt><Tt x={790} y={656} s={50} cor={C.text} o={prog(t, c.t_pedacinhos - 0.2, 0.2)}>pedra-sabão</Tt></g> : null}
            {s3 > 0.01 ? <g opacity={s3}>{[230, 440, 650, 850].map((x) => <Moca key={x} x={x} y={420} />)}<path d="M130 420 H950 V690 q-34 22 -68 0 t-68 0 t-68 0 t-68 0 t-68 0 t-68 0 t-68 0 t-68 0 t-68 0 t-68 0 t-70 0 t-70 0 Z" {...LJ} stroke={C.text} strokeWidth={11} fill={ESC} />{Array.from({ length: 48 }, (_, i) => { const r = Math.floor(i / 16), x = 180 + (i % 16) * 48; return cola * 50 > i ? <path key={i} d={tri(x, 480 + r * 76, 36, (i + r) % 2 === 1)} fill={(i * 5) % 3 === 0 ? A.hex : aa(0.5)} stroke={ESC} strokeWidth={5} /> : null; })}<Tt x={540} y={768} s={54} cor={A.hex} o={prog(t, c.t_tecido - 0.3, 0.2)}>coladas em tecido</Tt></g> : null}
            {s4 > 0.01 ? <g opacity={s4}><g transform={`translate(540 500) scale(${fx} 1)`}><path d={tri(0, 40, 300)} {...LJ} fill={fx < 0 ? DS.cor.acento.deep : A.hex} stroke={A.hex} strokeWidth={13} /></g>{fx < -0.6 ? <g>{["um nome", "um pedido", "uma oração"].map((x, i) => <g key={x} opacity={prog(t, nv[i] - 0.25, 0.2)}><Tt x={540} y={520 + i * 88} s={[52, 60, 66][i]} cor={C.text}>{x}</Tt><path d={`M${540 - [100, 140, 170][i]} ${538 + i * 88} H${540 + [100, 140, 170][i]}`} {...LJ} stroke={A.hex} strokeWidth={6} /></g>)}</g> : null}</g> : null}
            {s5 > 0.01 ? <g opacity={s5}><Estatua id="e2" f={0.12 + 0.88 * prog(t, c.p_estatua - 0.3, c.v_ninguem - c.p_estatua + 1.2, ease.linear)} /><g opacity={prog(t, c.v_trinta - 0.3, 0.2)}><path d="M900 218 V742 M880 218 H920 M880 742 H920" {...LJ} stroke={A.hex} strokeWidth={9} /><Tt x={900} y={820 - 640} s={66} cor={A.hex}>30 m</Tt></g><Tt x={250} y={600} s={52} cor={C.text} o={prog(t, c.v_ninguem - 0.2, 0.2)}>um de</Tt><Tt x={250} y={664} s={52} cor={C.text} o={prog(t, c.v_ninguem - 0.2, 0.2)}>cada vez</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={540} y={688} s={56} cor={C.text}>seu cadastro</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_mulheres - 1.25, 0.2))} size={58}>A PELE <G>DO CRISTO</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_mulheres - 1.0, 0.3) * (1 - prog(t, c.p_verso - 0.85, 0.2))} size={58}>COLADAS <G>UMA POR UMA</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_verso - 0.6, 0.3) * (1 - prog(t, c.v_trinta - 0.6, 0.2))} size={58}>O QUE TEM <G>NO VERSO</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_trinta - 0.35, 0.3) * (1 - prog(t, c.a_cadastro - 1.6, 0.2))} size={58}>NINGUÉM FEZ <G>DE UMA VEZ</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o cadastro em trinta casas ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_cadastro - 1.0, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const um = c.a_dia - 1.2, des = c.d_enorme - 0.85, k = (a: number) => prog(t, a - 0.25, 0.25, ease.out), cad = 1 - prog(t, des - 0.1, 0.25), lista = prog(t, um, 0.25), n = t < c.a_dia - 0.25 ? 0 : t < c.a_trinta - 0.9 ? 1 : 1 + Math.floor(29.2 * prog(t, c.a_trinta - 0.9, 1.0, ease.linear));
  const ruim: [string, string, number][] = [["foto", "velha", c.a_foto], ["condomínio", "errado", c.a_condominio], ["chave", "sumiu", c.a_chave]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_cadastro, s: 1.0, e: ease.inOut }, { t: c.a_foto, s: 1.02, e: ease.inOut }, { t: c.a_chave, s: 1.0, e: ease.inOut }, { t: c.a_assusta, s: 1.02, e: ease.inOut }, { t: c.a_dia, s: 1.0, e: ease.inOut }, { t: c.a_dono, s: 1.02, e: ease.inOut }, { t: c.a_tres, s: 1.0, e: ease.inOut }, { t: c.a_data, s: 1.02, e: ease.inOut }, { t: c.a_trinta, s: 1.0, e: ease.inOut }, { t: c.d_enorme, s: 1.02, e: ease.inOut }, { t: c.d_cole, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {cad > 0.01 ? <g opacity={cad}><Grade30 x={100} y={260} n={n} r={t > c.a_assusta - 0.3 && t < um ? 1 : 0} />
            <g opacity={1 - lista}>{ruim.map(([a, b, q], i) => <g key={a} opacity={k(q)}><rect x={600} y={262 + i * 160} width={385} height={138} rx={20} {...LJ} stroke={C.warn} strokeWidth={10} fill={ESC} /><Tt x={792} y={322 + i * 160} s={52}>{a}</Tt><Tt x={792} y={378 + i * 160} s={48} cor={C.warn}>{b}</Tt></g>)}</g>
            {lista > 0.01 ? <g opacity={lista}><rect x={600} y={252} width={385} height={476} rx={22} {...LJ} stroke={A.hex} strokeWidth={11} fill={ESC} /><Tt x={792} y={320} s={52} cor={A.hex} o={k(c.a_dia)}>1 por dia</Tt><Tt x={792} y={392} s={41} o={k(c.a_dono)}>ligar para o dono</Tt>{["foto", "valor", "chave"].map((x, i) => <g key={x} opacity={prog(t, c.a_tres - 0.3 + i * 0.22, 0.18)}><path d={`M650 ${456 + i * 66} l14 14 l28 -30`} {...LJ} stroke={A.hex} strokeWidth={11} /><Tt x={800} y={474 + i * 66} s={50}>{x}</Tt></g>)}<g opacity={k(c.a_data)}><rect x={650} y={642} width={285} height={66} rx={14} fill={A.hex} /><Tt x={792} y={691} s={46} cor={DS.cor.acento.ink}>10/02</Tt></g></g> : null}</g> : null}
          {cad < 0.99 ? <g opacity={1 - cad}><g transform="translate(-36 116) scale(0.8)"><Estatua id="e3" f={1} /></g><Grade30 x={640} y={300} n={t < c.d_cole - 0.35 ? 30 : 1} s={0.74} /><Tt x={812} y={724} s={56} cor={A.hex} o={k(c.d_cole)}>o 1º, hoje</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, um, 0.2))} size={58}>ARRUMAR TUDO <G>ASSUSTA</G></TituloFolha>
      <TituloFolha p={prog(t, um + 0.25, 0.3) * (1 - prog(t, des - 0.1, 0.2))} size={58}>UM IMÓVEL <G>POR DIA</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.15, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>COMECE <G>PELO PRIMEIRO</G></TituloFolha>
    </div>
  );
};
