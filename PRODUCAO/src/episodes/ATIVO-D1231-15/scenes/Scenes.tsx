import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Contorno, Cota, LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D1231-15 — "O vinho elegante" (grade 31/12/2026 · 15h · FORA DA BOLHA · Planta técnica v2).
 * Folha 1: a palavra ELEGANTE recebe uma cota sem medida (?); a roda de aromas se desenha em três anéis e LIMÃO, MORANGO e
 * PIMENTA acendem no lugar do elogio; ELEGANTE × LIMÃO lado a lado; a virada acende o cartão SEU ANÚNCIO (alvo do mergulho).
 * Folha 2: três linhas do anúncio; cada elogio é riscado e vira desenho com medida (exemplo). Fonte: Noble et al., 1984
 * (American Journal of Enology and Viticulture; Wikipedia, "Ann C. Noble"). Roda simplificada, ilustrativa.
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
const pol = (r: number, a: number): [number, number] => [CX + r * Math.cos((a * Math.PI) / 180), CY + r * Math.sin((a * Math.PI) / 180)];
const CX = 540, CY = 415;
const R1 = 110, R2 = 215, R3 = 330;
/** setor entre dois raios e dois ângulos */
const setor = (r0: number, r1: number, a0: number, a1: number) => {
  const [x0, y0] = pol(r1, a0), [x1, y1] = pol(r1, a1), [x2, y2] = pol(r0, a1), [x3, y3] = pol(r0, a0);
  return `M${x0} ${y0} A${r1} ${r1} 0 0 1 ${x1} ${y1} L${x2} ${y2} A${r0} ${r0} 0 0 0 ${x3} ${y3} Z`;
};
const TERMOS = [
  { rot: "LIMÃO", cue: "t_limao", a: -120 },
  { rot: "MORANGO", cue: "t_morango", a: 0 },
  { rot: "PIMENTA", cue: "t_pimenta", a: 120 },
];
/* desenhos pequenos em traço */
const Limao: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={cor} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round">
    {/* rodela: casca, miolo e gomos */}
    <circle r={66} /><circle r={54} strokeWidth={3} />
    {Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4, b = a + Math.PI / 4; const p = (r: number, q: number) => `${r * Math.cos(q)} ${r * Math.sin(q)}`; return <path key={i} d={`M${p(9, (a + b) / 2)} L${p(46, a + 0.1)} A46 46 0 0 1 ${p(46, b - 0.1)} Z`} strokeWidth={3} />; })}
    <path d="M44 -52 C 52 -84 84 -94 104 -86 C 98 -62 74 -46 48 -50" strokeWidth={4} />
  </g>
);

