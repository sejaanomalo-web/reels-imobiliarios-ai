import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0214-15 — "O chão que fala" (grade 14/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * As bolinhas falam → o piso japonês → barra segue, bolinha para → a compra tem degrau → três paradas → avise antes.
 * Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Placa de piso (420 × 420, centro em 0): `k` 0 bolinhas, 1 barras; `on` 0–1 quantas acesas. */
export const Piso: React.FC<{ k: number; on?: number; cor?: string }> = ({ k, on = 0, cor = NOIR.branco }) => <g><rect x={-210} y={-210} width={420} height={420} rx={26} {...L} stroke={on > 0.98 ? A.hex : cor} strokeWidth={11} fill={FUNDO} />{k === 0 ? Array.from({ length: 25 }, (_, i) => { const v = on * 25 > i; return <circle key={i} cx={-152 + (i % 5) * 76} cy={-152 + Math.floor(i / 5) * 76} r={25} {...L} stroke={v ? A.hex : cor} strokeWidth={9} fill={v ? DS.cor.acento.deep : FUNDO} />; }) : [0, 1, 2, 3].map((i) => { const v = on * 4 > i; return <rect key={i} x={-165} y={-162 + i * 92} width={330} height={48} rx={24} {...L} stroke={v ? A.hex : cor} strokeWidth={9} fill={v ? DS.cor.acento.deep : FUNDO} />; })}</g>;
/** Degrau com caminho: chão alto até x=0, desce `h`. */
const Deg: React.FC<{ x: number; y: number; h?: number; cor?: string }> = ({ x, y, h = 110, cor = NOIR.branco }) => <path d={`M60 ${y} H${x} V${y + h} H1020`} {...L} stroke={cor} strokeWidth={11} />;

export const Chao: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const jap = c.t_japones - 0.6, sin = c.p_barra - 1.3, com = c.v_compra - 0.85, aca = c.a_bolinhas - 1.1, fim = c.d_avisa - 0.6;
  const s1 = w(-0.5, jap - 0.2), s2 = w(jap, sin - 0.2), s3 = w(sin, com - 0.2), s4 = w(com, aca - 0.2), s5 = w(aca, fim - 0.2), s6 = prog(t, fim, 0.3);
  const vai = prog(t, jap, sin - jap, ease.linear), ch = prog(t, com, aca - com - 0.6, ease.inOut), dsc = prog(t, c.d_queda - 1.0, 0.6, ease.inOut);
  const lin: [string, string, number, number, number][] = [["sinal", "leia a matrícula", c.a_sinal, c.a_matricula, 0], ["aluguel", "crédito aprovado", c.a_aluguel, c.a_credito, 0], ["assinar", "nome, valor, prazo", c.a_assinar, c.a_nome, 0], ["no resto", "o próximo passo", c.a_barra, c.a_passo, 1]];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_bolinhas, s: 1.0, e: ease.inOut }, { t: c.h_falando, s: 1.02, e: ease.inOut }, { t: c.t_japones, s: 1.0, e: ease.inOut }, { t: c.t_enxerga, s: 1.02, e: ease.inOut }, { t: c.p_barra, s: 1.0, e: ease.inOut }, { t: c.p_bolinha, s: 1.02, e: ease.inOut }, { t: c.p_degrau, s: 1.0, e: ease.inOut }, { t: c.p_rua, s: 1.02, e: ease.inOut }, { t: c.v_compra, s: 1.0, e: ease.inOut }, { t: c.v_degrau, s: 1.02, e: ease.inOut }, { t: c.a_sinal, s: 1.0, e: ease.inOut }, { t: c.a_matricula, s: 1.02, e: ease.inOut }, { t: c.a_aluguel, s: 1.0, e: ease.inOut }, { t: c.a_credito, s: 1.02, e: ease.inOut }, { t: c.a_assinar, s: 1.0, e: ease.inOut }, { t: c.a_nome, s: 1.02, e: ease.inOut }, { t: c.a_barra, s: 1.0, e: ease.inOut }, { t: c.a_passo, s: 1.02, e: ease.inOut }, { t: c.d_avisa, s: 1.0, e: ease.inOut }, { t: c.d_queda, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · as bolinhas acendem */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={870} r={480} p={0.6} /><g transform="translate(540 890) scale(1.18)"><Piso k={0} on={prog(t, -0.1, c.h_falando - 0.3, ease.linear)} /></g>{[0, 1].map((i) => <path key={i} d={`M${830 + i * 56} ${800 - i * 30} Q${880 + i * 70} 890 ${830 + i * 56} ${980 + i * 30} M${250 - i * 56} ${800 - i * 30} Q${200 - i * 70} 890 ${250 - i * 56} ${980 + i * 30}`} {...L} stroke={A.hex} strokeWidth={13} opacity={prog(t, c.h_falando - 0.35 + i * 0.15, 0.2)} />)}</g> : null}
          {/* 2 · quem não enxerga anda com a bengala no piso */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={840} r={480} p={0.5} /><path d="M60 1142 H1020" {...L} stroke={NOIR.cinza} strokeWidth={9} />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={86 + i * 102} y={1112} width={78} height={26} rx={13} {...L} stroke={200 + 480 * vai > 60 + i * 102 ? A.hex : NOIR.cinza} strokeWidth={8} fill={FUNDO} />)}<g transform={`translate(${200 + 480 * vai} 0)`}><Figura t={t} x={0} y={1108} s={1.5} pose="andando" fase={t * 1.6} tom="luz" /><path d={`M52 860 L${176 + 16 * Math.sin(t * 6)} 1104`} {...L} strokeWidth={13} /></g></g> : null}
          {/* 3 · barra segue, bolinha para */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={780} r={480} p={0.5} />{[0, 1].map((k) => { const q = k ? c.p_bolinha : c.p_barra, v = prog(t, q - 0.35, 0.4, ease.linear); return <g key={k} transform={`translate(${290 + 500 * k} 730)`} opacity={0.4 + 0.6 * v}><g transform="scale(0.92)"><Piso k={k ? 0 : 1} on={v} /></g><Tx x={0} y={264} s={70} cor={v > 0.5 ? A.hex : NOIR.cinza}>{k ? "pare" : "siga"}</Tx></g>; })}{([["degrau", c.p_degrau], ["trilho", c.p_trilho], ["rua", c.p_rua]] as [string, number][]).map(([n, q], i) => { const v = t > q - 0.2; return <g key={n} transform={`translate(${220 + i * 320} 1116)`} opacity={v ? 1 : 0.3}><rect x={-140} y={-50} width={280} height={100} rx={22} {...L} stroke={v ? A.hex : NOIR.cinza} strokeWidth={9} fill={v ? DS.cor.acento.deep : FUNDO} /><Tx x={0} y={20} s={58} cor={v ? A.hex : NOIR.cinza}>{n}</Tx></g>; })}</g> : null}
          {/* 4 · a compra também tem degrau */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={840} r={460} p={0.5} /><Deg x={640} y={1030} /><path d="M740 1140 V990 L840 900 L940 990 V1140 M812 1140 V1060 H868 V1140" {...L} strokeWidth={11} fill={FUNDO} /><Figura t={t} x={180 + 330 * ch} y={1024} s={1.4} pose="andando" fase={t * 1.5 * (ch < 0.98 ? 1 : 0)} tom="luz" /><path d="M640 1030 V1140" {...L} stroke={VIVA} strokeWidth={18} opacity={prog(t, c.v_degrau - 0.3, 0.2)} /></g> : null}
          {/* 5 · três paradas e uma barra */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.5} /><path d="M180 590 V1130" {...L} stroke={NOIR.cinza} strokeWidth={9} />{lin.map(([a, b, q1, q2, k], i) => { const v = prog(t, q1 - 0.4, 0.3, ease.linear), v2 = prog(t, q2 - 0.35, 0.25); return <g key={a} transform={`translate(0 ${600 + i * 172})`} opacity={0.35 + 0.65 * v}><g transform="translate(180 0) scale(0.34)"><Piso k={k} on={v} /></g><Tx x={400} y={18} s={60} cor={v > 0.5 ? NOIR.branco : NOIR.cinza}>{a}</Tx><g opacity={v2}><rect x={532} y={-52} width={458} height={104} rx={22} {...L} stroke={A.hex} strokeWidth={8} fill={DS.cor.acento.deep} /><Tx x={761} y={17} s={48} cor={A.hex}>{b}</Tx></g></g>; })}</g> : null}
          {/* 6 · avisar antes do degrau */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={840} r={460} p={0.6} cor={A.hex} /><Deg x={650} y={1030} />{[0, 1, 2].map((i) => <circle key={i} cx={520 + i * 46} cy={1016} r={15} {...L} stroke={A.hex} strokeWidth={9} fill={DS.cor.acento.deep} />)}<Figura t={t} x={250} y={1024} s={1.4} pose="apontando" tom="verde" /><Figura t={t} x={470 + 340 * dsc} y={1024 + 110 * prog(t, c.d_queda - 0.75, 0.25)} s={1.4} pose="pe" tom="luz" /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={jap - 0.2} linhas={[{ texto: "O CHÃO", size: 90 }, { texto: "QUE FALA", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={jap + 0.25} ate={sin - 0.2} linhas={[{ texto: "JAPÃO, ANOS 60", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={sin + 0.25} ate={com - 0.2} linhas={[{ texto: "DOIS SINAIS", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={com + 0.25} ate={aca - 0.2} linhas={[{ texto: "A COMPRA TAMBÉM", size: 80 }, { texto: "TEM DEGRAU", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.25} ate={fim - 0.2} linhas={[{ texto: "ANTES DE", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "AVISE ANTES", size: 92 }, { texto: "DO DEGRAU", cor: "verde", size: 108 }]} top={250} respiro={20} />
    </div>
  );
};
