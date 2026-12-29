import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0218-15 — "O risquinho da letra F" (grade 18/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Tecla com o risco → o dedo acha o lugar → sai e volta → o cliente some e tudo recomeça → a linha de onde parou → ele acha o lugar.
 * Fontes na Parte A do roteiro. Cena do cliente ilustrativa.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Tecla (lado 260): `l` letra, `r` 0–1 risco aceso, `fr` 0–1 brilho da letra. */
export const Tec: React.FC<{ l: string; r?: number; fr?: number }> = ({ l, r = 0, fr = 1 }) => <g><rect x={-130} y={-130} width={260} height={260} rx={40} {...L} stroke={NOIR.branco} strokeWidth={13} fill={FUNDO} opacity={0.35 + 0.65 * fr} /><rect x={-102} y={-112} width={204} height={200} rx={28} {...L} stroke={NOIR.cinza} strokeWidth={7} opacity={fr} /><Tx x={0} y={28} s={130} cor={NOIR.branco} o={0.3 + 0.7 * fr}>{l}</Tx>{r > 0.01 ? <path d={`M${-44 * r} 62 H${44 * r}`} {...L} stroke={A.hex} strokeWidth={17} /> : null}</g>;
/** Dedo vindo de baixo, ponta em 0. */
const Ded: React.FC = () => <g {...L} stroke={NOIR.branco} strokeWidth={12}><path d="M-34 150 V36 Q-34 0 0 0 Q34 0 34 36 V150" fill={FUNDO} /><path d="M-18 32 Q0 46 18 32" stroke={NOIR.cinza} strokeWidth={7} /></g>;
/** Xícara com fumaça. */
const Xic: React.FC<{ t: number }> = ({ t }) => <g {...L} stroke={NOIR.branco} strokeWidth={12}><path d="M-80 -50 H80 V20 Q80 80 20 80 H-20 Q-80 80 -80 20 Z" fill={FUNDO} /><path d="M80 -30 Q134 -30 134 6 Q134 44 74 44" /><path d={`M-26 -84 q${14 * Math.sin(t * 2)} -26 0 -50 M26 -84 q${-14 * Math.sin(t * 2)} -26 0 -50`} stroke={NOIR.cinza} strokeWidth={8} /></g>;
/** Fileira central do teclado: só F e J com risco; `a` 0–1 acende. */
const Fil: React.FC<{ a: number }> = ({ a }) => <g>{["S", "D", "F", "G", "H", "J", "K", "L"].map((l, i) => { const m = l === "F" || l === "J"; return <g key={l} transform={`translate(${-399 + i * 114} 0) scale(0.4)`}><Tec l={l} r={m ? a : 0} fr={m ? 1 : 0.35} /></g>; })}</g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const lug = c.t_defeito - 0.6, caf = c.p_digita - 0.9, som = c.v_cliente - 0.6, fic = c.a_marca - 0.7, vol = c.a_voltar - 0.8, fim = c.d_risquinho - 0.9;
  const s1 = w(-0.5, lug - 0.2), s2 = w(lug, caf - 0.2), s3 = w(caf, som - 0.2), s4 = w(som, fic - 0.2), s5 = w(fic, vol - 0.2), s6 = w(vol, fim - 0.2), s7 = prog(t, fim, 0.3);
  const j = prog(t, c.h_j - 0.4, 0.35, ease.inOut), ri = prog(t, c.h_risquinho - 0.4, 0.3), des = prog(t, c.t_dedo - 0.35, 0.4, ease.out);
  const ida = prog(t, c.p_cafe - 0.6, 0.55, ease.inOut) * (1 - prog(t, c.p_daqui - 0.8, 0.5, ease.inOut)), sai = prog(t, c.v_semanas - 1.3, 1.2, ease.inOut), zer = prog(t, c.v_zero - 0.8, 0.5, ease.inOut);
  const li = (k: number) => prog(t, k - 0.3, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_letra, s: 1.0, e: ease.inOut }, { t: c.h_risquinho, s: 1.02, e: ease.inOut }, { t: c.h_j, s: 1.0, e: ease.inOut }, { t: c.t_dedo, s: 1.02, e: ease.inOut }, { t: c.p_digita, s: 1.0, e: ease.inOut }, { t: c.p_cafe, s: 1.02, e: ease.inOut }, { t: c.p_daqui, s: 1.0, e: ease.inOut }, { t: c.v_semanas, s: 1.02, e: ease.inOut }, { t: c.v_zero, s: 1.0, e: ease.inOut }, { t: c.a_marca, s: 1.02, e: ease.inOut }, { t: c.a_linha, s: 1.0, e: ease.inOut }, { t: c.a_quartos, s: 1.02, e: ease.inOut }, { t: c.a_gostou, s: 1.0, e: ease.inOut }, { t: c.a_mae, s: 1.02, e: ease.inOut }, { t: c.a_voltar, s: 1.0, e: ease.inOut }, { t: c.a_aqui, s: 1.02, e: ease.inOut }, { t: c.d_risquinho, s: 1.0, e: ease.inOut }, { t: c.d_sozinho, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o F e o J */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={880} r={480} p={0.6} /><g transform={`translate(${540 - 190 * j} 920) scale(${1.5 - 0.3 * j})`}><Tec l="F" r={ri} /></g><g transform="translate(740 920) scale(1.2)" opacity={j}><Tec l="J" r={j} /></g><g transform={`translate(${540 - 190 * j + 46 * Math.sin(t * 3)} ${1015 - 10 * j}) scale(1.05)`} opacity={(1 - ri * 0.75) * (1 - j)}><Ded /></g></g> : null}
          {/* 2 · achar sem olhar */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={480} p={0.5} /><g transform="translate(540 960)"><Fil a={1} /></g>{[-171, 171].map((x) => <g key={x} transform={`translate(${540 + x} ${1040 - 54 * des}) scale(0.95)`} opacity={des}><Ded /></g>)}<Tx x={540} y={1110} s={56} cor={A.hex} o={prog(t, c.t_dedo + 0.3, 0.3)}>sem olhar</Tx></g> : null}
          {/* 3 · sai e volta */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.5} /><g transform="translate(320 940) scale(1.05)"><Tec l="F" r={1} /></g><g transform="translate(790 980) scale(1.15)"><Xic t={t} /></g><path d="M400 720 Q560 580 740 760" {...L} stroke={NOIR.cinza} strokeWidth={8} strokeDasharray="6 26" opacity={prog(t, c.p_cafe - 0.6, 0.3)} /><g transform={`translate(${320 + 440 * ida} ${1002 - 120 * ida - 150 * Math.sin(Math.PI * ida)}) scale(0.9)`}><Ded /></g><Tx x={545} y={1130} s={56} cor={A.hex} o={prog(t, c.p_daqui - 0.3, 0.25)}>é daqui</Tx></g> : null}
          {/* 4 · o cliente some */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={840} r={480} p={0.45} /><path d="M80 1130 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><g opacity={1 - 0.75 * sai * (1 - zer)}><Figura t={t} x={300 + 580 * sai * (1 - zer)} y={1124} s={1.5} pose={sai > 0.02 && sai < 0.98 ? "andando" : "pe"} fase={t * 2.2} tom="cinza" /></g><g opacity={prog(t, c.v_semanas - 0.4, 0.25) * (1 - zer)}>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${290 + i * 220} 720)`} opacity={prog(t, c.v_semanas - 0.4 + i * 0.22, 0.2)}><rect x={-88} y={-88} width={176} height={176} rx={22} {...L} stroke={NOIR.branco} strokeWidth={11} fill={FUNDO} /><path d="M-88 -40 H88" {...L} stroke={NOIR.cinza} strokeWidth={8} /><Tx x={0} y={52} s={76} cor={NOIR.branco}>{String(i + 1)}</Tx></g>)}</g><g opacity={zer}><rect x={520} y={620} width={400} height={480} rx={26} {...L} stroke={VIVA} strokeWidth={12} fill={FUNDO} /><Tx x={720} y={880} s={64} cor={VIVA}>do zero</Tx></g></g> : null}
          {/* 5 · a linha */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={840} r={480} p={0.5} cor={A.hex} /><rect x={140} y={580} width={800} height={550} rx={34} {...L} stroke={NOIR.branco} strokeWidth={13} fill={FUNDO} /><Tx x={540} y={680} s={60} cor={A.hex} o={prog(t, c.a_marca - 0.2, 0.3)}>onde a gente parou</Tx><path d={`M190 726 H${190 + 700 * prog(t, c.a_linha - 0.5, 0.5)}`} {...L} stroke={A.hex} strokeWidth={13} />{([["2 quartos, perto da escola", c.a_quartos], ["gostou do segundo", c.a_gostou], ["falta a mãe ver", c.a_mae]] as [string, number][]).map(([x, k], i) => <g key={x} opacity={li(k)}><circle cx={216} cy={816 + i * 110} r={16} fill={i === 2 ? NOIR.branco : A.hex} /><text x={262} y={834 + i * 110} fontFamily="Manrope" fontSize={50} fontWeight={800} fill={NOIR.branco}>{x}</text></g>)}</g> : null}
          {/* 6 · mande a linha */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={840} r={480} p={0.5} cor={A.hex} /><path d="M80 1130 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={1000 - 170 * prog(t, c.a_voltar - 0.7, 0.8, ease.inOut)} y={1124} s={1.5} pose={prog(t, c.a_voltar - 0.7, 0.8) < 0.98 ? "andando" : "pe"} fase={t * 2.2} tom="luz" flip /><g opacity={prog(t, c.a_aqui - 1.6, 0.25)}><path d="M150 580 H700 Q730 580 730 610 V770 Q730 800 700 800 H240 L170 860 V800 H150 Q120 800 120 770 V610 Q120 580 150 580 Z" {...L} stroke={A.hex} strokeWidth={12} fill={DS.cor.acento.deep} /><Tx x={425} y={672} s={62} cor={NOIR.branco}>a gente</Tx><Tx x={425} y={750} s={62} cor={A.hex}>parou aqui</Tx></g><g opacity={prog(t, c.a_mudou - 0.1, 0.25)}><rect x={150} y={910} width={550} height={150} rx={28} {...L} stroke={NOIR.branco} strokeWidth={11} fill={FUNDO} /><Tx x={425} y={1006} s={56} cor={NOIR.branco}>mudou algo?</Tx></g></g> : null}
          {/* 7 · ele acha o lugar */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={500} p={0.7} cor={A.hex} /><path d="M120 1140 H960" {...L} stroke={NOIR.cinza} strokeWidth={9} /><path d={`M${540 - 150 * prog(t, c.d_risquinho - 0.4, 0.35)} 1140 H${540 + 150 * prog(t, c.d_risquinho - 0.4, 0.35)}`} {...L} stroke={A.hex} strokeWidth={24} /><Figura t={t} x={180 + 360 * prog(t, c.d_sozinho - 1.3, 1.1, ease.inOut)} y={1126} s={1.9} pose={t > c.d_sozinho - 0.2 ? "bracosAbertos" : "andando"} fase={t * 2.2} tom={t > c.d_sozinho - 0.2 ? "verde" : "luz"} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={lug - 0.2} linhas={[{ texto: "TEM UM RISQUINHO", size: 82 }, { texto: "NO F E NO J", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lug + 0.25} ate={caf - 0.2} linhas={[{ texto: "NÃO É DEFEITO", size: 88 }, { texto: "É ENDEREÇO", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={caf + 0.25} ate={som - 0.2} linhas={[{ texto: "A MÃO SAI", size: 88 }, { texto: "E ACHA A VOLTA", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={som + 0.25} ate={fic - 0.2} linhas={[{ texto: "O CLIENTE SOME", size: 86 }, { texto: "E NÃO ACHA", cor: "verde", size: 94 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fic + 0.25} ate={vol - 0.2} linhas={[{ texto: "DEIXE", size: 88 }, { texto: "UMA MARCA", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vol + 0.25} ate={fim - 0.2} linhas={[{ texto: "ELE VOLTOU?", size: 88 }, { texto: "MANDE A LINHA", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "ELE ACHA", size: 88 }, { texto: "O LUGAR", cor: "verde", size: 100 }]} top={250} respiro={20} />
    </div>
  );
};
