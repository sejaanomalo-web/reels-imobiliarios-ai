import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Celular, Figura, Halo, IconeTraco, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0123-15 — "O espelho da nuca" (grade 23/01/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * O cabeleireiro levanta o espelho → a parte que você não vê sozinho → a capa só sai depois → o proprietário de costas para o anúncio →
 * fotos, preço e texto na mão dele → mostre antes de tirar a capa. Prática comum de salão.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const Ic: React.FC<{ n: React.ComponentProps<typeof IconeTraco>["nome"]; x: number; y: number; s: number; cor: string }> = ({ n, x, y, s, cor }) => <g transform={`translate(${x} ${y}) scale(${s / 40})`}><IconeTraco nome={n} cor={cor} w={3.4} /></g>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
/** Cabeça vista de trás, dentro do espelho; `luz` acende a nuca; `torto` inclina a linha do corte. */
export const Nuca: React.FC<{ x: number; y: number; s?: number; luz?: number; torto?: number }> = ({ x, y, s = 1, luz = 1, torto = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L}><path d="M-46 74 V128 Q-110 140 -118 188 H118 Q110 140 46 128 V74" fill={FUNDO} /><path d="M-92 0 Q-116 -4 -114 26 Q-110 48 -88 44 M92 0 Q116 -4 114 26 Q110 48 88 44" /><path d="M-90 40 C-110 -120 110 -120 90 40 C88 74 70 88 46 92 H-46 C-70 88 -88 74 -90 40 Z" fill={FUNDO} /><g transform={`rotate(${-13 * torto} 0 92)`}><rect x={-62} y={60} width={124} height={62} rx={20} fill={torto > 0.5 ? NOIR.vermelho : A.hex} opacity={0.34 * luz} strokeWidth={0} /><path d="M-60 94 H60" stroke={torto > 0.5 ? NOIR.vermelho : A.hex} strokeWidth={14} opacity={luz} /></g></g>;
/** Espelho de mão. */
export const EspMao: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = A.hex }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor}><path d="M0 52 V104" strokeWidth={16} /><circle r={50} fill={FUNDO} /><path d="M-24 6 L10 -26 M-8 26 L26 -8" strokeWidth={6} opacity={0.7} /></g>;
const Cadeira: React.FC<{ x: number }> = ({ x }) => <g {...L} stroke={NOIR.branco} opacity={0.8}><path d={`M${x - 58} ${CHAO - 250} L${x - 48} ${CHAO - 124} H${x + 96}`} strokeWidth={16} /><path d={`M${x + 20} ${CHAO - 118} V${CHAO - 8} M${x - 50} ${CHAO - 4} H${x + 90}`} /></g>;
const Capa: React.FC<{ x: number; p: number; ok: number }> = ({ x, p, ok }) => p > 0.98 ? null : <g transform={`translate(${x + 60 * p} ${CHAO - 252 + 150 * p}) rotate(${26 * p})`} opacity={1 - p}><path d="M-34 0 C-70 50 -78 130 -70 176 H138 C130 110 70 30 34 0 Z" fill={FUNDO} stroke={ok > 0.5 ? A.hex : NOIR.branco} strokeWidth={10} strokeLinejoin="round" /><path d="M-14 40 C-24 90 -26 130 -22 160 M26 44 C50 90 66 130 74 160" stroke={ok > 0.5 ? A.hex : NOIR.branco} strokeWidth={5} fill="none" opacity={0.5} /></g>;
/** Tela do anúncio (origem no canto, 400 × 600). */
const Anun: React.FC<{ f: number; p: number; x: number }> = ({ f, p, x }) => { const o = (k: number) => 0.3 + 0.7 * k, cor = (k: number) => (k > 0.5 ? A.hex : NOIR.branco); return <g><g opacity={o(f)}><rect x={36} y={56} width={328} height={190} rx={16} fill="none" stroke={cor(f)} strokeWidth={8} /><path d="M56 222 L140 130 L200 186 L246 146 L344 222" fill="none" stroke={cor(f)} strokeWidth={7} strokeLinejoin="round" /><Tx x={200} y={112} s={48} cor={cor(f)}>fotos</Tx></g><g opacity={o(p)}><rect x={36} y={274} width={328} height={96} rx={16} fill="none" stroke={cor(p)} strokeWidth={8} /><Tx x={200} y={340} s={54} cor={cor(p)}>preço</Tx></g><g opacity={o(x)}><Tx x={200} y={444} s={48} cor={cor(x)}>texto</Tx><path d="M44 480 H356 M44 518 H356 M44 556 H240" stroke={cor(x)} strokeWidth={9} strokeLinecap="round" /></g></g>; };

