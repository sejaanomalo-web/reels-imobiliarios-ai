import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0204-18 — "O túnel dos dois lados" (grade 04/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: o corte do mar e as duas máquinas; quase 40 km; o encontro com 36 cm e o laser.
 * Folha 2 (mergulho): comprador e proprietário avançando; três linhas iguais para os dois; um centímetro. Desenhos ilustrativos; fontes na Parte A.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Máquina que cava (frente em 0; `d` 1 = para a direita, -1 = para a esquerda); `t` gira a frente. */
export const Tatu: React.FC<{ d: 1 | -1; t: number; cor?: string }> = ({ d, t, cor = A.hex }) => <g transform={`scale(${d} 1)`} {...LJ} stroke={cor} strokeWidth={11}><path d="M-190 -46 H-34 V46 H-190 Z M-150 -46 V46 M-110 -46 V46" fill={ESC} /><path d="M-34 -58 H-6 Q10 -58 10 -40 V40 Q10 58 -6 58 H-34 Z" fill={DS.cor.acento.deep} />{[0, 1, 2].map((i) => <path key={i} d={`M12 ${-36 + ((i * 28 + t * 60) % 84)} h20`} strokeWidth={13} />)}</g>;
/** Corte do mar (900 × 640, canto em 90,80): água, leito e os dois túneis até `a` (0–1, metade cada). */
export const Mar: React.FC<{ t: number; a: number; p?: number; laser?: number; dy?: number }> = ({ t, a, p = 1, laser = 0, dy = 0 }) => { const xe = 90 + 450 * a, xd = 990 - 450 * a; return <g opacity={p}><rect x={90} y={170} width={900} height={200} fill="#3A4A60" opacity={0.6} /><path d={`M90 170${" q28 -20 56 0 t56 0".repeat(8)}`} {...LJ} stroke={C.text} strokeWidth={9} /><path d="M90 330 Q190 390 320 372 T620 384 T860 370 T990 330 V740 H90 Z" {...LJ} stroke={C.muted} strokeWidth={9} fill="#59606E" fillOpacity={0.35} /><path d={`M90 512 H${xe} M90 608 H${xe}`} {...LJ} stroke={C.text} strokeWidth={9} /><path d={`M990 ${512 + dy} H${xd} M990 ${608 + dy} H${xd}`} {...LJ} stroke={C.text} strokeWidth={9} />{laser > 0.02 ? <path d={`M110 560 H${110 + 860 * laser}`} stroke={A.hex} strokeWidth={8} strokeDasharray="30 18" /> : null}{a < 0.985 ? <g><g transform={`translate(${xe} 560)`}><Tatu d={1} t={t} /></g><g transform={`translate(${xd} ${560 + dy})`}><Tatu d={-1} t={t} cor={C.text} /></g></g> : null}</g>; };
/** Pessoa em planta (vista de cima) com rótulo embaixo. */
const Pes: React.FC<{ x: number; y: number; n: string; cor?: string }> = ({ x, y, n, cor = C.text }) => <g transform={`translate(${x} ${y})`}><g {...LJ} stroke={cor} strokeWidth={11}><path d="M-62 34 Q-62 -26 0 -26 Q62 -26 62 34 Z" fill={ESC} /><circle cx={0} cy={-62} r={36} fill={ESC} /></g><Tt x={0} y={98} s={48} cor={cor}>{n}</Tt></g>;

/* ------------------------------------------------ 1 · o túnel ------------------------------------------------ */
export const Tunel: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.v_venda - 0.35, 0.6, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.v_venda - 0.75, 0.25);
  const a = 0.42 + 0.06 * prog(t, 0, c.t_inglaterra, ease.linear) + 0.22 * prog(t, c.t_inglaterra, c.p_1990 - c.t_inglaterra - 0.2, ease.linear) + 0.3 * prog(t, c.p_1990 - 0.1, 1.2, ease.in);
  const zoom = prog(t, c.p_trinta - 0.8, 0.5, ease.inOut) * (1 - prog(t, c.p_laser - 2.4, 0.5, ease.inOut)), esc = prog(t, c.t_escuro - 0.4, 0.3) * (1 - prog(t, c.p_1990 - 0.4, 0.3)), rot = 1 - zoom;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.05 }, { t: c.h_tunel, s: 1.0, e: ease.inOut }, { t: c.h_mar, s: 1.02, e: ease.inOut }, { t: c.t_inglaterra, s: 1.0, e: ease.inOut }, { t: c.t_franca, s: 1.02, e: ease.inOut }, { t: c.t_quarenta, s: 1.0, e: ease.inOut }, { t: c.t_escuro, s: 1.02, e: ease.inOut }, { t: c.p_1990, s: 1.0, e: ease.inOut }, { t: c.p_trinta, s: 1.02, e: ease.inOut }, { t: c.p_laser, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            <g transform={`translate(540 560) scale(${1 + 1.5 * zoom}) translate(-540 -560)`}><Mar t={t} a={Math.min(1, a)} dy={t > c.p_1990 - 0.1 ? 20 : 0} laser={prog(t, c.p_laser - 1.9, 1.3, ease.inOut)} /></g>
            {esc > 0.01 ? <rect x={90} y={400} width={900} height={330} fill={DS.cor.fundo.preto} opacity={0.62 * esc} /> : null}
            <g opacity={rot}><Tt x={230} y={130} s={54} cor={A.hex} o={prog(t, c.t_inglaterra - 0.3, 0.25)}>Inglaterra</Tt><Tt x={880} y={130} s={54} o={prog(t, c.t_franca - 0.3, 0.25)}>França</Tt><g opacity={prog(t, c.t_quarenta - 0.3, 0.25) * (1 - prog(t, c.p_1990 - 0.5, 0.3))}><path d="M110 690 H970 M110 668 V712 M970 668 V712" {...LJ} stroke={A.hex} strokeWidth={9} /><rect x={350} y={650} width={380} height={80} rx={14} fill={ESC} /><Tt x={540} y={710} s={58} cor={A.hex}>quase 40 km</Tt></g><Tt x={540} y={130} s={68} cor={A.hex} o={prog(t, c.p_1990 - 0.3, 0.25)}>1990</Tt></g>
            <g opacity={zoom}><rect x={300} y={96} width={480} height={150} rx={22} fill={ESC} stroke={A.hex} strokeWidth={10} /><Tt x={540} y={204} s={100} cor={A.hex}>36 cm</Tt></g>
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={C.warn} strokeWidth={9} /><Tt x={540} y={688} s={62} cor={C.text}>sua venda</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_inglaterra - 1.0, 0.2))} size={58}>DOIS TIMES, <G>UM TÚNEL</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_inglaterra - 0.7, 0.3) * (1 - prog(t, c.p_1990 - 0.6, 0.2))} size={58}>SEM VER <G>O OUTRO LADO</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_1990 - 0.3, 0.3) * (1 - prog(t, c.p_laser - 2.4, 0.2))} size={58}>O <G>ENCONTRO</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_laser - 2.1, 0.3) * (1 - prog(t, c.v_venda - 0.7, 0.2))} size={58}>CONFERIDO <G>TODA HORA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a venda ------------------------------------------------ */
export const Venda: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_venda + 0.05, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const pl = 1 - prog(t, c.a_mensagem - 0.75, 0.22), fic = prog(t, c.a_mensagem - 0.65, 0.22) * (1 - prog(t, c.d_fim - 0.9, 0.25)), pf = prog(t, c.d_fim - 0.8, 0.2);
  const av = 0.35 * prog(t, c.v_comprador - 0.3, 3, ease.linear) + 0.25 * prog(t, c.v_voce, 1.5, ease.linear), muro = prog(t, c.v_voce - 2.2, 0.3), dif = prog(t, c.a_diferente - 0.4, 0.15), ok = prog(t, c.a_centimetro - 0.7, 0.2);
  const R3: [string, string, number][] = [["valor", "520 mil", c.a_valor], ["chave", "15/03", c.a_chave], ["fica", "armários", c.a_fica]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_comprador, s: 1.0, e: ease.inOut }, { t: c.v_proprietario, s: 1.02, e: ease.inOut }, { t: c.v_voce, s: 1.0, e: ease.inOut }, { t: c.a_semana, s: 1.02, e: ease.inOut }, { t: c.a_mensagem, s: 1.0, e: ease.inOut }, { t: c.a_valor, s: 1.02, e: ease.inOut }, { t: c.a_diferente, s: 1.0, e: ease.inOut }, { t: c.a_centimetro, s: 1.02, e: ease.inOut }, { t: c.d_fim, s: 1.0, e: ease.inOut }, { t: c.d_dois, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {pl > 0.01 ? <g opacity={pl}><g opacity={prog(t, ini + 0.15, 0.3) * (0.55 + 0.45 * prog(t, c.v_comprador - 0.4, 0.3))}><Pes x={200} y={300} n="comprador" /><path d={`M200 440 V560 H${200 + 330 * av}`} {...LJ} stroke={A.hex} strokeWidth={18} /></g><g opacity={prog(t, ini + 0.35, 0.3) * (0.55 + 0.45 * prog(t, c.v_proprietario - 0.4, 0.3))}><Pes x={860} y={300} n="proprietário" /><path d={`M860 440 V560 H${860 - 330 * av}`} {...LJ} stroke={C.text} strokeWidth={18} /></g><g opacity={muro}><path d="M540 130 V330" {...LJ} stroke={C.muted} strokeWidth={16} strokeDasharray="30 22" /></g><g opacity={prog(t, c.v_voce - 0.4, 0.25)}><Pes x={540} y={580} n="você" cor={A.hex} /></g></g> : null}
          {fic > 0.01 ? <g opacity={fic}><rect x={90} y={80} width={900} height={660} rx={26} fill={ESC} stroke={A.hex} strokeWidth={12} /><Tt x={460} y={168} s={46} cor={C.muted}>comprador</Tt><Tt x={800} y={168} s={46} cor={C.muted}>proprietário</Tt>{R3.map(([a, b, at], i) => { const k = prog(t, at - 0.25, 0.2), ruim = i === 1 && dif > 0.5 && ok < 0.5; return <g key={a} transform={`translate(0 ${280 + i * 175})`}><path d="M130 -84 H950" stroke={C.muted} strokeWidth={6} /><g opacity={k}><Tt x={210} y={18} s={58} cor={C.text}>{a}</Tt><rect x={315} y={-54} width={290} height={104} rx={18} fill={DS.cor.acento.deep} stroke={A.hex} strokeWidth={9} /><Tt x={460} y={18} s={56} cor={A.hex}>{b}</Tt><rect x={655} y={-54} width={290} height={104} rx={18} fill={ruim ? ESC : DS.cor.acento.deep} stroke={ruim ? C.warn : A.hex} strokeWidth={9} /><Tt x={800} y={18} s={56} cor={ruim ? C.warn : A.hex}>{ruim ? "30/03" : b}</Tt></g></g>; })}</g> : null}
          {pf > 0.01 ? <g opacity={pf}><path d={`M100 330 H${260 + 400 * prog(t, c.d_fim - 0.6, 1.4, ease.linear)}`} {...LJ} stroke={C.warn} strokeWidth={60} strokeOpacity={0.9} /><path d={`M980 500 H${820 - 400 * prog(t, c.d_fim - 0.6, 1.4, ease.linear)}`} {...LJ} stroke={C.text} strokeWidth={60} strokeOpacity={0.9} /><Tt x={540} y={690} s={92} cor={C.warn} o={prog(t, c.d_dois - 0.3, 0.2)}>2 túneis</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_mensagem - 0.9, 0.2))} size={58}>UM NÃO VÊ <G>O OUTRO</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_mensagem - 0.55, 0.3) * (1 - prog(t, c.d_fim - 0.9, 0.2))} size={58}>IGUAL <G>PARA OS DOIS</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_fim - 0.6, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>SÓ CONFERIU <G>NO FIM</G></TituloFolha>
    </div>
  );
};
