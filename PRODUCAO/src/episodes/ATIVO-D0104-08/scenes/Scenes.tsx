import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0104-08 — "O falso corretor" (grade 04/01/2027 · 08h · AGORA · Pictograma cinematográfico).
 * Duas figuras iguais, uma perde a máscara → 225 autuações em Alagoas → preço baixo e dinheiro adiantado →
 * o cliente some com medo → três linhas no celular → quem é de verdade mostra primeiro.
 * Fonte: Tribuna Hoje, 28/12/2026, com dados do conselho de Alagoas. Mensagens e números de registro ilustrativos.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const Chapa: React.FC<{ x: number; y: number; w: number; h?: number; k: string; s: number; cor?: string; p?: number }> = ({ x, y, w, h = 110, k, s, cor = NOIR.branco, p = 1 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${0.8 + 0.2 * p})`} opacity={p}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill={FUNDO} stroke={cor} strokeWidth={9} /><Tx x={0} y={s * 0.36} s={s} cor={cor}>{k}</Tx></g>;
/** Carimbo inclinado que cai com `p`. */
export const Carimbo: React.FC<{ x: number; y: number; k: string; p: number; cor?: string; s?: number; w?: number }> = ({ x, y, k, p, cor = NOIR.vermelho, s = 118, w = 480 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(-10) scale(${1.6 - 0.6 * p})`} opacity={p}><rect x={-w / 2} y={-88} width={w} height={176} rx={22} fill={FUNDO} stroke={cor} strokeWidth={14} /><Tx x={0} y={s * 0.36} s={s} cor={cor}>{k}</Tx></g>;
/** Selo de certo, verde. */
const Certo: React.FC<{ x: number; y: number; p: number; s?: number }> = ({ x, y, p, s = 1 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${s * p})`}><circle r={46} fill={FUNDO} stroke={A.hex} strokeWidth={10} /><path d="M-20 2 l14 15 l28 -34" fill="none" stroke={A.hex} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></g>;
/** Máscara de baile em linha, ~150 de largura. */
export const Mascara: React.FC<{ x: number; y: number; s?: number; r?: number; cor?: string; o?: number }> = ({ x, y, s = 1, r = 0, cor = NOIR.vermelho, o = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o} fill={FUNDO} stroke={cor} strokeWidth={12} strokeLinejoin="round"><path d="M-96 -38 Q-48 -62 0 -32 Q48 -62 96 -38 Q104 34 52 42 Q16 44 0 12 Q-16 44 -52 42 Q-104 34 -96 -38 Z" /><path d="M-66 -10 Q-44 -26 -24 -6 Q-44 10 -66 -10 Z M66 -10 Q44 -26 24 -6 Q44 10 66 -10 Z" strokeWidth={9} /></g>;
/** Etiqueta de preço que cai com `p`. */
const Etiqueta: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => <g transform={`translate(${x} ${y - 90 * (1 - p)}) rotate(${-8 + 16 * p})`} fill={FUNDO} stroke={NOIR.vermelho} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round"><path d="M-90 -58 H52 L100 0 L52 58 H-90 Z" /><circle cx={50} r={11} strokeWidth={8} /><path d="M-28 -30 V28 M-54 4 L-28 32 L-2 4" /></g>;
/** Nota de dinheiro. */
const Nota: React.FC<{ x: number; y: number; cor?: string }> = ({ x, y, cor = NOIR.vermelho }) => <g transform={`translate(${x} ${y})`} fill={FUNDO} stroke={cor} strokeWidth={11}><rect x={-98} y={-56} width={196} height={112} rx={14} /><circle r={30} strokeWidth={9} /><path d="M-72 0 H-66 M66 0 H72" strokeLinecap="round" /></g>;
const LINHAS = [["meu registro", "Creci 00.000"], ["confira você mesmo", "site do Creci"], ["antes da visita", "não peço dinheiro"]] as const;

export const Falso: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const j = (a: number, z: number) => prog(t, a, 0.3) * (1 - prog(t, z - 0.2, 0.3));
  const num = c.t_alagoas - 0.75, sin = c.p_golpe - 0.4, some = c.v_cliente - 0.55, tres = c.a_perguntar - 1.35, fim = c.d_verdade - 0.95;
  const e1 = 1 - prog(t, num - 0.2, 0.3), e2 = j(num, sin), e3 = j(sin, some), e4 = j(some, tres), e5 = j(tres, fim), e6 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const cai = prog(t, c.h_corretor - 0.35, 0.6, ease.inOut), dv = li(c.h_desconfianca);
  const n = Math.round(225 * prog(t, c.t_autuacoes - 2.2, 2.0, ease.out)), sai = prog(t, c.v_some - 0.9, 1.3, ease.inOut);
  const at = [c.a_registro, c.a_site, c.a_aviso + 0.6], mo = li(c.d_verdade);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.03, y: 0 },
        { t: c.h_desconfianca, s: 1.05, e: ease.inOut },
        { t: c.t_alagoas, s: 1.0, e: ease.inOut },
        { t: c.t_autuacoes, s: 1.04, e: ease.inOut },
        { t: c.t_creci, s: 1.0, e: ease.inOut },
        { t: c.p_preco, s: 1.02, e: ease.inOut },
        { t: c.p_dinheiro, s: 1.0, e: ease.inOut },
        { t: c.v_medo, s: 1.03, e: ease.inOut },
        { t: c.a_linhas, s: 1.0, e: ease.inOut },
        { t: c.a_visita, s: 1.03, e: ease.inOut },
        { t: c.d_mostra, s: 1.05, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · dois iguais, uma máscara */}
          {e1 > 0.01 ? <g opacity={e1}><Halo x={300} y={880} r={400} p={0.7} cor={cai > 0.3 ? NOIR.vermelho : undefined} /><Halo x={780} y={880} r={400} p={0.5} /><path d="M90 1192 H990" stroke={NOIR.cinza} strokeWidth={9} strokeLinecap="round" /><Figura t={t} x={300} y={CHAO} s={1.42} pose="pe" tom={cai > 0.5 ? "cinza" : "luz"} /><Figura t={t} x={780} y={CHAO} s={1.42} pose={dv > 0.5 ? "cabisbaixo" : "pe"} tom="luz" /><Mascara x={300 + 70 * cai} y={690 + 330 * cai} s={0.95} r={50 * cai} cor={cai > 0.02 ? NOIR.vermelho : NOIR.branco} /><Tx x={300} y={620} s={64} cor={NOIR.vermelho} o={prog(t, c.h_corretor, 0.25)}>falso</Tx>{[0, 1, 2].map((i) => <Tx key={i} x={690 + i * 90} y={650 - (i === 1 ? 34 : 0)} s={104} cor={NOIR.vermelho} o={prog(t, c.h_desconfianca - 0.4 + i * 0.12, 0.2)}>?</Tx>)}</g> : null}
          {/* 2 · 225 autuações */}
          {e2 > 0.01 ? <g opacity={e2}><Halo x={540} y={820} r={440} p={0.7} cor={NOIR.vermelho} /><Tx x={540} y={890} s={330} cor={NOIR.branco}>{String(n)}</Tx><Tx x={215} y={740} s={120} cor={NOIR.vermelho} o={n > 224 ? 1 : 0}>+</Tx><Tx x={540} y={992} s={66} cor={NOIR.vermelho} o={li(c.t_autuacoes)}>autuações em 2026</Tx><Chapa x={540} y={1110} w={800} h={124} k="Creci de Alagoas · 28/12" s={60} p={li(c.t_creci)} /></g> : null}
          {/* 3 · dois sinais */}
          {e3 > 0.01 ? <g opacity={e3}><Halo x={540} y={870} r={460} p={0.6} cor={NOIR.vermelho} />{([["preço baixo", "demais", c.p_preco], ["dinheiro", "adiantado", c.p_dinheiro]] as [string, string, number][]).map(([a, z, k], i) => { const p = li(k), y = 730 + i * 300; return <g key={a} opacity={0.45 + 0.55 * p}><rect x={110} y={y - 126} width={860} height={252} rx={34} fill={FUNDO} stroke={p > 0.5 ? NOIR.vermelho : NOIR.cinza} strokeWidth={11} />{i === 0 ? <Etiqueta x={280} y={y} p={p} /> : <Nota x={280 - 30 * Math.sin(Math.PI * p)} y={y} />}<Tx x={680} y={y - 14} s={78}>{a}</Tx><Tx x={680} y={y + 74} s={78} cor={NOIR.vermelho}>{z}</Tx></g>; })}</g> : null}
          {/* 4 · o cliente some */}
          {e4 > 0.01 ? <g opacity={e4}><Halo x={300} y={880} r={400} p={0.55} /><path d="M90 1192 H990" stroke={NOIR.cinza} strokeWidth={9} strokeLinecap="round" /><Figura t={t} x={260} y={CHAO} s={1.35} pose={sai > 0.6 ? "cabisbaixo" : "pe"} tom="luz" /><Tx x={260} y={650} s={56}>você</Tx><g opacity={1 - 0.94 * sai}><Figura t={t} x={680 + 250 * sai} y={CHAO} s={1.35} pose={sai > 0.02 ? "andando" : "pe"} fase={t * 1.6} tom="cinza" />{[0, 1, 2].map((i) => <Tx key={i} x={600 + i * 80 + 250 * sai} y={650 - (i === 1 ? 30 : 0)} s={92} cor={NOIR.vermelho} o={prog(t, c.v_medo - 0.35 + i * 0.12, 0.2)}>?</Tx>)}</g><g opacity={prog(t, c.v_some - 0.1, 0.3)} fill="none" stroke={NOIR.vermelho} strokeWidth={10} strokeDasharray="24 20" strokeLinecap="round"><circle cx={690} cy={830} r={58} /><path d="M610 1180 V1010 Q610 920 690 920 Q770 920 770 1010 V1180" /></g></g> : null}
          {/* 5 · três linhas */}
          {e5 > 0.01 ? <g opacity={e5}><Halo x={540} y={870} r={460} p={0.65} cor={A.hex} />{LINHAS.map(([a, z], i) => { const p = li(at[i]!), y = 650 + i * 206; return <g key={a} opacity={0.45 + 0.55 * p}><rect x={110} y={y - 88} width={860} height={176} rx={36} fill={FUNDO} stroke={p > 0.5 ? A.hex : NOIR.cinza} strokeWidth={10} /><Tx x={590} y={y - 18} s={46} cor={NOIR.branco}>{a}</Tx><Tx x={590} y={y + 54} s={72} cor={p > 0.5 ? A.hex : NOIR.branco}>{z}</Tx><Certo x={196} y={y} p={p} s={0.95} />{p < 0.5 ? <circle cx={196} cy={y} r={40} fill="none" stroke={NOIR.cinza} strokeWidth={8} /> : null}</g>; })}</g> : null}
          {/* 6 · mostra primeiro */}
          {e6 > 0.01 ? <g opacity={e6}><Halo x={420} y={860} r={460} p={0.5 + 0.4 * mo} cor={A.hex} /><path d="M90 1192 H990" stroke={NOIR.cinza} strokeWidth={9} strokeLinecap="round" /><Figura t={t} x={330} y={CHAO} s={1.5} pose="apontando" tom="verde" /><g transform={`translate(${700 - 30 * (1 - mo)} 830) scale(${0.85 + 0.15 * mo})`} opacity={0.4 + 0.6 * mo}><rect x={-220} y={-150} width={440} height={300} rx={34} fill={FUNDO} stroke={A.hex} strokeWidth={13} /><circle cx={-128} cy={-46} r={38} fill="none" stroke={NOIR.branco} strokeWidth={10} /><path d="M-186 58 Q-128 -12 -70 58" fill="none" stroke={NOIR.branco} strokeWidth={10} strokeLinecap="round" /><Tx x={82} y={-20} s={66}>Creci</Tx><Tx x={82} y={50} s={50} cor={A.hex}>00.000</Tx><Certo x={196} y={140} p={li(c.d_mostra)} s={1.15} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={num - 0.2} linhas={[{ texto: "QUEM É", size: 88 }, { texto: "O FALSO?", cor: "vermelho", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={num + 0.25} ate={sin - 0.2} linhas={[{ texto: "SÓ EM", size: 84 }, { texto: "ALAGOAS", cor: "vermelho", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sin + 0.25} ate={some - 0.2} linhas={[{ texto: "O GOLPE TEM", size: 84 }, { texto: "DOIS SINAIS", cor: "vermelho", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={some + 0.25} ate={tres - 0.2} linhas={[{ texto: "ELE NEM FALA.", size: 84 }, { texto: "SÓ SOME", cor: "vermelho", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tres + 0.25} ate={fim - 0.2} linhas={[{ texto: "MANDE ANTES", size: 88 }, { texto: "TRÊS LINHAS", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "DE VERDADE?", size: 88 }, { texto: "MOSTRE PRIMEIRO", cor: "verde", size: 82 }]} top={250} respiro={20} />
    </div>
  );
};
