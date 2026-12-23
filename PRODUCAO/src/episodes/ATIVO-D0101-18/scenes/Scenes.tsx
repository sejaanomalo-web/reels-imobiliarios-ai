import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Contorno, Cota, LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0101-18 — "A inventora do tabuleiro" (grade 01/01/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: o tabuleiro se desenha como loteamento e o peão anda em volta; carimbo PATENTE 5 JAN 1904; as cópias dos estudantes;
 * 30 anos depois, a versão famosa com CRÉDITO: ELE e 500 DÓLARES para ela; a linha NOME DELA vazia (alvo do mergulho).
 * Folha 2: a mensagem da parceria em três linhas, com DE ACORDO. Fonte: Wikipedia ("Lizzie Magie"). Tabuleiro ilustrativo:
 * não reproduz o desenho nem a marca de nenhum jogo.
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
const N = 5;
/** casas do anel, em ordem de caminhada */
const ANEL: [number, number][] = [
  ...Array.from({ length: N }, (_, i) => [i, 0] as [number, number]), ...Array.from({ length: N - 1 }, (_, i) => [N - 1, i + 1] as [number, number]),
  ...Array.from({ length: N - 1 }, (_, i) => [N - 2 - i, N - 1] as [number, number]), ...Array.from({ length: N - 2 }, (_, i) => [0, N - 2 - i] as [number, number]),
];
const CASAS_LOTE = [1, 3, 6, 9, 11, 14];
/** Tabuleiro em planta: anel de lotes; `p` desenha, `lotes` acende os terrenos, `andar` leva o peão pela volta. */
export const Tabuleiro: React.FC<{ x: number; y: number; cel: number; p: number; lotes?: number; andar?: number; cor?: string; peao?: boolean; casas?: number }> = ({ x, y, cel, p, lotes = 0, andar = 0, cor = LINHA, peao = true, casas = 0 }) => {
  const u = ((andar % ANEL.length) + ANEL.length) % ANEL.length; const i0 = Math.floor(u), f = u - i0; const a = ANEL[i0], b = ANEL[(i0 + 1) % ANEL.length];
  const px = x + (a[0] + (b[0] - a[0]) * f + 0.5) * cel, py = y + (a[1] + (b[1] - a[1]) * f + 0.5) * cel - Math.abs(Math.sin(f * Math.PI)) * cel * 0.16;
  return (
    <g>
      {ANEL.map(([cx, cy], i) => {
        const k = clamp01(p * 2.2 - i * 0.07); if (k <= 0) return null;
        const l = CASAS_LOTE.includes(i) ? clamp01(lotes * 2 - CASAS_LOTE.indexOf(i) * 0.15) : 0;
        const [X, Y] = [x + cx * cel, y + cy * cel];
        return (
          <g key={i}>
            <rect x={X} y={Y} width={cel} height={cel} fill={l > 0 ? aa(0.2 * l) : "rgba(7,8,10,0.35)"} stroke={l > 0.5 ? A.hex : cor} strokeWidth={TRACO} pathLength={1} strokeDasharray={`${k} 1.01`} />
            {i % 4 === 0 ? <path d={`M${X} ${Y + cel} L${X + cel} ${Y}`} stroke={cor} strokeWidth={TRACO * 0.5} opacity={0.5 * k} /> : null}
            {l > 0.3 ? <path d={`M${X + cel * 0.28} ${Y + cel * 0.74} v${-cel * 0.26} l${cel * 0.22} ${-cel * 0.2} l${cel * 0.22} ${cel * 0.2} v${cel * 0.26} Z`} fill={casas > 0 ? aa(0.45 * casas) : "none"} stroke={A.hex} strokeWidth={TRACO} strokeLinejoin="round" opacity={l} /> : null}
          </g>
        );
      })}
      {peao && p > 0.6 ? <g transform={`translate(${px} ${py}) scale(${cel / 130})`}><path d="M-26 40 H26 L12 4 H-12 Z" fill={C.text} stroke="#07080A" strokeWidth={4} strokeLinejoin="round" /><circle cy={-14} r={20} fill={C.text} stroke="#07080A" strokeWidth={4} /></g> : null}
    </g>
  );
};
/** Carimbo retangular que bate na folha. */
const Bate: React.FC<{ x: number; y: number; w: number; h?: number; l1: string; l2?: string; p: number; cor: string; rot?: number; size?: number }> = ({ x, y, w, h = 130, l1, l2, p, cor, rot = -4, size = 42 }) => (
  p > 0.01 ? <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${1 + 0.5 * (1 - clamp01(p * 1.4))})`} opacity={fade(p)}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="rgba(7,8,10,0.95)" stroke={cor} strokeWidth={TRACO + 3} />
    <text y={l2 ? -4 : size * 0.36} textAnchor="middle" fill={cor} fontFamily={M} fontWeight={700} fontSize={size}>{l1}</text>
    {l2 ? <text y={44} textAnchor="middle" fill={cor} fontFamily={M} fontWeight={700} fontSize={size}>{l2}</text> : null}
  </g> : null
);

/* ------------------------------------------------ 1 · o tabuleiro e o crédito ------------------------------------------------ */
const CARD = { x: 290, y: 660, w: 500, h: 110 };
export const Historia: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_parceria - 0.95, 0.8, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA);
  const um = 1 - prog(t, c.p_parecida - 1.3, 0.5);
  const dois = prog(t, c.p_parecida - 1.0, 0.5) * (1 - prog(t, c.v_primeiro - 0.6, 0.4));
  const vir = prog(t, c.v_primeiro - 0.35, 0.5);
  const andar = 0.6 * t + 9 * prog(t, c.t_caminho - 0.3, 2.2, ease.inOut);
  const copia = (i: number) => prog(t, c.t_copias - 0.45 + i * 0.18, 0.45, ease.out);
  const sumiu = prog(t, c.h_sumiu - 0.25, 0.5);
  const nome = 1 - prog(t, c.t_janeiro - 0.6, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[
        { t: 0, s: 1.1, y: 10 },
        { t: c.h_jogo, s: 1.02, e: ease.inOut },
        { t: c.t_janeiro, s: 1.0 },
        { t: c.t_patente, s: 1.07, e: ease.inOut },
        { t: c.t_caminho, s: 1.0, e: ease.inOut },
        { t: c.p_famosos, s: 1.0 },
        { t: c.p_homem, s: 1.04, e: ease.inOut },
        { t: c.v_primeiro, s: 1.0, e: ease.inOut },
      ]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <g opacity={um}>
                {/* as cópias dos estudantes, atrás */}
                {[0, 1].map((i) => { const k = copia(i); return k > 0.01 ? <g key={i} opacity={0.6 * k} transform={`translate(${(i ? 58 : -58) * k} ${(i ? 14 : -34) * k})`}><rect x={215} y={100} width={650} height={650} fill="none" stroke={A.hex} strokeWidth={TRACO} strokeDasharray="14 10" /></g> : null; })}
                <rect x={215} y={100} width={650} height={650} fill="rgba(10,16,30,0.75)" />
                <Tabuleiro x={215} y={100} cel={130} p={prog(t, -0.5, 1.4, ease.out)} lotes={prog(t, c.t_terrenos - 0.2, 0.8)} casas={prog(t, c.t_aluguel - 0.1, 0.4)} andar={andar} />
                {/* quem criou? o nome se apaga */}
                <g opacity={nome}>
                  <Rot x={540} y={350} texto="CRIADO POR" p={prog(t, c.h_mulher - 0.1, 0.35)} cor={C.text} size={34} />
                  <path d="M400 440 c 20 -60 50 -60 44 -6 c -4 34 28 26 44 -10 c 12 -30 40 -30 34 4 c -4 26 26 22 40 -6 c 14 -30 42 -26 36 4 c -4 24 30 18 74 -16" fill="none" stroke={A.hex} strokeWidth={8} strokeLinecap="round" pathLength={1} strokeDasharray={`${prog(t, c.h_mulher - 0.05, 0.8)} 1.01`} opacity={1 - 0.88 * sumiu} />
                  <line x1={385} y1={480} x2={695} y2={480} stroke={LINHA} strokeWidth={TRACO} strokeDasharray={sumiu > 0.5 ? "12 10" : undefined} />
                  <Rot x={540} y={545} texto="???" p={sumiu} cor={C.warn} size={54} />
                </g>
                <Rot x={540} y={448} texto="JAN 1904" p={prog(t, c.t_janeiro - 0.15, 0.35) * (1 - prog(t, c.t_patente - 0.3, 0.2))} cor={C.text} size={64} />
                <Bate x={540} y={425} w={350} h={150} l1="PATENTE" l2="5 JAN 1904" p={prog(t, c.t_patente - 0.15, 0.3)} cor={A.hex} />
                <Cota x1={215} x2={865} y={805} texto="UM CAMINHO EM VOLTA" p={prog(t, c.t_caminho - 0.2, 0.6, ease.out)} cor={C.text} />
              </g>
              {/* 30 anos depois */}
              {dois > 0.001 ? (
                <g opacity={dois}>
                  <Rot x={280} y={150} texto="O DELA" p={1} cor={A.hex} size={38} /><Rot x={790} y={150} texto="O FAMOSO" p={prog(t, c.p_parecida - 0.2, 0.4)} cor={C.text} size={38} />
                  <Tabuleiro x={90} y={190} cel={76} p={1} lotes={1} peao={false} />
                  <Tabuleiro x={600} y={190} cel={76} p={prog(t, c.p_parecida - 0.4, 1.0, ease.out)} andar={2 * t} />
                  <Cota x1={280} x2={790} y={628} texto="" p={prog(t, c.p_parecida - 0.9, 0.7, ease.out)} cor={C.text} />
                  <Rot x={535} y={672} texto="30 ANOS" p={prog(t, c.p_parecida - 0.8, 0.4)} cor={C.text} size={34} />
                  {prog(t, c.p_famosos - 0.15, 0.4) > 0.01 ? <g transform="translate(790 380)" opacity={prog(t, c.p_famosos - 0.15, 0.4)}>{Array.from({ length: 12 }, (_, i) => { const a = (i * Math.PI) / 6; const k = 60 + 10 * Math.sin(t * 5 + i); return <line key={i} x1={42 * Math.cos(a)} y1={42 * Math.sin(a)} x2={k * Math.cos(a)} y2={k * Math.sin(a)} stroke={C.text} strokeWidth={5} strokeLinecap="round" />; })}<path d="M0 -30 L9 -9 L31 -9 L13 5 L20 27 L0 14 L-20 27 L-13 5 L-31 -9 L-9 -9 Z" fill={C.text} /></g> : null}
                  <Bate x={790} y={752} w={340} h={92} l1="CRÉDITO: ELE" p={prog(t, c.p_homem - 0.15, 0.3)} cor={C.warn} rot={-3} size={38} />
                  <Bate x={280} y={752} w={360} h={92} l1="ELA: US$ 500" p={prog(t, c.p_quinhentos - 0.2, 0.3)} cor={C.warn} rot={2} size={38} />
                </g>
              ) : null}
              {/* chegar primeiro não bastou */}
              {vir > 0.001 ? (
                <g opacity={vir}>
                  <Tabuleiro x={350} y={110} cel={76} p={1} lotes={1} peao={false} />
                  <Bate x={540} y={300} w={210} h={84} l1="1ª" p={prog(t, c.v_primeiro - 0.1, 0.3)} cor={A.hex} rot={0} size={48} />
                  <Rot x={540} y={580} texto="E MESMO ASSIM…" p={prog(t, c.v_primeiro + 0.6, 0.4)} cor={C.text} size={32} />
                </g>
              ) : null}
            </g>
            <g opacity={fade(prog(t, c.v_nome - 0.35, 0.4))}>
              <rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={12} fill="rgba(7,8,10,0.94)" stroke={C.warn} strokeWidth={TRACO} />
              <text x={CARD.x + 30} y={CARD.y + 68} fill={C.warn} fontFamily={M} fontWeight={700} fontSize={38}>NOME DELA:</text>
              <line x1={CARD.x + 285} y1={CARD.y + 74} x2={CARD.x + 470} y2={CARD.y + 74} stroke={C.warn} strokeWidth={TRACO} strokeDasharray="12 9" />
            </g>
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_janeiro - 0.6, 0.2))} size={54}>QUEM CRIOU <G>ESTE JOGO?</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_janeiro - 0.35, 0.35) * (1 - prog(t, c.p_parecida - 1.4, 0.2))} size={54}>1904: <G>A PATENTE DELA</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_parecida - 1.1, 0.35) * (1 - prog(t, c.v_primeiro - 0.6, 0.2))} size={54}>O CRÉDITO FOI <R>PARA ELE</R></TituloFolha>
      <TituloFolha p={prog(t, c.v_primeiro - 0.35, 0.35) * (1 - prog(t, c.a_parceria - 0.65, 0.2))} size={54}>FALTOU <R>O NOME DELA</R></TituloFolha>
      <SeloPlanta texto="LIZZIE MAGIE, 1904 · TABULEIRO ILUSTRATIVO" p={prog(t, c.t_patente, 0.4) * (1 - prog(t, c.v_primeiro - 0.5, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · a mensagem da parceria ------------------------------------------------ */
const LINHAS = [
  { rot: "QUEM TROUXE O CLIENTE", val: "corretor A", cue: "a_trouxe" },
  { rot: "QUEM CUIDA DO IMÓVEL", val: "corretor B", cue: "a_cuida" },
  { rot: "COMO DIVIDE A COMISSÃO", val: "% combinada", cue: "a_comissao" },
];
const Boneco2D: React.FC<{ x: number; y: number; letra: string; p: number; cor: string }> = ({ x, y, letra, p, cor }) => (
  <g transform={`translate(${x} ${y})`} opacity={fade(p)} fill="rgba(7,8,10,0.94)" stroke={cor} strokeWidth={TRACO + 1} strokeLinejoin="round">
    <circle cy={-62} r={34} /><path d="M-62 56 q0 -76 62 -76 q62 0 62 76 Z" /><text y={40} textAnchor="middle" fill={cor} stroke="none" fontFamily={M} fontWeight={700} fontSize={44}>{letra}</text>
  </g>
);
export const Mensagem: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_parceria - 0.2;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const base = prog(t, ini, 0.7, ease.out);
  const ac = prog(t, c.a_acordo - 0.15, 0.3);
  const fim = prog(t, c.d_escrito - 0.3, 0.5);
  const msg = prog(t, c.a_escreva - 1.3, 0.6, ease.out);
  const conf = (1 - prog(t, c.a_escreva - 1.3, 0.4));
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_escreva, s: 1.0 }, { t: c.a_trouxe, s: 1.03, y: 14, e: ease.inOut }, { t: c.a_comissao, s: 1.03, y: -8, e: ease.inOut }, { t: c.a_acordo, s: 1.0, y: 0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={base} tom={fim > 0.5 ? "accent" : "linha"} />
          {/* os dois corretores e o imóvel, sem nada escrito */}
          <g opacity={conf * base}>
            <Boneco2D x={270} y={470} letra="A" p={1} cor={C.text} /><Boneco2D x={810} y={470} letra="B" p={1} cor={C.text} />
            <path d="M440 520 V400 L540 312 L640 400 V520 Z M512 520 V452 H568 V520" fill="none" stroke={LINHA} strokeWidth={TRACO + 1} strokeLinejoin="round" pathLength={1} strokeDasharray={`${prog(t, c.a_parceria - 0.1, 0.8)} 1.01`} />
            <Rot x={540} y={650} texto="QUEM FEZ O QUÊ?" p={prog(t, c.a_parceria + 0.9, 0.4)} cor={C.warn} size={42} />
          </g>
          {/* a mensagem */}
          {msg > 0.001 ? (
            <g opacity={fade(msg)}>
              <Rot x={150} y={138} texto="MENSAGEM ANTES DA VISITA" p={msg} cor={C.text} size={34} anchor="start" />
              <line x1={90} y1={172} x2={990} y2={172} stroke={LINHA} strokeWidth={TRACO * 0.6} opacity={0.6} />
              {LINHAS.map((q, i) => {
                const y = 262 + i * 148; const p = prog(t, c[q.cue] - 0.15, 0.4);
                return (
                  <g key={q.rot}>
                    <rect x={140} y={y - 42} width={56} height={56} rx={8} fill={p > 0.5 ? aa(0.2) : "none"} stroke={p > 0.5 ? A.hex : C.muted} strokeWidth={TRACO + 1} />
                    <path d={`M152 ${y - 14} l14 14 l24 -28`} fill="none" stroke={A.hex} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 1.01`} opacity={p > 0.01 ? 1 : 0} />
                    <text x={228} y={y} fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={46} opacity={0.25 + 0.75 * p}>{q.rot}</text>
                    <Rot x={228} y={y + 48} texto={q.val} p={prog(t, c[q.cue] + 0.15, 0.4)} cor={A.hex} size={34} anchor="start" />
                    {i < 2 ? <line x1={140} y1={y + 76} x2={940} y2={y + 76} stroke={LINHA} strokeWidth={TRACO * 0.5} opacity={0.35} /> : null}
                  </g>
                );
              })}
              <rect x={600} y={672} width={340} height={96} rx={12} fill="none" stroke={C.muted} strokeWidth={2} strokeDasharray="10 10" opacity={0.6 * (1 - ac)} />
              <Bate x={770} y={720} w={350} h={96} l1="DE ACORDO ✓" p={ac} cor={A.hex} rot={-3} size={42} />
              <Rot x={150} y={734} texto="ANTES DA VISITA" p={prog(t, c.d_escrito - 0.1, 0.4)} cor={A.hex} size={36} anchor="start" />
            </g>
          ) : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.a_escreva - 1.5, 0.2))} size={54}>NA PARCERIA <R>ACONTECE</R></TituloFolha>
      <TituloFolha p={prog(t, c.a_escreva - 1.2, 0.35) * (1 - prog(t, c.d_escrito - 0.5, 0.2))} size={54}>ESCREVA <G>ANTES DA VISITA</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_escrito - 0.25, 0.35)} size={54}>ESCRITO, <G>EVITA BRIGA</G></TituloFolha>
      <SeloPlanta texto="MODELO DE MENSAGEM · ILUSTRAÇÃO" p={prog(t, c.a_trouxe - 0.1, 0.4) * (1 - prog(t, c.d_escrito - 0.5, 0.3))} />
    </div>
  );
};
