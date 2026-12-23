import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Contorno, LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0103-18 — "O mapa que endireitou" (grade 03/01/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: linhas tortas sobre as ruas, estações amontoadas → as ruas somem, sobram retas e ângulos (1931) → RECUSADO → IMPRESSO (1933) →
 * o trem só precisa da estação atual e da próxima (alvo do mergulho). Folha 2: a linha da compra com seis estações e VOCÊ ESTÁ AQUI.
 * Fonte: Wikipedia (Harry Beck). Rede inventada: não reproduz mapa, cores nem símbolo de nenhum metrô.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const TELA = { x: 90, y: 60, w: 900, h: 744 };
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 24, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.06em" opacity={fade(p)}>{texto}</text>
);
/** Carimbo retangular que bate na folha. */
const Bate: React.FC<{ x: number; y: number; w: number; h?: number; l1: string; l2?: string; p: number; cor: string; rot?: number; size?: number }> = ({ x, y, w, h = 130, l1, l2, p, cor, rot = -4, size = 42 }) => (
  p > 0.01 ? <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${1 + 0.5 * (1 - clamp01(p * 1.4))})`} opacity={fade(p)}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="rgba(7,8,10,0.95)" stroke={cor} strokeWidth={TRACO + 3} />
    <text y={l2 ? -4 : size * 0.36} textAnchor="middle" fill={cor} fontFamily={M} fontWeight={700} fontSize={size}>{l1}</text>
    {l2 ? <text y={44} textAnchor="middle" fill={cor} fontFamily={M} fontWeight={700} fontSize={size}>{l2}</text> : null}
  </g> : null
);


/* ------------------------------------------------ a rede (inventada) ------------------------------------------------ */
type Pt = [number, number];
/** três linhas em retas e 45 graus */
const LINHAS: { pts: Pt[]; st: number[]; cor: string; w: number }[] = [
  { pts: [[150, 430], [390, 430], [520, 300], [760, 300], [930, 130]], st: [0.02, 0.17, 0.3, 0.46, 0.62, 0.76, 0.98], cor: LINHA, w: 15 },
  { pts: [[190, 150], [340, 150], [620, 430], [620, 720]], st: [0.02, 0.2, 0.4, 0.55, 0.78, 0.98], cor: C.muted, w: 15 },
  { pts: [[150, 660], [390, 660], [620, 430], [910, 430]], st: [0.02, 0.2, 0.36, 0.5, 0.64, 0.8, 0.98], cor: C.text, w: 15 },
];
const noPonto = (pts: Pt[], u: number): Pt => {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1])); const tot = seg.reduce((a, q) => a + q, 0); let d = clamp01(u) * tot;
  for (let i = 0; i < seg.length; i++) { if (d <= seg[i] || i === seg.length - 1) { const k = d / seg[i]; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; } d -= seg[i]; }
  return pts[pts.length - 1];
};
/** `r` = 0 torto e amontoado no centro; 1 = retas e estações espaçadas */
const torto = (p: Pt, r: number, l: number): Pt => {
  const k = 1 - r; const cx = 545, cy = 400; const dx = p[0] - cx, dy = p[1] - cy; const d = Math.hypot(dx, dy); const f = 1 - k * 0.52 * Math.exp(-((d / 260) ** 2));
  return [cx + dx * f + k * (30 * Math.sin(p[1] * 0.021 + l * 2) + 17 * Math.sin(p[0] * 0.034 + l)), cy + dy * f + k * (36 * Math.sin(p[0] * 0.018 + l * 1.7) + 15 * Math.sin(p[0] * 0.041 + l * 3))];
};
/** Rede: `r` endireita, `p` desenha, `ruas` mostra as ruas por baixo, `so` isola uma linha. */
export const Rede: React.FC<{ r: number; p: number; ruas: number; so?: number; verde?: number }> = ({ r, p, ruas, so = 0, verde = 0 }) => (
  <g>
    {ruas > 0.01 ? <g opacity={0.5 * ruas} fill="none" stroke={C.muted} strokeWidth={3}>
      {Array.from({ length: 11 }, (_, i) => <path key={`h${i}`} d={`M100 ${110 + i * 66} Q${320 + (i % 3) * 60} ${70 + i * 70} 540 ${120 + i * 62} T980 ${96 + i * 67}`} />)}
      {Array.from({ length: 12 }, (_, i) => <path key={`v${i}`} d={`M${130 + i * 74} 72 Q${100 + i * 78} ${300 + (i % 4) * 40} ${146 + i * 70} 430 T${120 + i * 76} 792`} />)}
      <path d="M96 560 Q300 640 470 540 T760 600 T984 500" strokeWidth={26} opacity={0.6} />
    </g> : null}
    {LINHAS.map((q, l) => {
      const ap = l === 2 ? 1 : 1 - 0.86 * so; const cor = l === 2 && verde > 0.5 ? A.hex : q.cor;
      const n = 90; const d = Array.from({ length: n + 1 }, (_, i) => { const w = torto(noPonto(q.pts, i / n), r, l); return `${i ? "L" : "M"}${w[0].toFixed(1)} ${w[1].toFixed(1)}`; }).join(" ");
      return <g key={l} opacity={ap}><path d={d} fill="none" stroke={cor} strokeWidth={q.w} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${clamp01(p * 1.3 - l * 0.12)} 1.01`} />
        {q.st.map((u, i) => { const w = torto(noPonto(q.pts, u), r, l); return <circle key={i} cx={w[0]} cy={w[1]} r={17} fill="#07080A" stroke={cor} strokeWidth={8} opacity={fade(clamp01(p * 2 - 0.5 - i * 0.08))} />; })}</g>;
    })}
  </g>
);

