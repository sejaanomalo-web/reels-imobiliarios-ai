import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0119-15 — "O mágico deixa você conferir" (grade 19/01/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * O mágico estende o baralho → as cartas vão para a mão da pessoa → ela embaralha e relaxa → o corretor sem truque, com os papéis
 * escondidos → trena, condomínio e matrícula passam para o cliente → os dois do mesmo lado. Comparação autoral.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
/** Cartola em linha (origem na base da aba). */
export const Cartola: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill="#090909" stroke={NOIR.branco} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round"><path d="M-42 0 L-48 -92 H48 L42 0 Z" /><path d="M-78 0 H78" /></g>;
/** Leque de cartas em linha (origem no punho). `a` = abertura. */
export const Leque: React.FC<{ x: number; y: number; s?: number; a?: number; cor?: string; rot?: number }> = ({ x, y, s = 1, a = 1, cor = NOIR.branco, rot = 0 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeLinejoin="round">{[-2, -1, 0, 1, 2].map((i) => <g key={i} transform={`rotate(${i * 17 * a})`}><rect x={-46} y={-176} width={92} height={140} rx={12} fill="#090909" stroke={cor} strokeWidth={9} />{i === 2 || a < 0.2 ? <path d="M0 -130 L20 -104 L0 -78 L-20 -104 Z" fill={cor} /> : null}</g>)}</g>;
const Doc: React.FC<{ x: number; y: number; a: string; b: string; s: number; o: number; cor: string }> = ({ x, y, a, b, s, o, cor }) => o < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><rect x={-230} y={-82} width={460} height={164} rx={26} fill={FUNDO} stroke={cor} strokeWidth={10} /><Tx x={0} y={-6} s={52}>{a}</Tx><Tx x={0} y={52} s={42} cor={A.hex}>{b}</Tx></g>;

export const Magico: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const e1 = 1 - prog(t, c.p_embaralha - 0.4, 0.25);
  const e2 = prog(t, c.p_embaralha - 0.25, 0.25) * (1 - prog(t, c.v_truque - 1.25, 0.3));
  const e3 = prog(t, c.v_truque - 1.0, 0.3) * (1 - prog(t, c.a_mao - 0.85, 0.3));
  const e4 = prog(t, c.a_mao - 0.6, 0.3) * (1 - prog(t, c.d_conferir - 0.85, 0.3));
  const e5 = prog(t, c.d_conferir - 0.6, 0.3);
  const passa = prog(t, c.t_mao - 0.85, 0.6, ease.inOut), desc = prog(t, c.t_desconfia - 0.2, 0.25) * (1 - prog(t, c.t_mao - 0.8, 0.3)), rel = prog(t, c.p_relaxa - 0.25, 0.3), esq = prog(t, c.v_esquece - 1.4, 0.35), al = prog(t, c.v_esquece - 0.1, 0.25), pz = prog(t, c.d_desconfiar - 0.3, 0.3);
  const ITENS: [string, string, number][] = [["TRENA", "ele mede a sala", c.a_trena], ["CONDOMÍNIO", "a última conta", c.a_condominio], ["MATRÍCULA", "de quem é o imóvel", c.a_matricula]];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.02, y: 0 },
        { t: c.h_baralho, s: 1.06, e: ease.inOut },
        { t: c.t_desconfia, s: 1.0, e: ease.inOut },
        { t: c.t_mao, s: 1.05, e: ease.inOut },
        { t: c.p_embaralha, s: 1.0, e: ease.inOut },
        { t: c.p_relaxa, s: 1.05, e: ease.inOut },
        { t: c.v_truque, s: 1.0, e: ease.inOut },
        { t: c.v_esquece, s: 1.05, e: ease.inOut },
        { t: c.a_trena, s: 1.0, e: ease.inOut },
        { t: c.a_matricula, s: 1.03, e: ease.inOut },
        { t: c.d_conferir, s: 1.0, e: ease.inOut },
        { t: c.d_desconfiar, s: 1.05, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o mágico entrega as cartas */}
          {e1 > 0.01 ? <g opacity={e1}><Halo x={540} y={900} r={440} p={0.75} /><Figura t={t} x={270} y={CHAO} s={1.12} pose="apontando" /><Cartola x={270} y={CHAO - 306} /><Figura t={t} x={830} y={CHAO} s={1.02} pose={passa > 0.8 ? "bracosAbertos" : "pe"} tom="verde" flip /><Leque x={440 + 250 * passa} y={965 - 40 * Math.sin(Math.PI * passa)} s={1.15} a={0.35 + 0.65 * prog(t, 0.1, 0.6, ease.out)} cor={passa > 0.8 ? A.hex : NOIR.branco} rot={4 * Math.sin(t * 2)} /><Tx x={830} y={830} s={130} cor={NOIR.vermelho} o={desc}>?</Tx></g> : null}
          {/* 2 · ela embaralha e relaxa */}
          {e2 > 0.01 ? <g opacity={e2}><Halo x={540} y={860} r={440} p={0.5 + 0.35 * rel} cor={A.hex} />{Array.from({ length: 8 }, (_, i) => { const w = (t * 2.4 + i * 0.785) * (1 - 0.999 * rel); const r = 280 * (1 - rel) + 6; return <g key={i} transform={`translate(${540 + r * Math.cos(w)} ${720 + 0.42 * r * Math.sin(w)}) rotate(${(1 - rel) * (w * 57 + 20)})`}><rect x={-40} y={-58} width={80} height={116} rx={11} fill="#090909" stroke={rel > 0.5 ? A.hex : NOIR.branco} strokeWidth={8} /><path d="M0 -24 L17 0 L0 24 L-17 0 Z" fill={rel > 0.5 ? A.hex : NOIR.branco} /></g>; })}<Figura t={t} x={540} y={CHAO} s={0.98} pose={rel > 0.5 ? "bracosAbertos" : "pe"} tom="verde" /></g> : null}
          {/* 3 · quem tem truque mostra, quem não tem esquece */}
          {e3 > 0.01 ? <g opacity={e3}><Halo x={280} y={920} r={340} p={0.7 * (1 - 0.6 * esq)} /><Halo x={820} y={920} r={340} p={0.7 * esq} cor={al > 0.5 ? NOIR.vermelho : undefined} /><g opacity={1 - 0.55 * esq}><Figura t={t} x={270} y={CHAO} s={1.06} pose="apontando" /><Cartola x={270} y={CHAO - 290} s={0.95} /><Leque x={425} y={965} s={0.95} cor={A.hex} /><Tx x={270} y={650} s={50}>TEM TRUQUE</Tx></g><g opacity={0.25 + 0.75 * esq}>{[0, 1, 2].map((i) => <rect key={i} x={812 + i * 22} y={850 + i * 24} width={120} height={160} rx={12} fill={FUNDO} stroke={al > 0.5 ? NOIR.vermelho : NOIR.cinza} strokeWidth={8} strokeDasharray="18 14" />)}<Figura t={t} x={750} y={CHAO} s={1.06} pose="pe" tom="verde" /><Tx x={760} y={650} s={50} cor={A.hex}>NÃO TEM</Tx></g></g> : null}
          {/* 4 · os três itens passam para o cliente */}
          {e4 > 0.01 ? <g opacity={e4}><Halo x={540} y={860} r={440} p={0.55} cor={A.hex} /><Figura t={t} x={130} y={CHAO} s={0.92} pose="apontando" tom="verde" /><Figura t={t} x={950} y={CHAO} s={0.92} pose="pe" flip />{ITENS.map(([a, k, at], i) => { const p = prog(t, at - 0.35, 0.5, ease.out); return <Doc key={a} x={220 + 320 * p} y={640 + i * 192} a={a} b={k} s={0.5 + 0.5 * p} o={p} cor={p > 0.9 ? A.hex : NOIR.branco} />; })}</g> : null}
          {/* 5 · os dois do mesmo lado */}
          {e5 > 0.01 ? <g opacity={e5}><Halo x={540} y={900} r={440} p={0.5 + 0.35 * pz} cor={A.hex} /><Figura t={t} x={330} y={CHAO} s={1.05} pose={pz > 0.5 ? "bracosAbertos" : "pe"} tom="verde" /><Figura t={t} x={750} y={CHAO} s={1.05} pose={pz > 0.5 ? "bracosAbertos" : "apontando"} flip /><Doc x={540} y={640} a="PODE CONFERIR" b="na mão do cliente" s={1.1} o={prog(t, c.d_conferir - 0.35, 0.3)} cor={A.hex} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_desconfia - 1.5} linhas={[{ texto: "POR QUE ELE", size: 84 }, { texto: "DEIXA CONFERIR?", cor: "verde", size: 82 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_desconfia - 1.1} ate={c.p_embaralha - 0.7} linhas={[{ texto: "ELE SABE QUE", size: 80 }, { texto: "VOCÊ DESCONFIA", cor: "verde", size: 84 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_embaralha - 0.3} ate={c.v_truque - 1.3} linhas={[{ texto: "PROCURA O TRUQUE", size: 76 }, { texto: "E RELAXA", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_truque - 0.85} ate={c.a_mao - 0.9} linhas={[{ texto: "E VOCÊ,", size: 84 }, { texto: "MOSTRA?", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_mao - 0.45} ate={c.d_conferir - 0.9} linhas={[{ texto: "ANTES QUE", size: 84 }, { texto: "ELE PEÇA", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_conferir - 0.45} ate={c.cta_quer - 0.2} linhas={[{ texto: "QUEM CONFERE", size: 84 }, { texto: "NÃO DESCONFIA", cor: "verde", size: 86 }]} top={270} respiro={20} />
    </div>
  );
};
