import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0116-15 — "O furinho da janela do avião" (grade 16/01/2027 · 15h · FORA DA BOLHA · Planta técnica v2).
 * Folha 1: a janela com o furo cotado. Folha 2: o corte em camadas, o ar e a umidade. Folha 3: o passageiro e o "defeito?".
 * Folha 4: o ponto sem legenda (mergulho). Folha 5: viga, degrau e tampa, com a pergunta e a legenda. Folha 6: antes × depois.
 * Fontes: Time/Travel + Leisure e Mental Floss. Planta e explicações do imóvel ilustrativas.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 34, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.03em" opacity={fade(p)}>{texto}</text>
);
/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;
const Ok: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${p})`}><circle r={30} fill={A.hex} /><path d="M-13 1 l9 10 l18 -22" fill="none" stroke="#01290B" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
/** Janela de avião (origem no centro, 440 × 600). */
export const Janela: React.FC<{ furo: number; alerta?: boolean; t: number }> = ({ furo, alerta = false, t }) => { const cor = alerta ? C.warn : A.hex; return <g strokeLinejoin="round"><rect x={-220} y={-300} width={440} height={600} rx={190} fill={ESC} stroke={C.text} strokeWidth={12} /><clipPath id={`jan${alerta ? 1 : 0}`}><rect x={-168} y={-248} width={336} height={496} rx={146} /></clipPath><rect x={-168} y={-248} width={336} height={496} rx={146} fill="#1C2A40" stroke={C.text} strokeWidth={8} /><g clipPath={`url(#jan${alerta ? 1 : 0})`} fill="none" stroke={C.muted} strokeWidth={8} strokeLinecap="round">{[[-60, -110, 0], [70, -20, 1.4], [-90, 40, 2.6]].map(([x, y, f], i) => <path key={i} transform={`translate(${x + 34 * Math.sin(t * 0.5 + f)} ${y})`} d="M-70 24 H70 M-46 24 q0 -34 32 -30 q18 -30 46 -6 q30 -4 28 36" />)}<path d="M-170 190 L170 96 L170 150 L-60 230 Z" fill={ESC} stroke={C.text} strokeWidth={8} /></g><circle cy={196} r={11 + 9 * furo} fill={furo > 0.5 ? cor : C.text} />{furo > 0.01 ? <circle cy={196} r={44 + 5 * Math.sin(t * 5)} fill="none" stroke={cor} strokeWidth={9} opacity={furo} /> : null}</g>; };
const CARD = { x: 380, y: 250, w: 320, h: 260 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

/* ------------------------------------------------ 1 · a janela ------------------------------------------------ */
export const Furo: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.t_camadas - 1.15;
  if (t > fim + 0.4) return null;
  const f = prog(t, c.h_furinho - 0.2, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.02 }, { t: c.h_furinho, s: 1.08, y: -20, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform="translate(540 390)"><Janela t={t} furo={f} /></g>
          <Tr d="M600 586 H770 V640" p={f} w={8} cor={A.hex} /><Rot x={790} y={706} texto="PARA QUÊ?" p={f} cor={A.hex} size={56} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, fim, 0.2))} size={58}>TEM UM <G>FURINHO</G> AQUI</TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o corte ------------------------------------------------ */
