import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0313-18 — "A ilha que pede licença para pintar" (grade 13/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: fileira de casinhas com desenhos diferentes, barco na neblina, licença com amostras, prédio com varandas.
 * Folha 2 (mergulho): varanda sendo fechada, forma e cor, vidro/toldo/máquina, convenção e ata, cor do vidro e lugar da máquina, multa e desmonte, dentro e fora.
 * Desenhos simplificados; as cores viram padrões de linha.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Padrões de linha que fazem o papel das cores (0–4), num retângulo w × h com base em 0. */
const Pdr: React.FC<{ k: number; w: number; h: number }> = ({ k, w, h }) => { const p: string[] = [], f = w / 2; if (k === 0) for (let y = 26; y < h; y += 26) p.push(`M${-f} ${-y} H${f}`); if (k === 1) for (let x = -f + 26; x < f; x += 26) p.push(`M${x} 0 V${-h}`); if (k === 2) for (let y = 0; y < h + w; y += 34) { const x1 = -f + Math.max(0, y - h), y1 = Math.min(y, h), x2 = -f + Math.min(y, w), y2 = Math.max(0, y - w); p.push(`M${x1} ${-y1} L${x2} ${-y2}`); } if (k === 3) for (let y = 24; y < h; y += 40) for (let x = -f + 22; x < f - 8; x += 36) p.push(`M${x} ${-y} h4`); if (k === 4) for (let y = 30; y < h; y += 36) for (let x = -f + 24; x < f - 12; x += 38) p.push(`M${x - 9} ${-y} h18 M${x} ${-y - 9} v18`); return <path d={p.join(" ")} strokeWidth={k === 3 ? 13 : 6} />; };
/** Casinha estreita (150 × 260 + telhado, base em 0): `k` padrão; `on` 0–1 acende. */
export const Csn: React.FC<{ x: number; y: number; s?: number; k: number; on?: number; o?: number }> = ({ x, y, s = 1, k, on = 1, o = 1 }) => { const cor = on > 0.5 ? A.hex : C.muted; return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} {...LJ} stroke={C.text} strokeWidth={12 / Math.sqrt(s)}><rect x={-75} y={-260} width={150} height={260} fill={ESC} /><g stroke={cor}><Pdr k={k} w={150} h={260} /></g><path d="M-88 -260 L0 -320 L88 -260 Z" fill={ESC} /><rect x={-24} y={-100} width={48} height={100} fill={ESC} strokeWidth={9} /><rect x={-54} y={-214} width={38} height={56} fill={ESC} strokeWidth={8} /><rect x={16} y={-214} width={38} height={56} fill={ESC} strokeWidth={8} /></g>; };
/** Canal: ondas numa faixa. */
const Ond: React.FC<{ x0: number; x1: number; y: number; t: number; n?: number }> = ({ x0, x1, y, t, n = 2 }) => <g {...LJ} stroke={C.muted} strokeWidth={9}>{Array.from({ length: n }, (_, j) => { const m = Math.floor((x1 - x0) / 60); let p = `M${x0} ${y + j * 30}`; for (let i = 0; i < m; i++) p += ` q15 ${-14 * Math.cos(t * 1.8 + j)} 30 0 t30 0`; return <path key={j} d={p} />; })}</g>;
/** Prédio com varandas (380 × 560, base em 0): `u` 0–1 acende um apartamento; `td` 0–1 acende a fachada inteira. */
export const Pvd: React.FC<{ x: number; y: number; s?: number; u?: number; td?: number }> = ({ x, y, s = 1, u = 0, td = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={td > 0.5 ? A.hex : C.text} strokeWidth={13 / Math.sqrt(s)}><rect x={-190} y={-560} width={380} height={560} fill={ESC} />{[0, 1, 2, 3].map((i) => [-1, 1].map((l) => { const me = i === 2 && l === 1; return <g key={`${i}${l}`} transform={`translate(${l * 95} ${-20 - i * 134})`} stroke={me && u > 0.5 ? A.hex : td > 0.5 ? A.hex : C.text}><rect x={-72} y={-108} width={144} height={108} fill={me && u > 0.5 ? aa(0.28) : ESC} strokeWidth={9} /><path d="M-72 -46 H72 M-48 -46 V0 M-24 -46 V0 M0 -46 V0 M24 -46 V0 M48 -46 V0" strokeWidth={7} /></g>; }))}</g>;
/** Varanda ampliada (560 × 420, centro em 0): `v` vidro fecha, `to` toldo, `mq` máquina, `cv` cor do vidro, `cr`/`ct`/`cm` cores. */
export const Vrd: React.FC<{ x: number; y: number; s?: number; v?: number; to?: number; mq?: number; cv?: string; ct?: string; cm?: string; tr?: boolean }> = ({ x, y, s = 1, v = 0, to = 0, mq = 0, cv = A.hex, ct = A.hex, cm = A.hex, tr }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={C.text} strokeWidth={14 / Math.sqrt(s)}><rect x={-300} y={190} width={600} height={36} fill={ESC} /><rect x={-300} y={-226} width={600} height={36} fill={ESC} /><path d="M-280 -190 V190 M280 -190 V190" /><path d="M-120 190 V-120 H120 V190 M0 -120 V190" stroke={C.muted} strokeWidth={9} />{v > 0.02 ? <g stroke={cv} strokeWidth={11}>{[0, 1, 2, 3].map((i) => { const q = Math.max(0, Math.min(1, v * 4 - i)); return q < 0.02 ? null : <g key={i} opacity={q} transform={`translate(${-40 * (1 - q)} 0)`}><rect x={-272 + i * 136} y={-184} width={136} height={236} fill={tr ? "none" : aa(0.1)} strokeDasharray={tr ? "24 20" : undefined} /><path d={`M${-240 + i * 136} -60 l46 -56 M${-226 + i * 136} -20 l60 -74`} strokeWidth={7} opacity={tr ? 0 : 0.8} /></g>; })}</g> : null}<path d="M-280 56 H280" strokeWidth={16} />{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-240 + i * 40} 56 V190`} strokeWidth={8} />)}{to > 0.02 ? <g opacity={to} stroke={ct}><path d="M-300 -190 L-344 -96 H344 L300 -190 Z" fill={ESC} strokeWidth={13} />{[-200, -100, 0, 100, 200].map((k) => <path key={k} d={`M${k * 1.0} -188 L${k * 1.15} -98`} strokeWidth={8} />)}</g> : null}{mq > 0.02 ? <g opacity={mq} transform="translate(196 118)" stroke={cm}><rect x={-78} y={-62} width={156} height={124} rx={12} fill={ESC} strokeWidth={13} /><circle cx={-20} r={38} strokeWidth={9} /><path d="M38 -28 H60 M38 0 H60 M38 28 H60" strokeWidth={8} /></g> : null}</g>;
/** Folha com título (w × h, canto em 0). */
const Fol: React.FC<{ x: number; y: number; w: number; h: number; tit: string; ts?: number; cor?: string }> = ({ x, y, w, h, tit, ts = 54, cor = A.hex }) => <g transform={`translate(${x} ${y})`}><g {...LJ} stroke={cor} strokeWidth={13}><path d={`M0 0 H${w - 60} L${w} 60 V${h} H0 Z`} fill={ESC} /><path d={`M${w - 60} 0 V60 H${w}`} /></g><Tt x={w / 2} y={118} s={ts} cor={cor}>{tit}</Tt></g>;
/** Pessoa em linha (~100 de altura em s = 1, base em 0). */
const Gt: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={6}><circle cy={-86} r={14} fill={ESC} /><path d="M-22 0 V-40 Q-22 -64 0 -64 Q22 -64 22 -40 V0" fill={ESC} /></g>;

/* ------------------------------------------------ 1 · a ilha ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 1.0;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const neb = seg("neblina") - 0.05, lic = seg("licenca") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, neb), q2 = w(neb, lic), q3 = w(lic, vir), q4 = prog(t, vir, 0.25), X5 = [170, 355, 540, 725, 910];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_cor, s: 1.0, e: ease.inOut }, { t: c.h_sozinho, s: 1.02, e: ease.inOut }, { t: c.t_veneza, s: 1.0, e: ease.inOut }, { t: c.t_pescadores, s: 1.02, e: ease.inOut }, { t: c.t_neblina, s: 1.0, e: ease.inOut }, { t: c.p_licenca, s: 1.02, e: ease.inOut }, { t: c.p_permitidas, s: 1.0, e: ease.inOut }, { t: c.v_predio, s: 1.02, e: ease.inOut }, { t: c.v_sua, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}>{X5.map((x, i) => <Csn key={x} x={x} y={600} s={1.14} k={i} on={t > 0.3 + (i * Math.max(1.5, c.h_cor - 0.5)) / 5 ? 1 : 0} />)}<path d="M80 606 H1000" {...LJ} stroke={C.text} strokeWidth={13} /><Ond x0={90} x1={990} y={656} t={t} />{li(c.h_sozinho) > 0.02 ? <g opacity={li(c.h_sozinho)}><rect x={290} y={690} width={500} height={96} rx={24} {...LJ} stroke={C.warn} strokeWidth={12} fill={ESC} /><Tt x={540} y={757} s={56} cor={C.warn}>quem escolhe?</Tt></g> : null}</g> : null}
            {q2 > 0.01 ? <g opacity={q2}>{X5.slice(1).map((x, i) => <Csn key={x} x={x + 20} y={520} s={0.98} k={i + 1} on={i === 2 && t > c.t_neblina - 0.9 ? 1 : 0} o={i === 2 ? 1 : 1 - 0.65 * li(c.t_neblina - 0.6)} />)}<path d="M250 526 H1000" {...LJ} stroke={C.text} strokeWidth={12} /><Ond x0={90} x1={990} y={640} t={t} n={3} /><g transform={`translate(${225 + 190 * prog(t, c.t_pescadores - 0.9, 3.0, ease.inOut)} ${5 * Math.sin(t * 2)})`} opacity={li(c.t_pescadores - 0.5)}><Gt x={0} y={596} s={1.35} cor={C.text} /><path d="M-130 580 H130 Q104 646 60 650 H-60 Q-104 646 -130 580 Z" {...LJ} stroke={C.text} strokeWidth={13} fill={ESC} /></g><g {...LJ} stroke={C.muted} strokeWidth={26} opacity={0.55 * li(c.t_neblina - 0.6)}>{[250, 330, 410].map((y, i) => <path key={y} d={`M${200 + 60 * i + 26 * Math.sin(t + i)} ${y} H${560 + 40 * i}  M${820 + 20 * i} ${y + 30} H${960}`} />)}</g><Tt x={178} y={250} s={48} cor={C.text} o={li(c.t_veneza) * (1 - li(c.t_neblina - 0.6))}>Burano</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><Fol x={150} y={90} w={780} h={620} tit="licença para pintar" ts={60} cor={li(c.p_licenca) > 0.5 ? A.hex : C.muted} />{[0, 1, 2, 3, 4].map((k) => { const ok = k % 2 === 0, v = li(c.p_permitidas - 0.6 + k * 0.12); return <g key={k} transform={`translate(${262 + k * 139} 520)`} opacity={v > 0.5 && !ok ? 0.45 : 1}><g {...LJ} stroke={v > 0.5 && ok ? A.hex : C.muted} strokeWidth={11}><rect x={-54} y={-150} width={108} height={150} fill={ESC} /><Pdr k={k} w={108} h={150} /></g>{v > 0.05 ? <path d={ok ? "M-26 62 L-6 84 L34 36" : "M-26 38 L26 90 M26 38 L-26 90"} {...LJ} stroke={ok ? A.hex : C.warn} strokeWidth={15} opacity={v} /> : null}</g>; })}<Tt x={540} y={306} s={48} cor={C.text}>só estas aqui</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><path d="M100 722 H980" {...LJ} stroke={C.text} strokeWidth={13} /><Pvd x={380} y={716} s={1.05} u={li(c.v_predio)} td={li(c.v_sua)} /><g opacity={li(c.v_predio)}><path d="M572 420 H670" {...LJ} stroke={A.hex} strokeWidth={11} /><Tt x={800} y={438} s={60} cor={A.hex}>o seu</Tt></g><g opacity={li(c.v_sua)}><rect x={650} y={530} width={300} height={110} rx={24} {...LJ} stroke={C.text} strokeWidth={12} fill={ESC} /><Tt x={800} y={602} s={54} cor={C.text}>e de todos</Tt></g></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={60} cor={C.text}>vou fechar</Tt><Tt x={540} y={730} s={60} cor={C.text}>a varanda</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, neb - 0.12, 0.2))} size={58}>CADA CASA, <G>UMA COR</G></TituloFolha>
      <TituloFolha p={prog(t, neb + 0.13, 0.3) * (1 - prog(t, lic - 0.12, 0.2))} size={58}>A PORTA <G>NA NEBLINA</G></TituloFolha>
      <TituloFolha p={prog(t, lic + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>HOJE, <G>COM LICENÇA</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.05, 0.2))} size={58}>E O <G>SEU PRÉDIO?</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a varanda ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") + 0.5, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const lei = c.a_forma - 1.5, pega = c.a_toldo - 1.45, doc = c.a_convencao - 1.6, ver = c.a_ata + 1.35, mul = c.a_multa - 0.65, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, lei), q2 = w(lei, pega), q3 = w(pega, doc), q4 = w(doc, ver), q5 = w(ver, mul), q6 = w(mul, des), q7 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3);
  const k3 = (k: number) => (li(k) > 0.5 ? C.warn : C.muted), cai = prog(t, c.a_desmonta - 0.5, 0.9, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_varanda, s: 1.0, e: ease.inOut }, { t: c.a_forma, s: 1.02, e: ease.inOut }, { t: c.a_toldo, s: 1.0, e: ease.inOut }, { t: c.a_maquina, s: 1.02, e: ease.inOut }, { t: c.a_convencao, s: 1.0, e: ease.inOut }, { t: c.a_ata, s: 1.02, e: ease.inOut }, { t: c.a_multa, s: 1.0, e: ease.inOut }, { t: c.a_desmonta, s: 1.02, e: ease.inOut }, { t: c.d_dentro, s: 1.0, e: ease.inOut }, { t: c.d_fora, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Vrd x={540} y={400} s={1.3} v={prog(t, c.a_varanda - 0.5, 1.2, ease.linear)} /><Tt x={540} y={768} s={58} cor={li(c.a_varanda) > 0.5 ? A.hex : C.text}>fechar com vidro</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}>{([["forma", 310, c.a_forma], ["cor", 770, c.a_forma + 0.75]] as [string, number, number][]).map(([a, x, k], i) => <g key={a} opacity={0.35 + 0.65 * li(k)}><rect x={x - 190} y={170} width={380} height={400} rx={28} {...LJ} stroke={k3(k)} strokeWidth={14} fill={ESC} />{i ? <g transform={`translate(${x} 480)`} {...LJ} stroke={C.text} strokeWidth={11}>{[-1, 0, 1].map((j) => <g key={j} transform={`translate(${j * 104} 0)`}><rect x={-42} y={-210} width={84} height={210} fill={ESC} /><Pdr k={j + 1} w={84} h={210} /></g>)}</g> : <g {...LJ} stroke={C.text} strokeWidth={13}><rect x={x - 110} y={260} width={220} height={220} /><path d={`M${x - 110} 400 H${x + 110} M${x - 60} 400 V480 M${x} 400 V480 M${x + 60} 400 V480`} /></g>}{li(k + 0.25) > 0.03 ? <path d={`M${x - 150} 210 L${x + 150} 530`} {...LJ} stroke={C.warn} strokeWidth={20} opacity={li(k + 0.25)} /> : null}<Tt x={x} y={664} s={66} cor={li(k) > 0.5 ? C.text : C.muted}>{a}</Tt></g>)}<Tt x={540} y={760} s={50} cor={C.text} o={li(c.a_forma + 1.9)}>não por conta própria</Tt></g> : null}
          {q3 > 0.01 ? <g opacity={q3}><Vrd x={420} y={420} s={1.0} v={li(c.a_toldo - 0.5)} to={li(c.a_toldo)} mq={li(c.a_maquina)} cv={C.warn} ct={C.warn} cm={C.warn} />{([["vidro", 480, c.a_toldo - 0.5], ["toldo", 290, c.a_toldo], ["máquina", 640, c.a_maquina]] as [string, number, number][]).map(([a, y, k]) => <Tt key={a} x={882} y={y} s={50} cor={li(k) > 0.5 ? C.warn : C.muted}>{a}</Tt>)}</g> : null}
          {q4 > 0.01 ? <g opacity={q4}><g opacity={0.35 + 0.65 * li(c.a_convencao)}><Fol x={120} y={150} w={390} h={520} tit="convenção" ts={56} cor={li(c.a_convencao) > 0.5 ? A.hex : C.muted} /><path d="M170 330 H460 M170 390 H460 M170 450 H380 M170 510 H440 M170 570 H330" {...LJ} stroke={C.muted} strokeWidth={9} /></g><g opacity={0.35 + 0.65 * li(c.a_ata)}><Fol x={570} y={150} w={390} h={520} tit="ata" ts={70} cor={li(c.a_ata) > 0.5 ? A.hex : C.muted} /><g transform="translate(765 440)"><Vrd x={0} y={0} s={0.52} v={li(c.a_ata + 0.3)} /></g><Tt x={765} y={628} s={48} cor={C.text}>modelo</Tt></g></g> : null}
          {q5 > 0.01 ? <g opacity={q5}><g opacity={1}><rect x={120} y={170} width={390} height={400} rx={26} {...LJ} stroke={A.hex} strokeWidth={13} fill={ESC} /><g transform="translate(315 520)" {...LJ} stroke={A.hex} strokeWidth={11}><rect x={-120} y={-290} width={240} height={290} fill={aa(0.12)} /><path d="M-70 -90 L40 -220 M-20 -60 L80 -180" /></g><Tt x={315} y={664} s={54} cor={C.text}>cor do vidro</Tt></g><g opacity={0.35 + 0.65 * li(ver + 1.45)}><rect x={570} y={170} width={390} height={400} rx={26} {...LJ} stroke={li(ver + 1.45) > 0.5 ? A.hex : C.muted} strokeWidth={13} fill={ESC} /><g transform="translate(765 370)" {...LJ} stroke={li(ver + 1.45) > 0.5 ? A.hex : C.muted}><rect x={-130} y={-100} width={260} height={200} rx={16} fill={ESC} strokeWidth={13} /><circle cx={-34} r={62} strokeWidth={10} /><path d="M62 -46 H100 M62 0 H100 M62 46 H100" strokeWidth={10} /></g><Tt x={765} y={664} s={50} cor={C.text}>onde ela fica</Tt></g></g> : null}
          {q6 > 0.01 ? <g opacity={q6}><g opacity={0.35 + 0.65 * li(c.a_multa)}><path d="M120 170 H440 V600 L400 566 L360 600 L320 566 L280 600 L240 566 L200 600 L160 566 L120 600 Z" {...LJ} stroke={C.warn} strokeWidth={14} fill={ESC} /><Tt x={280} y={290} s={76} cor={C.warn}>multa</Tt><path d="M170 360 H390 M170 420 H330" {...LJ} stroke={C.muted} strokeWidth={10} /></g><g><Vrd x={735} y={400} s={0.78} v={1} cv={cai > 0.3 ? C.warn : A.hex} tr={cai > 0.3} />{cai > 0.02 ? <g transform={`translate(${735 + 40 * cai} ${360 + 190 * cai}) rotate(${26 * cai})`} opacity={Math.min(1, cai * 3)} {...LJ} stroke={C.warn} strokeWidth={12}><rect x={-60} y={-96} width={120} height={192} fill={ESC} /><path d="M-20 40 L30 -40" strokeWidth={8} /></g> : null}<Tt x={735} y={756} s={56} cor={li(c.a_desmonta) > 0.5 ? C.warn : C.text} o={li(c.a_desmonta)}>e desmonta</Tt></g></g> : null}
          {q7 > 0.01 ? <g opacity={q7}><path d="M100 722 H980" {...LJ} stroke={C.text} strokeWidth={13} /><Pvd x={330} y={716} s={1.05} u={li(c.d_dentro)} td={li(c.d_fora)} /><g opacity={0.35 + 0.65 * li(c.d_dentro)}><rect x={590} y={210} width={370} height={180} rx={26} {...LJ} stroke={li(c.d_dentro) > 0.5 ? A.hex : C.muted} strokeWidth={13} fill={ESC} /><Tt x={775} y={284} s={54} cor={C.text}>por dentro</Tt><Tt x={775} y={352} s={58} cor={A.hex}>sua</Tt></g><g opacity={0.35 + 0.65 * li(c.d_fora)}><rect x={590} y={450} width={370} height={180} rx={26} {...LJ} stroke={li(c.d_fora) > 0.5 ? A.hex : C.muted} strokeWidth={13} fill={ESC} /><Tt x={775} y={524} s={54} cor={C.text}>por fora</Tt><Tt x={775} y={592} s={58} cor={A.hex}>de todos</Tt></g></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, lei - 0.12, 0.2))} size={58}>O PLANO <G>DO CLIENTE</G></TituloFolha>
      <TituloFolha p={prog(t, lei + 0.13, 0.3) * (1 - prog(t, pega - 0.12, 0.2))} size={58}>A LEI <G>NÃO DEIXA</G></TituloFolha>
      <TituloFolha p={prog(t, pega + 0.13, 0.3) * (1 - prog(t, doc - 0.12, 0.2))} size={58}>ISSO <G>PEGA TUDO</G></TituloFolha>
      <TituloFolha p={prog(t, doc + 0.13, 0.3) * (1 - prog(t, ver - 0.12, 0.2))} size={58}>PEÇA <G>OS DOIS</G></TituloFolha>
      <TituloFolha p={prog(t, ver + 0.13, 0.3) * (1 - prog(t, mul - 0.12, 0.2))} size={58}>CONFIRA <G>O PADRÃO</G></TituloFolha>
      <TituloFolha p={prog(t, mul + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>SENÃO, <G>PAGA E DESFAZ</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>SUA E <G>DE TODOS</G></TituloFolha>
    </div>
  );
};