/* ------------------------------------------------ 1 · o mapa ------------------------------------------------ */
const EST = noPonto(LINHAS[2].pts, 0.8);
const CARD = { x: EST[0] - 90, y: EST[1] - 74, w: 180, h: 149 };
export const Mapa: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_linha - 1.0, 0.8, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA);
  /* gancho endireita; o bloco seguinte volta ao antigo e refaz devagar */
  const r = prog(t, c.h_tirando - 0.25, 0.9, ease.inOut) * (1 - prog(t, c.t_curvas - 1.3, 0.6, ease.inOut)) + prog(t, c.t_retas - 0.5, 0.9, ease.inOut);
  const ruas = (1 - prog(t, c.h_tirando - 0.35, 0.6)) + prog(t, c.t_curvas - 1.4, 0.5) * (1 - prog(t, c.t_beck + 0.3, 0.6));
  const amo = prog(t, c.t_amontoadas - 0.4, 0.4) * (1 - prog(t, c.t_beck - 0.3, 0.4));
  const so = prog(t, c.v_trem - 0.3, 0.5);
  const u = 0.2 + 0.44 * prog(t, c.v_trem - 0.2, c.v_onde - c.v_trem - 0.1, ease.inOut);
  const tr = noPonto(LINHAS[2].pts, u);
  const aqui = prog(t, c.v_onde - 0.2, 0.3), prox = prog(t, c.v_depois - 0.2, 0.3);
  const imp = prog(t, c.p_gostou - 0.5, 0.4) * (1 - so);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[
        { t: 0, s: 1.08, y: 8 },
        { t: c.h_mapa, s: 1.0, y: 0, e: ease.inOut },
        { t: c.h_tirando + 0.6, s: 1.05, e: ease.inOut },
        { t: c.t_curvas, s: 1.0, e: ease.inOut },
        { t: c.t_amontoadas, s: 1.08, y: 6, e: ease.inOut },
        { t: c.t_retas + 0.4, s: 1.0, y: 0, e: ease.inOut },
        { t: c.p_imprimiram, s: 1.03, e: ease.inOut },
        { t: c.v_onde, s: 1.0, e: ease.inOut },
      ]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <Contorno {...TELA} p={prog(t, -0.5, 0.8, ease.out)} />
              <defs><clipPath id="d0103m"><rect x={94} y={64} width={892} height={736} /></clipPath></defs>
              <g clipPath="url(#d0103m)"><Rede r={r} p={prog(t, -0.3, 1.5, ease.out)} ruas={ruas} so={so} verde={so} /></g>
              {amo > 0.01 ? <g opacity={fade(amo)}><ellipse cx={545} cy={395} rx={250} ry={205} fill="none" stroke={C.warn} strokeWidth={TRACO + 3} strokeDasharray="20 13" /></g> : null}
              <Rot x={540} y={776} texto="ANTES: POR CIMA DAS RUAS" p={prog(t, c.t_curvas - 0.3, 0.4) * (1 - prog(t, c.t_beck - 0.3, 0.3))} cor={C.text} size={36} />
              <Rot x={540} y={776} texto="1931: SÓ RETAS E ÂNGULOS" p={prog(t, c.t_retas - 0.2, 0.4) * (1 - prog(t, c.p_imprimiram - 0.4, 0.3))} cor={A.hex} size={36} />
              <Bate x={540} y={420} w={560} h={130} l1="RECUSADO" p={prog(t, c.p_recusaram - 0.15, 0.3) * (1 - prog(t, c.p_imprimiram - 0.35, 0.25))} cor={C.warn} size={84} rot={-6} />
              <Bate x={540} y={420} w={680} h={130} l1="IMPRESSO · 1933" p={prog(t, c.p_imprimiram - 0.12, 0.3) * (1 - so)} cor={A.hex} size={66} rot={-3} />
              {imp > 0.01 ? [0, 1, 2, 3, 4].map((i) => { const k = prog(t, c.p_gostou - 0.45 + i * 0.09, 0.3, ease.out) * imp; return <g key={i} transform={`translate(${196 + i * 172} ${736 + 50 * (1 - k)}) rotate(${-5 + i * 2.5})`} opacity={fade(k)}><rect x={-62} y={-54} width={124} height={98} rx={6} fill="rgba(7,8,10,0.97)" stroke={A.hex} strokeWidth={5} /><path d="M-46 10 H-14 L10 -16 H46 M-30 -34 L20 24" fill="none" stroke={C.text} strokeWidth={6} strokeLinecap="round" /></g>; }) : null}
              {/* o trem: onde está e o que vem depois */}
              {so > 0.01 ? (
                <g opacity={so}>
                  <circle cx={EST[0]} cy={EST[1]} r={30 + 9 * Math.sin(t * 6) * prox} fill={aa(0.25 * prox)} stroke={prox > 0.4 ? A.hex : C.text} strokeWidth={9} />
                  <g transform={`translate(${tr[0]} ${tr[1]})`}><rect x={-46} y={-27} width={92} height={54} rx={17} fill={A.hex} /><rect x={-31} y={-14} width={25} height={21} rx={4} fill="#01290B" /><rect x={5} y={-14} width={25} height={21} rx={4} fill="#01290B" /></g>
                  <path d={`M${tr[0]} ${tr[1] - 40} V${tr[1] - 128}`} stroke={C.text} strokeWidth={5} opacity={aqui} /><Rot x={tr[0] - 60} y={tr[1] - 148} texto="ONDE ESTÁ" p={aqui} cor={C.text} size={42} />
                  <path d={`M${EST[0]} ${EST[1] + 48} V${EST[1] + 120}`} stroke={A.hex} strokeWidth={5} opacity={prox} /><Rot x={EST[0] - 40} y={EST[1] + 170} texto="O QUE VEM DEPOIS" p={prox} cor={A.hex} size={38} />
                </g>
              ) : null}
            </g>
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_curvas - 1.5, 0.2))} size={58}>MELHOROU <G>TIRANDO</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_curvas - 1.2, 0.35) * (1 - prog(t, c.t_beck - 0.55, 0.2))} size={58}>TUDO <R>AMONTOADO</R></TituloFolha>
      <TituloFolha p={prog(t, c.t_beck - 0.3, 0.35) * (1 - prog(t, c.p_recusaram - 0.5, 0.2))} size={58}>HARRY BECK, <G>1931</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_recusaram - 0.25, 0.35) * (1 - prog(t, c.p_imprimiram - 0.5, 0.2))} size={58}>PRIMEIRO, <R>RECUSARAM</R></TituloFolha>
      <TituloFolha p={prog(t, c.p_imprimiram - 0.25, 0.35) * (1 - prog(t, c.v_trem - 0.5, 0.2))} size={58}>O PÚBLICO <G>GOSTOU</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_trem - 0.25, 0.35) * (1 - prog(t, c.a_linha - 0.75, 0.2))} size={58}>SÓ O QUE <G>IMPORTA</G></TituloFolha>
      <SeloPlanta texto="REDE ILUSTRATIVA" p={prog(t, 0.4, 0.4) * (1 - prog(t, c.a_linha - 1.0, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · a linha da compra ------------------------------------------------ */
const E6: { x: number; y: number; n: string; cue: string; ly: number }[] = [
  { x: 246, y: 300, n: "PROPOSTA", cue: "a_proposta", ly: -58 }, { x: 540, y: 300, n: "DOCUMENTOS", cue: "a_documentos", ly: -58 }, { x: 840, y: 300, n: "CRÉDITO", cue: "a_credito", ly: -58 },
  { x: 840, y: 580, n: "CONTRATO", cue: "a_contrato", ly: 92 }, { x: 540, y: 580, n: "REGISTRO", cue: "a_registro", ly: 92 }, { x: 246, y: 580, n: "CHAVES", cue: "a_chaves", ly: 92 },
];
const CAM6: Pt[] = [[246, 300], [540, 300], [840, 300], [910, 370], [910, 510], [840, 580], [540, 580], [246, 580]];
const comp = CAM6.slice(1).map((p, i) => Math.hypot(p[0] - CAM6[i][0], p[1] - CAM6[i][1]));
const TOT = comp.reduce((a, q) => a + q, 0);
const acum = (n: number) => comp.slice(0, n).reduce((a, q) => a + q, 0) / TOT;
const U6 = [0, acum(1), acum(2), acum(5), acum(6), 1];
export const Compra: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_linha - 0.25;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const base = prog(t, ini, 0.7, ease.out);
  const des = E6.reduce((a, q, i) => (i === 0 ? 0 : a + (U6[i] - U6[i - 1]) * prog(t, c[q.cue] - 0.45, 0.4, ease.inOut)), 0);
  const marca = prog(t, c.a_marque - 0.2, 0.3);
  const av = prog(t, c.a_avanco - 0.25, 0.8, ease.inOut);
  const uM = U6[2] + (U6[3] - U6[2]) * av;
  const pos = noPonto(CAM6, uM);
  const prox = prog(t, c.d_proxima - 0.3, 0.4), calma = prog(t, c.d_calma - 0.4, 0.5);
  const d6 = CAM6.map((p, i) => `${i ? "L" : "M"}${p[0]} ${p[1]}`).join(" ");
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_credito, s: 1.03, y: 8, e: ease.inOut }, { t: c.a_chaves, s: 1.03, y: -6, e: ease.inOut }, { t: c.a_marque + 0.5, s: 1.0, y: 0, e: ease.inOut }, { t: c.d_proxima, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={base} tom={calma > 0.5 ? "accent" : "linha"} />
          <path d={d6} fill="none" stroke={LINHA} strokeWidth={5} strokeDasharray="4 14" strokeLinecap="round" opacity={0.6 * base} />
          <path d={d6} fill="none" stroke={C.text} strokeWidth={18} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${des} 1.01`} opacity={des > 0.001 ? 1 : 0} />
          <path d={d6} fill="none" stroke={A.hex} strokeWidth={18} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${uM * marca} 1.01`} opacity={marca > 0.01 ? 1 : 0} />
          {E6.map((q, i) => {
            const p = i === 0 ? prog(t, c[q.cue] - 0.2, 0.3) : prog(t, c[q.cue] - 0.15, 0.3);
            const feito = marca > 0.5 && (i <= 2 || (i === 3 && av > 0.9)); const vem = i === 4 && prox > 0.4;
            const cor = feito || vem ? A.hex : C.text;
            return p > 0.01 ? (
              <g key={q.n} opacity={fade(p)} transform={`translate(${q.x} ${q.y})`}>
                {vem ? <circle r={44 + 9 * Math.sin(t * 6)} fill={aa(0.18)} stroke={A.hex} strokeWidth={4} /> : null}
                <circle r={27 * (0.6 + 0.4 * p)} fill={feito ? A.hex : "#07080A"} stroke={cor} strokeWidth={9} />
                <text y={q.ly} textAnchor="middle" fill={feito || vem ? A.hex : C.text} stroke="rgba(7,8,10,0.9)" strokeWidth={8} paintOrder="stroke" fontFamily={F.sans} fontWeight={800} fontSize={40}>{q.n}</text>
              </g>
            ) : null;
          })}
          {/* o marcador */}
          {marca > 0.01 ? (
            <g opacity={fade(marca)} transform={`translate(${pos[0]} ${pos[1]})`}>
              <g transform={`translate(0 ${-30 * (1 - marca)})`}><circle r={40} fill="none" stroke={A.hex} strokeWidth={6} /><circle r={15} fill="#01290B" /></g>
            </g>
          ) : null}
          <g opacity={fade(marca)}><path d={`M${pos[0] - 48} ${pos[1] + (440 - pos[1]) * 0.28} L650 440`} stroke={A.hex} strokeWidth={5} strokeDasharray="12 9" fill="none" /><rect x={290} y={398} width={364} height={84} rx={14} fill="rgba(7,8,10,0.96)" stroke={A.hex} strokeWidth={6} /><text x={472} y={453} textAnchor="middle" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={36}>VOCÊ ESTÁ AQUI</text></g>
          <Rot x={540} y={770} texto="A CADA AVANÇO, MANDE DE NOVO" p={prog(t, c.a_avanco - 0.2, 0.4) * (1 - prog(t, c.d_proxima - 0.4, 0.3))} cor={C.text} size={36} />
          <Rot x={540} y={770} texto="PRÓXIMA: REGISTRO" p={prox} cor={A.hex} size={42} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.a_marque - 0.45, 0.2))} size={58}>A LINHA <G>DA COMPRA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_marque - 0.2, 0.35) * (1 - prog(t, c.d_proxima - 0.5, 0.2))} size={58}>MARQUE <G>ONDE ELE ESTÁ</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_proxima - 0.25, 0.35)} size={58}>ESPERA <G>COM MAIS CALMA</G></TituloFolha>
      <SeloPlanta texto="A ORDEM VARIA CONFORME O NEGÓCIO" p={prog(t, c.a_documentos, 0.4) * (1 - prog(t, c.cta_quer - 0.4, 0.3))} />
    </div>
  );
};