export const Corte: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.t_camadas - 0.95, fim = c.p_sabe - 1.0;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const cam = prog(t, c.t_camadas - 0.4, 0.5), ar = prog(t, c.t_pressao - 0.75, 0.4), forca = prog(t, c.t_pressao - 0.1, 0.4), agua = prog(t, c.t_embacar - 0.7, 0.3), sai = prog(t, c.t_embacar, 0.9), ok = prog(t, c.t_proposito - 0.3, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.t_pressao, s: 1.04, e: ease.inOut }, { t: c.t_proposito, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {/* externa, do meio (com o furo) e interna */}
          <rect x={300} y={150} width={46} height={470} rx={12} fill={forca > 0.5 ? aa(0.25) : ESC} stroke={forca > 0.5 ? A.hex : C.text} strokeWidth={9} />
          <g opacity={cam}><rect x={500} y={150} width={46} height={330} rx={12} fill={ESC} stroke={C.text} strokeWidth={9} /><rect x={500} y={530} width={46} height={90} rx={12} fill={ESC} stroke={C.text} strokeWidth={9} /></g>
          <g opacity={cam}><rect x={700} y={150} width={34} height={470} rx={12} fill={ESC} stroke={C.muted} strokeWidth={8} /></g>
          <Rot x={175} y={130} texto="FORA" p={cam} cor={C.text} size={44} /><Rot x={880} y={130} texto="CABINE" p={cam} cor={C.text} size={44} />
          <circle cx={523} cy={505} r={44} fill="none" stroke={A.hex} strokeWidth={8} opacity={ar} />
          {/* o ar atravessa o furo e a camada de fora segura a pressão */}
          <Tr d="M680 505 H380" p={ar} w={12} cor={A.hex} /><Tr d="M414 478 L380 505 L414 532" p={ar} w={12} cor={A.hex} />
          {[230, 330, 430].map((y) => <g key={y} opacity={forca * (1 - agua)}><path d={`M${466 + 8 * Math.sin(t * 6)} ${y} H384 M410 ${y - 22} L384 ${y} L410 ${y + 22}`} fill="none" stroke={A.hex} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" /></g>)}
          {/* a umidade */}
          {[[410, 220], [450, 290], [400, 360], [446, 430]].map(([x, y], i) => <path key={i} opacity={agua * (1 - sai)} transform={`translate(${x + (523 - x) * sai} ${y + (505 - y) * sai}) scale(${1 - 0.5 * sai})`} d="M0 -24 Q20 6 0 18 Q-20 6 0 -24 Z" fill="none" stroke={C.text} strokeWidth={8} strokeLinejoin="round" />)}
          <Rot x={540} y={750} texto={t > c.t_proposito - 0.35 ? "FEITO DE PROPÓSITO" : t > c.t_embacar - 0.75 ? "AJUDA A NÃO EMBAÇAR" : t > c.t_pressao - 0.6 ? "EQUILIBRA A PRESSÃO" : "JANELA EM CAMADAS"} p={cam} cor={t > c.t_pressao - 0.6 ? A.hex : C.text} size={54} /><Ok x={880} y={505} p={1.5 * ok} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>A JANELA <G>POR DENTRO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 3 · quem não sabe ------------------------------------------------ */
export const Medo: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.p_sabe - 0.8, fim = c.v_explicacao - 1.25;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const f = prog(t, c.p_furo - 0.25, 0.3), d = prog(t, c.p_defeito - 0.25, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.p_furo, s: 1.05, e: ease.inOut }, { t: c.p_defeito, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform="translate(340 380) scale(0.92)"><Janela t={t} furo={f} alerta /></g>
          {/* passageiro de perfil */}
          <g fill={ESC} stroke={C.text} strokeWidth={10} strokeLinejoin="round"><path d="M640 700 Q650 540 790 530 Q930 540 950 700 Z" /><circle cx={790} cy={430} r={92} /><path d="M702 414 L684 440 L703 448" /></g><circle cx={742} cy={418} r={10} fill={C.text} />
          <Tr d="M720 424 L380 556" p={f} w={8} cor={C.warn} />
          <Rot x={735} y={270} texto="DEFEITO?" p={d} cor={C.warn} size={68} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>QUEM NÃO SABE, <G>TEME</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 4 · sem legenda ------------------------------------------------ */
export const SemLegenda: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_explicacao - 1.05;
  const mg = prog(t, c.a_furinho - 1.35, 0.7, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), v = prog(t, c.v_vira - 0.05, 0.25), q = prog(t, ini + 0.3, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_vira, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={v > 0.5 ? C.warn : C.text} strokeWidth={10} />
          <g opacity={m.outros}><circle cx={540} cy={380} r={62} fill="none" stroke={v > 0.5 ? C.warn : C.text} strokeWidth={11} strokeDasharray={v > 0.5 ? undefined : "18 14"} />{v > 0.5 ? <path d="M508 348 L572 412 M572 348 L508 412" stroke={C.warn} strokeWidth={17} strokeLinecap="round" /> : <Tt x={540} y={412} s={90} o={q}>?</Tt>}
            <path d="M540 520 V604" stroke={v > 0.5 ? C.warn : C.muted} strokeWidth={9} /><rect x={270} y={608} width={540} height={120} rx={18} fill={ESC} stroke={v > 0.5 ? C.warn : C.muted} strokeWidth={9} strokeDasharray={v > 0.5 ? undefined : "20 16"} /><Rot x={540} y={688} texto={v > 0.5 ? "DEFEITO" : "SEM LEGENDA"} p={q} cor={v > 0.5 ? C.warn : C.text} size={v > 0.5 ? 66 : 54} /></g></g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_furinho - 1.35, 0.2))} size={58}>DETALHE <G>SEM EXPLICAÇÃO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 5 · os furinhos do imóvel ------------------------------------------------ */
export const Imovel: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_furinho - 0.95, fim = c.d_antes - 1.0;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const perg = prog(t, c.a_pergunte - 0.1, 0.3), exp = (i: number) => prog(t, c.a_explique + 0.05 + i * 0.35, 0.25);
  const D: [number, number, string, string, number][] = [[300, 700, "VIGA", "SUSTENTA", prog(t, c.a_viga - 0.2, 0.25)], [790, 330, "DEGRAU", "TUBULAÇÃO", prog(t, c.a_degrau - 0.2, 0.25)], [790, 700, "TAMPA NO TETO", "ACESSO", prog(t, c.a_tampa - 0.2, 0.25)]];
  const cor = (i: number, p: number) => exp(i) > 0.5 ? A.hex : p > 0.5 ? C.warn : C.muted;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_tampa, s: 1.03, e: ease.inOut }, { t: c.a_pergunte, s: 1.0, e: ease.inOut }, { t: c.a_estranhe, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <path d="M80 100 H1000 V780 H80 Z M580 100 V780 M580 440 H1000" fill="none" stroke={C.text} strokeWidth={11} strokeLinejoin="round" />
          <Rot x={330} y={180} texto="SALA" p={1} cor={C.text} size={48} /><Rot x={790} y={170} texto="BANHEIRO" p={1} cor={C.text} size={44} /><Rot x={790} y={510} texto="COZINHA" p={1} cor={C.text} size={44} />
          <path d="M110 420 H550 M110 470 H550" stroke={cor(0, D[0][4])} strokeWidth={9} strokeDasharray="26 16" /><rect x={110} y={420} width={440} height={50} fill={exp(0) > 0.5 ? aa(0.3) : "none"} />
          <path d="M620 214 H960 M620 246 H960" stroke={cor(1, D[1][4])} strokeWidth={9} /><rect x={620} y={214} width={340} height={32} fill={exp(1) > 0.5 ? aa(0.3) : "none"} />
          <rect x={735} y={540} width={110} height={84} rx={8} fill={exp(2) > 0.5 ? aa(0.3) : "none"} stroke={cor(2, D[2][4])} strokeWidth={9} strokeDasharray="20 12" />
          {D.map(([x, y, k, e, p], i) => <g key={k}><Rot x={x + (i ? 0 : 30)} y={i ? y : 390} texto={k} p={p} cor={cor(i, p)} size={i === 2 ? 42 : 52} /><Rot x={i ? x : 330} y={i ? y + 56 : 560} texto={exp(i) > 0.5 ? e : "PARA QUE SERVE?"} p={perg} cor={exp(i) > 0.5 ? A.hex : C.text} size={i ? 36 : 40} /></g>)}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_pergunte - 0.35, 0.2))} size={58}>O SEU IMÓVEL <G>TAMBÉM TEM</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_pergunte - 0.1, 0.3) * (1 - prog(t, c.a_explique - 0.3, 0.2))} size={58}>PERGUNTE <G>AO PROPRIETÁRIO</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_explique - 0.05, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>EXPLIQUE <G>NA VISITA</G></TituloFolha>
      <SeloPlanta texto="PLANTA ILUSTRATIVA" p={prog(t, ini + 0.4, 0.4) * (1 - prog(t, fim, 0.2))} />
    </div>
  );
};

