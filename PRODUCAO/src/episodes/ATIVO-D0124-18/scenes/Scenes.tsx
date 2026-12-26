import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, TRACO, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0124-18 — "O cadeado que ninguém abria" (grade 24/01/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a vitrine, o cadeado e o prêmio. Folha 2: o cadeado em corte, 51 horas em 16 dias. Folha 3: a porta do cliente e a cópia.
 * Folha 4 (mergulho): quem tem cópia, o que foi recolhido e o segredo novo. Folha 5: os dois tempos. Fontes na Parte A do roteiro.
 * Desenho original e simplificado: não mostra como abrir fechadura.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 390, y: 600, w: 300, h: 220 }, TELA = { x: 60, y: 60, w: 960, h: 760 };
const Cx: React.FC<{ x: number; y: number; w: number; h: number; cor?: string; children?: React.ReactNode }> = ({ x, y, w, h, cor = C.text, children }) => <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill={ESC} stroke={cor} strokeWidth={10} />{children}</g>;

/** Cadeado (centro do corpo em 0, 340 × 280); `ab` abre a haste. */
export const Cadeado: React.FC<{ p?: number; ab?: number; cor?: string; s?: number }> = ({ p = 1, ab = 0, cor = C.text, s = 1 }) => <g transform={`scale(${s})`}><g transform={`translate(0 ${-54 * ab}) rotate(${-24 * ab} 100 -140)`}><Tr d="M-100 -130 V-210 C-100 -330 100 -330 100 -210 V-130" p={p} w={34} cor={cor} /></g><rect x={-170} y={-140} width={340} height={280} rx={34} fill={ESC} opacity={p} /><Tr d="M-136 -140 H136 Q170 -140 170 -106 V106 Q170 140 136 140 H-136 Q-170 140 -170 106 V-106 Q-170 -140 -136 -140 Z" p={p} w={13} cor={cor} /><Tr d="M0 -44 A30 30 0 1 1 -1 -44 M0 16 V74" p={p} w={13} cor={cor} /></g>;
/** Chave deitada (argola em 0, ponta em x = 210). */
export const Chave: React.FC<{ cor?: string; s?: number; r?: number }> = ({ cor = C.text, s = 1, r = 0 }) => <g transform={`rotate(${r}) scale(${s})`} fill="none" stroke={cor} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round"><circle r={44} /><path d="M46 0 H210 M160 4 V40 M200 4 V46" /></g>;
/** Mecanismo em corte: oito lâminas que se alinham com `k`. */
const Corte: React.FC<{ k: number; ok: number }> = ({ k, ok }) => { const cor = ok > 0.5 ? A.hex : LINHA; return <g><circle r={222} fill={ESC} stroke={cor} strokeWidth={13} /><circle r={150} fill="none" stroke={C.muted} strokeWidth={7} strokeDasharray="14 14" />{Array.from({ length: 8 }, (_, i) => { const q = Math.min(1, Math.max(0, k * 8 - i)), d = (i % 2 ? 40 : -34) * (1 - q); return <g key={i} transform={`rotate(${i * 45})`}><rect x={-13} y={-196 + d * 0.5} width={26} height={122} rx={8} fill={q > 0.95 ? A.hex : ESC} fillOpacity={q > 0.95 ? 0.35 : 1} stroke={q > 0.95 ? A.hex : C.text} strokeWidth={8} /><path d="M-13 -150 H13" transform={`translate(0 ${d * 0.5})`} stroke={q > 0.95 ? A.hex : C.warn} strokeWidth={9} /></g>; })}<circle r={52} fill={ESC} stroke={cor} strokeWidth={11} /></g>; };

/* ------------------------------------------------ 1 · a vitrine ------------------------------------------------ */
export const Vitrine: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.p_hobbs - 2.6;
  if (t > fim + 0.4) return null;
  const an = prog(t, c.h_anos - 1.0, 1.2, ease.inOut), pr = prog(t, c.t_premio - 0.3, 0.35), du = prog(t, c.t_duzentos - 0.25, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_londres, s: 1.0, e: ease.inOut }, { t: c.h_cadeado, s: 1.04, e: ease.inOut }, { t: c.t_premio, s: 1.0, e: ease.inOut }, { t: c.t_duzentos, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Tr d="M130 150 H950 V640 H130 Z M100 640 H980 M130 150 L170 70 H910 L950 150" p={prog(t, -0.7, 0.9)} w={11} />{[0, 1, 2, 3, 4].map((i) => <Tr key={i} d={`M${294 + i * 164 - 164} 150 A82 50 0 0 0 ${294 + i * 164} 150`} p={prog(t, -0.6 + i * 0.08, 0.7)} w={9} cor={C.muted} />)}
          <g transform="translate(340 480)"><Cadeado s={0.82} p={prog(t, -0.7, 0.9)} cor={prog(t, c.h_cadeado - 0.25, 0.2) > 0.5 ? A.hex : C.text} /></g>
          <Cx x={720} y={410} w={380} h={320} cor={pr > 0.5 ? A.hex : C.muted}><Tt x={0} y={-70} s={58} cor={pr > 0.5 ? A.hex : C.muted}>{pr > 0.5 ? "PRÊMIO" : "DESAFIO"}</Tt><Tt x={0} y={24} s={96} o={du}>200</Tt><Tt x={0} y={96} s={54} o={du}>guinéus</Tt>{du < 0.5 ? <path d="M-130 0 H130 M-130 50 H130 M-130 100 H60" stroke={C.muted} strokeWidth={11} strokeLinecap="round" opacity={0.7 * (1 - 2 * du)} /> : null}</Cx>
          <Tr d="M130 690 V722 M950 690 V722 M130 706 H950" p={an} w={8} cor={A.hex} /><Tt x={540} y={776} s={56} cor={A.hex} o={an}>mais de 60 anos ali</Tt>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_premio - 0.6, 0.2))} size={58}>O DESAFIO DA <G>VITRINE</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_premio - 0.35, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>ABRIU, LEVA O <G>PRÊMIO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · Hobbs ------------------------------------------------ */
