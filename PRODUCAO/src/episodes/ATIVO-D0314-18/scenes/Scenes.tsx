import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0314-18 — "A cidade que arrancou as placas" (grade 14/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: rua coberta de placas que caem, outdoor e letreiro que encolhe, fachada antiga com detalhe e rachadura, anúncio cheio de selos.
 * Folha 2 (mergulho): a foto principal sendo limpa selo por selo, sala escura com cortina que abre, miniatura no celular, casa sem placa.
 * Placas em branco e desenhos simplificados.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Prédio antigo em elevação (w × h, base em 0) com frontão: `det` 0–1 acende os detalhes; `ra` 0–1 rachadura. */
export const Prn: React.FC<{ x: number; y: number; w: number; h: number; f?: number; c?: number; det?: number; ra?: number; fr?: boolean }> = ({ x, y, w, h, f = 3, c = 3, det = 0, ra = 0, fr = true }) => { const m = w / 2, a = h / (f + 0.4), d = w / c, k = det > 0.5 ? A.hex : C.text; return <g transform={`translate(${x} ${y})`} {...LJ} stroke={C.text} strokeWidth={12}><rect x={-m} y={-h} width={w} height={h} fill={ESC} /><g stroke={k}>{fr ? <path d={`M${-m - 14} ${-h} H${m + 14} M${-m} ${-h} Q0 ${-h - 80} ${m} ${-h}`} fill={ESC} /> : <path d={`M${-m - 14} ${-h} H${m + 14}`} />}{Array.from({ length: f * c }, (_, i) => { const cx = -m + d * ((i % c) + 0.5), cy = -a * (Math.floor(i / c) + 0.72); return <path key={i} d={`M${cx - d * 0.24} ${cy + a * 0.3} V${cy - a * 0.12} Q${cx} ${cy - a * 0.38} ${cx + d * 0.24} ${cy - a * 0.12} V${cy + a * 0.3} Z`} strokeWidth={8} />; })}</g>{ra > 0.02 ? <path d={`M${m - 30} ${-h + 20} l-46 70 l34 40 l-60 80 l30 46 l-50 70`} stroke={C.warn} strokeWidth={15} pathLength={1} strokeDasharray={`${ra} 1`} /> : null}</g>; };
/** Placa em branco (centro em 0): `q` 0–1 cai girando. */
export const Plc: React.FC<{ x: number; y: number; w: number; h: number; q: number; r?: number }> = ({ x, y, w, h, q, r = 14 }) => q >= 1 ? null : <g transform={`translate(${x} ${y + 420 * q * q}) rotate(${r * q})`} opacity={1 - q * q} {...LJ} stroke={C.warn} strokeWidth={13}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={ESC} /><path d={`M${-w * 0.32} ${-h * 0.14} H${w * 0.32} M${-w * 0.32} ${h * 0.16} H${w * 0.1}`} strokeWidth={15} opacity={0.75} /></g>;
/** Casa da foto (560 × 330, base em 0): `on` 0–1 acende. */
export const Csf: React.FC<{ x: number; y: number; s?: number; on?: number }> = ({ x, y, s = 1, on = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={on > 0.5 ? A.hex : C.text} strokeWidth={13 / Math.sqrt(s)}><path d="M-280 0 H280" /><path d="M-190 0 V-190 L-40 -310 L110 -190 V0" fill={ESC} /><path d="M-220 -168 L-40 -312 L140 -168" /><rect x={-150} y={-150} width={90} height={80} /><path d="M-150 -110 H-60 M-105 -150 V-70" strokeWidth={8} /><path d="M-20 0 V-120 H54 V0" /><circle cx={214} cy={-150} r={62} fill={ESC} /><path d="M214 -88 V0" /></g>;
/** Foto do anúncio (780 × 520, centro em 0): faixa, telefone, seta e logotipo; `lg` 0 grande → 1 pequeno no canto. */
export const Fot: React.FC<{ x: number; y: number; s?: number; fx: number; te: number; se: number; lo: number; lg?: number; on?: number }> = ({ x, y, s = 1, fx, te, se, lo, lg = 0, on = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-390} y={-260} width={780} height={520} rx={26} {...LJ} stroke={on > 0.5 ? A.hex : C.text} strokeWidth={15} fill={ESC} /><Csf x={0} y={215} s={1.22} on={on} />{fx > 0.02 ? <g opacity={fx} transform={`translate(0 ${-150 - 60 * (1 - fx)}) rotate(-5)`}><rect x={-350} y={-52} width={700} height={104} rx={12} {...LJ} stroke={C.warn} strokeWidth={12} fill={ESC} /><Tt x={0} y={22} s={62} cor={C.warn}>oportunidade</Tt></g> : null}{te > 0.02 ? <g opacity={te} transform={`translate(${-190 - 50 * (1 - te)} 190)`}><rect x={-180} y={-46} width={360} height={92} rx={20} {...LJ} stroke={C.warn} strokeWidth={12} fill={ESC} /><Tt x={0} y={20} s={56} cor={C.warn}>ligue já</Tt></g> : null}{se > 0.02 ? <g opacity={se} transform={`translate(${270 + 60 * (1 - se)} 60)`}><path d="M80 -40 H-20 V-80 L-110 0 L-20 80 V40 H80 Z" {...LJ} stroke={C.warn} strokeWidth={13} fill={ESC} /></g> : null}{lo > 0.02 ? <g opacity={lo} transform={`translate(${0 + 318 * lg} ${20 + 192 * lg}) scale(${1 - 0.72 * lg})`} {...LJ} stroke={lg > 0.5 ? A.hex : C.warn} strokeWidth={13 + 14 * lg}><circle r={112} fill={ESC} /><path d="M-46 20 L0 -34 L46 20 M-26 6 V46 H26 V6" /></g> : null}</g>;

/* ------------------------------------------------ 1 · a rua ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.35;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const pla = seg("placas") - 0.05, atr = seg("atras") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, pla), q2 = w(pla, atr), q3 = w(atr, vir), q4 = prog(t, vir, 0.25), cai = (i: number) => prog(t, c.h_paredes - 0.9 + i * 0.28, 0.9, ease.linear), enc = prog(t, c.t_noventa + 0.4, 1.0, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_paredes, s: 1.0, e: ease.inOut }, { t: c.h_via, s: 1.02, e: ease.inOut }, { t: c.t_outdoors, s: 1.0, e: ease.inOut }, { t: c.t_noventa, s: 1.02, e: ease.inOut }, { t: c.p_predio, s: 1.0, e: ease.inOut }, { t: c.p_estragada, s: 1.02, e: ease.inOut }, { t: c.v_anuncio, s: 1.0, e: ease.inOut }, { t: c.v_logotipo, s: 1.02, e: ease.inOut }, { t: c.v_faixa, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Prn x={215} y={720} w={240} h={440} f={4} c={3} det={li(c.h_via)} /><Prn x={515} y={720} w={300} h={540} f={5} c={4} det={li(c.h_via + 0.15)} fr={false} /><Prn x={830} y={720} w={270} h={400} f={3} c={3} det={li(c.h_via + 0.3)} /><path d="M80 726 H1000" {...LJ} stroke={C.text} strokeWidth={13} /><Plc x={215} y={470} w={280} h={190} q={cai(0)} r={-16} /><Plc x={515} y={330} w={340} h={210} q={cai(1)} /><Plc x={515} y={560} w={330} h={170} q={cai(2)} r={-12} /><Plc x={830} y={520} w={310} h={220} q={cai(3)} /></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><g opacity={0.35 + 0.65 * li(c.t_outdoors - 1.2)}><path d="M190 400 V720 M430 400 V720" {...LJ} stroke={C.text} strokeWidth={13} /><rect x={110} y={150} width={400} height={260} rx={12} {...LJ} stroke={C.warn} strokeWidth={14} fill={ESC} /><Tt x={310} y={278} s={80} cor={C.warn}>+ 15 mil</Tt><Tt x={310} y={360} s={58} cor={C.text}>outdoors</Tt></g><g opacity={0.35 + 0.65 * li(c.t_noventa)}><path d="M620 720 V360 H960 V720 M680 720 V520 H780 V720 M820 520 H910 V640 H820 Z" {...LJ} stroke={C.text} strokeWidth={13} /><rect x={790 - 200 + 100 * enc} y={250 + 60 * enc} width={400 - 200 * enc} height={150 - 80 * enc} rx={12} {...LJ} stroke={enc > 0.5 ? A.hex : C.warn} strokeWidth={14} fill={ESC} /><Tt x={790} y={210} s={64} cor={li(c.t_noventa) > 0.5 ? A.hex : C.muted}>90 dias</Tt></g><path d="M80 726 H1000" {...LJ} stroke={C.text} strokeWidth={13} /></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><path d="M80 726 H1000" {...LJ} stroke={C.text} strokeWidth={13} /><Prn x={400} y={720} w={480} h={500} f={4} c={4} det={li(c.p_predio + 0.5)} ra={prog(t, c.p_estragada - 0.5, 0.8)} /><g opacity={li(c.p_predio + 0.5)}><Tt x={830} y={330} s={60} cor={A.hex}>detalhe</Tt></g><g opacity={li(c.p_estragada)}><Tt x={830} y={560} s={60} cor={C.warn}>rachadura</Tt></g></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Fot x={540} y={420} s={1.05} lo={li(c.v_logotipo)} te={li(c.v_logotipo + 0.6)} se={li(c.v_logotipo + 1.1)} fx={li(c.v_faixa)} /></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={60} cor={C.text}>a foto</Tt><Tt x={540} y={730} s={60} cor={C.text}>principal</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, pla - 0.12, 0.2))} size={58}>SÃO PAULO, <G>2007</G></TituloFolha>
      <TituloFolha p={prog(t, pla + 0.13, 0.3) * (1 - prog(t, atr - 0.12, 0.2))} size={58}>TUDO <G>PARA BAIXO</G></TituloFolha>
      <TituloFolha p={prog(t, atr + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>ATRÁS <G>DAS PLACAS</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.05, 0.2))} size={58}>E O <G>SEU ANÚNCIO?</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a foto limpa ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") - 0.1, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const lim = c.a_tire - 1.9, sal = c.a_enfeite - 0.85, cel = c.a_celular - 1.2, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, sal), q2 = w(sal, cel), q3 = w(cel, des), q4 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const ab = prog(t, c.a_cortina - 0.3, 0.9, ease.inOut), sai = (k: number) => 1 - prog(t, k - 0.2, 0.45);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_tampa, s: 1.0, e: ease.inOut }, { t: c.a_tire, s: 1.02, e: ease.inOut }, { t: c.a_preco, s: 1.0, e: ease.inOut }, { t: c.a_telefone, s: 1.02, e: ease.inOut }, { t: c.a_canto, s: 1.0, e: ease.inOut }, { t: c.a_enfeite, s: 1.02, e: ease.inOut }, { t: c.a_cortina, s: 1.0, e: ease.inOut }, { t: c.a_celular, s: 1.02, e: ease.inOut }, { t: c.a_segundo, s: 1.0, e: ease.inOut }, { t: c.d_placa, s: 1.02, e: ease.inOut }, { t: c.d_aparece, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Fot x={540} y={350} s={1.0} fx={sai(c.a_preco)} te={sai(c.a_telefone)} se={sai(c.a_tire)} lo={1} lg={prog(t, c.a_canto - 1.0, 0.8, ease.inOut)} on={li(c.a_canto + 0.2)} />{([["preço no texto", 315, c.a_preco + 0.2], ["fone no perfil", 765, c.a_telefone + 0.2]] as [string, number, number][]).map(([a, x, k]) => <g key={a} opacity={li(k)}><rect x={x - 212} y={660} width={424} height={96} rx={22} {...LJ} stroke={A.hex} strokeWidth={12} fill={ESC} /><Tt x={x} y={726} s={52} cor={C.text}>{a}</Tt></g>)}<Tt x={540} y={730} s={58} cor={C.warn} o={li(c.a_tampa) * (1 - prog(t, c.a_tire - 0.3, 0.3))}>tampa a casa</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><rect x={150} y={100} width={780} height={520} rx={26} {...LJ} stroke={ab > 0.5 ? A.hex : C.text} strokeWidth={15} fill={ab > 0.5 ? aa(0.08 * ab) : ESC} /><g {...LJ} stroke={ab > 0.5 ? A.hex : C.muted} strokeWidth={12}><rect x={400} y={170} width={300} height={240} /><path d="M550 170 V410 M400 290 H700" strokeWidth={8} /></g>{ab > 0.1 ? <g opacity={ab} {...LJ} stroke={A.hex} strokeWidth={9}><path d="M430 440 L340 590 M550 440 V590 M670 440 L760 590" /></g> : null}{[-1, 1].map((l) => <g key={l} transform={`translate(${550 + l * (75 + 135 * ab)} 0)`} {...LJ} stroke={C.text} strokeWidth={12}><rect x={-85 + 35 * ab} y={150} width={170 - 70 * ab} height={290} fill={ESC} /><path d={`M${-40 + 16 * ab} 150 V440 M0 150 V440 M${40 - 16 * ab} 150 V440`} strokeWidth={7} /></g>)}<path d="M320 146 H780" {...LJ} stroke={C.text} strokeWidth={15} /><g {...LJ} stroke={C.text} strokeWidth={12} opacity={0.5 + 0.5 * ab}><path d="M200 590 V520 Q200 490 230 490 H330 Q360 490 360 520 V590 Z" fill={ESC} /></g><Tt x={540} y={726} s={58} cor={ab > 0.5 ? A.hex : C.warn} o={li(c.a_enfeite + 1.2)}>{ab > 0.5 ? "agora, outra foto" : "o problema era a foto"}</Tt></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><rect x={180} y={90} width={360} height={640} rx={46} {...LJ} stroke={C.text} strokeWidth={15} fill={ESC} /><path d="M320 128 H400" {...LJ} stroke={C.muted} strokeWidth={10} />{[0, 1, 2].map((i) => <g key={i} opacity={i === 0 ? 1 : 0.4}><rect x={214} y={170 + i * 180} width={292} height={156} rx={14} {...LJ} stroke={i === 0 && li(c.a_celular) > 0.5 ? A.hex : C.muted} strokeWidth={11} fill={ESC} /><Csf x={360} y={312 + i * 180} s={0.4} on={i === 0 ? li(c.a_celular) : 0} /></g>)}<g opacity={0.35 + 0.65 * li(c.a_segundo - 0.5)}><circle cx={765} cy={400} r={150} {...LJ} stroke={li(c.a_segundo) > 0.5 ? A.hex : C.text} strokeWidth={15} fill={ESC} /><path d="M765 250 V214 M735 206 H795 M872 292 L896 268" {...LJ} stroke={li(c.a_segundo) > 0.5 ? A.hex : C.text} strokeWidth={14} /><Tt x={765} y={436} s={104} cor={li(c.a_segundo) > 0.5 ? A.hex : C.text}>1 s</Tt><Tt x={765} y={640} s={48} cor={C.text}>deu para ver?</Tt></g></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Csf x={540} y={700} s={1.6} on={li(c.d_aparece)} /><Plc x={490} y={440} w={520} h={260} q={prog(t, c.d_placa + 0.1, 0.9, ease.linear)} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, lim - 0.12, 0.2))} size={58}>CADA SELO <G>ESCONDE</G></TituloFolha>
      <TituloFolha p={prog(t, lim + 0.13, 0.3) * (1 - prog(t, sal - 0.12, 0.2))} size={58}>TIRE <G>UM POR UM</G></TituloFolha>
      <TituloFolha p={prog(t, sal + 0.13, 0.3) * (1 - prog(t, cel - 0.12, 0.2))} size={58}>FICOU <G>FRACA?</G></TituloFolha>
      <TituloFolha p={prog(t, cel + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>OLHE <G>PEQUENO</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>A CASA <G>APARECE</G></TituloFolha>
    </div>
  );
};
