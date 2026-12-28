import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0211-18 — "Um pêni pelo banheiro" (grade 11/02/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a fila, o palácio de vidro com as novidades, o que um pêni comprava e todos virados para a porta.
 * Folha 2 (mergulho): a tarde de três visitas, água, banheiro, cadeira e o cliente que olha o relógio. Desenhos ilustrativos.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Pessoa em linha (pés em x,y; ~150 de altura × s); `r` −1 vira para a esquerda. */
const Pes: React.FC<{ x: number; y: number; s?: number; cor?: string; r?: number }> = ({ x, y, s = 1, cor = C.text, r = 1 }) => <g transform={`translate(${x} ${y}) scale(${s * r} ${s})`} {...LJ} stroke={cor} strokeWidth={10}><circle cx={4} cy={-128} r={20} fill={ESC} /><path d="M10 -128 h12 M0 -104 V-52 M0 -52 L-18 0 M0 -52 L18 0 M0 -92 L26 -64 M0 -92 L-20 -62" /></g>;
/** Porta com placa de banheiro (base em x,y; 170 × 300); `on` acende. */
export const PortaB: React.FC<{ x: number; y: number; on: number; s?: number }> = ({ x, y, on, s = 1 }) => { const cor = on > 0.5 ? A.hex : C.text; return <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={12}><path d="M-85 0 V-300 H85 V0" fill={on > 0.5 ? DS.cor.acento.deep : ESC} /><circle cx={58} cy={-140} r={8} fill={cor} /><rect x={-54} y={-262} width={108} height={96} rx={14} fill={on > 0.5 ? A.hex : ESC} /><g stroke={on > 0.5 ? DS.cor.acento.ink : cor} strokeWidth={8}><path d="M-20 -242 V-216 H20 Q18 -192 -4 -190 L0 -178 M20 -216 H-20" /></g></g>; };
/** Palácio de vidro em elevação (x 110–970, base y); `p` desenha. */
export const Palacio: React.FC<{ y: number; p: number; o?: number }> = ({ y, p, o = 1 }) => <g {...LJ} stroke={C.text} strokeWidth={9} opacity={o}><path d={`M110 ${y} V${y - 210} H330 V${y - 300} H400 Q400 ${y - 480} 540 ${y - 480} Q680 ${y - 480} 680 ${y - 300} H750 V${y - 210} H970 V${y} Z`} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} strokeWidth={12} /><g opacity={0.45 * p} strokeWidth={5}>{Array.from({ length: 13 }, (_, i) => 170 + i * 61).filter((x) => x < 940).map((x) => <path key={x} d={`M${x} ${y} V${x > 340 && x < 740 ? y - 300 : y - 210}`} />)}<path d={`M110 ${y - 105} H970 M330 ${y - 210} H750 M400 ${y - 300} H680 M470 ${y - 455} V${y - 300} M540 ${y - 480} V${y - 300} M610 ${y - 455} V${y - 300}`} /></g></g>;
/** Novidades: 0 engrenagem, 1 joia, 2 telescópio (~130, centro em 0). */
const Nov: React.FC<{ k: number; cor: string }> = ({ k, cor }) => <g {...LJ} stroke={cor} strokeWidth={11}>{k === 0 ? <g>{Array.from({ length: 8 }, (_, i) => <path key={i} d="M0 -48 V-68" transform={`rotate(${i * 45})`} strokeWidth={20} />)}<circle r={46} fill={ESC} /><circle r={16} /></g> : k === 1 ? <path d="M-60 -20 L-32 -56 H32 L60 -20 L0 56 Z M-60 -20 H60 M-22 -20 L0 56 L22 -20" fill={ESC} /> : <g><path d="M-62 14 L48 -46 L62 -20 L-48 40 Z" fill={ESC} /><path d="M0 18 L-26 72 M0 18 L26 72" /></g>}</g>;
/** Moeda (raio 110, centro em 0). */
const Moeda: React.FC = () => <g {...LJ} stroke={A.hex}><circle r={110} strokeWidth={13} fill={DS.cor.acento.deep} /><circle r={86} strokeWidth={6} stroke={aa(0.6)} /></g>;
/** Garrafa, vaso e cadeira em linha (~150 de altura, centro em 0). */
const Basico: React.FC<{ k: number; cor: string }> = ({ k, cor }) => <g {...LJ} stroke={cor} strokeWidth={11}>{k === 0 ? <g><path d="M-16 -76 H16 V-46 Q38 -30 38 0 V74 H-38 V0 Q-38 -30 -16 -46 Z" fill={ESC} /><path d="M-38 16 H38" /></g> : k === 1 ? <path d="M-46 -76 H-8 V-4 H56 Q52 44 14 48 L20 76 H-28 V48 Q-46 34 -46 -4 Z M-46 -4 H-8" fill={ESC} /> : <path d="M-38 -76 V76 M-38 6 H40 V76" />}</g>;
/** Relógio de parede (raio r, centro em 0). */
const Relg: React.FC<{ r: number; cor: string; t: number }> = ({ r, cor, t }) => <g {...LJ} stroke={cor}><circle r={r} strokeWidth={13} fill={ESC} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 ${-r * 0.86} V${-r * 0.74}`} transform={`rotate(${i * 30})`} strokeWidth={7} />)}<path d={`M0 0 V${-r * 0.62}`} transform={`rotate(${t * 70})`} strokeWidth={9} /><path d={`M0 0 V${-r * 0.42}`} transform={`rotate(${100 + t * 6})`} strokeWidth={12} /></g>;
const Cs: React.FC<{ x: number; y: number; cor: string; s?: number }> = ({ x, y, cor, s = 1 }) => <path d="M-78 0 V-86 L0 -152 L78 -86 V0 Z M-20 0 V-58 H20 V0" transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={11} fill={ESC} />;

/* ------------------------------------------------ 1 · a exposição ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_tarde - 1.0, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.a_tarde - 1.3, 0.22), w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b, 0.25));
  const pa = c.t_exposicao - 0.75, pe = c.p_jennings - 0.65, vi = c.v_novidade - 1.15;
  const s1 = 1 - prog(t, pa - 0.12, 0.25), s2 = w(pa - 0.12, pe - 0.12), s3 = w(pe - 0.12, vi - 0.12), s4 = prog(t, vi - 0.12, 0.25);
  const fila = 2 + 6 * prog(t, 0, c.h_banheiro - 0.4, ease.linear), bas = prog(t, c.v_basico - 0.45, 0.2), it: [string, number][] = [["assento limpo", c.p_limpo], ["toalha", c.p_toalha], ["pente", c.p_pente], ["sapato", c.p_sapato]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.04 }, { t: c.h_centenas, s: 1.0, e: ease.inOut }, { t: c.h_banheiro, s: 1.02, e: ease.inOut }, { t: c.t_exposicao, s: 1.0, e: ease.inOut }, { t: c.t_maquina, s: 1.02, e: ease.inOut }, { t: c.t_joia, s: 1.0, e: ease.inOut }, { t: c.t_inteiro, s: 1.02, e: ease.inOut }, { t: c.p_jennings, s: 1.0, e: ease.inOut }, { t: c.p_peni, s: 1.02, e: ease.inOut }, { t: c.p_limpo, s: 1.0, e: ease.inOut }, { t: c.p_pente, s: 1.02, e: ease.inOut }, { t: c.p_sapato, s: 1.0, e: ease.inOut }, { t: c.v_novidade, s: 1.02, e: ease.inOut }, { t: c.v_basico, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {s1 > 0.01 ? <g opacity={s1}><path d="M90 700 H990" {...LJ} stroke={C.muted} strokeWidth={8} /><PortaB x={850} y={700} on={prog(t, c.h_banheiro - 0.4, 0.2)} s={1.25} />{Array.from({ length: 8 }, (_, i) => fila > i ? <Pes key={i} x={670 - i * 78} y={700 - 4 * Math.abs(Math.sin(t * 3 + i))} s={1.1} /> : null)}</g> : null}
            {s2 > 0.01 ? <g opacity={s2}><Palacio y={720} p={prog(t, pa, 0.7)} /><g>{[c.t_maquina, c.t_joia, c.t_inteiro - 0.9].map((q, k) => <g key={k} transform={`translate(${280 + 260 * k} 640) scale(1.05)`} opacity={prog(t, q - 0.25, 0.2)}><Nov k={k} cor={A.hex} /></g>)}</g></g> : null}
            {s3 > 0.01 ? <g opacity={s3}><g transform="translate(270 440) scale(1.2)"><Moeda /></g><Tt x={270} y={478} s={104} cor={A.hex}>1</Tt><Tt x={270} y={650} s={60}>um pêni</Tt>{it.map(([x, q], i) => <g key={x} opacity={0.25 + 0.75 * prog(t, q - 0.25, 0.2)}><rect x={480} y={256 + i * 116} width={490} height={96} rx={20} {...LJ} stroke={t > q - 0.2 ? A.hex : C.muted} strokeWidth={9} fill={ESC} /><Tt x={740} y={322 + i * 116} s={52}>{x}</Tt></g>)}</g> : null}
            {s4 > 0.01 ? <g opacity={s4}><Palacio y={720} p={1} o={0.35} /><PortaB x={850} y={720} on={bas} s={1.0} />{[0, 1, 2, 3, 4].map((i) => <g key={i}>{i < 3 ? <g transform={`translate(${220 + 210 * i} 400) scale(0.8)`} opacity={1 - 0.7 * bas}><Nov k={i} cor={C.muted} /></g> : null}<Pes x={180 + 115 * i} y={720} s={1.15} r={bas > 0.5 ? 1 : i % 2 ? 1 : -1} cor={bas > 0.5 ? A.hex : C.text} /></g>)}</g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={540} y={688} s={56} cor={C.text}>sua tarde</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, pa - 0.12, 0.2))} size={58}>PAGARAM PELO <G>BANHEIRO</G></TituloFolha>
      <TituloFolha p={prog(t, pa + 0.13, 0.3) * (1 - prog(t, pe - 0.12, 0.2))} size={58}>LONDRES, <G>1851</G></TituloFolha>
      <TituloFolha p={prog(t, pe + 0.13, 0.3) * (1 - prog(t, vi - 0.12, 0.2))} size={58}>GEORGE <G>JENNINGS</G></TituloFolha>
      <TituloFolha p={prog(t, vi + 0.13, 0.3) * (1 - prog(t, c.a_tarde - 1.25, 0.2))} size={58}>O CORPO PEDIU <G>O BÁSICO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a tarde de visitas ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_tarde - 0.65, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const per = c.a_agua - 1.2, lst = c.a_garrafas - 0.75, des = c.d_apertado - 0.75, w = (a: number, b: number) => prog(t, a - 0.1, 0.25) * (1 - prog(t, b - 0.1, 0.25)), sol = prog(t, c.a_sol - 0.4, 0.3);
  const s1 = w(ini - 0.2, per), s2 = w(per, lst), s3 = w(lst, des), s4 = prog(t, des - 0.1, 0.25), rel = prog(t, c.d_relogio - 0.45, 0.25);
  const li: [string, number][] = [["água no carro", c.a_garrafas], ["banheiro que funciona", c.a_funciona], ["onde sentar", c.a_sentar]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_tarde, s: 1.0, e: ease.inOut }, { t: c.a_sol, s: 1.02, e: ease.inOut }, { t: c.a_agua, s: 1.0, e: ease.inOut }, { t: c.a_banheiro, s: 1.02, e: ease.inOut }, { t: c.a_garrafas, s: 1.0, e: ease.inOut }, { t: c.a_funciona, s: 1.02, e: ease.inOut }, { t: c.a_sentar, s: 1.0, e: ease.inOut }, { t: c.a_licenca, s: 1.02, e: ease.inOut }, { t: c.d_apertado, s: 1.0, e: ease.inOut }, { t: c.d_relogio, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {s1 > 0.01 ? <g opacity={s1}><path d="M90 690 H990" {...LJ} stroke={C.muted} strokeWidth={8} />{[0, 1, 2].map((k) => <g key={k}><Cs x={230 + 300 * k} y={690} cor={C.text} s={1.2} /><Tt x={230 + 300 * k} y={768} s={56} cor={C.text}>{["14h", "15h", "16h"][k]}</Tt></g>)}<Pes x={380 + 300 * Math.min(1, prog(t, c.a_tarde, 2.4))} y={690} s={0.95} cor={A.hex} /><g transform="translate(540 330)" {...LJ} stroke={sol > 0.5 ? C.warn : C.muted} strokeWidth={12}><circle r={64} fill={ESC} />{Array.from({ length: 10 }, (_, i) => <path key={i} d={`M0 -92 V${-112 - 16 * sol}`} transform={`rotate(${i * 36 + t * 12})`} />)}</g></g> : null}
          {s2 > 0.01 ? <g opacity={s2}>{[0, 1].map((k) => { const q = [c.a_agua, c.a_banheiro][k], o = prog(t, q - 0.35, 0.2); return <g key={k} opacity={0.25 + 0.75 * o}><path d={k ? "M560 260 H970 V560 H850 L820 620 L790 560 H560 Z" : "M110 260 H520 V560 H290 L260 620 L230 560 H110 Z"} {...LJ} stroke={o > 0.5 ? A.hex : C.muted} strokeWidth={11} fill={ESC} /><g transform={`translate(${k ? 765 : 315} 372) scale(1.05)`}><Basico k={k} cor={o > 0.5 ? A.hex : C.muted} /></g><Tt x={k ? 765 : 315} y={530} s={54}>{k ? "banheiro?" : "quer água?"}</Tt></g>; })}<Tt x={540} y={740} s={60} cor={A.hex}>antes de sair</Tt></g> : null}
          {s3 > 0.01 ? <g opacity={s3}>{li.map(([x, q], i) => { const o = prog(t, q - 0.3, 0.2); return <g key={x} opacity={0.25 + 0.75 * o} transform={`translate(0 ${270 + i * 156})`}><rect x={110} y={-14} width={860} height={136} rx={22} {...LJ} stroke={o > 0.5 ? A.hex : C.muted} strokeWidth={10} fill={ESC} /><g transform="translate(196 54) scale(0.62)"><Basico k={i} cor={o > 0.5 ? A.hex : C.muted} /></g><Tt x={590} y={74} s={58}>{x}</Tt></g>; })}<Tt x={540} y={772} s={52} cor={A.hex} o={prog(t, c.a_licenca - 0.5, 0.2)}>e peça licença ao dono</Tt></g> : null}
          {s4 > 0.01 ? <g opacity={s4}><rect x={100} y={250} width={880} height={490} {...LJ} stroke={C.muted} strokeWidth={9} /><g {...LJ} stroke={C.text} strokeWidth={10} opacity={1 - 0.65 * rel}><rect x={150} y={310} width={260} height={190} /><path d="M280 310 V500 M150 405 H410" /><path d="M150 700 V610 H420 V700 M180 610 V560 H390 V610" /></g><g transform="translate(800 400) scale(1)"><Relg r={110 + 20 * rel} cor={rel > 0.5 ? C.warn : C.muted} t={t} /></g><Pes x={580} y={735} s={1.5} cor={rel > 0.5 ? C.warn : C.text} r={rel > 0.5 ? 1 : -1} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, per - 0.1, 0.2))} size={58}>DUAS HORAS <G>EM PÉ</G></TituloFolha>
      <TituloFolha p={prog(t, per + 0.15, 0.3) * (1 - prog(t, lst - 0.1, 0.2))} size={58}>COMECE <G>ASSIM</G></TituloFolha>
      <TituloFolha p={prog(t, lst + 0.15, 0.3) * (1 - prog(t, des - 0.1, 0.2))} size={58}>DEIXE <G>PRONTO</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.15, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>ELE NÃO OLHA <G>A SALA</G></TituloFolha>
    </div>
  );
};
