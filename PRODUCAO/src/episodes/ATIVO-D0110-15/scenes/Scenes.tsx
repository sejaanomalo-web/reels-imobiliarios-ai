import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0110-15 — "O risco do cirurgião" (grade 10/01/2027 · 15h · FORA DA BOLHA · Planta técnica v2).
 * Folha 1: a caneta marca o joelho e o paciente confirma. Folha 2: a pausa com três conferências. Folha 3: mesmo com exame, conferem (mergulho no risco).
 * Folha 4: o andar e a garagem, o apartamento e a vaga circulados, a leitura em voz alta. Folha 5: o erro achado no papel.
 * Fonte: The Joint Commission, Universal Protocol. Planta e números ilustrativos.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 34, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.03em" opacity={fade(p)}>{texto}</text>
);
const Gente: React.FC<{ x: number; y: number; s?: number; cor?: string; cheio?: boolean; o?: number }> = ({ x, y, s = 1, cor = C.text, cheio = false, o = 1 }) => o < 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-25 28 C-25 -3 25 -3 25 28 Z" fill={cheio ? cor : "#07080A"} stroke={cor} strokeWidth={5} strokeLinejoin="round" /><circle cy={-16} r={13} fill={cheio ? cor : "#07080A"} stroke={cor} strokeWidth={5} /></g>
);

/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;
const Ok: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${p})`}><circle r={30} fill={A.hex} /><path d="M-13 1 l9 10 l18 -22" fill="none" stroke="#01290B" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>;

/** Paciente deitado em traço técnico, com um joelho dobrado em (560, 250). */
export const Paciente: React.FC<{ p?: number }> = ({ p = 1 }) => <g><Tr d="M40 470 H860" p={p} cor={LINHA} w={10} /><Tr d="M90 470 V590 M810 470 V590" p={p} w={8} /><Tr d="M118 398 a50 50 0 1 0 100 0 a50 50 0 1 0 -100 0" p={p} w={8} fill="#07080A" /><Tr d="M236 462 V390 Q236 360 270 360 H430 L532 222 Q556 194 590 214 Q618 232 604 262 L560 340 M430 462 H236 M430 462 L540 330 L612 452 H690 V424 L650 420 L600 268" p={p} w={8} /><Tr d="M300 392 L392 420 L470 404" p={p} w={7} cor={C.muted} /></g>;
const Caneta: React.FC<{ x: number; y: number; o?: number }> = ({ x, y, o = 1 }) => o < 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(38)`} opacity={o} stroke={C.text} strokeWidth={6} strokeLinejoin="round"><path d="M0 0 L-16 -40 H16 Z" fill={A.hex} /><rect x={-16} y={-190} width={32} height={150} fill="#07080A" /><path d="M-16 -160 H16" /></g>;
/** Círculo riscado à mão. */
const Risco: React.FC<{ x: number; y: number; rx: number; ry: number; p: number; cor?: string; w?: number }> = ({ x, y, rx, ry, p, cor = A.hex, w = 13 }) => <g transform={`translate(${x} ${y})`}><Tr d={`M${-rx * 0.2} ${-ry} C${rx * 1.1} ${-ry * 1.15} ${rx * 1.25} ${ry * 0.9} ${rx * 0.1} ${ry} C${-rx * 1.2} ${ry * 1.1} ${-rx * 1.25} ${-ry * 0.8} ${rx * 0.25} ${-ry * 1.12}`} p={p} cor={cor} w={w} /></g>;
const Ficha: React.FC<{ x: number; y: number; w: number; k: string; p: number; ok: number }> = ({ x, y, w, k, p, ok }) => p < 0.01 ? null : <g transform={`translate(${x} ${y})`} opacity={fade(p)}><rect x={-w / 2} y={-40} width={w} height={80} rx={10} fill={ok > 0.5 ? aa(0.2) : "rgba(7,8,10,0.85)"} stroke={ok > 0.5 ? A.hex : C.muted} strokeWidth={6} /><text y={13} textAnchor="middle" fill={ok > 0.5 ? A.hex : C.text} fontFamily={M} fontWeight={700} fontSize={36}>{k}</text></g>;
/** Andar com quatro apartamentos e a garagem embaixo (900×660). */
export const Andar: React.FC<{ p?: number; ap?: number; vaga?: number }> = ({ p = 1, ap = 0, vaga = 0 }) => <g>
  {ap > 0.01 ? <rect x={454} y={244} width={442} height={152} fill={aa(0.2)} opacity={ap} /> : null}{vaga > 0.01 ? <rect x={454} y={494} width={142} height={142} fill={aa(0.2)} opacity={vaga} /> : null}
  <Tr d="M0 0 H900 V400 H0 Z M450 0 V160 M450 240 V400 M0 160 H180 M260 160 H640 M720 160 H900 M0 240 H180 M260 240 H640 M720 240 H900" p={p} w={8} /><Tr d="M0 490 V640 H900 V490 M150 490 V640 M300 490 V640 M450 490 V640 M600 490 V640 M750 490 V640" p={p} w={8} />
  {([["71", 225, 100], ["72", 675, 100], ["73", 225, 340], ["74", 675, 340]] as [string, number, number][]).map(([k, x, y]) => <Rot key={k} x={x} y={y} texto={k} p={p} cor={k === "74" && ap > 0.5 ? A.hex : C.text} size={64} />)}{[9, 10, 11, 12, 13, 14].map((n, i) => <Rot key={n} x={75 + i * 150} y={588} texto={String(n)} p={p} cor={n === 12 && vaga > 0.5 ? A.hex : C.text} size={52} />)}
  <Rot x={12} y={470} texto="GARAGEM" p={p} size={32} anchor="start" /><Rot x={450} y={212} texto="CORREDOR" p={p} size={30} /></g>;