/* ------------------------------------------------ 1 · a palavra sem medida e a roda ------------------------------------------------ */
const CARD = { x: 300, y: 770, w: 480, h: 96 };
export const Roda: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.v_amplo - 0.95, 0.8, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA);
  const palavra = 1 - prog(t, c.t_professora - 0.5, 0.4);
  const cota = prog(t, c.h_elegante - 0.05, 0.6, ease.out);
  const int = prog(t, c.h_ninguem - 0.15, 0.35);
  const roda = prog(t, c.t_professora - 0.3, 1.6, ease.inOut);
  const cmp = prog(t, c.p_elegante - 0.7, 0.5);
  const some = 1 - cmp;
  const elog = prog(t, c.t_elogio - 0.15, 0.4);
  const vir = prog(t, c.v_anuncio - 0.4, 0.4);
  const dim = 1 - 0.6 * vir;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[
        { t: 0, s: 1.1, y: 10 },
        { t: c.h_ninguem, s: 1.0, e: ease.inOut },
        { t: c.t_aromas, s: 1.0 },
        { t: c.t_limao, s: 1.05, y: 10, e: ease.inOut },
        { t: c.p_elegante - 0.4, s: 1.0, y: 0, e: ease.inOut },
        { t: c.p_limao, s: 1.04, x: -30, e: ease.inOut },
        { t: c.v_anuncio, s: 1.0, x: 0, e: ease.inOut },
      ]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              {/* a palavra com cota sem medida */}
              <g opacity={palavra}>
                <Contorno x={120} y={150} w={840} h={470} p={prog(t, -0.4, 0.9, ease.out)} tom="linha" />
                <path d="M 470 250 h 140 q 6 100 -70 116 q -76 -16 -70 -116 M 540 366 v 58 M 496 430 h 88" transform="translate(0 -46)" fill="none" stroke={LINHA} strokeWidth={TRACO + 1} strokeLinecap="round" strokeLinejoin="round" />
                <text x={540} y={510} textAnchor="middle" fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={112} letterSpacing="-0.02em">elegante</text>
                <Cota x1={320} x2={760} y={570} texto="" p={cota} cor={int > 0.5 ? C.warn : C.text} />
                <rect x={430} y={650} width={220} height={92} rx={12} fill="rgba(7,8,10,0.92)" stroke={C.warn} strokeWidth={TRACO} opacity={fade(int)} />
                <Rot x={540} y={710} texto="= ???" p={int} cor={C.warn} size={48} />
              </g>
              {/* a roda de aromas */}
              <g opacity={some * fade(roda * 2)}>
                {[R1, R2, R3].map((r, i) => <circle key={r} cx={CX} cy={CY} r={r} fill="none" stroke={LINHA} strokeWidth={TRACO} pathLength={1} strokeDasharray={`${clamp01(roda * 1.6 - i * 0.25)} 1.01`} transform={`rotate(-90 ${CX} ${CY})`} />)}
                {Array.from({ length: 12 }, (_, i) => {
                  const k = clamp01(roda * 2 - 0.4 - i * 0.06); const [x0, y0] = pol(R1, i * 30 - 15), [x1, y1] = pol(R1 + (R3 - R1) * k, i * 30 - 15);
                  return <line key={i} x1={x0} y1={y0} x2={x1} y2={y1} stroke={LINHA} strokeWidth={TRACO * 0.6} opacity={k > 0 ? 0.6 : 0} />;
                })}
                {TERMOS.map((q) => <path key={q.rot} d={setor(R1, R3, q.a - 15, q.a + 15)} fill={aa(0.24)} stroke={A.hex} strokeWidth={TRACO} opacity={prog(t, c[q.cue] - 0.15, 0.35)} />)}
                <text x={CX} y={CY + 12} textAnchor="middle" fill={C.text} fontFamily={M} fontWeight={700} fontSize={34} opacity={fade(roda)}>AROMA</text>
                {/* o elogio riscado */}
                <g opacity={elog * (1 - prog(t, c.t_limao - 0.4, 0.3))}>
                  <rect x={330} y={330} width={420} height={120} rx={12} fill="rgba(7,8,10,0.96)" stroke={C.warn} strokeWidth={TRACO} />
                  <text x={540} y={408} textAnchor="middle" fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={64}>elegante</text>
                  <line x1={370} y1={392} x2={370 + 340 * prog(t, c.t_elogio, 0.3)} y2={392} stroke={C.warn} strokeWidth={8} />
                </g>
                {TERMOS.map((q, i) => {
                  const p = prog(t, c[q.cue] - 0.15, 0.4);
                  const [x, y] = [[250, 120], [830, 330], [250, 740]][i];
                  return (
                    <g key={q.rot} opacity={fade(p)}>
                      <rect x={x - 140} y={y - 48} width={280} height={88} rx={12} fill="rgba(7,8,10,0.94)" stroke={A.hex} strokeWidth={TRACO} />
                      <text x={x} y={y + 14} textAnchor="middle" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={46}>{q.rot}</text>
                    </g>
                  );
                })}
              </g>
              {/* elegante × limão */}
              <g opacity={cmp * dim}>
                <Contorno x={90} y={170} w={430} h={470} p={cmp} tom="linha" />
                <text x={305} y={250} textAnchor="middle" fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={60}>elegante</text>
                <g opacity={prog(t, c.p_qualquer - 0.2, 0.4)} fill="none" stroke={C.warn} strokeWidth={TRACO}>
                  {[[190, 350], [330, 330], [430, 410], [210, 480], [350, 500]].map(([x, y], i) => <text key={i} x={x} y={y + 30} textAnchor="middle" fill={C.warn} stroke="none" fontFamily={M} fontWeight={700} fontSize={i % 2 ? 90 : 66}>?</text>)}
                </g>
                <Rot x={305} y={600} texto="QUALQUER COISA" p={prog(t, c.p_qualquer - 0.1, 0.4)} cor={C.warn} size={32} />
                <Contorno x={560} y={170} w={430} h={470} p={prog(t, c.p_limao - 0.7, 0.5)} tom="accent" />
                <text x={775} y={250} textAnchor="middle" fill={A.hex} fontFamily={F.sans} fontWeight={800} fontSize={60} opacity={prog(t, c.p_limao - 0.2, 0.3)}>limão</text>
                <g opacity={prog(t, c.p_limao - 0.1, 0.4)}><Limao x={775} y={410} s={1.7} cor={A.hex} /></g>
                <Rot x={775} y={600} texto="TODO MUNDO SABE" p={prog(t, c.p_limao + 0.25, 0.4)} cor={A.hex} size={32} />
              </g>
            </g>
            {/* o cartão da virada (alvo do mergulho) */}
            <g opacity={fade(vir)}>
              <rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={12} fill="rgba(7,8,10,0.94)" stroke={A.hex} strokeWidth={TRACO} />
              <text x={CARD.x + CARD.w / 2} y={CARD.y + 62} textAnchor="middle" fill={A.hex} fontFamily={M} fontWeight={700} fontSize={38}>E O SEU ANÚNCIO?</text>
            </g>
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_oitenta - 0.6, 0.2))} size={54}>QUE GOSTO <R>TEM ISSO?</R></TituloFolha>
      <TituloFolha p={prog(t, c.t_oitenta - 0.35, 0.35) * (1 - prog(t, c.t_elogio - 0.5, 0.2))} size={54}>1984: <G>A RODA DE AROMAS</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_elogio - 0.25, 0.35) * (1 - prog(t, c.p_elegante - 0.6, 0.2))} size={50}>SAI O ELOGIO, <G>ENTRA O DETALHE</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_elegante - 0.35, 0.35) * (1 - prog(t, c.v_anuncio - 0.6, 0.2))} size={54}>QUAL VOCÊ <G>IMAGINA?</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_anuncio - 0.35, 0.35) * (1 - prog(t, c.v_amplo - 0.65, 0.2))} size={54}>TEM VINHO ELEGANTE <R>AÍ</R></TituloFolha>
      <SeloPlanta texto="NOBLE E COLEGAS, 1984 · RODA SIMPLIFICADA" p={prog(t, c.t_oitenta, 0.4) * (1 - prog(t, c.p_elegante - 0.5, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · o anúncio com medida ------------------------------------------------ */
const LINHAS = [
  { rot: "amplo", vcue: "v_amplo", acue: "a_amplo", dcue: "a_trinta", med: "SALA DE 30 M²" },
  { rot: "bem localizado", vcue: "v_localizado", acue: "a_localizado", dcue: "a_padaria", med: "PADARIA A 200 M" },
  { rot: "iluminado", vcue: "v_iluminado", acue: "a_iluminado", dcue: "a_manha", med: "SOL DA MANHÃ" },
];
const Desenho: React.FC<{ i: number; p: number }> = ({ i, p }) => {
  if (p <= 0.001) return null;
  const st = { fill: "none", stroke: A.hex, strokeWidth: TRACO + 1, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (i === 0) return (
    <g {...st}><path d="M-120 -66 H120 V66 H40 M-10 66 H-120 V-66" pathLength={1} strokeDasharray={`${p} 1.01`} /><path d="M40 66 A50 50 0 0 0 -10 16 V66" strokeWidth={TRACO * 0.6} opacity={p} /><rect x={-100} y={-48} width={90} height={34} rx={8} strokeWidth={TRACO * 0.6} opacity={p} /></g>
  );
  if (i === 1) return (
    <g {...st}><path d="M-128 50 V8 L-100 -18 L-72 8 V50 Z" /><path d="M-60 40 H6 V-20 H64" strokeDasharray="14 11" opacity={p} /><path d="M66 -30 h70 v60 h-70 Z M60 -30 l12 -24 h58 l12 24" opacity={p} /></g>
  );
  return (
    <g {...st}><rect x={-30} y={-62} width={140} height={124} /><path d="M40 -62 V62 M-30 0 H110" strokeWidth={TRACO * 0.6} /><g opacity={p}><circle cx={-96} cy={-14} r={26} />{Array.from({ length: 8 }, (_, k) => { const a = (k * Math.PI) / 4; return <line key={k} x1={-96 + 38 * Math.cos(a)} y1={-14 + 38 * Math.sin(a)} x2={-96 + 52 * Math.cos(a)} y2={-14 + 52 * Math.sin(a)} />; })}</g></g>
  );
};
export const Anuncio: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_amplo - 0.2;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const base = prog(t, ini, 0.7, ease.out);
  const esq = prog(t, c.d_esquece - 0.2, 0.6);
  const fim = prog(t, c.d_imagina - 0.3, 0.5);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_amplo, s: 1.02, y: 14, e: ease.inOut }, { t: c.a_localizado, s: 1.02, y: 0, e: ease.inOut }, { t: c.a_iluminado, s: 1.02, y: -10, e: ease.inOut }, { t: c.d_elogio - 0.3, s: 1.0, y: 0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={base} tom={fim > 0.5 ? "accent" : "linha"} />
          <line x1={500} y1={60} x2={500} y2={804} stroke={LINHA} strokeWidth={TRACO * 0.6} opacity={0.5 * base} />
          {LINHAS.map((q, i) => {
            const y = 178 + i * 248;
            const v = prog(t, c[q.vcue] - 0.15, 0.35);
            const r = prog(t, c[q.acue] - 0.1, 0.35);
            const d = prog(t, c[q.dcue] - 0.25, 0.6, ease.out);
            const w = q.rot.length * 25;
            return (
              <g key={q.rot}>
                {i > 0 ? <line x1={90} y1={60 + i * 248} x2={990} y2={60 + i * 248} stroke={LINHA} strokeWidth={TRACO * 0.6} opacity={0.5 * base} /> : null}
                <g opacity={v * (1 - 0.75 * esq)}>
                  <text x={295} y={y + 20} textAnchor="middle" fill={r > 0.5 ? C.muted : C.text} fontFamily={F.sans} fontWeight={800} fontSize={46}>{q.rot}</text>
                  <line x1={295 - w / 2} y1={y + 4} x2={295 - w / 2 + w * r} y2={y + 4} stroke={C.warn} strokeWidth={8} opacity={r > 0.01 ? 1 : 0} />
                </g>
                {/* a medida que falta, em tracejado, até a troca */}
                <rect x={560} y={y - 90} width={370} height={180} rx={12} fill={d > 0.5 ? aa(0.05 + 0.08 * fim) : "none"} stroke={C.muted} strokeWidth={2} strokeDasharray="10 10" opacity={(d > 0.5 ? 0 : 0.55) * base} />
                <Rot x={745} y={y + 14} texto="= ???" p={v * (1 - prog(t, c[q.acue] - 0.1, 0.3))} cor={C.warn} size={40} />
                <g transform={`translate(745 ${y - 26})`}><Desenho i={i} p={d} /></g>
                <Rot x={745} y={y + 92} texto={q.med} p={prog(t, c[q.dcue] - 0.1, 0.4)} cor={A.hex} size={38} />
              </g>
            );
          })}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.a_troque - 0.5, 0.2))} size={54}>O SEU ANÚNCIO <R>TAMBÉM TEM</R></TituloFolha>
      <TituloFolha p={prog(t, c.a_troque - 0.25, 0.35) * (1 - prog(t, c.d_elogio - 0.5, 0.2))} size={50}>TROQUE ELOGIO <G>POR DETALHE</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_elogio - 0.25, 0.35)} size={54}>DETALHE, <G>ELE IMAGINA</G></TituloFolha>
      <SeloPlanta texto="MEDIDAS DE EXEMPLO: USE AS REAIS" p={prog(t, c.a_trinta - 0.1, 0.4) * (1 - prog(t, c.d_elogio - 0.5, 0.3))} />
    </div>
  );
};
