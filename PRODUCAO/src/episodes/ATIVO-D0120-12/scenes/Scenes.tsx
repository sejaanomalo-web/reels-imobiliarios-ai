import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0120-12 — "E se as fotos seguissem o caminho?" (grade 20/01/2027 · 12h · E SE…? · Planta técnica v2).
 * Folha 1: a planta com as fotos numeradas fora de ordem. Folha 2: o quarto solto, "do lado de quê?". Folha 3: fotos boas, sem ligação.
 * Folha 4 (mergulho): a rota de quem entra pela porta, com as portas abertas. Folha 5: ele já sabe andar pela casa.
 * Hipótese autoral; planta ilustrativa.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 34, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.03em" opacity={fade(p)}>{texto}</text>
);
/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;
const Ok: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${p})`}><circle r={30} fill={A.hex} /><path d="M-13 1 l9 10 l18 -22" fill="none" stroke="#01290B" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 390, y: 500, w: 300, h: 250 }, TELA = { x: 60, y: 60, w: 960, h: 760 };
/** Planta com corredor (900 × 740, origem no canto). */
export const Casa3: React.FC<{ p?: number; nomes?: boolean; aberta?: number }> = ({ p = 1, nomes = true, aberta = 0 }) => <g>
  <Tr d="M210 740 H0 V0 H900 V740 H330" p={p} w={13} cor={C.text} />
  <Tr d="M0 280 H110 M230 280 H390 M490 280 H640 M760 280 H900 M330 0 V280 M560 0 V280" p={p} w={10} cor={C.text} />
  <Tr d="M0 390 H380 M510 390 H620 M740 390 H900 M470 390 V500 M470 620 V740" p={p} w={10} cor={C.text} />
  <Tr d="M900 70 V210" p={p} w={22} cor={C.muted} />
  {aberta > 0.01 ? <g opacity={aberta}>{["M110 280 A120 120 0 0 1 230 160 V280 Z", "M640 280 A120 120 0 0 1 760 160 V280 Z", "M390 280 A100 100 0 0 1 490 180 V280 Z", "M620 390 A120 120 0 0 0 740 510 V390 Z", "M470 500 A120 120 0 0 0 590 620 H470 Z", "M210 740 A120 120 0 0 1 330 620 V740 Z"].map((d) => <path key={d} d={d} fill={aa(0.28)} stroke={A.hex} strokeWidth={8} />)}</g> : null}
  {nomes ? <>{([[165, 60, "QUARTO"], [445, 60, "BANHO"], [730, 60, "QUARTO"], [800, 348, "CORREDOR"], [150, 460, "SALA"], [800, 460, "COZINHA"]] as [number, number, string][]).map(([x, y, k], i) => <Rot key={i} x={x} y={y} texto={k} p={p} cor={C.text} size={34} />)}</> : null}
</g>;
/** Câmera numerada. */
const Num: React.FC<{ x: number; y: number; n: string; p: number; cor: string }> = ({ x, y, n, p, cor }) => p < 0.02 ? null : <g transform={`translate(${x} ${y}) scale(${p})`}><circle r={44} fill="#07080A" stroke={cor} strokeWidth={9} /><text y={19} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={54}>{n}</text></g>;
export const BAG: [number, number][] = [[660, 610], [445, 170], [590, 800], [165, 170], [800, 580]];
export const ROTA = "M270 830 V590 H690 V335 H170 V170 M690 335 V170 H880";
const Foto: React.FC<{ x: number; y: number; w: number; h: number; k: string; cor?: string }> = ({ x, y, w, h, k, cor = C.text }) => <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={ESC} stroke={cor} strokeWidth={10} /><path d={`M${-w / 2 + 24} ${h / 2 - 56} l${w * 0.2} ${-h * 0.28} l${w * 0.16} ${h * 0.16} l${w * 0.14} ${-h * 0.12} l${w * 0.24} ${h * 0.24}`} fill="none" stroke={C.muted} strokeWidth={7} strokeLinejoin="round" /><Tt x={0} y={-h / 2 + 62} s={46} cor={cor}>{k}</Tt></g>;

/* ------------------------------------------------ 1 · fora de ordem ------------------------------------------------ */
export const Bagunca: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.p_cabeca - 1.75;
  if (t > fim + 0.4) return null;
  const at = [c.t_cozinha, c.t_banheiro, c.t_fachada, c.t_quarto, c.t_quarto + 0.95];
  const L = BAG.map(([x, y]) => `${x} ${y}`);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.03 }, { t: c.h_caminho, s: 1.0, e: ease.inOut }, { t: c.t_cozinha, s: 1.04, e: ease.inOut }, { t: c.t_quarto, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform="translate(122 76) scale(0.93)">
          <Casa3 p={prog(t, -0.5, 0.8)} />
          {t < c.t_cozinha - 0.3 ? <Tr d={ROTA} p={prog(t, c.h_caminho - 0.9, 0.9)} w={14} cor={A.hex} /> : null}
          {[1, 2, 3, 4].map((i) => <Tr key={i} d={`M${L[i - 1]} L${L[i]}`} p={prog(t, at[i] - 0.35, 0.35)} w={12} cor={C.warn} />)}
          {BAG.map(([x, y], i) => <Num key={i} x={x} y={y} n={String(i + 1)} p={prog(t, at[i] - 0.15, 0.2)} cor={C.warn} />)}
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_cozinha - 1.4, 0.2))} size={56}>E SE TIVESSEM <G>CAMINHO</G>?</TituloFolha>
      <TituloFolha p={prog(t, c.t_cozinha - 1.15, 0.3) * (1 - prog(t, fim, 0.2))} size={56}>UM ANÚNCIO <G>QUALQUER</G></TituloFolha>
      <SeloPlanta texto="PLANTA ILUSTRATIVA" p={prog(t, 0.3, 0.4) * (1 - prog(t, fim, 0.2))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · do lado de quê? ------------------------------------------------ */
export const Solto: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.p_cabeca - 1.5, fim = c.v_boas - 1.15;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const q = prog(t, c.p_lado - 0.25, 0.3), v = 8 * Math.sin(t * 2.2);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.p_cabeca, s: 1.05, e: ease.inOut }, { t: c.p_lado, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Tr d="M540 60 C360 60 280 150 280 270 C280 350 330 400 340 480 H740 C750 400 800 350 800 270 C800 150 720 60 540 60 Z" p={prog(t, ini, 0.6) * (1 - q)} w={11} cor={C.muted} />
          <g opacity={1 - q}>{[[430, 220, -10], [640, 190, 8], [540, 360, 4]].map(([x, y, r], i) => <g key={i} transform={`translate(${x + v * (i - 1)} ${y + v}) rotate(${r + v})`}><rect x={-78} y={-56} width={156} height={112} rx={12} fill={ESC} stroke={C.text} strokeWidth={9} /><path d="M-52 34 l34 -44 l26 24 l40 -34" fill="none" stroke={C.muted} strokeWidth={7} /></g>)}<Tt x={540} y={660} s={72} cor={C.warn} o={prog(t, c.p_cabeca - 0.1, 0.25)}>e se perde</Tt></g>
          {q > 0.01 ? <g opacity={q}><Foto x={540} y={400} w={380} h={300} k="QUARTO" />{[[165, 400], [915, 400], [540, 130], [540, 670]].map(([x, y], i) => <g key={i}><rect x={x - 95} y={y - 80} width={190} height={160} rx={18} fill="none" stroke={C.warn} strokeWidth={9} strokeDasharray="24 20" /><Tt x={x} y={y + 40} s={112} cor={C.warn}>?</Tt></g>)}</g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.p_lado - 0.4, 0.2))} size={58}>MONTAR A CASA <G>NA CABEÇA</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_lado - 0.1, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>DO LADO <G>DE QUÊ</G>?</TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 3 · falta o caminho ------------------------------------------------ */
export const Falta: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_boas - 0.9;
  const mg = prog(t, c.a_capa - 1.7, 0.7, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), k = prog(t, c.v_caminho - 0.3, 0.5);
  const F4: [number, number, string][] = [[220, 240, "SALA"], [540, 240, "COZINHA"], [860, 240, "QUARTO"]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_boas, s: 1.05, e: ease.inOut }, { t: c.v_caminho, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros}>{F4.map(([x, y, n]) => <g key={n}><Foto x={x} y={y} w={270} h={230} k={n} /><Ok x={x + 112} y={y + 92} p={1.3 * prog(t, c.v_boas - 0.15, 0.25)} /></g>)}
            <Tt x={540} y={446} s={62} cor={C.warn} o={k}>como chega de uma na outra?</Tt></g>
          <g opacity={k}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={A.hex} strokeWidth={8} /><g transform="translate(410 522) scale(0.288)"><Casa3 nomes={false} /><Tr d={ROTA} p={prog(t, c.v_caminho, 0.8)} w={30} cor={A.hex} /></g></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.v_caminho - 0.6, 0.2))} size={58}>AS FOTOS <G>SÃO BOAS</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_caminho - 0.35, 0.3) * (1 - prog(t, c.a_capa - 1.7, 0.2))} size={58}>FALTA O <G>CAMINHO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 4 · a rota ------------------------------------------------ */
export const Rota: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_capa - 1.1, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const capa = prog(t, c.a_capa - 0.4, 0.25) * (1 - prog(t, c.a_porta - 1.5, 0.3));
  const P: [number, number, string, number][] = [[270, 800, "2", c.a_porta], [270, 590, "3", c.a_sala], [690, 590, "4", c.a_cozinha], [445, 335, "5", c.a_corredor], [170, 170, "6", c.a_quartos], [730, 170, "7", c.a_quartos + 0.45], [890, 140, "8", c.a_vista]];
  const tr: [string, number, number][] = [["M270 860 V590", c.a_porta, 0.8], ["M270 590 H690", c.a_sala + 0.35, 0.5], ["M690 590 V335 H445", c.a_cozinha + 0.35, 0.55], ["M445 335 H170 V170", c.a_corredor + 0.4, 0.65], ["M690 335 V170 H890", c.a_quartos, 0.7]];
  const ab = prog(t, c.a_abertas - 0.3, 0.4) * (1 - prog(t, c.d_visita - 0.8, 0.3)), and = prog(t, c.d_visita - 0.9, 0.3);
  const u = prog(t, c.d_visita - 0.7, 2.6, ease.inOut);
  const pts: [number, number][] = [[270, 830], [270, 590], [690, 590], [690, 335], [690, 170], [850, 170]]; const seg = Math.min(4.999, u * 5), i0 = Math.floor(seg), f = seg - i0;
  const bx = pts[i0][0] + (pts[i0 + 1][0] - pts[i0][0]) * f, by = pts[i0][1] + (pts[i0 + 1][1] - pts[i0][1]) * f;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_capa, s: 1.04, e: ease.inOut }, { t: c.a_porta, s: 1.0, e: ease.inOut }, { t: c.a_corredor, s: 1.04, e: ease.inOut }, { t: c.a_vista, s: 1.0, e: ease.inOut }, { t: c.a_abertas, s: 1.05, e: ease.inOut }, { t: c.d_andar, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {capa > 0.01 ? <g opacity={capa}><Foto x={540} y={400} w={720} h={520} k="1 · CAPA" cor={A.hex} /><Tt x={540} y={330} s={84}>a melhor foto</Tt></g> : null}
          <g opacity={1 - capa} transform="translate(122 76) scale(0.93)">
            <Casa3 aberta={ab} nomes={and < 0.5} />
            {tr.map(([d, at, du]) => <Tr key={d} d={d} p={prog(t, at - 0.35, du)} w={16} cor={A.hex} />)}
            <g opacity={1 - and}>{P.map(([x, y, n, at]) => <Num key={n} x={x} y={y} n={n} p={prog(t, at - 0.12, 0.2)} cor={A.hex} />)}</g>
            {and > 0.01 ? <g transform={`translate(${bx} ${by})`} opacity={and}><circle r={62} fill={aa(0.25)} stroke={A.hex} strokeWidth={11} /><circle r={27} fill={A.hex} /></g> : null}
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_porta - 1.5, 0.2))} size={58}>PRIMEIRO, <G>A CAPA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_porta - 1.2, 0.3) * (1 - prog(t, c.a_abertas - 1.1, 0.2))} size={58}>DEPOIS, SIGA <G>QUEM ENTRA</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_abertas - 0.85, 0.3) * (1 - prog(t, c.d_visita - 0.95, 0.2))} size={58}>COM AS <G>PORTAS ABERTAS</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_visita - 0.7, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>ELE JÁ <G>SABE ANDAR</G></TituloFolha>
    </div>
  );
};