/* ------------------------------------------------ 6 · antes × depois ------------------------------------------------ */
export const AntesDepois: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.d_antes - 0.8;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const L: [string, string, number, number, string][] = [["EXPLICADO ANTES", "PROJETO", prog(t, ini + 0.1, 0.3), prog(t, c.d_projeto - 0.2, 0.25), A.hex], ["EXPLICADO DEPOIS", "DESCULPA", prog(t, c.d_depois - 0.7, 0.3), prog(t, c.d_desculpa - 0.2, 0.25), C.warn]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - prog(t, c.cta_quer - 0.2, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.d_projeto, s: 1.03, e: ease.inOut }, { t: c.d_desculpa, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>{L.map(([a, k, p, q, cor], i) => <g key={k} transform={`translate(540 ${260 + i * 350})`} opacity={p}><rect x={-430} y={-140} width={860} height={280} rx={24} fill={q > 0.5 && i === 0 ? aa(0.2) : ESC} stroke={q > 0.5 ? cor : C.muted} strokeWidth={11} /><Rot x={0} y={-56} texto={a} p={1} cor={C.text} size={50} /><Tt x={0} y={82} s={128} cor={cor} o={q}>{k}</Tt></g>)}</Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3)} size={58}>A MESMA <G>VIGA</G></TituloFolha>
    </div>
  );
};
