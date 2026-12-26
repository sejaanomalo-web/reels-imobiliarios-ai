import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A } from "../../NOV26/kit";
import { LINHA, Prancha, TRACO, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0127-18 — "O prédio que cabia num triângulo" (grade 27/01/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: o lote triangular e o prédio que sobe da ponta, o vento e o cartão-postal. Folha 2: o quarto torto pulado nas fotos.
 * Folha 3 (mergulho): a ponta medida e o que cabe nela. Folha 4: vazio × com poltrona. Desenho simplificado; fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 390, y: 600, w: 300, h: 220 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

/** Prédio visto pela ponta (base em 0, ~470 × 600); `p` sobe o desenho. */
export const Prow: React.FC<{ p: number; cor?: string; s?: number }> = ({ p, cor = C.text, s = 1 }) => { const f = (a: number, d = 0.3) => Math.max(0, Math.min(1, (p - a) / d)); const n = 9; return <g transform={`scale(${s})`}>
  <Tr d="M-22 0 V-600 M22 0 V-600" p={f(0)} w={12} cor={cor} /><Tr d="M-22 0 L-235 -46 V-530 L-22 -600 H22 L235 -530 V-46 L22 0 H-22" p={f(0.15, 0.4)} w={12} cor={cor} /><Tr d="M-250 -548 L-26 -622 H26 L250 -548" p={f(0.45)} w={16} cor={cor} />
  {Array.from({ length: n }, (_, i) => { const a = (i + 1) / (n + 1), yc = -600 * a, yl = -46 - 484 * a; return <Tr key={i} d={`M-235 ${yl} L-22 ${yc} H22 L235 ${yl}`} p={f(0.35 + 0.04 * i, 0.22)} w={5} cor={cor} />; })}
  {[-180, -130, -78, 78, 130, 180].map((x) => { const k = Math.abs(x) - 22, yb = -46 * (k / 213), yt = -600 + 70 * (k / 213); return <Tr key={x} d={`M${x} ${yb} V${yt}`} p={f(0.6, 0.35)} w={5} cor={cor} />; })}</g>; };
/** Poltrona, mesa e estante em planta (centro em 0, ~150). */
export const Movel: React.FC<{ q: "poltrona" | "mesa" | "estante"; cor?: string; p?: number }> = ({ q, cor = A.hex, p = 1 }) => q === "poltrona" ? <Tr d="M-70 70 V-40 Q-70 -76 -34 -76 H34 Q70 -76 70 -40 V70 H36 V-30 H-36 V70 Z M-36 70 H36" p={p} w={11} cor={cor} /> : q === "mesa" ? <Tr d="M-76 0 A76 76 0 1 0 76 0 A76 76 0 1 0 -76 0 M-26 0 A26 26 0 1 0 26 0 A26 26 0 1 0 -26 0" p={p} w={11} cor={cor} /> : <Tr d="M-90 -44 H90 V44 H-90 Z M-30 -44 V44 M30 -44 V44" p={p} w={11} cor={cor} />;
/** Cantos de moldura de foto. */
const Mold: React.FC<{ x: number; y: number; w: number; h: number; cor?: string; o?: number }> = ({ x, y, w, h, cor = A.hex, o = 1 }) => <path d={`M${x} ${y + 70} V${y} H${x + 70} M${x + w - 70} ${y} H${x + w} V${y + 70} M${x + w} ${y + h - 70} V${y + h} H${x + w - 70} M${x + 70} ${y + h} H${x} V${y + h - 70}`} fill="none" stroke={cor} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;

/* ------------------------------------------------ 1 · o lote e a ponta ------------------------------------------------ */
export const Ponta: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.v_torto - 2.6;
  if (t > fim + 0.4) return null;
  const lot = 1 - prog(t, c.h_pontinha - 1.0, 0.35), pr = prog(t, c.h_pontinha - 0.8, 1.6, ease.linear), me = prog(t, c.t_metros - 0.3, 0.3), ve = prog(t, c.t_vento - 0.35, 0.3) * (1 - prog(t, c.p_derrubou - 0.1, 0.3)), ft = prog(t, c.p_fotografa - 0.35, 0.3), tri = prog(t, c.h_triangulo - 0.35, 0.35), bal = ve * 5 * Math.sin(t * 9);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_triangulo, s: 1.0, e: ease.inOut }, { t: c.h_pontinha, s: 1.03, e: ease.inOut }, { t: c.t_york, s: 1.0, e: ease.inOut }, { t: c.t_metros, s: 1.05, e: ease.inOut }, { t: c.t_vento, s: 1.0, e: ease.inOut }, { t: c.p_fotografa, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {lot > 0.01 ? <g opacity={lot}><Tr d="M90 700 L470 60 M200 760 L560 140 M610 140 L880 760 M700 60 L990 700" p={prog(t, -0.7, 0.8)} w={9} cor={C.muted} /><path d="M585 190 L830 730 H275 Z" fill={A.hex} opacity={0.16 * tri} /><Tr d="M585 190 L830 730 H275 Z" p={prog(t, -0.3, 0.9)} w={14} cor={tri > 0.5 ? A.hex : C.text} /><Tt x={555} y={620} s={64} cor={A.hex} o={tri}>terreno</Tt></g> : null}
          {pr > 0.005 ? <g transform="translate(540 700)"><Tr d="M-450 0 H450" p={Math.min(1, pr * 3)} w={9} cor={C.muted} /><g transform={`skewX(${bal * 0.25})`}><Prow p={pr} cor={ft > 0.5 ? A.hex : C.text} /></g></g> : null}
          <g opacity={(1 - lot) * prog(t, c.t_york - 0.5, 0.3) * (1 - ft)}><Tt x={200} y={130} s={76} cor={A.hex}>1902</Tt></g>
          <g opacity={me * (1 - ve) * (1 - ft)}><path d="M518 742 H562 M518 722 V762 M562 722 V762" stroke={A.hex} strokeWidth={9} /><Tt x={690} y={768} s={66} cor={A.hex}>± 2 m</Tt></g>
          <g opacity={ve} stroke={C.warn} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round">{[210, 360, 510].map((y, i) => { const x = 40 * ((t * 1.6 + i * 0.3) % 1); return <path key={y} d={`M${60 + x} ${y} H${215 + x} M${180 + x} ${y - 32} L${215 + x} ${y} L${180 + x} ${y + 32}`} />; })}</g><Tt x={850} y={130} s={56} cor={C.warn} o={ve}>vai cair?</Tt>
          {ft > 0.01 ? <Mold x={250} y={40} w={580} h={700} o={ft} /> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.h_pontinha - 1.0, 0.2))} size={58}>O TERRENO: UM <G>TRIÂNGULO</G></TituloFolha>
      <TituloFolha p={prog(t, c.h_pontinha - 0.7, 0.3) * (1 - prog(t, c.t_vento - 0.6, 0.2))} size={58}>PRÉDIO ATÉ A <G>PONTINHA</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_vento - 0.35, 0.3) * (1 - prog(t, c.p_derrubou - 0.3, 0.2))} size={58}>“O VENTO <G>DERRUBA</G>”</TituloFolha>
      <TituloFolha p={prog(t, c.p_derrubou - 0.05, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>VIROU <G>CARTÃO-POSTAL</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o quarto torto ------------------------------------------------ */
export const Torto: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_torto - 2.2;
  const mg = prog(t, c.a_meca - 0.9, 0.7, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.a_meca - 1.25, 0.25), to = prog(t, c.v_torto - 0.25, 0.3), pu = prog(t, c.v_pula - 0.2, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_torto, s: 1.04, e: ease.inOut }, { t: c.v_pula, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.8 * card)}><Tr d="M110 80 H700 L970 560 H110 Z M480 80 V230 M480 320 V560 M110 330 H270 M360 330 H480" p={prog(t, ini, 0.9)} w={13} />
            <path d="M480 80 H700 L970 560 H480 Z" fill={C.warn} opacity={0.18 * to} /><Tr d="M700 80 L970 560" p={to} w={20} cor={C.warn} /><Tt x={650} y={420} s={64} cor={C.warn} o={to}>torto</Tt>
            <Tt x={295} y={230} s={48} cor={C.muted} o={prog(t, ini + 0.5, 0.3)}>sala</Tt><Tt x={295} y={470} s={48} cor={C.muted} o={prog(t, ini + 0.5, 0.3)}>cozinha</Tt>
            <g opacity={pu}>{["sala", "cozinha", "quarto"].map((k, i) => <g key={k}><rect x={120 + i * 290} y={610} width={260} height={150} rx={16} fill={ESC} stroke={i === 2 ? C.warn : C.muted} strokeWidth={8} strokeDasharray={i === 2 ? "20 14" : undefined} /><Tt x={250 + i * 290} y={704} s={50} cor={i === 2 ? C.warn : C.text}>{i === 2 ? "sem foto" : k}</Tt></g>)}</g></g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={540} y={736} s={80} cor={A.hex}>a ponta</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_meca - 0.9, 0.2))} size={58}>O QUARTO QUE <G>VOCÊ PULA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 3 e 4 · o que cabe e o fecho ------------------------------------------------ */
