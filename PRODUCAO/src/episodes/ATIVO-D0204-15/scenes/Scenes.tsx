import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0204-15 — "Quatro notas no lixo" (grade 04/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * O salto e as sete notas → quatro caem → o juiz empolgado e o de mau humor → o anúncio mais caro × o mais barato → a conta dos sete → o meio.
 * Notas e preços ilustrativos; fonte na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const X7 = (i: number) => 132 + i * 136;
/** Placa de nota ou preço (124 × 150, centro em 0); `on` acende, `fora` risca e derruba; `casa` desenha o imóvel em cima. */
export const Nota: React.FC<{ v: string; on?: number; fora?: number; casa?: boolean; p?: number; cai?: number }> = ({ v, on = 0, fora = 0, casa = false, p = 1, cai = 0 }) => { const cor = fora > 0.5 ? NOIR.vermelho : on > 0.5 ? A.hex : NOIR.branco; return p < 0.02 ? null : <g transform={`translate(0 ${290 * cai}) rotate(${26 * cai}) scale(${p})`} opacity={1 - 0.72 * cai}>{casa ? <path d="M-46 -92 V-138 L0 -180 L46 -138 V-92 Z M-13 -92 V-122 H13 V-92" {...L} stroke={cor} strokeWidth={8} /> : null}<rect x={-62} y={-75} width={124} height={150} rx={18} {...L} stroke={cor} fill={on > 0.5 && fora < 0.5 ? DS.cor.acento.deep : FUNDO} /><Tx x={0} y={20} s={casa ? 58 : 64} cor={cor}>{v}</Tx>{fora > 0.02 ? <path d="M-52 62 L52 -62" {...L} stroke={NOIR.vermelho} strokeWidth={14} opacity={fora} /> : null}</g>; };
const NT = ["9,5", "8,5", "8,0", "7,5", "7,0", "5,5", "4,5"], PR = ["690", "640", "560", "540", "530", "450", "410"];
/** Plataforma e piscina com o saltador; `s` 0 = na borda, 1 = na água. */
const Salto: React.FC<{ t: number; s: number }> = ({ t, s }) => <g><path d="M150 1130 V730 M150 730 H420 M120 1130 H420" {...L} strokeWidth={13} /><path d={`M480 1080${" q30 -18 60 0 t60 0".repeat(4)}`} {...L} stroke={A.hex} strokeWidth={10} /><path d={`M480 1120${" q30 -18 60 0 t60 0".repeat(4)}`} {...L} stroke={NOIR.cinza} strokeWidth={8} />{s < 0.98 ? <g transform={`translate(${380 + 340 * s} ${716 + 350 * s * s - 60 * Math.sin(Math.PI * Math.min(1, s * 1.2)) * (1 - s)}) rotate(${190 * s})`}><Figura t={t} x={0} y={0} s={0.5} pose="bracosAbertos" tom="luz" /></g> : <g {...L} stroke={A.hex}>{[-70, -25, 25, 70].map((d) => <path key={d} d={`M${720 + d * 0.5} 1066 q${d * 0.4} -70 ${d} ${-60 - Math.abs(70 - Math.abs(d))}`} />)}</g>}</g>;

export const Notas: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.35) * (1 - prog(t, b, 0.3));
  const sal = 1 - prog(t, c.h_lixo - 1.6, 0.3), pla = w(c.h_lixo - 1.35, c.p_empolgado - 1.4), jui = w(c.p_empolgado - 1.05, c.v_preco - 0.7), rua = w(c.v_preco - 0.35, c.a_sete - 1.4), set7 = w(c.a_sete - 1.05, c.d_sonho - 1.2), fim = prog(t, c.d_sonho - 0.85, 0.35);
  const mexe = (i: number, a: number, b: number) => i < 2 ? prog(t, a + i * 0.15, 0.2) : i > 4 ? prog(t, b + (i - 5) * 0.15, 0.2) : 0;
  const quatro = prog(t, c.h_lixo - 0.35, 0.12) * (1 - prog(t, c.h_lixo + 0.5, 0.2));
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.05, y: 0 },
        { t: c.h_sete, s: 1.0, e: ease.inOut },
        { t: c.h_lixo, s: 1.03, e: ease.inOut },
        { t: c.t_altas, s: 1.0, e: ease.inOut },
        { t: c.t_baixas, s: 1.03, e: ease.inOut },
        { t: c.t_tres, s: 1.0, e: ease.inOut },
        { t: c.p_empolgado, s: 1.03, e: ease.inOut },
        { t: c.p_humor, s: 1.0, e: ease.inOut },
        { t: c.v_preco, s: 1.03, e: ease.inOut },
        { t: c.v_caro, s: 1.0, e: ease.inOut },
        { t: c.v_barato, s: 1.03, e: ease.inOut },
        { t: c.a_sete, s: 1.0, e: ease.inOut },
        { t: c.a_bairro, s: 1.03, e: ease.inOut },
        { t: c.a_caros, s: 1.0, e: ease.inOut },
        { t: c.a_baratos, s: 1.03, e: ease.inOut },
        { t: c.a_meio, s: 1.0, e: ease.inOut },
        { t: c.d_sonho, s: 1.03, e: ease.inOut },
        { t: c.d_preco, s: 1.0, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o salto */}
          {sal > 0.01 ? <g opacity={sal}><Halo x={540} y={860} r={460} p={0.5} /><Salto t={t} s={prog(t, 0.3, 1.5, ease.linear)} /></g> : null}
          {/* 2 · sete notas, quatro caem */}
          {pla > 0.01 ? <g opacity={pla}><Halo x={540} y={860} r={460} p={0.5} />{NT.map((v, i) => { const f = mexe(i, c.t_altas - 0.3, c.t_baixas - 0.3), an = quatro * (i < 2 || i > 4 ? 1 : 0); return <g key={v} transform={`translate(${X7(i)} ${820 - 16 * an})`}><Nota v={v} on={prog(t, c.t_tres - 0.3, 0.2)} fora={Math.max(f, an)} cai={prog(t, (i < 2 ? c.t_altas : c.t_baixas) + 0.35, 0.45, ease.in) * f} p={prog(t, c.h_lixo - 1.3 + i * 0.07, 0.2)} /></g>; })}<Tx x={540} y={1010} s={76} cor={A.hex} o={prog(t, c.t_tres - 0.1, 0.25)}>só três contam</Tx></g> : null}
          {/* 3 · os dois exageros */}
          {jui > 0.01 ? <g opacity={jui}><Halo x={540} y={860} r={460} p={0.5} /><path d="M60 1138 H1020" stroke={NOIR.cinza} strokeWidth={7} opacity={0.6} /><Figura t={t} x={290} y={1130} s={1.15} pose="comemorando" tom={t > c.p_sozinho - 0.4 ? "cinza" : "luz"} p={prog(t, c.p_empolgado - 0.9, 0.3)} /><Figura t={t} x={790} y={1130} s={1.15} pose="cabisbaixo" tom={t > c.p_sozinho - 0.4 ? "cinza" : "luz"} p={prog(t, c.p_humor - 0.9, 0.3)} /><g transform="translate(480 700)" opacity={prog(t, c.p_empolgado - 0.3, 0.2)}><Nota v="9,5" fora={prog(t, c.p_sozinho - 0.4, 0.15)} /></g><g transform="translate(620 700)" opacity={prog(t, c.p_humor - 0.3, 0.2)}><Nota v="4,5" fora={prog(t, c.p_sozinho - 0.4, 0.15)} /></g></g> : null}
          {/* 4 · o mais caro × o mais barato */}
          {rua > 0.01 ? <g opacity={rua}><Halo x={540} y={860} r={460} p={0.5} /><path d="M60 1138 H1020" stroke={NOIR.cinza} strokeWidth={7} opacity={0.6} /><g><Figura t={t} x={180} y={1130} s={1.05} pose="apontando" tom="luz" p={prog(t, c.v_proprietario - 0.4, 0.3)} /><g transform="translate(400 860) scale(1.25)"><Nota v="690" casa on={prog(t, c.v_caro - 0.3, 0.15)} /></g></g><g><Figura t={t} x={900} y={1130} s={1.05} pose="apontando" tom="cinza" flip p={prog(t, c.v_comprador - 0.4, 0.3)} /><g transform="translate(680 860) scale(1.25)"><Nota v="410" casa on={prog(t, c.v_barato - 0.3, 0.15)} /></g></g><Tx x={400} y={1040} s={50} cor={A.hex} o={prog(t, c.v_caro - 0.2, 0.2)}>mais caro</Tx><Tx x={690} y={1040} s={50} cor={A.hex} o={prog(t, c.v_barato - 0.2, 0.2)}>mais barato</Tx></g> : null}
          {/* 5 · a conta dos sete */}
          {set7 > 0.01 ? <g opacity={set7}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} />{PR.map((v, i) => { const f = mexe(i, c.a_caros - 0.3, c.a_baratos - 0.3); return <g key={v} transform={`translate(${X7(i)} 860)`}><Nota v={v} casa on={prog(t, c.a_meio - 0.3, 0.2)} fora={f} cai={prog(t, (i < 2 ? c.a_caros : c.a_baratos) + 0.4, 0.45, ease.in) * f} p={prog(t, c.a_sete - 0.9 + i * 0.1, 0.2)} /></g>; })}<Tx x={540} y={1050} s={60} cor={NOIR.branco} o={prog(t, c.a_bairro - 0.3, 0.2) * (1 - prog(t, c.a_caros - 0.6, 0.2))}>mesmo bairro, mesmo tamanho</Tx><Tx x={540} y={1050} s={66} cor={A.hex} o={prog(t, c.a_meio + 0.2, 0.25)}>a conversa começa aqui</Tx></g> : null}
          {/* 6 · o meio */}
          {fim > 0.01 ? <g opacity={fim}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><g transform="translate(190 860)"><Nota v="690" casa fora={prog(t, c.d_sonho - 0.2, 0.15)} /></g><g transform="translate(890 860)"><Nota v="410" casa fora={prog(t, c.d_excecao - 0.2, 0.15)} /></g>{["560", "540", "530"].map((v, i) => <g key={v} transform={`translate(${380 + i * 160} 860) scale(${1 + 0.12 * prog(t, c.d_preco - 0.2, 0.25)})`}><Nota v={v} casa on={prog(t, c.d_preco - 0.3, 0.2)} /></g>)}<Tx x={190} y={1010} s={52} cor={NOIR.vermelho} o={prog(t, c.d_sonho - 0.2, 0.2)}>sonho</Tx><Tx x={890} y={1010} s={52} cor={NOIR.vermelho} o={prog(t, c.d_excecao - 0.2, 0.2)}>exceção</Tx></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.h_lixo - 1.6} linhas={[{ texto: "SETE JUÍZES,", size: 88 }, { texto: "SETE NOTAS", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.h_lixo - 1.2} ate={c.p_empolgado - 1.4} linhas={[{ texto: "QUATRO VÃO", size: 88 }, { texto: "PARA O LIXO", cor: "verde", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_empolgado - 1.0} ate={c.v_preco - 0.7} linhas={[{ texto: "UM EXAGERO", size: 88 }, { texto: "NÃO DECIDE", cor: "verde", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_preco - 0.3} ate={c.a_sete - 1.4} linhas={[{ texto: "CADA LADO TRAZ", size: 80 }, { texto: "UM EXAGERO", cor: "verde", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_sete - 1.0} ate={c.d_sonho - 1.2} linhas={[{ texto: "FAÇA A CONTA", size: 88 }, { texto: "DOS SETE", cor: "verde", size: 112 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_sonho - 0.8} ate={c.cta_quer - 0.2} linhas={[{ texto: "O PREÇO MORA", size: 88 }, { texto: "NO MEIO", cor: "verde", size: 116 }]} top={270} respiro={20} />
    </div>
  );
};
