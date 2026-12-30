import React from "react";
import { DS, C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Prancha, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0316-18 — "O envelope de barro" (grade 16/03/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: placa de barro, placa entrando no envelope, texto repetido com selos e a comparação, foto da assinatura colada.
 * Folha 2 (mergulho): imagem copiada em outro papel, envelope digital com cadeado e alerta, conta gratuita e conferência, arquivo original × papel, desenho e prova.
 * Escrita e telas simplificadas; desenhos ilustrativos.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 370, y: 540, w: 340, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Marcas em cunha: `n` linhas de `w` px a partir de (0,0). */
const Cun: React.FC<{ w: number; n: number; p?: number; cor: string }> = ({ w, n, p = 1, cor }) => <g {...LJ} stroke={cor} strokeWidth={8}>{Array.from({ length: n }, (_, l) => Array.from({ length: Math.floor(w / 52) }, (_, i) => { const k = (l * 7 + i * 3) % 4, x = 18 + i * 52, y = l * 58; return p * n > l + i / (w / 52) ? <path key={`${l}-${i}`} d={k === 0 ? `M${x} ${y} l12 10 l12 -10 M${x + 12} ${y + 10} V${y + 34}` : k === 1 ? `M${x} ${y + 6} L${x} ${y + 26} L${x + 28} ${y + 16} Z` : k === 2 ? `M${x} ${y} l12 10 l12 -10 M${x} ${y + 20} l12 10 l12 -10` : `M${x + 24} ${y} L${x + 4} ${y + 16} L${x + 24} ${y + 32}`} /> : null; }))}</g>;
/** Placa de barro (w × h, centro em 0) com escrita: `p` 0–1 escreve. */
export const Plb: React.FC<{ x: number; y: number; w?: number; h?: number; p?: number; on?: number; n?: number; o?: number }> = ({ x, y, w = 380, h = 460, p = 1, on = 0, n = 6, o = 1 }) => <g transform={`translate(${x} ${y})`} opacity={o}><path d={`M${-w / 2 + 40} ${-h / 2} Q0 ${-h / 2 - 14} ${w / 2 - 40} ${-h / 2} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 40} Q${w / 2 + 12} 0 ${w / 2} ${h / 2 - 40} Q${w / 2} ${h / 2} ${w / 2 - 40} ${h / 2} Q0 ${h / 2 + 14} ${-w / 2 + 40} ${h / 2} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 40} Q${-w / 2 - 12} 0 ${-w / 2} ${-h / 2 + 40} Q${-w / 2} ${-h / 2} ${-w / 2 + 40} ${-h / 2} Z`} {...LJ} stroke={on > 0.5 ? A.hex : C.text} strokeWidth={14} fill={ESC} /><g transform={`translate(${-w / 2 + 34} ${-h / 2 + 56})`}><Cun w={w - 70} n={n} p={p} cor={on > 0.5 ? A.hex : C.muted} /></g></g>;
/** Selo de testemunha (círculo com figura). */
const Sel: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => p < 0.03 ? null : <g transform={`translate(${x} ${y}) scale(${1.4 - 0.4 * p})`} opacity={p} {...LJ} stroke={A.hex} strokeWidth={10}><circle r={44} fill={ESC} /><circle cy={-14} r={11} /><path d="M-20 24 Q-20 4 0 4 Q20 4 20 24" /></g>;
/** Rabisco de assinatura (~260 px de largura, centro em 0). */
export const Asn: React.FC<{ x: number; y: number; s?: number; cor: string; o?: number }> = ({ x, y, s = 1, cor, o = 1 }) => <path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} d="M-130 24 Q-96 -64 -72 -30 Q-52 6 -84 24 Q-104 30 -92 2 Q-60 -34 -34 -6 Q-22 12 -8 -8 Q8 -34 18 -4 Q26 18 46 -6 Q62 -28 72 0 Q84 22 130 -14" {...LJ} stroke={cor} strokeWidth={11} />;
/** Documento (w × h, canto em 0) com título. */
export const Doc: React.FC<{ x: number; y: number; w?: number; h?: number; tit: string; cor?: string; children?: React.ReactNode; o?: number }> = ({ x, y, w = 370, h = 500, tit, cor = C.text, children, o = 1 }) => <g transform={`translate(${x} ${y})`} opacity={o}><path d={`M0 0 H${w - 60} L${w} 60 V${h} H0 Z`} {...LJ} stroke={cor} strokeWidth={14} fill={ESC} /><Tt x={w / 2 - 14} y={84} s={52} cor={C.text}>{tit}</Tt><path d={`M36 134 H${w - 36} M36 184 H${w - 36} M36 234 H${w - 90}`} {...LJ} stroke={C.muted} strokeWidth={12} />{children}</g>;
/** Cadeado (~110 × 130, centro em 0): `a` 0–1 abre. */
export const Cdd: React.FC<{ x: number; y: number; s?: number; cor: string; a?: number }> = ({ x, y, s = 1, cor, a = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={12}><path transform={`rotate(${-28 * a} 32 -8)`} d="M-32 -8 V-38 A32 32 0 0 1 32 -38 V-8" /><rect x={-54} y={-10} width={108} height={84} rx={14} fill={ESC} /><path d="M0 22 V44" /></g>;

/* ------------------------------------------------ 1 · o barro ------------------------------------------------ */
export const Folha1: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues, seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0, X = seg("acao") + 0.35;
  const mg = prog(t, X - 0.8, 0.5, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, X - 1.05, 0.2);
  const pla = seg("placa") - 0.05, fo = seg("fora") - 0.05, vir = seg("virada") - 0.05, li = (k: number) => prog(t, k - 0.35, 0.3);
  const w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(-0.5, pla), q2 = w(pla, fo), q3 = w(fo, vir), q4 = prog(t, vir, 0.25), entra = prog(t, c.t_envelope - 0.9, 0.9, ease.inOut), sai = prog(t, c.p_comparar - 0.9, 0.7, ease.inOut), racha = li(c.p_briga + 0.6);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_anos, s: 1.0, e: ease.inOut }, { t: c.h_provar, s: 1.02, e: ease.inOut }, { t: c.t_acordo, s: 1.0, e: ease.inOut }, { t: c.t_placa, s: 1.02, e: ease.inOut }, { t: c.t_envelope, s: 1.0, e: ease.inOut }, { t: c.p_fora, s: 1.02, e: ease.inOut }, { t: c.p_selos, s: 1.0, e: ease.inOut }, { t: c.p_briga, s: 1.02, e: ease.inOut }, { t: c.p_comparar, s: 1.0, e: ease.inOut }, { t: c.v_foto, s: 1.02, e: ease.inOut }, { t: c.v_cola, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.94 * card)}>
            {q1 > 0.01 ? <g opacity={q1}><Plb x={540} y={360} w={500} h={540} n={8} p={0.4 + 0.6 * prog(t, -0.2, 1.6, ease.linear)} on={li(c.h_provar)} /><Tt x={540} y={744} s={62} cor={li(c.h_provar) > 0.5 ? A.hex : C.text}>{li(c.h_provar) > 0.5 ? "um contrato de barro" : "4 mil anos atrás"}</Tt></g> : null}
            {q2 > 0.01 ? <g opacity={q2}><g opacity={0.3 + 0.7 * li(c.t_envelope - 0.9)}><path d="M610 200 H970 V640 H610 Z" {...LJ} stroke={A.hex} strokeWidth={15} fill={ESC} strokeDasharray={entra > 0.95 ? undefined : "30 20"} /></g><Plb x={290 + 500 * entra} y={420} w={300} h={380} n={5} p={prog(t, pla + 0.1, Math.max(1.0, c.t_placa - pla), ease.linear)} on={0} o={1 - 0.45 * li(c.t_envelope + 0.3)} /><Tt x={290} y={720} s={58} cor={C.text} o={li(c.t_placa) * (1 - 0.6 * entra)}>a placa</Tt><Tt x={790} y={720} s={58} cor={A.hex} o={li(c.t_envelope - 0.5)}>o envelope</Tt></g> : null}
            {q3 > 0.01 ? <g opacity={q3}><g transform={`translate(${-235 * sai} 0)`}><Plb x={540} y={390} w={420} h={500} n={5} p={prog(t, fo + 0.1, Math.max(1.0, c.p_fora + 1.4 - fo), ease.linear)} on={li(c.p_fora + 1.2)} /><Sel x={430} y={585} p={li(c.p_selos - 0.3)} /><Sel x={540} y={585} p={li(c.p_selos - 0.1)} /><Sel x={650} y={585} p={li(c.p_selos + 0.1)} />{racha > 0.03 ? <path d="M560 140 L510 250 L580 330 L520 440 L590 530 L550 650" {...LJ} stroke={C.warn} strokeWidth={15} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - racha} /> : null}</g>{sai > 0.03 ? <g opacity={sai}><Plb x={800} y={390} w={320} h={400} n={5} p={1} on={li(c.p_comparar)} /><path d="M566 372 H610 M566 410 H610" {...LJ} stroke={A.hex} strokeWidth={15} /></g> : null}<Tt x={540} y={748} s={58} cor={li(c.p_comparar) > 0.5 ? A.hex : C.text} o={li(c.p_fora + 0.6)}>{li(c.p_comparar) > 0.5 ? "são iguais?" : li(c.p_briga) > 0.5 ? "deu briga? quebra" : "o mesmo texto por fora"}</Tt></g> : null}
            {q4 > 0.01 ? <g opacity={q4}><Doc x={320} y={110} w={440} h={540} tit="proposta"><path d="M60 440 H380" {...LJ} stroke={C.muted} strokeWidth={9} /></Doc><g transform={`translate(${200 * (1 - prog(t, c.v_cola - 0.7, 0.6, ease.out))} ${-150 * (1 - prog(t, c.v_cola - 0.7, 0.6, ease.out))})`}><rect x={370} y={430} width={340} height={150} rx={12} {...LJ} stroke={li(c.v_cola) > 0.5 ? C.warn : C.text} strokeWidth={11} fill={ESC} strokeDasharray="24 16" /><Asn x={540} y={508} cor={li(c.v_cola) > 0.5 ? C.warn : C.text} /></g><Tt x={540} y={748} s={58} cor={C.warn} o={li(c.v_cola)}>isso prova o quê?</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={aa(1)} strokeWidth={9} /><Tt x={540} y={656} s={56} cor={C.text}>quase</Tt><Tt x={540} y={730} s={60} cor={C.text}>nada</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, pla - 0.12, 0.2))} size={58}>COMO <G>PROVAR?</G></TituloFolha>
      <TituloFolha p={prog(t, pla + 0.13, 0.3) * (1 - prog(t, fo - 0.12, 0.2))} size={58}>NA <G>MESOPOTÂMIA</G></TituloFolha>
      <TituloFolha p={prog(t, fo + 0.13, 0.3) * (1 - prog(t, vir - 0.12, 0.2))} size={58}>ESCRITO <G>DUAS VEZES</G></TituloFolha>
      <TituloFolha p={prog(t, vir + 0.13, 0.3) * (1 - prog(t, X - 1.05, 0.2))} size={58}>A FOTO <G>COLADA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a prova ------------------------------------------------ */
