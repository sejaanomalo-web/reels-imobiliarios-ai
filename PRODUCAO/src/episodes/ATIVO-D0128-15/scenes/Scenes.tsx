import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, IconeTraco, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";
import { acentoAlpha as aa } from "../../../theme";

/**
 * ATIVO-D0128-15 — "A ordem do sushi" (grade 28/01/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * O balcão e o chef que segura o peixe forte → leve antes, gordo depois → o mesmo peixe perde a graça → as visitas na ordem errada → a troca
 * (atende o pedido, outro ponto forte, só se ele pedir) → a última porta. Costume de balcão, não regra; fontes na Parte A do roteiro.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;
const Ic: React.FC<{ n: React.ComponentProps<typeof IconeTraco>["nome"]; x: number; y: number; s: number; cor: string }> = ({ n, x, y, s, cor }) => <g transform={`translate(${x} ${y}) scale(${s / 40})`}><IconeTraco nome={n} cor={cor} w={3.4} /></g>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
/** Peça de sushi (centro em 0, ~260 × 150). `g` 0 leve → 2 gordo (mais listras). */
export const Sushi: React.FC<{ x: number; y: number; s?: number; g: number; cor?: string; o?: number }> = ({ x, y, s = 1, g, cor = NOIR.branco, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} opacity={o}><path d="M-104 72 Q-124 14 -82 4 H82 Q124 14 104 72 Q98 84 84 84 H-84 Q-98 84 -104 72 Z" fill={FUNDO} /><path d="M-142 14 Q-120 -66 -20 -72 H40 Q126 -64 146 10 Q148 28 128 24 Q0 -8 -124 28 Q-146 32 -142 14 Z" fill={FUNDO} />{Array.from({ length: 1 + g * 2 }, (_, i) => { const n = 1 + g * 2, xx = -86 + (172 / (n + 1)) * (i + 1); return <path key={i} d={`M${xx - 14} -6 Q${xx - 4} -40 ${xx + 20} -60`} strokeWidth={g === 2 ? 13 : 8} />; })}</g>;
/** Prédio de visita (base em 0): 1 médio, 2 com varandas, 3 cobertura alta. */
export const Pd: React.FC<{ k: 1 | 2 | 3; cor?: string; s?: number }> = ({ k, cor = NOIR.branco, s = 1 }) => { const h = k === 3 ? 560 : k === 2 ? 390 : 340, w = 190; return <g transform={`scale(${s})`} {...L} stroke={cor}><rect x={-w / 2} y={-h} width={w} height={h} rx={10} fill={FUNDO} />{k === 3 ? <path d={`M${-w / 2 - 18} ${-h} H${w / 2 + 18} M-60 ${-h} V${-h - 56} H60 V${-h}`} /> : null}{Array.from({ length: Math.floor((h - 110) / 76) }, (_, i) => <g key={i}>{[-46, 46].map((x) => <rect key={x} x={x - 22} y={-h + 34 + i * 76} width={44} height={40} rx={4} strokeWidth={6} />)}{k === 2 ? <path d={`M${w / 2} ${-h + 80 + i * 76} h34 v-26`} strokeWidth={7} /> : null}</g>)}<path d="M-26 0 V-62 H26 V0" /></g>; };
/** Porta de visita. */
const Pt: React.FC<{ x: number; on: number }> = ({ x, on }) => <g transform={`translate(${x} ${CHAO})`} {...L} stroke={on > 0.5 ? A.hex : NOIR.cinza} opacity={0.5 + 0.5 * on}><path d="M-92 0 V-400 H92 V0" fill={FUNDO} />{on > 0.5 ? <path d="M-92 0 V-400 L40 -360 V40 Z" fill={aa(0.18)} /> : <circle cx={56} cy={-190} r={10} />}</g>;

export const Balcao: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.35) * (1 - prog(t, b, 0.3));
  const bal = 1 - prog(t, c.t_leve - 1.0, 0.3), fil = w(c.t_leve - 0.7, c.p_mesmo - 0.75), mes = w(c.p_mesmo - 0.45, c.v_visitas - 1.3), vis = w(c.v_visitas - 1.0, c.d_mercado - 1.5), fim = prog(t, c.d_mercado - 1.2, 0.35);
  const nao = prog(t, c.h_forte - 0.1, 0.2), tg = c.t_graca - 1.7, tro = prog(t, tg, 0.55, ease.inOut), per = prog(t, c.t_graca - 0.2, 0.25);
  const ant = prog(t, c.p_antes - 0.7, 0.35), enc = prog(t, c.a_pequeno - 0.3, 0.4, ease.out), ord = prog(t, c.a_troque - 0.2, 0.75, ease.inOut), k1 = prog(t, c.a_pedido - 0.3, 0.25), k2 = prog(t, c.a_meio - 0.2, 0.25), k3 = prog(t, c.a_caro - 0.2, 0.25), pq = prog(t, c.a_motivo - 1.0, 0.3), ul = prog(t, c.d_porta - 0.1, 0.2);
  // posições: antes 3,1,2 · depois 1,2,3
  const X = [210, 540, 870], px = (a: number, d: number) => X[a] + (X[d] - X[a]) * ord, enq = 1 - 0.34 * enc * (1 - ord);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.04, y: 0 },
        { t: c.h_forte, s: 1.0, e: ease.inOut },
        { t: c.t_leve, s: 1.03, e: ease.inOut },
        { t: c.t_gordo, s: 1.0, e: ease.inOut },
        { t: c.t_graca, s: 1.04, e: ease.inOut },
        { t: c.p_mesmo, s: 1.0, e: ease.inOut },
        { t: c.p_antes, s: 1.03, e: ease.inOut },
        { t: c.v_cobertura, s: 1.0, e: ease.inOut },
        { t: c.a_pequeno, s: 1.03, e: ease.inOut },
        { t: c.a_troque, s: 1.0, e: ease.inOut },
        { t: c.a_caro, s: 1.02, e: ease.inOut },
        { t: c.d_mercado, s: 1.0, e: ease.inOut },
        { t: c.d_porta, s: 1.04, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o balcão */}
          {bal > 0.01 ? <g opacity={bal}><Halo x={420} y={900} r={440} p={0.55} /><path d={`M50 ${CHAO} H1030`} stroke={NOIR.branco} strokeWidth={8} opacity={0.4} /><Figura t={t} x={300} y={CHAO} s={1.5} pose="pe" /><g {...L} stroke={NOIR.branco} strokeWidth={9}><path d="M236 806 q64 -34 128 0" /><path d="M70 1000 H700 V1190 H70 Z" fill={FUNDO} /><path d="M70 1052 H700" strokeWidth={6} opacity={0.6} /></g><Figura t={t + 1} x={870} y={CHAO} s={1.4} pose="pe" tom="cinza" />{[0, 1].map((g) => <Sushi key={g} x={430 + g * 170} y={948} s={0.55} g={g} />)}<g transform={`rotate(${nao * 5 * Math.sin(t * 10)} 610 680)`}><Sushi x={610} y={690} s={1.35} g={2} cor={nao > 0.5 ? NOIR.vermelho : NOIR.branco} /></g><Tx x={610} y={880} s={56} cor={NOIR.vermelho} o={nao}>ainda não</Tx></g> : null}
          {/* 2 · leve antes, gordo depois */}
          {fil > 0.01 ? <g opacity={fil}><Halo x={540} y={860} r={460} p={0.55} cor={A.hex} /><path d="M70 960 H1010" stroke={NOIR.branco} strokeWidth={8} opacity={0.45} />
            {[0, 1, 2].map((i) => { const xx = i === 2 ? X[2] + (X[0] - X[2]) * tro : X[i] + (X[i + 1] - X[i]) * tro; const ap = i === 0 ? 1 : prog(t, i === 1 ? c.t_leve + 0.7 : c.t_gordo - 0.3, 0.3); return <Sushi key={i} x={xx} y={870 - (i === 2 ? 190 * Math.sin(Math.PI * tro) : 0)} s={1.02} g={i} cor={i === 0 ? (per > 0.5 ? NOIR.cinza : A.hex) : NOIR.branco} o={ap * (i !== 2 ? 1 - 0.55 * per : 1)} />; })}
            <g opacity={1 - tro}><path d="M130 1090 H950 M915 1058 L950 1090 L915 1122" {...L} stroke={A.hex} strokeWidth={9} /><Tx x={210} y={740} s={62} cor={A.hex}>leve</Tx><Tx x={870} y={740} s={62} o={prog(t, c.t_gordo - 0.2, 0.3)}>gordo</Tx></g><Tx x={705} y={1100} s={62} cor={NOIR.cinza} o={per}>sem graça</Tx><Tx x={210} y={1100} s={62} cor={NOIR.vermelho} o={prog(t, tg + 0.4, 0.25)}>forte antes</Tx></g> : null}
          {/* 3 · o mesmo peixe */}
          {mes > 0.01 ? <g opacity={mes}><Halo x={540} y={840} r={440} p={0.5} /><path d="M540 600 V1130" stroke={NOIR.cinza} strokeWidth={5} strokeDasharray="6 22" strokeLinecap="round" /><Sushi x={280} y={860} s={1.35} g={0} cor={A.hex} /><Sushi x={820} y={860} s={1.35} g={0} cor={ant > 0.5 ? NOIR.cinza : A.hex} />{ant > 0.02 ? <Sushi x={790} y={660} s={0.9} g={2} o={ant} /> : null}<Tx x={280} y={1070} s={60} cor={A.hex}>o mesmo</Tx><Tx x={810} y={1070} s={60} cor={ant > 0.5 ? NOIR.cinza : A.hex}>{ant > 0.5 ? "depois do forte" : "o mesmo"}</Tx></g> : null}
          {/* 4 e 5 · as visitas fora e na ordem */}
          {vis > 0.01 ? <g opacity={vis}><Halo x={ord > 0.5 ? 210 : 230} y={900} r={440} p={0.55} cor={ord > 0.5 ? A.hex : undefined} /><path d={`M40 ${CHAO} H1040`} stroke={NOIR.branco} strokeWidth={8} opacity={0.4} />
            <g transform={`translate(${px(1, 0)} ${CHAO})`} opacity={1 - 0.45 * enc * (1 - ord)}><Pd k={1} s={enq} cor={k1 > 0.5 ? A.hex : NOIR.branco} /></g><g transform={`translate(${px(2, 1)} ${CHAO})`} opacity={1 - 0.45 * enc * (1 - ord)}><Pd k={2} s={enq} cor={k2 > 0.5 ? A.hex : NOIR.branco} /></g><g transform={`translate(${px(0, 2)} ${CHAO})`} opacity={1 - 0.35 * k1 * (1 - k3)}><Pd k={3} cor={ord < 0.4 && t > c.v_cobertura - 0.2 ? NOIR.vermelho : NOIR.branco} /></g>
            <g opacity={(1 - ord) * prog(t, c.v_cobertura, 0.3)}><Tx x={650} y={640} s={56} cor={NOIR.vermelho}>acima do orçamento</Tx></g>
            {[[210, k1, "atende"], [540, k2, "outro forte"], [870, k3, "se ele pedir"]].map(([x, k, n], i) => <g key={i} opacity={Number(k)}><circle cx={Number(x)} cy={i === 2 ? 1085 : 690} r={i === 2 ? 0 : 50} fill={FUNDO} stroke={A.hex} strokeWidth={8} />{i === 2 ? null : <Tx x={Number(x)} y={712} s={62} cor={A.hex}>{String(i + 1)}</Tx>}<Tx x={Number(x)} y={1245} s={46} cor={i === 2 ? NOIR.branco : A.hex} o={1 - pq}>{String(n)}</Tx></g>)}
            <Tx x={540} y={1245} s={56} cor={A.hex} o={pq}>conte a ordem e o motivo</Tx></g> : null}
          {/* 6 · a última porta */}
          {fim > 0.01 ? <g opacity={fim}><Halo x={ul > 0.5 ? 890 : 540} y={960} r={420} p={0.6} cor={ul > 0.5 ? A.hex : undefined} /><path d={`M40 ${CHAO} H1040`} stroke={NOIR.branco} strokeWidth={8} opacity={0.4} /><g opacity={1 - ul}><Ic n="grafico" x={540} y={650} s={190} cor={NOIR.cinza} /><path d="M430 750 L650 550" stroke={NOIR.vermelho} strokeWidth={16} strokeLinecap="round" opacity={prog(t, c.d_mercado, 0.2)} /></g>{[190, 423, 656, 889].map((x, i) => <Pt key={x} x={x} on={i === 3 ? ul : 0} />)}{ul > 0.02 ? <g opacity={ul}><Tx x={889} y={730} s={58} cor={A.hex}>a última</Tx></g> : null}</g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_leve - 1.0} linhas={[{ texto: "NÃO COMEÇA", size: 92 }, { texto: "PELO FORTE", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_leve - 0.6} ate={tg - 0.1} linhas={[{ texto: "PRIMEIRO", size: 92 }, { texto: "O LEVE", cor: "verde", size: 112 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={tg + 0.15} ate={c.p_mesmo - 0.75} linhas={[{ texto: "SE INVERTER,", size: 88 }, { texto: "PERDE A GRAÇA", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_mesmo - 0.4} ate={c.v_visitas - 1.3} linhas={[{ texto: "MUDOU O QUE", size: 88 }, { texto: "VEIO ANTES", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_visitas - 0.9} ate={c.a_troque - 0.4} linhas={[{ texto: "A COBERTURA", size: 88 }, { texto: "EM PRIMEIRO", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_troque - 0.1} ate={c.d_mercado - 1.5} linhas={[{ texto: "TROQUE", size: 96 }, { texto: "A ORDEM", cor: "verde", size: 112 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_mercado - 1.1} ate={c.cta_quer - 0.2} linhas={[{ texto: "ELE COMPARA COM", size: 80 }, { texto: "A ÚLTIMA PORTA", cor: "verde", size: 88 }]} top={270} respiro={20} />
    </div>
  );
};