const T0 = "translate(108 90) scale(0.96)";
const KNEE = { x: 108 + 472 * 0.96, y: 90 + 160 * 0.96, w: 200 * 0.96, h: 150 * 0.96 }, TELA = { x: 190, y: 150, w: 700, h: 525 };

/* ------------------------------------------------ 1 · a caneta e o paciente ------------------------------------------------ */
export const Marca: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.p_corte - 0.95;
  if (t > fim + 0.4) return null;
  const des = prog(t, -0.6, 1.0, ease.inOut), r = prog(t, c.h_risca - 0.2, 0.9, ease.inOut), fala = prog(t, c.t_este - 0.5, 0.3), reg = prog(t, c.t_regra - 0.3, 0.3);
  const an = r * Math.PI * 2 - 1.4; const chega = prog(t, c.h_joelho - 0.4, 0.6, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.0 }, { t: c.h_risca, s: 1.05, x: -20, y: 14, e: ease.inOut }, { t: c.t_regra, s: 1.0, x: 0, y: 0, e: ease.inOut }, { t: c.t_este, s: 1.04, x: 16, y: 4, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={T0}><Paciente p={des} /><Risco x={568} y={232} rx={78} ry={62} p={r} /><Caneta x={(r < 0.98 ? 568 + 84 * Math.cos(an) : 568 + 90) + 200 * (1 - chega)} y={(r < 0.98 ? 232 + 66 * Math.sin(an) : 172) - 90 * (1 - chega)} o={chega * (1 - prog(t, c.t_paciente - 0.7, 0.3))} />
          {fala > 0.01 ? <g opacity={fade(fala)}><path d="M20 120 H400 V250 H230 L176 322 L176 250 H20 Z" fill="#07080A" stroke={A.hex} strokeWidth={7} strokeLinejoin="round" /><text x={210} y={204} textAnchor="middle" fill={A.hex} fontFamily={F.sans} fontWeight={800} fontSize={54}>É este aqui.</text></g> : null}</g>
          <Rot x={540} y={780} texto="ANTES DE OPERAR" p={prog(t, 0.1, 0.3) * (1 - reg)} cor={C.text} size={42} /><Rot x={540} y={780} texto="REGRA EM MUITOS HOSPITAIS" p={reg * (1 - prog(t, c.t_paciente - 0.6, 0.2))} cor={C.text} size={42} /><Rot x={540} y={780} texto="O PACIENTE CONFIRMA" p={prog(t, c.t_paciente - 0.35, 0.3)} cor={A.hex} size={42} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_regra - 0.5, 0.2))} size={58}>PARA QUE <G>A CANETA?</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_regra - 0.25, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>MARCAR <G>O LUGAR CERTO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · a pausa ------------------------------------------------ */
export const Pausa: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.p_corte - 0.75, fim = c.v_treinada - 0.85;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.p_pessoa, s: 1.03, e: ease.inOut }, { t: c.p_procedimento, s: 1.05, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <circle cx={540} cy={210} r={104} fill="rgba(7,8,10,0.8)" stroke={A.hex} strokeWidth={9} /><path d="M508 164 V256 M572 164 V256" stroke={A.hex} strokeWidth={24} strokeLinecap="round" />
          {([["A PESSOA", c.p_pessoa], ["O LUGAR", c.p_lugar], ["O PROCEDIMENTO", c.p_procedimento]] as [string, number][]).map(([k, at], i) => { const o = prog(t, at - 0.25, 0.2); return <g key={k}><Ficha x={540} y={410 + i * 130} w={620} k={k} p={prog(t, ini + 0.2 + i * 0.15, 0.3)} ok={o} /><Ok x={846} y={410 + i * 130} p={o} /></g>; })}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>A EQUIPE <G>PARA E CONFERE</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 3 · mesmo assim ------------------------------------------------ */
export const Mesmo: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_treinada - 0.6;
  const mg = prog(t, c.a_proposta - 1.35, 0.85, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, KNEE, TELA); const vz = prog(t, c.v_mesmo - 0.3, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_mesmo, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}><g opacity={m.outros}><g transform={T0}><Paciente /></g>
          {[0, 1, 2].map((i) => <g key={i}><Gente x={330 + i * 210} y={762} s={1.9} cheio cor={vz > 0.5 ? A.hex : C.text} />{vz > 0.05 ? [0, 1].map((j) => <path key={j} d={`M${376 + i * 210 + j * 18} ${712 - j * 8} q16 24 0 ${48 + j * 16}`} fill="none" stroke={A.hex} strokeWidth={6} strokeLinecap="round" opacity={vz * (0.4 + 0.6 * Math.abs(Math.sin(t * 5 + i + j)))} />) : null}</g>)}
          <g transform="translate(850 190)"><rect x={-80} y={-100} width={160} height={200} rx={8} fill="#07080A" stroke={LINHA} strokeWidth={6} /><path d="M-20 -70 L4 0 L-16 70 M20 -70 L34 0 L20 70" fill="none" stroke={C.text} strokeWidth={7} strokeLinecap="round" /><Rot x={0} y={146} texto="EXAME" p={1} size={32} /></g></g>
          <g transform={T0}><Risco x={568} y={232} rx={78} ry={62} p={1} /></g></g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.v_mesmo - 0.5, 0.2))} size={58}>COM O EXAME <G>NA MÃO</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_mesmo - 0.25, 0.3) * (1 - prog(t, c.a_proposta - 1.35, 0.2))} size={58}>CONFEREM <G>EM VOZ ALTA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 4 · antes da proposta ------------------------------------------------ */