export const Hobbs: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.p_hobbs - 2.45, fim = c.v_porta - 0.6;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const k = prog(t, c.p_hobbs, Math.max(0.8, c.p_abriu - c.p_hobbs - 0.25), ease.linear), ok = prog(t, c.p_abriu - 0.2, 0.25), d = Math.round(16 * prog(t, c.p_horas - 0.2, Math.max(0.5, c.p_dezesseis - c.p_horas + 0.3), ease.linear));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.p_hobbs, s: 1.03, e: ease.inOut }, { t: c.p_horas, s: 1.0, e: ease.inOut }, { t: c.p_abriu, s: 1.05, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform="translate(330 340)"><Corte k={k} ok={ok} /></g><Tt x={330} y={680} s={66} cor={ok > 0.5 ? A.hex : C.text}>{ok > 0.5 ? "aberto" : "1851"}</Tt>
          <Tt x={780} y={190} s={104} cor={A.hex} o={prog(t, c.p_hobbs - 0.1, 0.3)}>{`${Math.round(51 * k)} h`}</Tt>
          <g opacity={prog(t, c.p_horas - 0.4, 0.3)}>{Array.from({ length: 16 }, (_, i) => <rect key={i} x={612 + (i % 4) * 86} y={250 + Math.floor(i / 4) * 86} width={72} height={72} rx={12} fill={i < d ? A.hex : ESC} fillOpacity={i < d ? 0.85 : 1} stroke={i < d ? A.hex : C.muted} strokeWidth={7} />)}<Tt x={780} y={680} s={66} cor={d > 15 ? A.hex : C.text}>{`${d} dias`}</Tt></g>
          <Tr d="M330 740 H780" p={ok} w={9} cor={A.hex} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.p_abriu - 0.5, 0.2))} size={58}><G>HOBBS</G>, O CHAVEIRO</TituloFolha>
      <TituloFolha p={prog(t, c.p_abriu - 0.25, 0.25) * (1 - prog(t, fim, 0.2))} size={62}>E <G>ABRIU</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 3 · a porta do cliente ------------------------------------------------ */
export const PortaC: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_porta - 0.45;
  const mg = prog(t, c.a_inquilino - 2.0, 0.75, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.a_inquilino - 2.4, 0.3), en = prog(t, c.v_porta, 0.5, ease.inOut), gi = prog(t, c.v_segundos - 0.5, 0.35), ab = prog(t, c.v_segundos - 0.1, 0.5, ease.out), cp = prog(t, c.v_copia - 0.25, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_segundos, s: 1.04, e: ease.inOut }, { t: c.v_copia, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros}><Tr d="M90 780 H990 M360 780 V90 H720 V780" p={prog(t, ini, 0.6)} w={12} /><rect x={372} y={102} width={336} height={678} fill={aa(0.16 * ab)} /><path d={`M720 90 L${360 + 230 * ab} ${90 + 46 * ab} V${780 + 24 * ab} L720 780 Z`} fill={ESC} stroke={C.text} strokeWidth={11} strokeLinejoin="round" /><circle cx={420 + 215 * ab} cy={450} r={26} fill={ESC} stroke={ab > 0.5 ? C.warn : C.text} strokeWidth={10} />
            <g transform={`translate(${70 + 125 * en + 215 * ab} 450)`}><Chave cor={C.warn} s={0.95} r={-28 * gi * (1 - ab)} /></g>
            <Tt x={208} y={300} s={104} cor={C.warn} o={ab}>2 s</Tt><Tt x={860} y={400} s={54} cor={C.warn} o={cp}>cópia</Tt><Tt x={860} y={462} s={54} cor={C.warn} o={cp}>antiga</Tt></g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={540} y={690} s={46} cor={A.hex}>CÓPIAS</Tt><path d="M430 734 H650 M430 776 H590" stroke={C.muted} strokeWidth={9} strokeLinecap="round" /></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.v_copia - 0.6, 0.2))} size={58}>E A PORTA <G>DELE</G>?</TituloFolha>
      <TituloFolha p={prog(t, c.v_copia - 0.35, 0.3) * (1 - prog(t, c.a_inquilino - 2.0, 0.2))} size={58}>BASTA UMA <G>CÓPIA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 4 e 5 · a lista e os dois tempos ------------------------------------------------ */
