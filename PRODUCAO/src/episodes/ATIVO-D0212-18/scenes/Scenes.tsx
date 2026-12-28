import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0212-18 — "Os pombos de 1850" (grade 12/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: pombo contra trem, o fio que faltava entre Aachen e Bruxelas, os pombos no buraco e onde a mensagem parava.
 * Folha 2 (mergulho): a linha da sua venda, os dois trechos sem fio e o pombo com pessoa, horário e mensagem. Mapa ilustrativo.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Pombo em voo (~170 de largura, centro em 0); `f` fase da asa; `carta` na pata; `pousado`. */
export const Pombo: React.FC<{ x: number; y: number; s?: number; f?: number; cor?: string; carta?: boolean; pousado?: boolean; r?: number }> = ({ x, y, s = 1, f = 0, cor = A.hex, carta = true, pousado = false, r = 1 }) => { const u = pousado ? 0 : Math.sin(f); return <g transform={`translate(${x} ${y}) scale(${s * r} ${s})`} {...LJ} stroke={cor} strokeWidth={10}><path d="M-92 18 L-48 -2 Q-10 -30 34 -22 Q46 -46 68 -40 Q84 -34 82 -18 L98 -10 L80 -6 Q70 34 18 36 Q-20 38 -48 14 Z" fill={ESC} /><circle cx={66} cy={-22} r={4} fill={cor} />{pousado ? <path d="M-34 6 Q4 -6 34 14 M8 36 V56 M22 34 V56" /> : <path d={`M-22 -8 Q${-30} ${-70 * u - 14} ${-66} ${-86 * u - 6} Q${-6} ${-78 * u - 4} 30 -8`} fill={ESC} />}{carta ? <g><path d="M4 38 V54" /><rect x={-16} y={54} width={40} height={26} rx={4} fill={cor} strokeWidth={5} /></g> : null}</g>; };
/** Trem a vapor simples (~300 de largura, base em 0). */
const Tr: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => <g transform={`translate(${x} ${y})`} {...LJ} stroke={C.text} strokeWidth={10}><path d="M-150 -24 V-104 H-50 V-24 Z M-34 -24 V-134 H34 V-86 H116 Q140 -86 140 -56 V-24 Z M78 -86 V-128 H104 V-86" fill={ESC} /><path d="M-18 -114 H18 V-90 H-18 Z" strokeWidth={7} />{[-124, -74, -8, 48, 104].map((k) => <circle key={k} cx={k} cy={-14} r={16} fill={ESC} />)}{[0, 1, 2].map((i) => { const q = (t * 0.8 + i / 3) % 1; return <circle key={i} cx={88 - 90 * q} cy={-146 - 40 * q} r={10 + 16 * q} opacity={0.7 * (1 - q)} strokeWidth={7} />; })}</g>;
const CID: [string, number, number, number, number][] = [["Berlim", 890, 330, 0, -36], ["Aachen", 640, 440, 120, 66], ["Bruxelas", 440, 480, -130, -34], ["Paris", 190, 650, 0, 74]];
/** Mapa com quatro cidades: `fio` 0–1 completa o trecho que falta. */
export const Mapa: React.FC<{ p: number; q?: number; fio?: number; rot?: boolean }> = ({ p, q = p, fio = 0, rot = true }) => <g {...LJ}><path d="M890 330 Q770 350 640 440" stroke={C.text} strokeWidth={11} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} /><path d="M190 650 Q300 520 440 480" stroke={C.text} strokeWidth={11} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - q} /><path d="M640 440 L440 480" stroke={fio > 0.5 ? A.hex : C.warn} strokeWidth={fio > 0.5 ? 12 : 8} strokeDasharray={fio > 0.5 ? undefined : "14 20"} />{CID.map(([n, x, y, dx, dy], i) => <g key={n} opacity={i < 2 ? Math.min(1, p * 3) : Math.min(1, q * 3)}><circle cx={x} cy={y} r={18} fill={i === 1 || i === 2 ? A.hex : C.text} stroke={ESC} strokeWidth={7} />{rot ? <Tt x={x + dx} y={y + dy} s={50} cor={C.text}>{n}</Tt> : null}</g>)}</g>;