export const Leitura: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_proposta - 0.7, fim = c.d_planta - 1.15;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const ap = prog(t, c.a_circule - 0.1, 0.6, ease.inOut), vg = prog(t, c.a_vaga - 0.2, 0.5, ease.inOut), lista = prog(t, c.a_leia - 0.2, 0.3), perg = prog(t, c.a_pergunte - 0.1, 0.3);
  const itens: [string, number, number, number][] = [["BLOCO B", c.a_bloco, 195, 190], ["AP 74", c.a_bloco + 0.75, 367, 130], ["VAGA 12", c.a_valor - 0.7, 534, 180], ["VALOR", c.a_valor, 706, 140], ["CHAVES", c.a_valor + 0.8, 863, 150]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_circule + 0.4, s: 1.04, x: -20, y: 4, e: ease.inOut }, { t: c.a_vaga + 0.2, s: 1.04, x: -10, y: -14, e: ease.inOut }, { t: c.a_leia + 0.3, s: 1.0, x: 0, y: 0, e: ease.inOut }, { t: c.a_pergunte, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform="translate(108 60) scale(0.96)"><Andar p={prog(t, ini, 0.7, ease.inOut)} ap={ap} vaga={vg} /><Risco x={675} y={320} rx={150} ry={74} p={ap} /><Risco x={525} y={566} rx={76} ry={70} p={vg} /></g>
          {itens.map(([k, at, x, w]) => <Ficha key={k} x={x} y={746} w={w} k={k} p={lista} ok={prog(t, at - 0.2, 0.2)} />)}
          {perg > 0.01 ? <g opacity={fade(perg)}><path d="M150 210 H930 V440 H400 L330 520 L330 440 H150 Z" fill="#07080A" stroke={A.hex} strokeWidth={8} strokeLinejoin="round" /><text x={540} y={304} textAnchor="middle" fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={58}>Tem algo diferente</text><text x={540} y={384} textAnchor="middle" fill={A.hex} fontFamily={F.sans} fontWeight={800} fontSize={58}>do que você entendeu?</text></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_leia - 0.5, 0.2))} size={58}>ANTES <G>DA PROPOSTA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_leia - 0.25, 0.3) * (1 - prog(t, c.a_pergunte - 0.35, 0.2))} size={58}>LEIA COM <G>O CLIENTE</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_pergunte - 0.1, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>E PERGUNTE <G>NO FINAL</G></TituloFolha>
      <SeloPlanta texto="PLANTA ILUSTRATIVA" p={prog(t, ini + 0.4, 0.4)} />
    </div>
  );
};

/* ------------------------------------------------ 5 · só um risco ------------------------------------------------ */
export const SoUmRisco: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.d_planta - 0.95;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const er = prog(t, c.d_planta - 0.7, 0.4), xx = prog(t, c.d_planta + 0.1, 0.3), ok = prog(t, c.d_risco - 0.4, 0.5, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - prog(t, c.cta_quer - 0.2, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.d_risco, s: 1.05, y: 10, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform="translate(108 60) scale(0.96)"><Andar ap={ok} vaga={1} /><Risco x={225} y={320} rx={150} ry={74} p={er} cor={C.warn} /><g opacity={fade(xx)}><path d="M150 266 L300 374 M300 266 L150 374" stroke={C.warn} strokeWidth={15} strokeLinecap="round" /></g><Risco x={675} y={320} rx={150} ry={74} p={ok} /><Caneta x={840} y={270} o={ok} /></g>
          <Rot x={540} y={790} texto="CORRIGIDO NO PAPEL" p={ok} cor={A.hex} size={44} /></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3)} size={58}>SÓ UM <G>RISCO DE CANETA</G></TituloFolha>
    </div>
  );
};
