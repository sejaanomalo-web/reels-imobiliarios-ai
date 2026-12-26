import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A } from "../../NOV26/kit";
import { LINHA, Prancha, TRACO, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0126-18 — "O palácio de dez dias" (grade 26/01/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a prancha vazia, o palácio só no tracejado e a casa de madeira que sobe em dez dias. Folha 2: a reforma que nunca começa.
 * Folha 3 (mergulho): a lista de dez dias e o dia das fotos. Folha 4: palácio × casa. Desenho simplificado; fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 390, y: 600, w: 300, h: 220 }, TELA = { x: 60, y: 60, w: 960, h: 760 };
const Cx: React.FC<{ x: number; y: number; w: number; h: number; cor?: string; children?: React.ReactNode }> = ({ x, y, w, h, cor = C.text, children }) => <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill={ESC} stroke={cor} strokeWidth={10} />{children}</g>;

/** Casa de madeira sobre pilotis (base em 0, 700 × 330); `p` sobe a construção. */
export const Casa10: React.FC<{ p: number; cor?: string; s?: number }> = ({ p, cor = C.text, s = 1 }) => { const f = (a: number) => Math.max(0, Math.min(1, (p - a) / 0.2)); return <g transform={`scale(${s})`}>
  {[-320, -190, -60, 70, 200, 330].map((x, i) => <Tr key={x} d={`M${x} 0 V-120`} p={f(i * 0.03)} w={13} cor={cor} />)}
  <Tr d="M-350 -120 H350" p={f(0.2)} w={14} cor={cor} /><Tr d="M-350 -120 V-300 H350 V-120" p={f(0.3)} w={13} cor={cor} /><Tr d="M-380 -300 L-360 -334 H360 L380 -300 Z" p={f(0.45)} w={12} cor={cor} />
  {[-150, -180].map((y) => <Tr key={y} d={`M-350 ${y} H350`} p={f(0.55)} w={5} cor={cor} />)}{[-290, -190, -90, 10, 110, 210].map((x) => <Tr key={x} d={`M${x} -205 V-275 H${x + 62} V-205 Z M${x + 31} -205 V-275`} p={f(0.65)} w={8} cor={cor} />)}
  <Tr d="M350 -120 L470 0 M350 -92 L442 0 M378 -92 H350 M410 -60 H384 M440 -30 H414" p={f(0.78)} w={10} cor={cor} /></g>; };
/** Palácio com colunata (base em 0, 760 × 250); tracejado enquanto não existe. */
export const Pala: React.FC<{ p: number; feito?: number; cor?: string; s?: number }> = ({ p, feito = 0, cor = C.muted, s = 1 }) => p < 0.02 ? null : <g transform={`scale(${s})`} opacity={p} fill="none" stroke={cor} strokeWidth={9} strokeDasharray={feito > 0.5 ? undefined : "20 16"} strokeLinejoin="round"><path d="M-400 -210 H400 V-240 H-400 Z M-430 0 H430" /><path d="M-330 -205 V-10 H330 V-205" strokeWidth={6} />{[-3, -2, -1, 0, 1, 2].map((i) => <path key={i} d={`M${i * 124 + 62 - 62} -208 Q${i * 124 + 62 - 8} -110 ${i * 124 + 62} 0 Q${i * 124 + 62 + 8} -110 ${i * 124 + 124} -208`} />)}</g>;
/** Dez casas do contador. */
const Dez: React.FC<{ n: number; y: number }> = ({ n, y }) => <g>{Array.from({ length: 10 }, (_, i) => <rect key={i} x={170 + i * 75} y={y} width={60} height={60} rx={10} fill={i < n ? A.hex : ESC} stroke={i < n ? A.hex : C.muted} strokeWidth={6} />)}</g>;

/* ------------------------------------------------ 1 · a casa que sobe em dez dias ------------------------------------------------ */
export const Catetinho: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.v_proprietario - 1.1;
  if (t > fim + 0.4) return null;
  const vz = 1 - prog(t, c.t_cinquenta - 0.7, 0.3), pal = prog(t, c.t_palacio - 0.3, 0.5), cs = 0.3 * prog(t, c.t_madeira - 1.6, 1.8, ease.linear) + 0.7 * prog(t, c.p_dez - 1.0, 1.7, ease.linear), nd = Math.round(10 * prog(t, c.p_dez - 1.0, 1.7, ease.linear)), pr = prog(t, c.p_catetinho - 0.25, 0.3), ju = prog(t, c.p_juscelino - 0.2, 0.6, ease.linear), nao = prog(t, c.h_existia - 0.25, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_brasilia, s: 1.0, e: ease.inOut }, { t: c.h_existia, s: 1.04, e: ease.inOut }, { t: c.t_palacio, s: 1.0, e: ease.inOut }, { t: c.t_madeira, s: 1.03, e: ease.inOut }, { t: c.p_catetinho, s: 1.0, e: ease.inOut }, { t: c.p_juscelino, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Tr d="M90 640 H990" p={prog(t, -0.6, 0.7)} w={9} cor={C.muted} />
          {vz > 0.01 ? <g opacity={vz}><g transform="translate(540 640)" fill="none" stroke={A.hex} strokeWidth={11} strokeDasharray="26 20"><path d="M-130 0 V-190 L0 -290 L130 -190 V0" /></g><Tt x={540} y={540} s={150} cor={A.hex}>?</Tt><Tt x={540} y={250} s={76} o={prog(t, c.h_brasilia - 0.2, 0.3)}>Brasília</Tt><Tr d="M330 222 H750" p={nao} w={13} cor={C.warn} /><Tt x={540} y={740} s={54} cor={C.muted} o={nao}>só cerrado</Tt></g> : null}
          <g opacity={1 - vz}><Tt x={210} y={130} s={80} cor={A.hex} o={prog(t, c.t_cinquenta - 0.25, 0.3)}>1956</Tt>
            <g opacity={1 - 0.55 * prog(t, c.t_madeira - 1.8, 0.4)}><g transform="translate(560 330)"><Pala p={pal} s={0.72} /></g><Tt x={640} y={128} s={48} cor={C.muted} o={pal}>palácio: ainda não</Tt></g>
            <g transform="translate(490 640)"><Casa10 p={cs} cor={pr > 0.5 ? A.hex : C.text} s={0.86} /></g>
            <g opacity={prog(t, c.p_dez - 1.1, 0.25) * (1 - pr)}><Dez n={nd} y={680} /></g><Tt x={540} y={752} s={72} cor={A.hex} o={pr * (1 - prog(t, c.p_juscelino - 0.3, 0.2))}>Catetinho</Tt>
            <g opacity={prog(t, c.p_juscelino - 0.2, 0.3)}><Tr d="M150 730 H930 M890 700 L930 730 L890 760" p={ju} w={12} cor={A.hex} /><rect x={270} y={690} width={540} height={86} rx={18} fill={ESC} /><Tt x={540} y={750} s={56} cor={A.hex}>de olho na obra</Tt></g></g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.h_existia - 0.7, 0.2))} size={58}>O PRESIDENTE <G>SEM CASA</G></TituloFolha>
      <TituloFolha p={prog(t, c.h_existia - 0.4, 0.25) * (1 - prog(t, c.t_cinquenta - 0.7, 0.2))} size={58}>NEM <G>CIDADE</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_cinquenta - 0.4, 0.3) * (1 - prog(t, c.t_madeira - 1.9, 0.2))} size={58}>O PALÁCIO IA <G>DEMORAR</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_madeira - 1.65, 0.3) * (1 - prog(t, c.p_dez - 1.0, 0.2))} size={58}>ENTÃO, <G>MADEIRA</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_dez - 0.75, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>DE PÉ EM <G>10 DIAS</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a reforma que nunca começa ------------------------------------------------ */
