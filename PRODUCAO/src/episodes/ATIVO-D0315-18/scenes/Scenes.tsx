import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0315-18 — "O livro do juízo final" (grade 15/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: cavaleiro chegando à vila, três perguntas da lista, moradores jurando e o livro, duas captações com perguntas diferentes.
 * Folha 2 (mergulho): duas fichas com buracos, lista de dez igual para todo imóvel, coluna de quem confirma, balão e folha com selo.
 * Desenhos simplificados e fichas ilustrativas.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Casa de vila (150 × 170, base em 0) com telhado de palha. */
export const Csv: React.FC<{ x: number; y: number; s?: number; on?: number; cor?: string }> = ({ x, y, s = 1, on = 0, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor ?? (on > 0.5 ? A.hex : C.text)} strokeWidth={12 / Math.sqrt(s)}><path d="M-66 0 V-84 H66 V0 Z" fill={ESC} /><path d="M-92 -76 L0 -176 L92 -76 Z" fill={ESC} /><path d="M-50 -100 L-20 -134 M-8 -98 L24 -134 M34 -98 L50 -114" strokeWidth={7} /><path d="M-18 0 V-52 H18 V0" strokeWidth={9} /></g>;
/** Torre da vila (90 × 340, base em 0). */
export const Tor: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={C.text} strokeWidth={12}><path d="M-52 0 V-260 H52 V0 Z" fill={ESC} /><path d="M-64 -260 V-300 H-34 V-280 H-14 V-300 H14 V-280 H34 V-300 H64 V-260 Z" fill={ESC} /><path d="M-14 -200 V-160 H14 V-200 Q0 -218 -14 -200 Z M-20 0 V-62 Q0 -86 20 -62 V0" strokeWidth={8} /></g>;
/** Cavaleiro (~240 × 260, base em 0) de perfil, andando para a direita; `f` fase do passo. */
export const Cav: React.FC<{ x: number; y: number; s?: number; f?: number }> = ({ x, y, s = 1, f = 0 }) => { const a = 16 * Math.sin(f * 6); return <g transform={`translate(${x} ${y - 3 * Math.abs(Math.sin(f * 6))}) scale(${s})`} {...LJ} stroke={A.hex} strokeWidth={11}><path d={`M-62 -76 L${-66 - a} 0 M-40 -72 L${-36 + a} 0 M42 -72 L${40 - a} 0 M62 -78 L${70 + a} 0`} /><path d="M-78 -122 Q-20 -112 34 -126 Q58 -140 78 -196 L92 -206 L98 -190 L130 -166 L122 -146 L96 -150 Q92 -98 72 -74 Q-10 -60 -66 -72 Q-90 -92 -78 -122 Z" fill={ESC} /><path d="M-80 -118 Q-114 -108 -108 -58" /><path d="M-24 -118 Q-30 -200 0 -204 Q28 -200 26 -120 M4 -120 L22 -62 M10 -176 L70 -150" fill={ESC} /><circle cx={0} cy={-232} r={24} fill={ESC} /><path d="M-26 -238 H26" /></g>; };
/** Pessoa em linha (~100 × 200, base em 0) com a mão erguida: `m` 0–1. */
export const Jur: React.FC<{ x: number; y: number; s?: number; m: number; cor?: string }> = ({ x, y, s = 1, m, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={11}><circle cy={-172} r={28} fill={ESC} /><path d="M-44 0 V-82 Q-44 -128 0 -128 Q44 -128 44 -82 V0" fill={ESC} /><path d={`M40 -98 L${64 + 6 * m} ${-60 - 60 * m} L${64 + 10 * m} ${-30 - 170 * m}`} /></g>;
/** Livro aberto (420 × 260, centro em 0): `on` 0–1 acende. */
export const Liv: React.FC<{ x: number; y: number; s?: number; on?: number }> = ({ x, y, s = 1, on = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={on > 0.5 ? A.hex : C.text} strokeWidth={14}><path d="M0 -100 Q-90 -150 -210 -120 V110 Q-90 80 0 130 Q90 80 210 110 V-120 Q90 -150 0 -100 Z" fill={ESC} /><path d="M0 -100 V130" /><path d="M-170 -70 Q-100 -84 -40 -60 M-170 -20 Q-100 -34 -40 -10 M-170 30 Q-100 16 -40 40 M170 -70 Q100 -84 40 -60 M170 -20 Q100 -34 40 -10 M170 30 Q100 16 40 40" strokeWidth={8} /></g>;
/** Ficha (w × h, canto em 0) com título e linhas; `b` índice do buraco, `v` 0–1 acende o buraco. */
const Fic: React.FC<{ x: number; y: number; w: number; h: number; tit: string; li: string[]; b?: number; v?: number; n?: number }> = ({ x, y, w, h, tit, li, b = -1, v = 0, n = 9 }) => <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx={20} {...LJ} stroke={C.text} strokeWidth={13} fill={ESC} /><path d={`M24 98 H${w - 24}`} {...LJ} stroke={C.muted} strokeWidth={7} /><Tt x={w / 2} y={70} s={54} cor={C.text}>{tit}</Tt>{li.map((a, i) => { const yy = 170 + i * ((h - 226) / Math.max(1, li.length - 1)); return i === b ? <g key={a} opacity={0.4 + 0.6 * v}><rect x={28} y={yy - 50} width={w - 56} height={70} rx={12} {...LJ} stroke={v > 0.4 ? C.warn : C.muted} strokeWidth={9} strokeDasharray="22 16" />{v > 0.4 ? <Tt x={w / 2} y={yy + 2} s={48} cor={C.warn}>{a}</Tt> : null}</g> : <g key={a} opacity={n > i ? 1 : 0.35}><Tt x={w / 2} y={yy} s={48} cor={n > i ? C.text : C.muted}>{a}</Tt></g>; })}</g>;

/* ------------------------------------------------ 1 · a vila ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.35;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const lis = seg("lista") - 0.05, jui = seg("juizo") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, lis), q2 = w(lis, jui), q3 = w(jui, vir), q4 = prog(t, vir, 0.25), chega = prog(t, -0.4, Math.max(2.5, c.h_terra - 1.0), ease.out), anda = prog(t, lis + 0.2, Math.max(2.5, c.t_agora - lis), ease.linear);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_rei, s: 1.0, e: ease.inOut }, { t: c.h_terra, s: 1.02, e: ease.inOut }, { t: c.t_lista, s: 1.0, e: ease.inOut }, { t: c.t_agora, s: 1.02, e: ease.inOut }, { t: c.t_mudou, s: 1.0, e: ease.inOut }, { t: c.p_palavra, s: 1.02, e: ease.inOut }, { t: c.p_jurava, s: 1.0, e: ease.inOut }, { t: c.p_livro, s: 1.02, e: ease.inOut }, { t: c.v_captacao, s: 1.0, e: ease.inOut }, { t: c.v_anterior, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><path d="M80 726 H1000" {...LJ} stroke={C.text} strokeWidth={13} /><Tor x={760} y={720} s={1.15} /><Csv x={570} y={720} s={1.05} on={li(c.h_terra)} /><Csv x={905} y={720} s={0.95} on={li(c.h_terra + 0.2)} /><Cav x={130 + 170 * chega} y={720} s={1.25} f={chega < 0.99 ? t : 0} /><g opacity={li(c.h_terra - 0.9)}><path d="M130 130 H550 Q580 130 580 160 V270 Q580 300 550 300 H380 L330 360 V300 H130 Q100 300 100 270 V160 Q100 130 130 130 Z" {...LJ} stroke={A.hex} strokeWidth={13} fill={ESC} /><Tt x={340} y={238} s={66} cor={C.text}>de quem é?</Tt></g></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><rect x={110} y={110} width={430} height={610} rx={20} {...LJ} stroke={C.text} strokeWidth={14} fill={ESC} /><Tt x={325} y={200} s={60} cor={C.text}>a lista</Tt><path d="M140 232 H510" {...LJ} stroke={C.muted} strokeWidth={7} />{([["dono antes?", c.t_lista + 1.0], ["dono agora?", c.t_agora], ["o que mudou?", c.t_mudou]] as [string, number][]).map(([a, k], i) => <g key={a} opacity={0.4 + 0.6 * li(k)}><rect x={138} y={266 + i * 146} width={374} height={112} rx={18} {...LJ} stroke={li(k) > 0.5 ? A.hex : C.muted} strokeWidth={11} fill={ESC} /><Tt x={325} y={340 + i * 146} s={50} cor={li(k) > 0.5 ? A.hex : C.text}>{a}</Tt></g>)}<path d="M610 660 Q700 560 660 470 T760 330 T930 210" {...LJ} stroke={C.muted} strokeWidth={9} strokeDasharray="22 18" />{([[680, 690, 0.1], [860, 480, 0.45], [860, 250, 0.85]] as [number, number, number][]).map(([x, y, k]) => <Csv key={y} x={x} y={y} s={0.82} on={anda > k ? 1 : 0} />)}</g> : null}
            {q3 > 0.01 ? <g opacity={q3}><path d="M80 726 H1000" {...LJ} stroke={C.text} strokeWidth={13} /><Liv x={540} y={260} s={0.95} on={li(c.p_livro)} />{[0, 1, 2, 3].map((i) => <Jur key={i} x={210 + i * 215} y={720} s={1.25} m={prog(t, c.p_jurava - 0.4 + i * 0.12, 0.35, ease.out)} cor={li(c.p_jurava + i * 0.12) > 0.5 ? A.hex : C.text} />)}</g> : null}
            {q4 > 0.01 ? <g opacity={q4}>{([["esta casa", 125, c.v_captacao, ["área?", "preço?", "sol?"]], ["a anterior", 575, c.v_anterior, ["idade?", "andar?", "rua?"]]] as [string, number, number, string[]][]).map(([a, x, k, l]) => <g key={a} opacity={0.35 + 0.65 * li(k)}><Fic x={x} y={150} w={380} h={500} tit={a} li={l} n={li(k) > 0.5 ? 9 : 0} /></g>)}<Tt x={540} y={740} s={58} cor={C.warn} o={li(c.v_anterior + 0.9)}>perguntas diferentes</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={60} cor={C.text}>a sua</Tt><Tt x={540} y={730} s={60} cor={C.text}>ficha</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, lis - 0.12, 0.2))} size={58}>QUASE <G>MIL ANOS ATRÁS</G></TituloFolha>
      <TituloFolha p={prog(t, lis + 0.13, 0.3) * (1 - prog(t, jui - 0.12, 0.2))} size={58}>INGLATERRA, <G>1086</G></TituloFolha>
      <TituloFolha p={prog(t, jui + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>O LIVRO DO <G>JUÍZO FINAL</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.05, 0.2))} size={58}>E A <G>SUA CAPTAÇÃO?</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a ficha ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") - 0.1, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const dez = c.a_dez - 0.7, col = c.a_coluna - 1.4, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, dez), q2 = w(dez, col), q3 = w(col, des), q4 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_buraco, s: 1.0, e: ease.inOut }, { t: c.a_vaga, s: 1.02, e: ease.inOut }, { t: c.a_dez, s: 1.0, e: ease.inOut }, { t: c.a_mesmas, s: 1.02, e: ease.inOut }, { t: c.a_planta, s: 1.0, e: ease.inOut }, { t: c.a_coluna, s: 1.02, e: ease.inOut }, { t: c.a_matricula, s: 1.0, e: ease.inOut }, { t: c.a_boleto, s: 1.02, e: ease.inOut }, { t: c.a_sindico, s: 1.0, e: ease.inOut }, { t: c.d_conta, s: 1.02, e: ease.inOut }, { t: c.d_confirma, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Fic x={115} y={120} w={400} h={540} tit="imóvel 1" li={["área", "preço", "condomínio", "vaga"]} b={2} v={li(c.a_vaga - 1.5)} /><Fic x={565} y={120} w={400} h={540} tit="imóvel 2" li={["área", "preço", "condomínio", "vaga"]} b={3} v={li(c.a_vaga - 0.15)} /><Tt x={540} y={744} s={58} cor={C.warn} o={li(c.a_buraco)}>cada um com um buraco</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><rect x={110} y={90} width={520} height={650} rx={20} {...LJ} stroke={A.hex} strokeWidth={14} fill={ESC} /><Tt x={370} y={176} s={60} cor={A.hex}>10 perguntas</Tt><path d="M140 208 H600" {...LJ} stroke={C.muted} strokeWidth={7} />{([["de quem é?", c.a_mesmas + 1.4], ["está vazio?", c.a_mesmas + 2.2], ["tem dívida?", c.a_mesmas + 2.9], ["o que mudou?", c.a_planta - 0.5], ["e mais seis", c.a_planta + 0.5]] as [string, number][]).map(([a, k], i) => <g key={a} opacity={0.45 + 0.55 * li(k)}><circle cx={178} cy={274 + i * 100} r={24} {...LJ} stroke={li(k) > 0.5 ? A.hex : C.muted} strokeWidth={10} fill={li(k) > 0.5 ? A.hex : ESC} /><Tt x={400} y={292 + i * 100} s={52} cor={C.text}>{a}</Tt></g>)}{[0, 1, 2].map((i) => <g key={i} opacity={0.4 + 0.6 * li(c.a_mesmas - 0.4 + i * 0.25)}><Csv x={850} y={280 + i * 220} s={0.95} on={li(c.a_mesmas - 0.4 + i * 0.25)} /><path d={`M644 ${225 + i * 220} H716 m-22 -20 l24 20 l-24 20`} {...LJ} stroke={li(c.a_mesmas - 0.4 + i * 0.25) > 0.5 ? A.hex : C.muted} strokeWidth={12} /></g>)}</g> : null}
          {q3 > 0.01 ? <g opacity={q3}><rect x={100} y={110} width={880} height={600} rx={22} {...LJ} stroke={C.text} strokeWidth={14} fill={ESC} /><path d="M540 110 V710 M100 226 H980 M100 388 H980 M100 550 H980" {...LJ} stroke={C.muted} strokeWidth={8} /><Tt x={320} y={190} s={56} cor={C.text}>pergunta</Tt><Tt x={760} y={190} s={54} cor={li(c.a_coluna) > 0.5 ? A.hex : C.muted}>quem confirma</Tt>{([["dono", "matrícula", c.a_matricula], ["condomínio", "boleto", c.a_boleto], ["dívida", "síndico", c.a_sindico]] as [string, string, number][]).map(([a, b, k], i) => <g key={a}><Tt x={320} y={328 + i * 162} s={58} cor={C.text} o={0.45 + 0.55 * li(k - 0.6)}>{a}</Tt>{li(k) > 0.05 ? <g opacity={li(k)}><rect x={572} y={258 + i * 162} width={376} height={98} rx={20} {...LJ} stroke={A.hex} strokeWidth={11} fill={ESC} /><Tt x={760} y={328 + i * 162} s={58} cor={A.hex}>{b}</Tt></g> : <Tt x={760} y={328 + i * 162} s={58} cor={C.muted}>?</Tt>}</g>)}</g> : null}
          {q4 > 0.01 ? <g opacity={q4}><path d="M150 210 H460 Q500 210 500 250 V470 Q500 510 460 510 H300 L230 590 V510 H150 Q110 510 110 470 V250 Q110 210 150 210 Z" {...LJ} stroke={C.text} strokeWidth={15} fill={ESC} /><path d="M170 300 H440 M170 360 H400 M170 420 H430" {...LJ} stroke={C.muted} strokeWidth={13} /><Tt x={305} y={690} s={62} cor={C.text}>dono conta</Tt><g opacity={0.35 + 0.65 * li(c.d_confirma)}><path d="M610 160 H880 L940 220 V590 H610 Z" {...LJ} stroke={li(c.d_confirma) > 0.5 ? A.hex : C.text} strokeWidth={15} fill={ESC} /><path d="M660 270 H880 M660 330 H880 M660 390 H800" {...LJ} stroke={C.muted} strokeWidth={13} /><circle cx={850} cy={490} r={62} {...LJ} stroke={A.hex} strokeWidth={13} fill={li(c.d_confirma) > 0.5 ? aa(0.2) : ESC} /><path d="M822 490 L844 514 L882 466" {...LJ} stroke={A.hex} strokeWidth={15} /><Tt x={775} y={690} s={58} cor={li(c.d_confirma) > 0.5 ? A.hex : C.text}>papel confirma</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, dez - 0.12, 0.2))} size={58}>SEM <G>LISTA</G></TituloFolha>
      <TituloFolha p={prog(t, dez + 0.13, 0.3) * (1 - prog(t, col - 0.12, 0.2))} size={58}>A MESMA <G>PARA TODOS</G></TituloFolha>
      <TituloFolha p={prog(t, col + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>A SEGUNDA <G>COLUNA</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>CONFIRA <G>NO PAPEL</G></TituloFolha>
    </div>
  );
};
