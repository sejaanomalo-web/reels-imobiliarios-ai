import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0107-18 — "A torre que ninguém empurrou" (grade 07/01/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a torre em elevação, inclinada; empurrar riscado; chumbo do lado alto; tubos tiram terra e ela volta 45 cm → mergulho no vão da terra.
 * Folha 2: o caminho do cliente com três etapas; empurrar não anda, tirar uma etapa anda. Folha 3: a torre reaberta, ainda torta.
 * Fonte: Wikipedia (Leaning Tower of Pisa). Inclinação exagerada no desenho; sem escala.
 */
const M = "JetBrains Mono";
const TOP = 380, CH = 640;
const fade = (p: number) => clamp01(p * 1.5);
const TELA = { x: 90, y: 60, w: 900, h: 744 };
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 34, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.03em" opacity={fade(p)}>{texto}</text>
);
/** A torre em elevação: base, seis galerias de arcos e o campanário; gira em torno do pé. `p` desenha de baixo para cima. */
export const Torre: React.FC<{ ang: number; p?: number; cor?: string }> = ({ ang, p = 1, cor = LINHA }) => {
  const fl: [number, number, number][] = [[-104, 92, 6]]; for (let i = 0; i < 6; i++) fl.push([-94, 54, 8]); fl.push([-70, 62, 5]);
  let y = CH; return (
    <g transform={`rotate(${ang} 540 ${CH})`} stroke={cor} fill="none" strokeWidth={TRACO + 2} strokeLinejoin="round"><path d={`M424 ${CH} H656 V${CH + 26} H424 Z`} fill="#07080A" />
      {fl.map(([x0, h, n], i) => { const y1 = y; y -= h; const yt = y; const q = clamp01(p * 8 - i); if (q <= 0) return null; const w = -2 * x0; const pas = w / n; return <g key={i} opacity={q}><rect x={540 + x0} y={yt} width={w} height={h} fill="rgba(7,8,10,0.7)" />{Array.from({ length: n }, (_, k) => { const cx = 540 + x0 + pas * (k + 0.5), r = pas * 0.34; return <path key={k} d={`M${cx - r} ${y1 - 3} V${yt + h * 0.45} a${r} ${r} 0 0 1 ${2 * r} 0 V${y1 - 3}`} strokeWidth={TRACO} />; })}</g>; })}</g>
  );
};
/** Chão e solo em corte; `furo` abre o vão do lado alto (esquerda). */
export const Solo: React.FC<{ p?: number; furo?: number }> = ({ p = 1, furo = 0 }) => <g opacity={fade(p)}><path d={`M90 ${CH + 6} H424 M656 ${CH + 6} H990`} stroke={LINHA} strokeWidth={TRACO + 3} /><g stroke={LINHA} strokeWidth={3} opacity={0.38}>{Array.from({ length: 23 }, (_, i) => <path key={i} d={`M${100 + i * 40} ${CH + 44} l-24 34 M${84 + i * 40} ${CH + 104} l-24 34`} />)}</g>{furo > 0.01 ? <path d={`M424 ${CH + 34} H${424 + 116} L${424 + 104} ${CH + 34 + 40 * furo} Q${424 + 50} ${CH + 34 + 62 * furo} 424 ${CH + 34 + 34 * furo} Z`} fill={aa(0.22)} stroke={A.hex} strokeWidth={5} strokeDasharray="12 8" /> : null}</g>;
const Seta: React.FC<{ x: number; y: number; dir: 1 | -1; cor: string; p: number; s?: number }> = ({ x, y, dir, cor, p, s = 1 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`} opacity={fade(p)}><path d="M-100 -26 H20 V-62 L104 0 L20 62 V26 H-100 Z" fill="rgba(7,8,10,0.85)" stroke={cor} strokeWidth={7} strokeLinejoin="round" /></g>;
const Xis: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => p < 0.01 ? null : <path d={`M${x - 74} ${y - 74} L${x + 74} ${y + 74} M${x + 74} ${y - 74} L${x - 74} ${y + 74}`} stroke={C.warn} strokeWidth={14} strokeLinecap="round" opacity={fade(p)} />;
const Gente: React.FC<{ x: number; y: number; s?: number; cor?: string; cheio?: boolean; o?: number }> = ({ x, y, s = 1, cor = C.text, cheio = false, o = 1 }) => o < 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-25 28 C-25 -3 25 -3 25 28 Z" fill={cheio ? cor : "#07080A"} stroke={cor} strokeWidth={5} strokeLinejoin="round" /><circle cy={-16} r={13} fill={cheio ? cor : "#07080A"} stroke={cor} strokeWidth={5} /></g>
);

/* ------------------------------------------------ 1 · a torre ------------------------------------------------ */
const CARD = { x: 418, y: 668, w: 128, h: 106 };
const A0 = 9, A1 = 5.5;
export const Obra: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_trava - 1.05, 0.85, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA);
  const h3 = c.t_inclinada - 1.7; /* fim do gancho */
  const furo = t < h3 ? prog(t, c.h_terra - 0.25, 0.5) * (1 - prog(t, h3 - 0.1, 0.3)) : prog(t, c.p_tirando - 0.2, 2.4);
  const volta = prog(t, c.p_alto - 0.6, 2.0, ease.inOut);
  const ang = A0 - 0.35 * prog(t, c.t_chumbo + 0.3, 1.2, ease.inOut) - (A0 - 0.35 - A1) * volta;
  const chumbo = (i: number) => prog(t, c.t_chumbo - 0.4 + i * 0.13, 0.25) * (1 - prog(t, c.p_tirando - 1.0, 0.35));
  const topo = (a: number) => 540 + 478 * Math.sin((a * Math.PI) / 180);
  const forca = prog(t, c.v_forca - 0.55, 0.35) * (1 - prog(t, c.v_tirar - 0.35, 0.3)), tirar = prog(t, c.v_tirar - 0.3, 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.05 }, { t: c.h_terra, s: 1.02, e: ease.inOut }, { t: c.t_inclinada, s: 1.0, e: ease.inOut }, { t: c.t_chumbo, s: 1.05, y: -20, e: ease.inOut }, { t: c.p_tirando, s: 1.08, y: -40, e: ease.inOut }, { t: c.p_voltou, s: 1.0, y: 0, e: ease.inOut }, { t: c.v_tirar, s: 1.04, y: -14, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <Solo p={prog(t, -0.5, 0.4)} furo={0} />
              {/* prumo */}
              <path d={`M540 ${CH} V130`} stroke={C.muted} strokeWidth={4} strokeDasharray="16 12" opacity={0.8 * prog(t, c.t_inclinada - 0.4, 0.3)} />
              <Torre ang={ang} p={prog(t, -0.6, 0.9)} />
              {/* gancho: ninguém empurrou */}
              <Seta x={820} y={330} dir={-1} cor={C.text} p={prog(t, c.h_torre, 0.3) * (1 - prog(t, c.h_terra - 0.5, 0.25))} s={1.15} /><Xis x={820} y={330} p={prog(t, c.h_empurrou - 0.15, 0.2) * (1 - prog(t, c.h_terra - 0.5, 0.25))} />
              {/* 5,5 graus */}
              <g opacity={fade(prog(t, c.t_inclinada - 0.2, 0.3)) * (1 - prog(t, c.t_chumbo - 0.6, 0.3))}><path d={`M540 210 A430 430 0 0 1 ${540 + 430 * Math.sin((A0 * Math.PI) / 180)} ${CH - 430 * Math.cos((A0 * Math.PI) / 180)}`} fill="none" stroke={C.warn} strokeWidth={8} /><Rot x={760} y={190} texto="5,5°" p={1} cor={C.warn} size={72} anchor="start" /></g>
              <g opacity={fade(prog(t, c.t_fechada - 0.25, 0.25)) * (1 - prog(t, c.t_chumbo - 0.6, 0.3))}><path d="M690 646 V560 M920 646 V560" stroke={C.warn} strokeWidth={8} /><rect x={668} y={556} width={276} height={64} rx={6} fill="#07080A" stroke={C.warn} strokeWidth={6} /><Rot x={806} y={601} texto="FECHADA" p={1} cor={C.warn} size={42} /></g>
              {/* contrapesos de chumbo do lado alto */}
              {[0, 1, 2, 3, 4, 5].map((i) => { const p = chumbo(i); return p > 0.01 ? <rect key={i} x={268 + (i % 2) * 76} y={CH - 44 - Math.floor(i / 2) * 44 - 40 * (1 - p)} width={72} height={40} fill="#59606E" stroke={C.text} strokeWidth={5} opacity={p} /> : null; })}
              <Rot x={230} y={470} texto="CHUMBO" p={prog(t, c.t_chumbo - 0.2, 0.3) * (1 - prog(t, c.p_tirando - 1.0, 0.35))} cor={C.text} size={42} />
              <Rot x={860} y={470} texto="QUASE NADA" p={prog(t, c.t_pouco - 0.3, 0.3) * (1 - prog(t, c.p_tirando - 1.0, 0.35))} cor={C.warn} size={40} />
              {/* tubos de extração e a terra saindo */}
              {t > c.p_tirando - 0.6 ? [0, 1, 2].map((i) => { const p = prog(t, c.p_tirando - 0.5 + i * 0.15, 0.4) * (1 - prog(t, c.v_forca - 0.9, 0.3) * (1 - tirar)); const x0 = 130 + i * 70, x1 = 440 + i * 34, y1 = CH + 62; return p > 0.01 ? <g key={i} opacity={fade(p)}><path d={`M${x0} ${CH - 150} L${x0 + (x1 - x0) * p} ${CH - 150 + (y1 - CH + 150) * p}`} stroke={A.hex} strokeWidth={13} strokeLinecap="round" />{[0, 1, 2].map((j) => { const k = 1 - ((t * 0.8 + j / 3 + i * 0.2) % 1); return p > 0.95 ? <circle key={j} cx={x0 + (x1 - x0) * k} cy={CH - 150 + (y1 - CH + 150) * k} r={11} fill="#07080A" stroke={A.hex} strokeWidth={4} /> : null; })}</g> : null; }) : null}
              <Rot x={90} y={446} texto="TERRA SAINDO" p={prog(t, c.p_tirando - 0.1, 0.3) * (1 - prog(t, c.v_forca - 0.9, 0.3))} cor={A.hex} size={38} anchor="start" />
              {/* 45 cm de volta */}
              {t > c.p_voltou - 0.5 ? <g opacity={fade(prog(t, c.p_voltou - 0.5, 0.3)) * (1 - prog(t, c.v_forca - 0.9, 0.3))}><path d={`M${topo(ang) + 60} 128 V84 M${topo(A0) + 60} 128 V84 M${topo(ang) + 60} 104 H${topo(A0) + 60}`} stroke={A.hex} strokeWidth={7} /><Rot x={topo(A0) + 92} y={122} texto="45 cm" p={1} cor={A.hex} size={62} anchor="start" /></g> : null}
              {/* virada: força × tirar */}
              <Seta x={830} y={360} dir={-1} cor={C.warn} p={forca} s={1.3} /><Xis x={830} y={360} p={forca * prog(t, c.v_forca - 0.05, 0.2)} />
            </g>
            <g transform="translate(0 0)"><path d={`M424 ${CH + 34} H540 L528 ${CH + 34 + 40 * furo} Q474 ${CH + 34 + 62 * furo} 424 ${CH + 34 + 34 * furo} Z`} fill={aa(0.22)} stroke={A.hex} strokeWidth={5} opacity={furo > 0.01 ? 1 : 0} /></g>
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.h_terra - 0.45, 0.2))} size={58}>NINGUÉM <R>EMPURROU</R></TituloFolha>
      <TituloFolha p={prog(t, c.h_terra - 0.2, 0.3) * (1 - prog(t, h3 - 0.05, 0.2))} size={58}>TIRARAM <G>TERRA</G></TituloFolha>
      <TituloFolha p={prog(t, h3 + 0.2, 0.3) * (1 - prog(t, c.t_chumbo - 0.65, 0.2))} size={58}>PISA, <R>1990</R></TituloFolha>
      <TituloFolha p={prog(t, c.t_chumbo - 0.4, 0.3) * (1 - prog(t, c.p_tirando - 0.9, 0.2))} size={58}>PESO DO <R>OUTRO LADO</R></TituloFolha>
      <TituloFolha p={prog(t, c.p_tirando - 0.6, 0.3) * (1 - prog(t, c.p_voltou - 0.6, 0.2))} size={58}>TERRA DO <G>LADO ALTO</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_voltou - 0.35, 0.3) * (1 - prog(t, c.v_forca - 0.85, 0.2))} size={58}>ELA <G>VOLTOU</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_forca - 0.6, 0.3) * (1 - prog(t, c.v_tirar - 0.5, 0.2))} size={58}>MAIS <R>FORÇA?</R></TituloFolha>
      <TituloFolha p={prog(t, c.v_tirar - 0.25, 0.3) * (1 - prog(t, c.a_trava - 1.0, 0.2))} size={58}>TIRE O QUE <G>ATRAPALHA</G></TituloFolha>
      <SeloPlanta texto="DESENHO SEM ESCALA" p={prog(t, 0.4, 0.4) * (1 - prog(t, c.a_trava - 1.2, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · o caminho do cliente ------------------------------------------------ */
export const Caminho: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_trava - 0.5, fim = c.d_reabriu - 0.8;
  if (t < ini - 0.05 || t > fim + 0.45) return null;
  const Y = 500;
  const emp = prog(t, c.a_empurra - 0.25, 0.25) * (1 - prog(t, c.a_caminho - 0.6, 0.3));
  const treme = emp * 5 * Math.sin(t * 34);
  const sai1 = prog(t, c.a_tire - 0.1, 0.6, ease.inOut), sai2 = prog(t, c.a_reservado - 0.7, 0.6, ease.inOut);
  const px = 160 + treme + 195 * prog(t, c.a_lista - 0.1, 0.8, ease.inOut);
  const et: [string, number, number, number][] = [["DOCUMENTO", 355, c.a_documento, sai1], ["BANCO", 535, c.a_banco, 0], ["HORÁRIO", 715, c.a_horario, sai2]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_foto, s: 1.05, x: 24, e: ease.inOut }, { t: c.a_caminho, s: 1.0, x: 0, e: ease.inOut }, { t: c.a_tire, s: 1.03, e: ease.inOut }, { t: c.a_reservado, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <path d={`M160 ${Y + 62} H930`} stroke={LINHA} strokeWidth={6} strokeDasharray="20 14" opacity={0.75 * prog(t, c.a_trava - 0.3, 0.4)} />
          <g transform={`translate(925 ${Y})`} stroke={A.hex} strokeWidth={7} fill="#07080A" strokeLinejoin="round" opacity={fade(prog(t, c.a_trava - 0.3, 0.3))}><path d="M-62 58 V-18 L0 -76 L62 -18 V58 Z" /><path d="M-18 58 V10 H18 V58" fill={aa(0.3)} /></g>
          <Gente x={px} y={Y} s={1.9} cheio cor={sai1 > 0.5 ? A.hex : C.text} />
          <Rot x={160} y={Y + 130} texto="CLIENTE" p={prog(t, c.a_trava - 0.2, 0.3) * (1 - prog(t, c.a_lista - 0.2, 0.3))} cor={C.text} size={38} />
          {/* empurrões */}
          {([["+ FOTO", c.a_foto, 190], ["+ ARGUMENTO", c.a_argumento, 290]] as [string, number, number][]).map(([k, at, y]) => { const p = prog(t, at - 0.3, 0.25) * (1 - prog(t, c.a_caminho - 0.6, 0.3)); return p > 0.01 ? <g key={k} opacity={fade(p)} transform={`translate(${100 + 8 * Math.sin(t * 9)} ${y})`}><path d="M0 -40 H400 L446 0 L400 40 H0 Z" fill="rgba(7,8,10,0.9)" stroke={C.warn} strokeWidth={6} strokeLinejoin="round" /><text x={206} y={16} textAnchor="middle" fill={C.warn} fontFamily={F.sans} fontWeight={800} fontSize={46}>{k}</text></g> : null; })}
          {/* as etapas no caminho */}
          {et.map(([k, x, at, sai]) => { const p = prog(t, at - 0.3, 0.3); return p > 0.01 ? <g key={k}>
            {sai > 0.02 ? <rect x={x - 83} y={Y - 60} width={166} height={130} fill="none" stroke={A.hex} strokeWidth={4} strokeDasharray="12 10" opacity={sai * 0.7} /> : null}
            <g transform={`translate(${x} ${Y + 5 - 300 * sai}) scale(${(0.7 + 0.3 * p)})`} opacity={fade(p)}><rect x={-83} y={-65} width={166} height={130} fill={sai > 0.5 ? A.hex : "#0B0D11"} stroke={sai > 0.5 ? A.hex : C.warn} strokeWidth={6} /><text y={10} textAnchor="middle" fill={sai > 0.5 ? "#01290B" : C.text} fontFamily={F.sans} fontWeight={800} fontSize={k.length > 8 ? 27 : 33}>{k}</text></g></g> : null; })}
          <Rot x={355} y={120} texto="LISTA PRONTA" p={prog(t, c.a_lista - 0.25, 0.3)} cor={A.hex} size={38} />
          <Rot x={715} y={120} texto="RESERVADO" p={prog(t, c.a_reservado - 0.2, 0.3)} cor={A.hex} size={38} />
          <Rot x={535} y={Y + 130} texto="3 ETAPAS NO CAMINHO" p={prog(t, c.a_horario - 0.1, 0.3) * (1 - prog(t, c.a_tire - 0.3, 0.25))} cor={C.warn} size={38} />
          <Rot x={540} y={Y + 150} texto="UMA A MENOS, ELE ANDA" p={prog(t, c.a_lista + 0.4, 0.3)} cor={A.hex} size={42} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_empurra - 0.45, 0.2))} size={58}>O CLIENTE <R>TRAVOU</R></TituloFolha>
      <TituloFolha p={prog(t, c.a_empurra - 0.2, 0.3) * (1 - prog(t, c.a_caminho - 0.65, 0.2))} size={58}>A GENTE <R>EMPURRA</R></TituloFolha>
      <TituloFolha p={prog(t, c.a_caminho - 0.4, 0.3) * (1 - prog(t, c.a_tire - 0.45, 0.2))} size={58}>O CAMINHO <G>DELE</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_tire - 0.2, 0.3)} size={58}>TIRE <G>UMA ETAPA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 3 · reaberta, ainda torta ------------------------------------------------ */
export const Reabertura: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.d_reabriu - 0.65;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const ok = prog(t, c.d_lugar - 0.7, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - prog(t, c.cta_quer - 0.2, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.04 }, { t: c.d_torta, s: 1.0, e: ease.inOut }, { t: c.d_lugar, s: 1.05, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Solo /><path d={`M540 ${CH} V130`} stroke={C.muted} strokeWidth={4} strokeDasharray="16 12" opacity={0.8} />
          <Torre ang={A1} cor={ok > 0.5 ? A.hex : LINHA} />
          {[170, 262, 354, 760, 852, 944].map((x, i) => <Gente key={x} x={x} y={CH - 40} s={1.35} cheio o={fade(prog(t, c.d_reabriu - 0.4 + i * 0.09, 0.25))} />)}
          <Rot x={846} y={250} texto="AINDA TORTA" p={prog(t, c.d_torta - 0.25, 0.3)} cor={C.text} size={40} />
          <g opacity={fade(ok)}><Rot x={250} y={250} texto="− 45 cm" p={1} cor={A.hex} size={60} /></g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.d_perfeito - 0.8, 0.2))} size={58}>REABERTA EM <G>2001</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_perfeito - 0.55, 0.3) * (1 - prog(t, c.d_lugar - 0.95, 0.2))} size={58}>PERFEITO? <R>NÃO PRECISA</R></TituloFolha>
      <TituloFolha p={prog(t, c.d_lugar - 0.7, 0.3)} size={58}>SAIU DO <G>LUGAR</G></TituloFolha>
      <SeloPlanta texto="DESENHO SEM ESCALA" p={prog(t, ini + 0.2, 0.4)} />
    </div>
  );
};
