import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, IconeTraco, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0121-12 — "E se o comprador já morasse no prédio?" (grade 21/01/2027 · 12h · E SE…? · Pictograma cinematográfico).
 * Um prédio só, o tempo todo: a janela à venda → o anúncio sai para a cidade e ninguém conta ao terceiro andar → o aluguel e a mãe →
 * a linha que liga as janelas → licença, recado, síndico e pergunta → o elevador. Hipótese autoral.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const Doc: React.FC<{ x: number; y: number; a: string; b: string; s: number; o: number; cor: string }> = ({ x, y, a, b, s, o, cor }) => o < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><rect x={-230} y={-82} width={460} height={164} rx={26} fill={FUNDO} stroke={cor} strokeWidth={10} /><Tx x={0} y={-6} s={52}>{a}</Tx><Tx x={0} y={52} s={42} cor={A.hex}>{b}</Tx></g>;
const BX = 285, BW = 440, AND = 118, TOPO = CHAO - 5 * AND - 24;
const jx = (c: number) => BX - BW / 2 + 74 + c * 146, jy = (a: number) => CHAO - a * AND + 12;
/** Prédio de cinco andares em linha; `acesas` = janela → cor e força. */
export const Predio: React.FC<{ acesas?: [number, number, string, number][]; elev?: number }> = ({ acesas = [], elev = -1 }) => <g>
  <path d={`M${BX - BW / 2} ${CHAO} V${TOPO} H${BX + BW / 2} V${CHAO}`} fill={FUNDO} stroke={NOIR.branco} strokeWidth={10} strokeLinejoin="round" /><path d={`M60 ${CHAO + 6} H1020`} stroke={NOIR.branco} strokeWidth={8} opacity={0.7} strokeLinecap="round" />
  {[1, 2, 3, 4, 5].map((a) => [0, 1, 2].map((c) => elev >= 0 && c === 1 ? null : <rect key={`${a}${c}`} x={jx(c) - 36} y={jy(a)} width={72} height={76} rx={8} fill="none" stroke={NOIR.branco} strokeWidth={6} opacity={0.38} />))}
  {acesas.map(([a, c, cor, p], i) => p < 0.02 ? null : <g key={i} opacity={p}><rect x={jx(c) - 36} y={jy(a)} width={72} height={76} rx={8} fill={cor} opacity={0.28} /><rect x={jx(c) - 36} y={jy(a)} width={72} height={76} rx={8} fill="none" stroke={cor} strokeWidth={10} /><circle cx={jx(c)} cy={jy(a) + 32} r={13} fill={cor} /><path d={`M${jx(c) - 22} ${jy(a) + 74} a22 22 0 0 1 44 0 Z`} fill={cor} /></g>)}
  {elev >= 0 ? <g><path d={`M${BX - 44} ${CHAO} V${TOPO + 26} M${BX + 44} ${CHAO} V${TOPO + 26}`} stroke={NOIR.branco} strokeWidth={6} opacity={0.6} /><g transform={`translate(${BX} ${jy(1 + 3 * elev) + 78})`}><path d={`M0 -98 V${TOPO + 30 - jy(1 + 3 * elev) - 78}`} stroke={A.hex} strokeWidth={6} /><rect x={-38} y={-98} width={76} height={98} rx={8} fill={FUNDO} stroke={A.hex} strokeWidth={9} /></g></g> : null}
</g>;
const Ic: React.FC<{ n: React.ComponentProps<typeof IconeTraco>["nome"]; x: number; y: number; s: number; cor: string }> = ({ n, x, y, s, cor }) => <g transform={`translate(${x} ${y}) scale(${s / 40})`}><IconeTraco nome={n} cor={cor} w={3.4} /></g>;