export const Salao: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const s1 = 1 - prog(t, c.v_proprietario - 0.75, 0.3), vir = prog(t, c.v_proprietario - 0.5, 0.35) * (1 - prog(t, c.a_publicar - 1.0, 0.3));
  const met = prog(t, c.a_publicar - 0.75, 0.35) * (1 - prog(t, c.d_nuca - 0.95, 0.3)), s2 = prog(t, c.d_nuca - 0.7, 0.35), sal = Math.max(s1, s2);
  const mao = s2 > 0 ? 1 : prog(t, c.h_espelho - 0.45, 0.4, ease.out), raio = s2 > 0 ? 1 : prog(t, c.h_espelho + 0.1, 0.7), nuca = prog(t, c.h_nuca - 0.25, 0.3);
  const torto = prog(t, c.p_torto - 0.2, 0.25) * (1 - prog(t, c.p_tempo - 0.15, 0.3)), segura = prog(t, c.p_capa - 0.25, 0.25) * (1 - prog(t, c.p_torto - 0.4, 0.2)), cai = s2 > 0 ? prog(t, c.d_capa - 0.1, 0.45, ease.in) : 0;
  const f = prog(t, c.a_fotos - 0.2, 0.25), pr = prog(t, c.a_preco - 0.2, 0.25), tx = prog(t, c.a_texto - 0.2, 0.25);
  const Q: [number, string, string, React.ComponentProps<typeof IconeTraco>["nome"], number][] = [[840, "o armário", "não fica", "chave", c.a_armario], [1030, "condomínio", "mudou", "dinheiro", c.a_condominio]];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.04, y: 0 },
        { t: c.h_espelho, s: 1.0, e: ease.inOut },
        { t: c.h_nuca, s: 1.05, e: ease.inOut },
        { t: c.t_unica, s: 1.0, e: ease.inOut },
        { t: c.p_olhar, s: 1.03, e: ease.inOut },
        { t: c.p_torto, s: 1.06, e: ease.inOut },
        { t: c.v_proprietario, s: 1.0, e: ease.inOut },
        { t: c.v_nuca, s: 1.05, e: ease.inOut },
        { t: c.a_publicar, s: 1.0, e: ease.inOut },
        { t: c.a_errada, s: 1.03, e: ease.inOut },
        { t: c.a_condominio, s: 1.0, e: ease.inOut },
        { t: c.d_capa, s: 1.04, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1, 2, 3 e 6 · o salão */}
          {sal > 0.01 ? <g opacity={sal}><Halo x={540} y={860} r={440} p={0.55} cor={nuca > 0.5 ? A.hex : undefined} />
            <rect x={650} y={540} width={330} height={470} rx={26} fill={FUNDO} stroke={NOIR.branco} strokeWidth={12} /><path d={`M815 1108 V${CHAO} M720 ${CHAO} H910`} {...L} />
            {s2 > 0 ? <g transform="translate(700 572) scale(0.575 0.66)"><Anun f={1} p={1} x={1} /></g> : <Nuca x={815} y={730} s={1.16} luz={nuca} torto={torto} />}
            <Cadeira x={430} /><Figura t={t} x={430} y={CHAO} s={1.2} pose="sentado" tom={s2 > 0 && cai > 0.5 ? "verde" : "luz"} /><Capa x={430} p={cai} ok={Math.max(segura, 0)} />
            <Figura t={t} x={170} y={CHAO} s={1.3} pose={mao > 0.3 ? "apontando" : "pe"} />
            <g opacity={mao}><EspMao x={318} y={CHAO - 372 + 60 * (1 - mao)} s={0.95} /></g>
            {raio > 0.02 ? <path d={`M350 ${CHAO - 420} C420 660 520 620 636 680`} fill="none" stroke={A.hex} strokeWidth={8} strokeDasharray="4 22" strokeLinecap="round" opacity={raio * (0.65 + 0.35 * Math.sin(t * 5))} /> : null}
            <Tx x={815} y={1080} s={56} cor={A.hex} o={s2 > 0 ? 0 : nuca * (1 - prog(t, c.t_unica - 0.6, 0.25))}>a nuca</Tx>
            <Tx x={815} y={1080} s={50} o={prog(t, c.t_unica - 0.3, 0.3) * (1 - prog(t, c.p_olhar - 0.6, 0.25))}>só com espelho</Tx>
            <Tx x={815} y={1080} s={56} cor={NOIR.vermelho} o={torto}>torto</Tx><Tx x={815} y={1080} s={56} cor={A.hex} o={prog(t, c.p_tempo - 0.05, 0.25) * (s2 > 0 ? 0 : 1)}>dá tempo</Tx>
            <Tx x={815} y={1080} s={50} cor={A.hex} o={segura * (1 - torto) * (1 - prog(t, c.p_tempo - 0.3, 0.2))}>a capa fica</Tx></g> : null}
          {/* 4 · o proprietário de costas para o anúncio */}
          {vir > 0.01 ? <g opacity={vir}><Halo x={540} y={860} r={440} p={0.55} />
            <Celular x={740} y={870} w={400} h={600}><g opacity={1 - 0.75 * prog(t, c.v_nuca - 0.2, 0.3)}><Anun f={0} p={0} x={0} /></g></Celular>
            <Tx x={740} y={950} s={260} cor={NOIR.vermelho} o={prog(t, c.v_nuca - 0.15, 0.25)}>?</Tx>
            <Figura t={t} x={290} y={CHAO} s={1.3} pose="pe" flip /><Tx x={290} y={800} s={50} o={prog(t, c.v_proprietario - 0.2, 0.3)}>o dono</Tx></g> : null}
          {/* 5 · a tela na mão dele */}
          {met > 0.01 ? <g opacity={met}><Halo x={330} y={880} r={440} p={0.55} cor={A.hex} />
            <Celular x={310} y={880} w={400} h={600} brilho={0.6} tom={prog(t, c.a_tela - 0.2, 0.2) > 0.5 ? A.hex : NOIR.branco}><Anun f={f} p={pr} x={tx} /></Celular>
            <Tx x={770} y={620} s={58} o={prog(t, c.a_errada - 0.25, 0.25)}>errado?</Tx><Tx x={770} y={700} s={58} o={prog(t, c.a_faltando - 0.2, 0.25)}>faltando?</Tx>
            {Q.map(([y, a, k, n, at]) => { const p = prog(t, at - 0.25, 0.3, ease.out); return p < 0.02 ? null : <g key={a} opacity={p}><rect x={560} y={y - 82} width={430} height={164} rx={22} fill={FUNDO} stroke={A.hex} strokeWidth={9} /><Ic n={n} x={628} y={y} s={76} cor={A.hex} /><Tx x={690} y={y - 10} s={46} anchor="start">{a}</Tx><Tx x={690} y={y + 48} s={46} anchor="start" cor={A.hex}>{k}</Tx></g>; })}</g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_unica - 0.8} linhas={[{ texto: "POR QUE ELE", size: 86 }, { texto: "MOSTRA ISSO?", cor: "verde", size: 88 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_unica - 0.4} ate={c.p_olhar - 0.7} linhas={[{ texto: "VOCÊ NÃO VÊ", size: 86 }, { texto: "SOZINHO", cor: "verde", size: 98 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_olhar - 0.35} ate={c.v_proprietario - 0.75} linhas={[{ texto: "ANTES DE", size: 86 }, { texto: "TIRAR A CAPA", cor: "verde", size: 88 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_proprietario - 0.35} ate={c.a_publicar - 1.0} linhas={[{ texto: "E O DONO", size: 88 }, { texto: "DO IMÓVEL?", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_publicar - 0.6} ate={c.d_nuca - 0.95} linhas={[{ texto: "MANDE A TELA", size: 86 }, { texto: "PARA ELE", cor: "verde", size: 98 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_nuca - 0.55} ate={c.cta_quer - 0.2} linhas={[{ texto: "MOSTRE", size: 96 }, { texto: "ANTES", cor: "verde", size: 104 }]} top={270} respiro={20} />
    </div>
  );
};