/* ------------------------------------------------ 1 · o trecho sem fio ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_venda - 0.9, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.a_venda - 1.2, 0.22);
  const pa = c.t_berlim - 1.35, s1 = 1 - prog(t, pa - 0.12, 0.25), s2 = prog(t, pa - 0.12, 0.25), voa = t > c.p_reuter - 0.3, vi = c.v_telegrafo - 1.0, aqui = prog(t, c.v_parava - 0.45, 0.25);
  const corr = prog(t, -0.3, c.h_trem + 0.9, ease.linear);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_pombo, s: 1.0, e: ease.inOut }, { t: c.h_trem, s: 1.02, e: ease.inOut }, { t: c.t_berlim, s: 1.0, e: ease.inOut }, { t: c.t_paris, s: 1.02, e: ease.inOut }, { t: c.t_faltava, s: 1.0, e: ease.inOut }, { t: c.p_reuter, s: 1.02, e: ease.inOut }, { t: c.p_cobriu, s: 1.0, e: ease.inOut }, { t: c.p_horas, s: 1.02, e: ease.inOut }, { t: c.v_telegrafo, s: 1.0, e: ease.inOut }, { t: c.v_parava, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {s1 > 0.01 ? <g opacity={s1}><path d="M90 420 H990" {...LJ} stroke={aa(0.6)} strokeWidth={6} strokeDasharray="4 22" /><Pombo x={210 + 640 * corr} y={360 + 10 * Math.sin(t * 5)} s={1.5} f={t * 16} /><path d="M90 690 H990 M90 714 H990" {...LJ} stroke={C.muted} strokeWidth={7} />{Array.from({ length: 16 }, (_, i) => <path key={i} d={`M${110 + i * 58} 684 V720`} {...LJ} stroke={C.muted} strokeWidth={6} />)}<Tr x={250 + 330 * corr} y={690} t={t} /></g> : null}
            {s2 > 0.01 ? <g opacity={s2}><Mapa p={prog(t, c.t_berlim - 0.6, 0.6)} q={prog(t, c.t_paris - 0.55, 0.6)} />
              {t > c.t_faltava - 0.5 && !voa ? <Tt x={540} y={590} s={56} cor={C.warn}>sem fio</Tt> : null}
              {voa ? <g>{Array.from({ length: 4 }, (_, i) => { const q = (t * 0.32 + i / 4) % 1; return i < 1 + 3 * prog(t, c.p_reuter - 0.3, c.p_cobriu - c.p_reuter + 0.2) ? <Pombo key={i} x={640 - 200 * q} y={410 + 40 * q - 150 * Math.sin(q * Math.PI)} s={0.62} f={t * 18 + i} r={-1} carta={i % 2 === 0} /> : null; })}<Tt x={760} y={600} s={52} cor={A.hex} o={prog(t, c.p_horas - 1.0, 0.2) * (1 - prog(t, vi, 0.2))}>horas na frente</Tt><Tt x={760} y={654} s={52} cor={A.hex} o={prog(t, c.p_horas - 1.0, 0.2) * (1 - prog(t, vi, 0.2))}>do trem</Tt></g> : null}
              {aqui > 0.01 ? <g opacity={aqui}><circle cx={540} cy={452} r={150 + 8 * Math.sin(t * 5)} {...LJ} stroke={A.hex} strokeWidth={13} /><Tt x={780} y={640} s={56} cor={A.hex}>parava aqui</Tt></g> : null}</g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={540} y={688} s={56} cor={C.text}>sua venda</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, pa - 0.12, 0.2))} size={58}>POMBO <G>CONTRA TREM</G></TituloFolha>
      <TituloFolha p={prog(t, pa + 0.13, 0.3) * (1 - prog(t, c.p_reuter - 0.95, 0.2))} size={58}>FALTAVA <G>UM PEDAÇO</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_reuter - 0.7, 0.3) * (1 - prog(t, vi, 0.2))} size={58}>PAUL REUTER, <G>1850</G></TituloFolha>
      <TituloFolha p={prog(t, vi + 0.25, 0.3) * (1 - prog(t, c.a_venda - 1.15, 0.2))} size={58}>ONDE A MENSAGEM <G>PARAVA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a linha da venda ------------------------------------------------ */
