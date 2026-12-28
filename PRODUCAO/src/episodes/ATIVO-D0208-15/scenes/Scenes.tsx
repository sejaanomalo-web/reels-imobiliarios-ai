import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0208-15 — "O mestre-sala na visita" (grade 08/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * A bandeira acesa gira → a função no manual → quem brilha é a bandeira → você na frente da janela → três posições → abra espaço.
 * Bandeira sem símbolo de escola; desenhos ilustrativos; fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Porta-bandeira em linha com o pavilhão aceso; `g` = giro (rad). Pés em (0,0), ~430 de altura. */
export const Porta: React.FC<{ g: number; cor?: string }> = ({ g, cor = NOIR.branco }) => { const k = Math.cos(g), on = 20 * Math.sin(g * 2.3); return <g {...L} stroke={cor} strokeWidth={12}><path d={`M-34 -196 Q-${150 + on} -90 -${168 + on} 0 Q0 34 ${168 - on} 0 Q${150 - on} -90 34 -196 Z`} fill={FUNDO} /><path d={`M-${120 + on * 0.6} -56 Q0 -20 ${120 - on * 0.6} -56`} stroke={NOIR.cinza} strokeWidth={8} /><path d="M-34 -196 L-28 -262 H28 L34 -196 Z" fill={cor} /><circle cx={0} cy={-312} r={32} fill={cor} /><path d="M26 -252 L92 -300 M-26 -252 L-86 -206" /><path d="M92 -180 V-520" strokeWidth={13} /><path d={`M92 -516 Q${92 + 130 * k} ${-548 + on} ${92 + 262 * k} -506 V-350 Q${92 + 130 * k} ${-392 + on} 92 -356 Z`} stroke={A.hex} fill={A.hex} /></g>; };
/** Sala em linha com janela à direita; `ac` acende a janela, `por` 0–1 abre a porta à esquerda. */
export const SalaJ: React.FC<{ ac: number; por?: number }> = ({ ac, por = 0 }) => <g {...L} strokeWidth={11}><path d="M90 1130 V600 H990 V1130" stroke={NOIR.cinza} strokeWidth={9} /><path d="M50 1132 H1030" stroke={NOIR.cinza} strokeWidth={9} /><rect x={560} y={680} width={350} height={270} rx={10} stroke={ac > 0.3 ? A.hex : NOIR.branco} fill={ac > 0.3 ? A.hex : FUNDO} fillOpacity={ac > 0.3 ? 0.25 + 0.55 * ac : 1} /><path d="M735 680 V950 M560 815 H910" stroke={ac > 0.3 ? DS.cor.acento.ink : NOIR.branco} strokeWidth={9} />{por > 0.01 ? <g opacity={Math.min(1, por * 3)}><rect x={130} y={730} width={190} height={400} fill={FUNDO} /><path d={`M130 730 L${320 - 130 * por} ${730 + 36 * por} V${1130 + 22 * por} L130 1130 Z`} stroke={A.hex} fill={FUNDO} /><circle cx={290 - 120 * por} cy={950} r={8} stroke={A.hex} fill={A.hex} /></g> : null}</g>;
/** Confete em linha. */
const Conf: React.FC<{ t: number; o: number }> = ({ t, o }) => o < 0.01 ? null : <g {...L} strokeWidth={8} opacity={o * 0.75}>{Array.from({ length: 14 }, (_, i) => { const x = 90 + ((i * 197) % 900), y = 560 + ((i * 113 + t * 90) % 560); return <path key={i} d={`M${x} ${y} l${10 + (i % 3) * 5} ${14 - (i % 2) * 20}`} stroke={i % 3 ? NOIR.cinza : A.hex} opacity={y > 1060 ? 0 : 1} />; })}</g>;

export const Sala15: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const fun = c.t_funcao - 0.75, gir = c.p_gira - 0.45, vis = c.v_visita - 1.4, pro = c.a_proxima - 0.5, lad = c.a_lado - 0.75, fim = c.d_bandeira - 0.55;
  const s1 = w(-0.5, fun - 0.2), s2 = w(fun, gir - 0.2), s3 = w(gir, vis - 0.2), s4 = w(vis, pro - 0.2), s5 = w(pro, lad - 0.2), s6 = w(lad, fim - 0.2), s7 = prog(t, fim, 0.3);
  const pes = prog(t, c.h_pessoa - 0.35, 0.3), bri = prog(t, c.p_brilha - 0.3, 0.35), rev = t > c.p_reverencia - 0.25 && t < c.p_espaco - 0.2, esp = prog(t, c.p_espaco - 0.3, 0.45, ease.inOut);
  const ent = prog(t, c.v_entrou - 0.2, 0.6, ease.inOut), tapa = prog(t, c.v_janela - 1.15, 0.5, ease.inOut), por = prog(t, c.a_porta - 0.4, 0.4), cl = prog(t, c.a_entrar - 0.45, 0.8, ease.inOut);
  const mao = prog(t, c.a_mao - 0.3, 0.2), pas = prog(t, c.a_passo - 0.35, 0.5, ease.inOut), rot: [string, number, number][] = [["cortejar", c.t_cortejar - 0.25, c.t_proteger - 0.3], ["proteger", c.t_proteger - 0.12, c.t_apresentar - 0.3], ["apresentar", c.t_apresentar - 0.12, 99]];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.04, y: 0 }, { t: c.h_carnaval, s: 1.0, e: ease.inOut }, { t: c.h_danca, s: 1.02, e: ease.inOut }, { t: c.h_pessoa, s: 1.0, e: ease.inOut }, { t: c.t_funcao, s: 1.02, e: ease.inOut }, { t: c.t_cortejar, s: 1.0, e: ease.inOut }, { t: c.t_proteger, s: 1.02, e: ease.inOut }, { t: c.t_apresentar, s: 1.0, e: ease.inOut }, { t: c.p_gira, s: 1.02, e: ease.inOut }, { t: c.p_reverencia, s: 1.0, e: ease.inOut }, { t: c.p_brilha, s: 1.02, e: ease.inOut }, { t: c.v_visita, s: 1.0, e: ease.inOut }, { t: c.v_entrou, s: 1.02, e: ease.inOut }, { t: c.v_janela, s: 1.0, e: ease.inOut }, { t: c.a_proxima, s: 1.02, e: ease.inOut }, { t: c.a_porta, s: 1.0, e: ease.inOut }, { t: c.a_entrar, s: 1.02, e: ease.inOut }, { t: c.a_lado, s: 1.0, e: ease.inOut }, { t: c.a_mao, s: 1.02, e: ease.inOut }, { t: c.a_passo, s: 1.0, e: ease.inOut }, { t: c.d_bandeira, s: 1.02, e: ease.inOut }, { t: c.d_espaco, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o homem que dança para outra pessoa */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={300 + 380 * pes} y={860} r={440} p={0.6} cor={pes > 0.5 ? A.hex : undefined} /><Conf t={t} o={1} /><path d="M70 1138 H1010" {...L} stroke={NOIR.cinza} strokeWidth={8} opacity={0.6} /><Figura t={t} x={290} y={1130 - 22 * Math.abs(Math.sin(t * 6))} s={1.4} pose={t < c.h_pessoa - 0.3 ? "bracosAbertos" : "apontando"} tom={pes > 0.5 ? "cinza" : "luz"} fase={t * 2} /><g transform="translate(660 1130) scale(1.02)" opacity={0.12 + 0.88 * pes}><Porta g={t * 1.5} /></g></g> : null}
          {/* 2 · a função no manual */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={460} p={0.5} /><path d="M70 1138 H1010" {...L} stroke={NOIR.cinza} strokeWidth={8} opacity={0.6} /><g opacity={0.9}><Figura t={t} x={190} y={1130} s={1.2} pose={t > c.t_apresentar - 0.2 ? "apontando" : t > c.t_proteger - 0.2 ? "bracosAbertos" : t > c.t_cortejar - 0.2 ? "cabisbaixo" : "pe"} tom="luz" /></g>
            <g transform="translate(640 860)"><rect x={-270} y={-250} width={540} height={500} rx={22} {...L} strokeWidth={12} fill={FUNDO} /><path d="M-270 -130 H270" {...L} strokeWidth={9} /><Tx x={0} y={-166} s={52}>manual do jurado</Tx>{rot.map(([x, a, b], i) => { const k = t > a ? 1 : 0, at = t < b; return k < 0.5 ? <path key={x} d={`M-230 ${-62 + i * 116} H${130 - i * 60}`} {...L} stroke={NOIR.cinza} strokeWidth={16} opacity={0.45} /> : <g key={x} opacity={prog(t, a - 0.05, 0.2)}><circle cx={-214} cy={-62 + i * 116} r={26} fill={A.hex} /><path d={`M-226 ${-62 + i * 116} l9 9 l16 -19`} {...L} stroke={DS.cor.acento.ink} strokeWidth={8} /><Tx x={-164} y={-42 + i * 116} s={62} anchor="start" cor={at ? A.hex : NOIR.branco}>{x}</Tx></g>; })}</g></g> : null}
          {/* 3 · quem brilha é a bandeira */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={300 + 340 * bri} y={840} r={480} p={0.5 + 0.35 * bri} cor={bri > 0.5 ? A.hex : undefined} /><Conf t={t} o={1} /><path d="M70 1138 H1010" {...L} stroke={NOIR.cinza} strokeWidth={8} opacity={0.6} /><Figura t={t} x={330 - 120 * esp} y={1130} s={1.35} pose={rev ? "cabisbaixo" : t < c.p_reverencia ? "bracosAbertos" : "apontando"} tom={bri > 0.5 ? "cinza" : "luz"} flip={t < c.p_reverencia - 0.25 && Math.sin(t * 8) > 0} /><g transform={`translate(640 1130) scale(${1.02 + 0.1 * bri})`}><Porta g={t * 2.2} /></g></g> : null}
          {/* 4 · você na frente da janela */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={460} p={0.4} /><SalaJ ac={0} /><Figura t={t} x={-60 + 330 * prog(t, c.v_entrou + 0.35, 0.8, ease.inOut)} y={1130} s={1.2} pose={t > c.v_entrou + 0.3 && t < c.v_entrou + 1.15 ? "andando" : "pe"} fase={t * 7} tom="cinza" /><Figura t={t} x={150 + 290 * ent + 295 * tapa} y={1130} s={1.55} pose={(ent > 0.02 && ent < 0.98) || (tapa > 0.02 && tapa < 0.98) ? "andando" : tapa > 0.9 ? "bracosAbertos" : "pe"} fase={t * 7} tom="luz" />{prog(t, c.v_janela - 0.3, 0.2) > 0.01 ? <g opacity={prog(t, c.v_janela - 0.3, 0.2)}><rect x={540} y={660} width={390} height={310} rx={18} {...L} stroke={VIVA} strokeWidth={13} strokeDasharray="34 24" /></g> : null}</g> : null}
          {/* 5 · o cliente entra antes */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={470} p={0.5} cor={A.hex} /><SalaJ ac={0.9 * prog(t, c.a_entrar, 0.5)} por={0.35 + 0.65 * por} /><Figura t={t} x={490} y={1130} s={1.2} pose="apontando" tom="cinza" flip /><Figura t={t} x={225 + 470 * cl} y={1130} s={1.2} pose={cl > 0.02 && cl < 0.98 ? "andando" : "pe"} fase={t * 7} tom="luz" /></g> : null}
          {/* 6 · ao lado da janela, um passo para trás */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={700} y={830} r={470} p={0.55} cor={A.hex} /><SalaJ ac={1} /><Figura t={t} x={440 - 190 * pas} y={1130} s={1.35} pose={pas > 0.02 && pas < 0.98 ? "andando" : mao > 0.5 ? "apontando" : "pe"} fase={-t * 6} tom="luz" />{pas > 0.02 ? <path d={`M430 1172 H${430 - 170 * pas} m34 -24 l-34 24 l34 24`} {...L} stroke={A.hex} strokeWidth={11} /> : null}<Figura t={t} x={735} y={1130} s={1.0} pose="pe" tom="fantasma" /></g> : null}
          {/* 7 · a bandeira é o imóvel */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={640} y={840} r={480} p={0.75} cor={A.hex} /><path d="M70 1138 H1010" {...L} stroke={NOIR.cinza} strokeWidth={8} opacity={0.6} /><Figura t={t} x={250} y={1130} s={1.15} pose={t > c.d_espaco - 0.3 ? "bracosAbertos" : "apontando"} tom="luz" /><g {...L} stroke={A.hex} strokeWidth={13}><path d="M470 1130 V600" stroke={NOIR.branco} /><path d={`M470 606 Q640 ${566 + 12 * Math.sin(t * 3)} 940 612 V930 Q640 ${884 + 12 * Math.sin(t * 3)} 470 924 Z`} fill={A.hex} /><path d="M590 850 V730 L700 646 L810 730 V850 Z M672 850 V776 H728 V850" stroke={DS.cor.acento.ink} strokeWidth={15} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={fun - 0.2} linhas={[{ texto: "ELE DANÇA.", size: 90 }, { texto: "OLHE PARA ELA", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fun + 0.3} ate={gir - 0.2} linhas={[{ texto: "A FUNÇÃO DO", size: 88 }, { texto: "MESTRE-SALA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={gir + 0.25} ate={vis - 0.2} linhas={[{ texto: "QUEM BRILHA", size: 90 }, { texto: "É A BANDEIRA", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vis + 0.25} ate={pro - 0.2} linhas={[{ texto: "NA SUA VISITA,", size: 84 }, { texto: "VOCÊ NA FRENTE", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pro + 0.25} ate={lad - 0.2} linhas={[{ texto: "O CLIENTE", size: 90 }, { texto: "ENTRA ANTES", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lad + 0.25} ate={fim - 0.2} linhas={[{ texto: "AO LADO DA JANELA,", size: 74 }, { texto: "NUNCA NA FRENTE", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "A BANDEIRA", size: 90 }, { texto: "É O IMÓVEL", cor: "verde", size: 108 }]} top={250} respiro={20} />
    </div>
  );
};
