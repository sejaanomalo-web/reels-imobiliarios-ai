import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0304-18 — "Nove mil anos de aluguel" (grade 04/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: terreno com cota de nove mil anos, Dublin 1759, quarenta e cinco libras ao ano, fábrica cresce além do lote, empresa compra a área.
 * Folha 2 (mergulho): padaria com um ano, forno, piso e vitrine, obra de três anos, contrato de cinco, janela da renovação, tempo no lugar. Desenhos simplificados, sem marca.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Fábrica antiga em linha (~520 × 330; chão em 0): `on` 0–1 janelas acesas, `f` fumaça. */
export const Fbr: React.FC<{ x: number; y: number; s?: number; on?: number; cor?: string; f?: number }> = ({ x, y, s = 1, on = 0, cor = C.text, f = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor}><path d="M150 -150 V-340 H206 V-150" strokeWidth={13} fill={ESC} /><path d="M-250 0 V-150 L-150 -220 V-150 L-50 -220 V-150 L50 -220 V-150 H250 V0 Z" strokeWidth={14} fill={ESC} />{[0, 1, 2, 3].map((i) => <rect key={i} x={-212 + i * 74 + (i > 1 ? 108 : 0)} y={-112} width={46} height={50} rx={6} strokeWidth={8} stroke={on * 4 > i ? A.hex : C.muted} fill={on * 4 > i ? A.hex : "none"} />)}<path d="M-44 0 V-84 Q0 -128 44 -84 V0" strokeWidth={12} />{f > 0.02 ? <path d="M178 -372 Q150 -400 178 -424 Q206 -448 178 -472" stroke={C.muted} strokeWidth={11} opacity={f} /> : null}</g>;
/** Cota horizontal com setas: de `a` a `b` no nível `y`. */
export const Cta: React.FC<{ a: number; b: number; y: number; cor?: string; l?: number }> = ({ a, b, y, cor = A.hex, l = 12 }) => <path d={`M${a} ${y} H${b} M${a} ${y - 34} V${y + 34} M${b} ${y - 34} V${y + 34}`} {...LJ} stroke={cor} strokeWidth={l} />;
/** Padaria de frente (~420 × 330; chão em 0): `on` 0–1 acesa. */
export const Pdr: React.FC<{ x: number; y: number; s?: number; on?: number }> = ({ x, y, s = 1, on = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ}><path d="M-200 0 V-300 H200 V0" stroke={C.text} strokeWidth={14} fill={ESC} /><path d="M-224 -300 H224 V-214 Q196 -176 168 -214 Q140 -176 112 -214 Q84 -176 56 -214 Q28 -176 0 -214 Q-28 -176 -56 -214 Q-84 -176 -112 -214 Q-140 -176 -168 -214 Q-196 -176 -224 -214 Z" stroke={on > 0.5 ? A.hex : C.muted} strokeWidth={12} fill={ESC} /><rect x={-168} y={-150} width={190} height={104} rx={8} stroke={C.text} strokeWidth={11} /><path d="M-146 -72 Q-120 -108 -94 -72 Z M-72 -72 Q-46 -108 -20 -72 Z" stroke={on > 0.5 ? A.hex : C.muted} strokeWidth={9} /><path d="M66 0 V-150 H156 V0 M136 -76 V-70" stroke={C.text} strokeWidth={11} /></g>;
/** Ícones da obra (~200 × 180, centro em 0): 0 forno · 1 piso · 2 vitrine. */
const Obr: React.FC<{ i: number; x: number; y: number; s?: number; cor?: string }> = ({ i, x, y, s = 1, cor = A.hex }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={11}>{i === 0 ? <><rect x={-88} y={-84} width={176} height={168} rx={14} fill={ESC} /><rect x={-58} y={-22} width={116} height={78} rx={10} /><path d="M-54 -54 H-52 M0 -54 H2 M52 -54 H54 M-24 34 Q0 -4 24 34" /></> : i === 1 ? <><path d="M-92 40 L0 -52 L92 40 L0 84 Z" fill={ESC} /><path d="M-46 -6 L46 62 M46 -6 L-46 62" strokeWidth={9} /></> : <><rect x={-94} y={-70} width={188} height={140} rx={12} fill={ESC} /><path d="M-94 0 H94 M-62 -18 Q-40 -52 -18 -18 Z M18 -18 Q40 -52 62 -18 Z M-62 52 Q-40 18 -18 52 Z M18 52 Q40 18 62 52 Z" strokeWidth={9} /></>}</g>;
/** Carimbo inclinado (~`w` × 130). */
const Cb2: React.FC<{ x: number; y: number; w: number; cor: string; p: number; r?: number; s?: number; children: string }> = ({ x, y, w, cor, p, r = -5, s = 78, children }) => p < 0.02 ? null : <g transform={`translate(${x} ${y}) rotate(${r}) scale(${1.3 - 0.3 * p})`} opacity={p}><rect x={-w / 2} y={-68} width={w} height={136} rx={16} {...LJ} stroke={cor} strokeWidth={13} fill={ESC} /><Tt x={0} y={28} s={s} cor={cor}>{children}</Tt></g>;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · nove mil anos ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, X = c.v_padaria - 0.9;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const dub = c.t_dublin - 0.45, cre = c.p_cresceu - 1.5, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, dub), q2 = w(dub, cre), q3 = prog(t, cre, 0.25);
  const n9 = prog(t, c.h_nove - 0.7, 1.0, ease.out), g = prog(t, c.p_cresceu - 0.3, 1.8, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_terreno, s: 1.0, e: ease.inOut }, { t: c.h_nove, s: 1.02, e: ease.inOut }, { t: c.t_dublin, s: 1.0, e: ease.inOut }, { t: c.t_contrato, s: 1.02, e: ease.inOut }, { t: c.t_libras, s: 1.0, e: ease.inOut }, { t: c.p_cresceu, s: 1.02, e: ease.inOut }, { t: c.p_maior, s: 1.0, e: ease.inOut }, { t: c.p_comprou, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><path d="M250 180 H830 L900 440 H180 Z" {...LJ} stroke={C.text} strokeWidth={14} fill={ESC} /><path d="M330 180 L280 440 M750 180 L800 440" {...LJ} stroke={C.muted} strokeWidth={6} strokeDasharray="16 16" /><Tt x={540} y={340} s={64} cor={C.text}>terreno</Tt><Cta a={540 - 60 - 390 * n9} b={540 + 60 + 390 * n9} y={560} /><Tt x={540} y={720} s={118} cor={A.hex}>{`${Math.max(1, Math.round(9000 * n9)).toLocaleString("pt-BR")} ${n9 < 0.001 ? "ano" : "anos"}`}</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><Tt x={540} y={110} s={64} cor={C.text} o={li(c.t_dublin)}>Dublin, 1759</Tt><path d="M90 560 H990" {...LJ} stroke={C.text} strokeWidth={13} /><Fbr x={310} y={554} s={0.86} on={0} cor={C.muted} /><g opacity={0.35 + 0.65 * li(c.t_contrato)}><path d="M620 180 H880 L940 240 V540 H620 Z" {...LJ} stroke={li(c.t_contrato) > 0.5 ? A.hex : C.text} strokeWidth={13} fill={ESC} /><path d="M670 270 H870 M670 320 H890 M670 370 H790" {...LJ} stroke={C.muted} strokeWidth={9} /><path d="M670 470 C700 400 720 500 752 450 C776 412 806 490 836 446 C856 420 870 460 896 440" {...LJ} stroke={A.hex} strokeWidth={12} strokeDasharray={420} strokeDashoffset={420 * (1 - prog(t, c.t_contrato - 1.0, 0.9))} /></g><Tt x={310} y={650} s={54} cor={C.muted}>parada</Tt><Tt x={780} y={650} s={62} cor={A.hex} o={li(c.t_libras)}>£ 45 por ano</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><g opacity={1 - 0.72 * li(c.p_comprou)}><rect x={540 - 110 - 330 * g} y={330 - 76 - 150 * g} width={220 + 660 * g} height={152 + 300 * g} rx={14} {...LJ} stroke={A.hex} strokeWidth={13} fill={ESC} />{([[140, 150, 0], [330, 135, 1], [790, 140, 2], [780, 290, 3], [140, 420, 4], [640, 435, 5], [330, 435, 6]] as [number, number, number][]).map(([x, y, i]) => <rect key={i} x={x} y={y} width={i % 2 ? 150 : 120} height={90} rx={8} {...LJ} stroke={C.text} strokeWidth={9} opacity={prog(t, c.p_cresceu + 0.5 + i * 0.16, 0.2)} />)}<rect x={430} y={254} width={220} height={152} rx={8} {...LJ} stroke={C.text} strokeWidth={11} strokeDasharray="20 16" /><Tt x={540} y={348} s={48} cor={C.text}>1759</Tt></g><Tt x={540} y={730} s={60} cor={A.hex} o={li(c.p_maior) * (1 - li(c.p_comprou - 0.2))}>a maior do mundo, em 1886</Tt><Cb2 x={540} y={340} w={560} cor={A.hex} p={li(c.p_comprou)} s={96}>comprado</Cb2></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={56} cor={C.text}>e o seu</Tt><Tt x={540} y={724} s={56} cor={C.text}>cliente?</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, dub - 0.12, 0.2))} size={58}>UM ALUGUEL <G>SEM FIM</G></TituloFolha>
      <TituloFolha p={prog(t, dub + 0.13, 0.3) * (1 - prog(t, cre - 0.12, 0.2))} size={58}>O <G>CONTRATO</G></TituloFolha>
      <TituloFolha p={prog(t, cre + 0.13, 0.3) * (1 - prog(t, X - 1.0, 0.2))} size={58}>PASSOU <G>DO TERRENO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a padaria de um ano ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_padaria - 1.35, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const forn = c.a_forno - 0.7, tem = c.a_tempo - 1.6, cin = c.a_cinco - 1.6, hor = c.a_hora - 0.95, inv = c.d_investe - 0.7, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, forn), q2 = w(forn, tem), q3 = w(tem, cin), q4 = w(cin, hor), q5 = w(hor, inv), q6 = prog(t, inv, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const mx = (i: number) => 120 + i * 70;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_padaria, s: 1.0, e: ease.inOut }, { t: c.v_um, s: 1.02, e: ease.inOut }, { t: c.a_forno, s: 1.0, e: ease.inOut }, { t: c.a_vitrine, s: 1.02, e: ease.inOut }, { t: c.a_tempo, s: 1.0, e: ease.inOut }, { t: c.a_tres, s: 1.02, e: ease.inOut }, { t: c.a_serve, s: 1.0, e: ease.inOut }, { t: c.a_cinco, s: 1.02, e: ease.inOut }, { t: c.a_renovacao, s: 1.0, e: ease.inOut }, { t: c.a_hora, s: 1.02, e: ease.inOut }, { t: c.a_seis, s: 1.0, e: ease.inOut }, { t: c.a_anote, s: 1.02, e: ease.inOut }, { t: c.d_investe, s: 1.0, e: ease.inOut }, { t: c.d_tempo, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><path d="M90 520 H990" {...LJ} stroke={C.text} strokeWidth={13} /><Pdr x={440} y={514} s={1.15} on={li(c.v_padaria)} /><Gt x={830} y={514} s={1.7} cor={A.hex} /><g opacity={li(c.v_um)}><Cta a={330} b={550} y={610} cor={C.warn} /><Tt x={440} y={740} s={84} cor={C.warn}>1 ano</Tt></g></g> : null}
          {q2 > 0.01 ? <g opacity={q2}>{([["forno", 240, c.a_forno], ["piso", 540, (c.a_forno + c.a_vitrine) / 2], ["vitrine", 840, c.a_vitrine]] as [string, number, number][]).map(([x, px, k], i) => { const q = li(k); return <g key={x} opacity={0.35 + 0.65 * q}><rect x={px - 135} y={150} width={270} height={350} rx={22} {...LJ} stroke={q > 0.5 ? A.hex : C.text} strokeWidth={12} fill={ESC} /><Obr i={i} x={px} y={290} s={1.05} cor={q > 0.5 ? A.hex : C.text} /><Tt x={px} y={458} s={58} cor={C.text}>{x}</Tt></g>; })}<g opacity={li(c.a_vitrine + 0.6)}><path d="M240 540 V580 H840 V540 M540 580 V620" {...LJ} stroke={A.hex} strokeWidth={11} /><Tt x={540} y={712} s={72} cor={A.hex}>dinheiro na obra</Tt></g></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Tt x={375} y={170} s={56} cor={C.text}>a obra se paga em</Tt><rect x={130} y={210} width={820} height={120} rx={18} {...LJ} stroke={C.muted} strokeWidth={9} />{[0, 1, 2].map((i) => { const q = prog(t, c.a_tres - 0.5 + i * 0.2, 0.2); return <g key={i} opacity={q}><rect x={142 + i * 268} y={222} width={256} height={96} rx={12} fill={A.hex} /><Tt x={270 + i * 268} y={292} s={60} cor={DS.cor.acento.ink}>{`ano ${i + 1}`}</Tt></g>; })}<g opacity={0.35 + 0.65 * li(c.a_serve - 0.6)}><Tt x={345} y={470} s={56} cor={C.text}>o contrato dele</Tt><rect x={130} y={510} width={820} height={120} rx={18} {...LJ} stroke={C.muted} strokeWidth={9} strokeDasharray="22 18" /><rect x={142} y={522} width={256} height={96} rx={12} fill={C.warn} /><Tt x={270} y={592} s={60} cor={DS.cor.fundo.preto}>ano 1</Tt></g><Tt x={676} y={592} s={62} cor={C.warn} o={li(c.a_serve)}>não serve</Tt><Tt x={540} y={740} s={56} cor={C.text} o={li(c.a_tempo) * (1 - li(c.a_serve))}>em quanto tempo?</Tt></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><path d="M150 130 H390 L450 190 V560 H150 Z" {...LJ} stroke={li(c.a_cinco) > 0.5 ? A.hex : C.text} strokeWidth={13} fill={ESC} /><Tt x={300} y={250} s={54} cor={C.text}>contrato</Tt><path d="M200 300 H400 M200 340 H330" {...LJ} stroke={C.muted} strokeWidth={9} /><Tt x={300} y={480} s={76} cor={A.hex} o={0.3 + 0.7 * li(c.a_cinco)}>5 anos</Tt><g opacity={0.25 + 0.75 * li(c.a_renovacao)}><path d="M480 350 H590 M556 314 L592 350 L556 386" {...LJ} stroke={A.hex} strokeWidth={14} /><path d="M620 250 L780 160 L940 250 Z M660 270 V440 M740 270 V440 M820 270 V440 M900 270 V440 M620 460 H940 V540 H620 Z" {...LJ} stroke={li(c.a_renovacao) > 0.5 ? A.hex : C.text} strokeWidth={12} fill={ESC} /></g><Tt x={540} y={660} s={62} cor={A.hex} o={li(c.a_renovacao)}>pode pedir a renovação</Tt><Tt x={540} y={744} s={48} cor={C.text} o={li(c.a_renovacao + 1.4)}>e cumprir as outras regras</Tt></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><Tt x={540} y={130} s={56} cor={C.text}>o último ano do contrato</Tt>{Array.from({ length: 12 }, (_, i) => { const jan = i < 6, q = jan ? prog(t, c.a_hora + 0.1 + i * 0.12, 0.15) : prog(t, c.a_seis + 0.1 + (i - 6) * 0.05, 0.15); return <g key={i} opacity={0.4 + 0.6 * q}><rect x={mx(i)} y={220} width={62} height={170} rx={10} {...LJ} stroke={jan ? A.hex : C.warn} strokeWidth={9} fill={q > 0.5 ? (jan ? A.hex : "none") : ESC} /><Tt x={mx(i) + 31} y={322} s={42} cor={q > 0.5 && jan ? DS.cor.acento.ink : C.text}>{String(12 - i)}</Tt></g>; })}<Tt x={540} y={440} s={38} cor={C.muted}>meses que faltam</Tt><g opacity={li(c.a_hora + 0.7)}><path d="M120 470 V500 H532 V470" {...LJ} stroke={A.hex} strokeWidth={11} /><Tt x={326} y={580} s={62} cor={A.hex}>peça aqui</Tt></g><g opacity={li(c.a_seis + 0.3)}><path d="M540 470 V500 H952 V470" {...LJ} stroke={C.warn} strokeWidth={11} /><Tt x={746} y={580} s={62} cor={C.warn}>tarde</Tt></g><g opacity={li(c.a_anote)}><rect x={250} y={650} width={580} height={116} rx={24} {...LJ} stroke={A.hex} strokeWidth={13} fill={ESC} /><path d="M300 708 L328 736 L380 676" {...LJ} stroke={A.hex} strokeWidth={17} /><Tt x={600} y={730} s={60} cor={C.text}>anote a data</Tt></g></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><path d="M90 540 H990" {...LJ} stroke={C.text} strokeWidth={13} /><Pdr x={540} y={534} s={1.25} on={1} /><Cta a={540 - 60 - 390 * prog(t, c.d_tempo - 0.7, 0.8, ease.out)} b={540 + 60 + 390 * prog(t, c.d_tempo - 0.7, 0.8, ease.out)} y={630} /><Tt x={540} y={752} s={76} cor={A.hex} o={li(c.d_tempo)}>tempo no lugar</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, forn - 0.12, 0.2))} size={58}>UMA PADARIA, <G>UM ANO</G></TituloFolha>
      <TituloFolha p={prog(t, forn + 0.13, 0.3) * (1 - prog(t, tem - 0.12, 0.2))} size={58}>ELE VAI <G>INVESTIR</G></TituloFolha>
      <TituloFolha p={prog(t, tem + 0.13, 0.3) * (1 - prog(t, cin - 0.12, 0.2))} size={58}>FAÇA <G>A CONTA</G></TituloFolha>
      <TituloFolha p={prog(t, cin + 0.13, 0.3) * (1 - prog(t, hor - 0.12, 0.2))} size={58}>CINCO <G>ANOS</G></TituloFolha>
      <TituloFolha p={prog(t, hor + 0.13, 0.3) * (1 - prog(t, inv - 0.12, 0.2))} size={58}>TEM <G>HORA CERTA</G></TituloFolha>
      <TituloFolha p={prog(t, inv + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>QUEM INVESTE <G>FICA</G></TituloFolha>
    </div>
  );
};