export const Reforma: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_proprietario - 0.75;
  const mg = prog(t, c.a_dez - 1.1, 0.7, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.a_dez - 1.5, 0.25), re = prog(t, c.v_reforma - 0.25, 0.3), nu = prog(t, c.v_nunca - 0.3, 0.3), mes = 1 + Math.min(5, Math.floor(Math.max(0, t - c.v_nunca + 0.3) / 0.35));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_reforma, s: 1.04, e: ease.inOut }, { t: c.v_nunca, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.8 * card)}><Tr d="M110 80 H970 V560 H110 Z M480 80 V330 M480 420 V560 M480 330 H700 M790 330 H970 M110 330 H250 M340 330 H480" p={prog(t, ini, 0.9)} w={13} />
            {re > 0.02 ? <g opacity={re}><g stroke={C.warn} strokeWidth={7} opacity={0.7}>{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${130 + i * 95} 540 L${200 + i * 95} 100`} />)}</g><Cx x={540} y={320} w={620} h={150} cor={C.warn}><Tt x={0} y={30} s={88} cor={C.warn}>REFORMA</Tt></Cx></g> : null}
            {nu > 0.02 ? <g opacity={nu}><Tt x={540} y={700} s={92} cor={C.warn}>{mes === 1 ? "1 mês…" : `${mes} meses…`}</Tt></g> : null}<Tt x={540} y={770} s={46} cor={C.muted} o={nu}>e o anúncio fora do ar</Tt></g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={540} y={736} s={80} cor={A.hex}>10 dias</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_dez - 1.1, 0.2))} size={58}>“SÓ DEPOIS DA <G>OBRA</G>”</TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 3 e 4 · a lista e o fecho ------------------------------------------------ */
export const Lista10: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_dez - 0.5, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const des = prog(t, c.d_palacio - 0.75, 0.35), met = 1 - des, ft = prog(t, c.a_fotos - 0.3, 0.3), md = prog(t, c.d_madeira - 0.3, 0.3);
  const R: [string, number][] = [["lâmpada queimada", c.a_lampada], ["torneira pingando", c.a_torneira], ["parede riscada", c.a_parede], ["o que está sobrando", c.a_sobrando]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_torneira, s: 1.03, e: ease.inOut }, { t: c.a_lista, s: 1.0, e: ease.inOut }, { t: c.a_fotos, s: 1.04, e: ease.inOut }, { t: c.d_palacio, s: 1.0, e: ease.inOut }, { t: c.d_madeira, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {met > 0.01 ? <g opacity={met}><Tr d="M90 50 H990 V776 H90 Z M90 160 H990" p={prog(t, ini, 0.6)} w={9} cor={C.muted} /><Tt x={540} y={126} s={60} cor={A.hex}>LISTA DE 10 DIAS</Tt>
            {R.map(([k, at], i) => { const p = prog(t, at - 0.25, 0.25), y = 234 + i * 112; return <g key={k}><rect x={140} y={y - 34} width={68} height={68} rx={12} fill={p > 0.5 ? A.hex : ESC} stroke={p > 0.5 ? A.hex : C.muted} strokeWidth={8} opacity={prog(t, ini + 0.2 + 0.08 * i, 0.25)} />{p > 0.02 ? <><Tr d={`M154 ${y + 2} L170 ${y + 18} L196 ${y - 16}`} p={p} w={12} cor={DS.cor.acento.ink} /><text x={250} y={y + 22} fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={62} opacity={p}>{k}</text></> : null}</g>; })}
            <path d="M140 640 H940" stroke={C.muted} strokeWidth={6} opacity={prog(t, ini + 0.4, 0.3)} /><rect x={140} y={664} width={800} height={90} rx={20} fill={ft > 0.5 ? A.hex : ESC} stroke={ft > 0.5 ? A.hex : C.muted} strokeWidth={8} strokeDasharray={ft > 0.5 ? undefined : "20 14"} opacity={prog(t, c.a_lista - 0.3, 0.3)} /><Tt x={540} y={730} s={58} cor={ft > 0.5 ? DS.cor.acento.ink : C.muted} o={prog(t, c.a_lista - 0.3, 0.3)}>{ft > 0.5 ? "fotos: dia 11, às 10h" : "dia das fotos?"}</Tt></g> : null}
          {des > 0.01 ? <g opacity={des}><g transform="translate(540 340)"><Pala p={1} s={0.86} /></g><Tt x={540} y={96} s={52} cor={C.muted}>depois</Tt><Tr d="M90 700 H990" p={des} w={9} cor={C.muted} /><g transform="translate(490 700)"><Casa10 p={1} cor={md > 0.5 ? A.hex : C.text} s={0.86} /></g><Tt x={540} y={768} s={56} cor={A.hex} o={md}>já servia</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_lista - 0.6, 0.2))} size={56}>O QUE CABE EM <G>10 DIAS</G>?</TituloFolha>
      <TituloFolha p={prog(t, c.a_lista - 0.35, 0.3) * (1 - prog(t, c.d_palacio - 0.9, 0.2))} size={58}>E MARQUE AS <G>FOTOS</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_palacio - 0.6, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>A DE MADEIRA <G>SERVIA</G></TituloFolha>
    </div>
  );
};