export const Cabe: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_meca - 0.3, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const des = prog(t, c.d_vazio - 0.75, 0.35), met = 1 - des, md = prog(t, c.a_meca - 0.05, 0.4), ft = prog(t, c.a_fotografe - 0.25, 0.3), an = prog(t, c.a_medida - 0.3, 0.3), sb = prog(t, c.a_sabendo - 0.3, 0.3), pf = prog(t, c.d_poltrona - 0.3, 0.35);
  const O: ["poltrona" | "mesa" | "estante", string, number][] = [["poltrona", "poltrona", c.a_poltrona], ["mesa", "mesa", c.a_mesa], ["estante", "estante", c.a_estante]];
  const qual = t < c.a_mesa - 0.25 ? 0 : t < c.a_estante - 0.25 ? 1 : t < c.a_fotografe - 0.35 ? 2 : 0;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_poltrona, s: 1.03, e: ease.inOut }, { t: c.a_fotografe, s: 1.0, e: ease.inOut }, { t: c.a_medida, s: 1.03, e: ease.inOut }, { t: c.d_vazio, s: 1.0, e: ease.inOut }, { t: c.d_poltrona, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {met > 0.01 ? <g opacity={met}><Tr d="M90 560 H700 L960 90 H760" p={prog(t, ini, 0.7)} w={15} />
            <g opacity={md}><path d="M330 600 H700 M330 578 V622 M700 578 V622" stroke={A.hex} strokeWidth={9} /><rect x={420} y={566} width={200} height={72} rx={14} fill={ESC} /><Tt x={520} y={622} s={62} cor={A.hex}>1,6 m</Tt></g>
            {O.map(([q, , at], i) => <g key={q} opacity={qual === i ? 1 : 0} transform="translate(560 450)"><Movel q={q} p={prog(t, at - 0.3, 0.35)} /></g>)}
            <g opacity={1 - ft}>{O.map(([q, k, at], i) => { const p = prog(t, at - 0.25, 0.25); return <g key={q} opacity={0.25 + 0.75 * p}><rect x={105 + i * 300} y={672} width={270} height={92} rx={20} fill={qual === i && p > 0.5 ? A.hex : ESC} stroke={p > 0.5 ? A.hex : C.muted} strokeWidth={8} /><Tt x={240 + i * 300} y={736} s={54} cor={qual === i && p > 0.5 ? DS.cor.acento.ink : C.text}>{k}</Tt></g>; })}</g>
            {ft > 0.01 ? <Mold x={300} y={290} w={520} h={250} o={ft} /> : null}
            {an > 0.01 ? <g opacity={an}><rect x={105} y={668} width={870} height={100} rx={20} fill={ESC} stroke={A.hex} strokeWidth={8} /><Tt x={540} y={736} s={50} cor={A.hex}>{sb > 0.5 ? "quarto em ângulo, cabe poltrona" : "canto de 1,6 m com poltrona"}</Tt></g> : null}
            <Tt x={330} y={190} s={56} cor={C.muted} o={prog(t, ini + 0.4, 0.3) * (1 - ft)}>o que cabe?</Tt></g> : null}
          {des > 0.01 ? <g opacity={des}><g transform="translate(270 690)"><Prow p={1} s={0.84} cor={pf > 0.5 ? A.hex : C.text} /></g><Tr d="M560 690 H830 L980 330 H880" p={des} w={15} /><g transform="translate(750 590)"><Movel q="poltrona" p={pf} /></g><Tt x={740} y={600} s={110} cor={C.warn} o={(1 - pf) * prog(t, c.d_vazio - 0.2, 0.25)}>?</Tt><Tt x={760} y={768} s={56} cor={pf > 0.5 ? A.hex : C.warn} o={prog(t, c.d_vazio - 0.2, 0.25)}>{pf > 0.5 ? "lugar de alguém" : "parece erro"}</Tt></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_fotografe - 0.55, 0.2))} size={58}>MEÇA <G>A PONTA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_fotografe - 0.3, 0.3) * (1 - prog(t, c.d_vazio - 0.9, 0.2))} size={58}>FOTO <G>E MEDIDA</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_vazio - 0.6, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>CANTO TORTO <G>COM USO</G></TituloFolha>
    </div>
  );
};