const NOS: [string, number][] = [["cliente", 180], ["você", 420], ["dono", 660], ["banco", 900]];
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_venda - 0.55, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const k = (a: number) => prog(t, a - 0.25, 0.25, ease.out), g1 = k(c.a_dono), g2 = k(c.a_avisou - 0.5), des = c.d_fio - 0.6, fio = prog(t, c.d_fio - 0.25, 0.35), pousa = prog(t, c.a_pombo - 0.55, 0.45, ease.inOut), lis = prog(t, c.a_pessoa - 0.45, 0.2) * (1 - prog(t, des, 0.25)), quem = prog(t, c.a_parou - 0.4, 0.2) * (1 - prog(t, c.a_pombo - 0.5, 0.2));
  const msg = t < c.a_sim - 0.6 ? 0 : 1, y = 330;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_venda, s: 1.0, e: ease.inOut }, { t: c.a_sim, s: 1.02, e: ease.inOut }, { t: c.a_dono, s: 1.0, e: ease.inOut }, { t: c.a_banco, s: 1.02, e: ease.inOut }, { t: c.a_avisou, s: 1.0, e: ease.inOut }, { t: c.a_travou, s: 1.02, e: ease.inOut }, { t: c.a_parou, s: 1.0, e: ease.inOut }, { t: c.a_pombo, s: 1.02, e: ease.inOut }, { t: c.a_pessoa, s: 1.0, e: ease.inOut }, { t: c.a_horario, s: 1.02, e: ease.inOut }, { t: c.a_mensagem, s: 1.0, e: ease.inOut }, { t: c.d_fio, s: 1.02, e: ease.inOut }, { t: c.d_resolveu, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g {...LJ}>{[0, 1, 2].map((i) => { const x1 = NOS[i][1] + 52, x2 = NOS[i + 1][1] - 52, gp = i === 1 ? g1 : i === 2 ? g2 : 0, cor = fio > 0.5 ? A.hex : gp > 0.5 ? C.warn : C.text; return <path key={i} d={`M${x1} ${y} H${x2}`} stroke={cor} strokeWidth={gp > 0.5 && fio < 0.5 ? 9 : 12} strokeDasharray={gp > 0.5 && fio < 0.5 ? "14 20" : undefined} />; })}
            {NOS.map(([n, x], i) => { const a = i === 0 ? msg : i === 1 ? msg : fio; return <g key={n}><circle cx={x} cy={y} r={50} stroke={a > 0.5 ? A.hex : i === 3 && t > c.a_banco - 0.3 ? C.warn : C.text} strokeWidth={11} fill={a > 0.5 ? DS.cor.acento.deep : ESC} />{i === 0 ? <path d={`M${x - 20} ${y + 2} l14 15 l28 -32`} stroke={msg ? A.hex : C.text} strokeWidth={11} /> : i === 1 ? <g stroke={C.text} strokeWidth={9}><circle cx={x} cy={y - 14} r={11} /><path d={`M${x - 20} ${y + 24} Q${x} ${y - 6} ${x + 20} ${y + 24}`} /></g> : i === 2 ? <path d={`M${x - 24} ${y} L${x} ${y - 22} L${x + 24} ${y} M${x - 16} ${y - 6} V${y + 20} H${x + 16} V${y - 6}`} stroke={C.text} strokeWidth={9} /> : <path d={`M${x - 24} ${y - 10} L${x} ${y - 26} L${x + 24} ${y - 10} Z M${x - 16} ${y - 4} V${y + 16} M${x} ${y - 4} V${y + 16} M${x + 16} ${y - 4} V${y + 16} M${x - 24} ${y + 22} H${x + 24}`} stroke={C.text} strokeWidth={7} />}<Tt x={x} y={y + 112} s={48} cor={C.text}>{n}</Tt></g>; })}</g>
          <g opacity={g1 * (1 - g2)}><Tt x={540} y={600} s={58} cor={C.warn}>só soube no dia seguinte</Tt></g>
          <g opacity={g2 * (1 - prog(t, c.a_travou - 0.4, 0.2))}><Tt x={540} y={600} s={58} cor={C.warn}>ninguém avisou do papel</Tt></g>
          <g opacity={quem}><Tt x={540} y={600} s={64} cor={A.hex}>onde a notícia parou?</Tt><circle cx={540} cy={y} r={92 + 6 * Math.sin(t * 6)} {...LJ} stroke={A.hex} strokeWidth={12} /></g>
          {t > c.a_pombo - 0.6 ? <Pombo x={540 - 300 * (1 - pousa)} y={y - 40 - 40 * (1 - pousa)} s={0.7} f={t * 18} pousado={pousa > 0.98} carta={pousa < 0.98} /> : null}
          <g opacity={lis}>{([["uma pessoa", c.a_pessoa], ["um horário", c.a_horario], ["uma mensagem", c.a_mensagem]] as [string, number][]).map(([x, q], i) => <g key={x} opacity={0.25 + 0.75 * k(q)}><rect x={270} y={500 + i * 92} width={540} height={78} rx={18} {...LJ} stroke={k(q) > 0.5 ? A.hex : C.muted} strokeWidth={9} fill={ESC} /><Tt x={540} y={556 + i * 92} s={52}>{x}</Tt></g>)}</g>
          <g opacity={prog(t, des + 0.1, 0.25)}><Tt x={540} y={600} s={62} cor={C.text}>o fio chega</Tt><Tt x={540} y={690} s={62} cor={A.hex} o={k(c.d_resolveu - 0.4)}>até lá, o pombo</Tt></g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_travou - 0.6, 0.2))} size={58}>SUA VENDA <G>SEM FIO</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_travou - 0.35, 0.3) * (1 - prog(t, c.a_pombo - 0.55, 0.2))} size={58}>A ÚLTIMA <G>QUE TRAVOU</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_pombo - 0.3, 0.3) * (1 - prog(t, des - 0.1, 0.2))} size={58}>PONHA <G>UM POMBO ALI</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.15, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>O POMBO <G>RESOLVEU</G></TituloFolha>
    </div>
  );
};