export const Folha2: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const ini = seg("acao") - 0.1, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const dig = c.a_digital - 0.75, gov = c.a_gratuita - 1.9, pro = c.a_proposta - 0.3, des = seg("desfecho") - 0.05, w = (a: number, b: number) => prog(t, a, 0.25) * (1 - prog(t, b - 0.1, 0.22));
  const q1 = w(ini, dig), q2 = w(dig, gov), q3 = w(gov, pro), q4 = w(pro, des), q5 = prog(t, des, 0.25), li = (k: number) => prog(t, k - 0.35, 0.3), copia = prog(t, c.a_imagem + 0.1, 0.7, ease.inOut), mud = li(c.a_virgula);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_imagem, s: 1.0, e: ease.inOut }, { t: c.a_digital, s: 1.02, e: ease.inOut }, { t: c.a_assinou, s: 1.0, e: ease.inOut }, { t: c.a_virgula, s: 1.02, e: ease.inOut }, { t: c.a_gratuita, s: 1.0, e: ease.inOut }, { t: c.a_validar, s: 1.02, e: ease.inOut }, { t: c.a_proposta, s: 1.0, e: ease.inOut }, { t: c.a_original, s: 1.02, e: ease.inOut }, { t: c.d_desenho, s: 1.0, e: ease.inOut }, { t: c.d_prova, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {q1 > 0.01 ? <g opacity={q1}><Doc x={115} y={110} w={380} h={530} tit="proposta" /><Doc x={585} y={110} w={380} h={530} tit="outro papel" cor={copia > 0.9 ? C.warn : C.text} /><Asn x={305} y={500} cor={C.text} /><Asn x={305 + 470 * copia} y={500 - 130 * Math.sin(copia * Math.PI)} cor={C.warn} o={copia > 0.02 ? 1 : 0} /><Tt x={540} y={744} s={58} cor={C.warn} o={li(c.a_imagem)}>copia e cola</Tt></g> : null}
          {q2 > 0.01 ? <g opacity={q2}><rect x={90} y={90} width={520} height={600} rx={30} {...LJ} stroke={mud > 0.5 ? C.warn : A.hex} strokeWidth={16} fill={ESC} /><Doc x={170} y={150} w={360} h={450} tit="contrato"><path d="M36 284 H320 M36 334 H240" {...LJ} stroke={C.muted} strokeWidth={12} />{mud > 0.4 ? <g><circle cx={262} cy={334} r={36} {...LJ} stroke={C.warn} strokeWidth={10} /><path d="M264 322 V336 L254 350" {...LJ} stroke={C.warn} strokeWidth={11} /></g> : null}</Doc><Cdd x={350} y={640} s={1.15} cor={mud > 0.5 ? C.warn : A.hex} a={mud} />{([["quem assinou", c.a_assinou, A.hex], [mud > 0.5 ? "algo mudou!" : "se algo mudou", c.a_virgula, C.warn]] as [string, number, string][]).map(([a, k, q], i) => <g key={i} transform={`translate(0 ${i * 220})`} opacity={0.4 + 0.6 * li(k)}><rect x={646} y={170} width={330} height={150} rx={20} {...LJ} stroke={li(k) > 0.5 ? q : C.muted} strokeWidth={12} fill={ESC} /><Tt x={811} y={262} s={44} cor={li(k) > 0.5 ? q : C.text}>{a}</Tt></g>)}</g> : null}
          {q3 > 0.01 ? <g opacity={q3}><g><rect x={150} y={90} width={330} height={600} rx={46} {...LJ} stroke={C.text} strokeWidth={15} fill={ESC} /><Tt x={315} y={214} s={50} cor={C.text}>conta do</Tt><Tt x={315} y={278} s={50} cor={C.text}>governo</Tt><Asn x={315} y={400} s={0.85} cor={A.hex} /><rect x={186} y={500} width={258} height={104} rx={24} {...LJ} stroke={li(c.a_gratuita) > 0.5 ? A.hex : C.muted} strokeWidth={12} fill={li(c.a_gratuita) > 0.5 ? A.hex : ESC} /><Tt x={315} y={570} s={54} cor={li(c.a_gratuita) > 0.5 ? DS.cor.acento.ink : C.text}>gratuita</Tt></g><g opacity={0.35 + 0.65 * li(c.a_validar - 1.7)}><rect x={550} y={150} width={420} height={420} rx={22} {...LJ} stroke={li(c.a_validar - 0.7) > 0.5 ? A.hex : C.text} strokeWidth={15} fill={ESC} /><path d="M550 236 H970" {...LJ} stroke={C.muted} strokeWidth={8} /><Tt x={760} y={212} s={46} cor={C.muted}>site oficial</Tt><Tt x={760} y={356} s={88} cor={li(c.a_validar - 0.7) > 0.5 ? A.hex : C.text}>Validar</Tt><circle cx={760} cy={476} r={58} {...LJ} stroke={A.hex} strokeWidth={13} opacity={li(c.a_validar)} /><path d="M732 478 L754 502 L792 452" {...LJ} stroke={A.hex} strokeWidth={14} opacity={li(c.a_validar)} /></g></g> : null}
          {q4 > 0.01 ? <g opacity={q4}><Doc x={115} y={110} w={380} h={530} tit="arquivo" cor={li(c.a_original) > 0.5 ? A.hex : C.text}><Cdd x={190} y={380} s={1.35} cor={A.hex} /></Doc><Tt x={305} y={744} s={58} cor={li(c.a_original) > 0.5 ? A.hex : C.text}>{li(c.a_original) > 0.5 ? "guarde este" : "peça assim"}</Tt><g opacity={0.35 + 0.65 * li(c.a_original + 1.4)}><path d="M640 330 V130 H900 V330 M600 330 H940 Q970 330 970 360 V540 H570 V360 Q570 330 600 330 Z M640 470 H900 V640 H640 Z" {...LJ} stroke={C.text} strokeWidth={14} fill={ESC} /><path d="M684 190 H856 M684 240 H820 M684 530 H856 M684 584 H820" {...LJ} stroke={C.muted} strokeWidth={11} />{li(c.a_original + 3.0) > 0.03 ? <path d="M620 200 L920 600 M920 200 L620 600" {...LJ} stroke={C.warn} strokeWidth={24} opacity={li(c.a_original + 3.0)} /> : null}<Tt x={770} y={744} s={58} cor={C.warn} o={li(c.a_original + 1.4)}>impresso, não</Tt></g></g> : null}
          {q5 > 0.01 ? <g opacity={q5}>{[0, 1].map((i) => { const k = i ? c.d_prova : c.d_desenho, v = i ? A.hex : C.text; return <g key={i} opacity={(i ? 0.35 + 0.65 * li(c.d_prova - 0.7) : 1 - 0.35 * li(c.d_prova))}><rect x={110 + i * 460} y={130} width={400} height={450} rx={24} {...LJ} stroke={li(k) > 0.5 ? v : C.muted} strokeWidth={15} fill={ESC} />{i ? <><Asn x={770} y={260} s={1.1} cor={A.hex} /><Cdd x={770} y={430} s={1.5} cor={A.hex} /></> : <Asn x={310} y={360} s={1.25} cor={C.text} />}<Tt x={310 + i * 460} y={690} s={68} cor={li(k) > 0.5 ? v : C.text}>{i ? "prova" : "desenho"}</Tt></g>; })}</g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, dig - 0.12, 0.2))} size={58}>QUALQUER UM <G>COPIA</G></TituloFolha>
      <TituloFolha p={prog(t, dig + 0.13, 0.3) * (1 - prog(t, gov - 0.12, 0.2))} size={58}>O ENVELOPE <G>DE HOJE</G></TituloFolha>
      <TituloFolha p={prog(t, gov + 0.13, 0.3) * (1 - prog(t, pro - 0.12, 0.2))} size={58}>ASSINE E <G>CONFIRA</G></TituloFolha>
      <TituloFolha p={prog(t, pro + 0.13, 0.3) * (1 - prog(t, des - 0.12, 0.2))} size={58}>GUARDE <G>O ARQUIVO</G></TituloFolha>
      <TituloFolha p={prog(t, des + 0.13, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>DESENHO OU <G>PROVA?</G></TituloFolha>
    </div>
  );
};