export const Copias: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_inquilino - 1.45, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const des = prog(t, c.d_hobbs - 0.55, 0.35), met = 1 - des, seg = prog(t, c.a_segredo - 0.3, 0.35), nova = prog(t, c.d_copia + 0.9, 0.4), esq = prog(t, c.d_copia - 0.3, 0.3);
  const R: [string, number, boolean][] = [["inquilino", c.a_inquilino, true], ["pedreiro", c.a_pedreiro, true], ["vizinha", c.a_vizinha, false], ["imobiliária", c.a_imobiliaria, true]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_pedreiro, s: 1.03, e: ease.inOut }, { t: c.a_lista, s: 1.0, e: ease.inOut }, { t: c.a_recolha, s: 1.03, e: ease.inOut }, { t: c.a_segredo, s: 1.0, e: ease.inOut }, { t: c.d_hobbs, s: 1.0, e: ease.inOut }, { t: c.d_copia, s: 1.04, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {met > 0.01 ? <g opacity={met}><Tr d="M90 60 H990 V600 H90 Z M90 195 H990 M90 330 H990 M90 465 H990" p={prog(t, ini, 0.6)} w={9} cor={C.muted} />
            {R.map(([k, at, volta], i) => { const p = prog(t, at - 0.3, 0.3), q = prog(t, c.a_recolha - 0.15 + 0.15 * i, 0.25), y = 127 + i * 135, cor = q > 0.5 ? (volta ? A.hex : seg > 0.5 ? C.muted : C.warn) : C.text; return p < 0.02 ? null : <g key={k} opacity={p}><g transform={`translate(160 ${y})`}><Chave cor={cor} s={0.62} /></g><text x={330} y={y + 20} fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={58}>{k}</text>
              <rect x={760} y={y - 44} width={190} height={88} rx={20} fill={q > 0.5 && volta ? A.hex : ESC} stroke={q > 0.5 ? cor : C.muted} strokeWidth={8} opacity={prog(t, c.a_lista - 0.25 + 0.1 * i, 0.25)} />{q > 0.02 ? volta ? <Tr d={`M820 ${y} L846 ${y + 24} L892 ${y - 24}`} p={q} w={14} cor={DS.cor.acento.ink} /> : <Tt x={855} y={y + 22} s={62} cor={cor} o={q}>?</Tt> : null}</g>; })}
            {seg > 0.02 ? <g opacity={seg}><Cx x={540} y={705} w={900} h={140} cor={A.hex}><g transform="translate(-360 14)"><Cadeado s={0.27} cor={A.hex} /></g><text x={-290} y={20} fill={A.hex} fontFamily={F.sans} fontWeight={800} fontSize={56}>{t < c.a_mudanca - 0.25 ? "segredo novo" : "novo antes da mudança"}</text></Cx></g> : null}</g> : null}
          {des > 0.01 ? <g opacity={des}><text x={110} y={140} fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={58}>Hobbs</text><text x={970} y={140} textAnchor="end" fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={58} opacity={prog(t, c.d_hobbs + 0.4, 0.3)}>16 dias</text>{Array.from({ length: 16 }, (_, i) => <rect key={i} x={110 + i * 54} y={176} width={44} height={84} rx={9} fill={C.muted} opacity={prog(t, c.d_hobbs - 0.1 + i * 0.05, 0.15)} />)}
            <g opacity={esq}><text x={110} y={380} fill={C.warn} fontFamily={F.sans} fontWeight={800} fontSize={58}>cópia esquecida</text><text x={970} y={380} textAnchor="end" fill={C.warn} fontFamily={F.sans} fontWeight={800} fontSize={58}>0</text><rect x={110} y={416} width={860} height={84} rx={14} fill="none" stroke={C.warn} strokeWidth={8} strokeDasharray="22 16" /></g>
            {nova > 0.02 ? <g opacity={nova}><Cx x={540} y={670} w={860} h={190} cor={A.hex}><g transform="translate(-320 22)"><Cadeado s={0.38} cor={A.hex} /></g><text x={-220} y={22} fill={A.hex} fontFamily={F.sans} fontWeight={800} fontSize={64}>troque o segredo</text></Cx></g> : null}</g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_lista - 0.7, 0.2))} size={58}>QUEM TEVE <G>CÓPIA</G>?</TituloFolha>
      <TituloFolha p={prog(t, c.a_lista - 0.45, 0.3) * (1 - prog(t, c.a_segredo - 0.65, 0.2))} size={58}>FAÇA A <G>LISTA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_segredo - 0.4, 0.3) * (1 - prog(t, c.d_hobbs - 0.8, 0.2))} size={58}>TROQUE O <G>SEGREDO</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_hobbs - 0.4, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>A CÓPIA <G>NÃO ESPERA</G></TituloFolha>
    </div>
  );
};