export const Vizinho: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const G3: [number, number] = [4, 2];
  const met = prog(t, c.a_licenca - 0.85, 0.35) * (1 - prog(t, c.d_comprador - 0.75, 0.3));
  const fim = prog(t, c.d_comprador - 0.5, 0.3), pred = 1 - met;
  const cid = prog(t, c.t_cidade - 0.35, 0.3) * (1 - prog(t, c.t_terceiro - 0.9, 0.3));
  const ter = prog(t, c.t_terceiro - 0.35, 0.3), alu = prog(t, c.p_aluguel - 0.3, 0.3), mae = prog(t, c.p_mae - 0.3, 0.3), fil = prog(t, c.p_filha - 0.3, 0.3);
  const liga = prog(t, c.v_escolheram - 0.4, 0.8, ease.inOut), sab = prog(t, c.v_venda - 0.3, 0.3);
  const some = 1 - fim, sobe = prog(t, c.d_elevador - 0.6, 1.3, ease.inOut);
  const verde = liga > 0.6;
  const DOCS: [string, string, number][] = [["LICENÇA", "do proprietário", c.a_licenca], ["RECADO", "apto · preço · fone", c.a_recado], ["LUGAR", "com o síndico", c.a_sindico]];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.03, y: 0 },
        { t: c.h_predio, s: 1.0, e: ease.inOut },
        { t: c.t_cidade, s: 1.04, e: ease.inOut },
        { t: c.t_terceiro, s: 1.06, e: ease.inOut },
        { t: c.p_aluguel, s: 1.0, e: ease.inOut },
        { t: c.p_mae, s: 1.05, e: ease.inOut },
        { t: c.v_escolheram, s: 1.0, e: ease.inOut },
        { t: c.v_venda, s: 1.05, e: ease.inOut },
        { t: c.a_licenca, s: 1.0, e: ease.inOut },
        { t: c.a_recado, s: 1.03, e: ease.inOut },
        { t: c.a_sindico, s: 1.0, e: ease.inOut },
        { t: c.a_alguem, s: 1.04, e: ease.inOut },
        { t: c.d_elevador, s: 1.0, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {pred > 0.01 ? <g opacity={pred}>
            <Halo x={400} y={900} r={440} p={0.55} cor={verde ? A.hex : undefined} />
            <Predio elev={fim > 0.02 ? sobe : -1} acesas={fim > 0.02 ? [[G3[0], G3[1], A.hex, 1]] : [[G3[0], G3[1], A.hex, 0.55 + 0.45 * Math.abs(Math.sin(t * 2.2))], [3, 0, verde ? A.hex : NOIR.branco, Math.max(ter, alu) * some], [5, 1, verde ? A.hex : NOIR.branco, mae * some]]} />
            <g opacity={some}><path d={`M${jx(2) + 46} ${jy(4) + 38} H584`} stroke={A.hex} strokeWidth={8} strokeLinecap="round" /><Tx x={602} y={jy(4) + 56} s={56} cor={A.hex} anchor="start">à venda</Tx>
              <Tx x={602} y={jy(4) + 210} s={130} cor={NOIR.branco} anchor="start" o={prog(t, 0.1, 0.3) * (1 - prog(t, c.t_cidade - 0.8, 0.3))}>?</Tx></g>
            {/* o anúncio que vai só para fora */}
            {cid > 0.01 ? <g opacity={cid}>{[0, 1, 2].map((i) => { const u = (t * 0.8 + i / 3) % 1; return <path key={i} d={`M${560 + 330 * u} ${960 - 90 - 60 * u} a${150 + 60 * u} ${150 + 60 * u} 0 0 1 0 ${180 + 120 * u}`} fill="none" stroke={NOIR.branco} strokeWidth={11} opacity={1 - u} strokeLinecap="round" />; })}<Tx x={740} y={1140} s={50}>para a cidade</Tx></g> : null}
            {ter > 0.01 && alu < 0.98 ? <g opacity={ter * (1 - alu)}><Tx x={602} y={jy(3) + 116} s={42} cor={NOIR.vermelho} anchor="start">3º andar:</Tx><Tx x={602} y={jy(3) + 176} s={42} cor={NOIR.vermelho} anchor="start">ninguém contou</Tx></g> : null}
            {/* quem já mora ali */}
            {alu > 0.01 ? <g opacity={alu * some * (1 - liga)}><path d={`M${jx(0) + 44} ${jy(3) + 60} C480 ${jy(3) + 130} 530 ${jy(3) + 110} 584 ${jy(3) + 116}`} fill="none" stroke={NOIR.branco} strokeWidth={7} opacity={0.7} /><Tx x={602} y={jy(3) + 116} s={42} anchor="start">de aluguel,</Tx><Tx x={602} y={jy(3) + 176} s={42} anchor="start">não quer sair</Tx></g> : null}
            {mae > 0.01 ? <g opacity={mae * some * (1 - liga)}><path d={`M${jx(1) + 44} ${jy(5) + 38} H584`} stroke={NOIR.branco} strokeWidth={7} opacity={0.7} /><Tx x={602} y={jy(5) + 28} s={50} anchor="start">a mãe</Tx><Tx x={602} y={jy(5) + 84} s={42} anchor="start" cor={NOIR.cinza} o={fil}>quer a filha perto</Tx></g> : null}
            {/* a ligação curta */}
            {liga > 0.01 ? <g opacity={some} fill="none" stroke={A.hex} strokeWidth={13} strokeLinecap="round"><path pathLength={1} strokeDasharray={`${liga} 1.01`} d={`M${jx(0)} ${jy(3) - 6} V${jy(4) + 38} H${jx(2) - 46}`} /><path pathLength={1} strokeDasharray={`${liga} 1.01`} d={`M${jx(1) + 46} ${jy(5) + 38} H${jx(2)} V${jy(4) - 8}`} /></g> : null}
            {sab > 0.01 && fim < 0.02 ? <g opacity={sab}><Tx x={602} y={jy(4) + 150} s={42} cor={NOIR.vermelho} anchor="start">eles não sabem</Tx></g> : null}
            {/* o elevador */}
            {fim > 0.01 ? <g opacity={fim}><Figura t={t} x={760} y={CHAO} s={1.05} pose={sobe > 0.9 ? "comemorando" : "apontando"} flip tom="verde" /><Tx x={745} y={800} s={46} cor={A.hex} o={prog(t, c.d_elevador - 0.2, 0.3)}>no mesmo prédio</Tx></g> : null}
          </g> : null}
          {/* o método */}
          {met > 0.01 ? <g opacity={met}><Halo x={540} y={860} r={440} p={0.55} cor={A.hex} /><Figura t={t} x={140} y={CHAO} s={0.92} pose="apontando" tom="verde" />
            {DOCS.map(([a, k, at], i) => { const p = prog(t, at - 0.35, 0.45, ease.out); return <Doc key={a} x={300 + 280 * p} y={620 + i * 184} a={a} b={k} s={0.5 + 0.5 * p} o={p} cor={A.hex} />; })}
            <g opacity={prog(t, c.a_vizinhos - 0.3, 0.3) * (1 - prog(t, c.a_recado - 0.6, 0.3))}><Ic n="cadeado" x={620} y={860} s={150} cor={NOIR.branco} /><Tx x={620} y={1010} s={46}>Ele disse não? Não conte.</Tx></g>
            <Tx x={600} y={1150} s={48} cor={NOIR.branco} o={prog(t, c.a_alguem - 0.7, 0.3)}>“Conhece alguém?”</Tx></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_cidade - 0.9} linhas={[{ texto: "E SE ELE JÁ", size: 88 }, { texto: "MORASSE ALI?", cor: "verde", size: 88 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_cidade - 0.5} ate={c.p_aluguel - 1.0} linhas={[{ texto: "FALTOU CONTAR", size: 80 }, { texto: "NO PRÉDIO", cor: "verde", size: 90 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_aluguel - 0.6} ate={c.v_escolheram - 0.9} linhas={[{ texto: "QUEM JÁ MORA", size: 84 }, { texto: "OU QUER MORAR", cor: "verde", size: 78 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_escolheram - 0.5} ate={c.a_licenca - 0.95} linhas={[{ texto: "JÁ ESCOLHERAM", size: 78 }, { texto: "O PRÉDIO", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_licenca - 0.6} ate={c.d_comprador - 0.85} linhas={[{ texto: "ANTES DE", size: 84 }, { texto: "PUBLICAR", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_comprador - 0.45} ate={c.cta_quer - 0.2} linhas={[{ texto: "A UM ELEVADOR", size: 80 }, { texto: "DE DISTÂNCIA", cor: "verde", size: 82 }]} top={270} respiro={20} />
    </div>
  );
};
