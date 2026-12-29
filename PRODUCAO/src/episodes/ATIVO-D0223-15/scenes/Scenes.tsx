import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0223-15 — "O queijo que explica acidente" (grade 23/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Queijo e avião → fatias com furos → furos alinhados → você três vezes → nome errado → colega, cliente e amanhã → furo em outro lugar.
 * Modelo de James Reason em desenho livre. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Fatia em pé (~190 × 440, centro em 0): `f` furos [x, y, r], `cor` do contorno, `ac` 0–1 furos acesos. */
export const Fat: React.FC<{ f: number[][]; cor?: string; ac?: number; o?: number }> = ({ f, cor = NOIR.branco, ac = 0, o = 1 }) => <g opacity={o}><path d="M-95 -170 Q-95 -205 -60 -212 L60 -236 Q95 -242 95 -206 V170 Q95 205 60 212 L-60 236 Q-95 242 -95 206 Z" {...L} stroke={cor} strokeWidth={13} fill={FUNDO} />{f.map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r * 0.8} ry={r} {...L} stroke={ac > 0.5 ? VIVA : cor} strokeWidth={10} fill={DS.cor.fundo.preto} />)}</g>;
/** Seta do erro, de x1 a x2 em y. */
const Set: React.FC<{ x1: number; x2: number; y: number; bate?: number }> = ({ x1, x2, y, bate = 0 }) => x2 - x1 < 30 ? null : <g {...L} stroke={VIVA} strokeWidth={18}><path d={`M${x1} ${y} H${x2} M${x2 - 40} ${y - 34} L${x2} ${y} L${x2 - 40} ${y + 34}`} />{bate > 0.02 ? <path d={`M${x2 + 22} ${y - 66} l26 -30 M${x2 + 34} ${y + 62} l26 30`} strokeWidth={12} opacity={bate} /> : null}</g>;
/** Cunha de queijo com furos (~620 × 400, centro em 0). */
export const Qjo: React.FC<{ ac?: number }> = ({ ac = 0 }) => <g><path d="M-310 20 L150 -200 Q300 -150 310 20 Z M-310 20 H310 V200 H-310 Z" {...L} stroke={NOIR.branco} strokeWidth={15} fill={FUNDO} />{[[-200, 110, 40], [-50, 140, 28], [70, 90, 46], [226, 136, 34], [110, -90, 30], [210, -44, 20]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={i > 3 ? r * 0.6 : r} {...L} stroke={ac > 0.5 ? A.hex : NOIR.cinza} strokeWidth={10} fill={DS.cor.fundo.preto} />)}</g>;
/** Avião de perfil (~420 × 150). */
const Avo: React.FC = () => <g {...L} stroke={NOIR.branco} strokeWidth={13}><path d="M-200 0 Q-190 -36 -130 -36 H110 Q200 -30 214 4 Q196 32 110 34 H-120 Q-190 34 -200 0 Z" fill={FUNDO} /><path d="M-190 -14 L-224 -96 H-180 L-122 -36" fill={FUNDO} /><path d="M20 14 L-70 104 H-20 L96 16" fill={FUNDO} /></g>;
const MESMO = [[10, 0, 44], [-34, -120, 26], [40, 118, 30]], OUT1 = [[-10, -112, 44], [34, 60, 26], [-40, 140, 24]], OUT2 = [[6, 116, 44], [-34, -30, 24], [38, -140, 26]], OUT3 = [[0, 10, 24], [36, -92, 40], [-34, 118, 30]];
const DENTRO = [[-30, -90, 30], [36, 20, 34], [-24, 126, 26]];

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const fat = c.t_reason - 1.5, fur = c.p_outra - 2.0, voc = c.v_proposta - 1.1, err = c.a_errado - 0.9, col = c.a_colega - 1.3, cli = c.a_cliente - 0.7, ama = c.a_amanha - 2.6, mes = c.a_mesma - 2.7, fim = c.d_igual - 0.55;
  const s1 = w(-0.5, fat - 0.2), s2 = w(fat, fur - 0.2), s3 = w(fur, voc - 0.2), s4 = w(voc, err - 0.2), s5 = w(err, col - 0.2), s6 = w(col, cli - 0.2), s7 = w(cli, ama - 0.2), s8 = w(ama, mes - 0.2), s9 = w(mes, fim - 0.2), s10 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const al = prog(t, c.p_alinham - 0.6, 0.6, ease.inOut), atr = prog(t, c.p_atravessa - 0.35, 0.6, ease.inOut), par = prog(t, fur + 0.3, 0.8, ease.inOut);
  const mix = (a: number[][], b: number[][]) => a.map((p, i) => p.map((v, k) => v + (b[i][k] - v) * al));
  const LAB = ["treino", "lista", "alarme"], voz = [c.v_escreve, c.v_confere, c.v_tres - 1.5];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_queijo, s: 1.0, e: ease.inOut }, { t: c.h_acidente, s: 1.02, e: ease.inOut }, { t: c.t_reason, s: 1.0, e: ease.inOut }, { t: c.t_treino, s: 1.02, e: ease.inOut }, { t: c.t_alarme, s: 1.0, e: ease.inOut }, { t: c.p_outra, s: 1.02, e: ease.inOut }, { t: c.p_alinham, s: 1.0, e: ease.inOut }, { t: c.p_atravessa, s: 1.02, e: ease.inOut }, { t: c.v_proposta, s: 1.0, e: ease.inOut }, { t: c.v_confere, s: 1.02, e: ease.inOut }, { t: c.v_mesmo, s: 1.0, e: ease.inOut }, { t: c.a_errado, s: 1.02, e: ease.inOut }, { t: c.a_colega, s: 1.0, e: ease.inOut }, { t: c.a_valor, s: 1.02, e: ease.inOut }, { t: c.a_cliente, s: 1.0, e: ease.inOut }, { t: c.a_amanha, s: 1.02, e: ease.inOut }, { t: c.a_mesma, s: 1.0, e: ease.inOut }, { t: c.d_igual, s: 1.02, e: ease.inOut }, { t: c.d_lugar, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · queijo e avião */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={880} r={480} p={0.6} cor={A.hex} /><g transform="translate(540 960)"><Qjo ac={t > 0.5 ? 1 : 0} /></g><g transform={`translate(${340 + 220 * prog(t, 0.2, 3.4, ease.linear)} 640) scale(${0.85 * li(c.h_acidente - 0.9) + 0.001})`}><Avo /></g></g> : null}
          {/* 2 · cada proteção é uma fatia */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={840} r={480} p={0.5} />{[c.t_treino, c.t_lista, c.t_alarme].map((k, i) => <g key={i} transform={`translate(${240 + i * 300} 830)`}><Fat f={i === 0 ? OUT1 : i === 1 ? OUT2 : OUT3} o={0.3 + 0.7 * Math.max(li(k), i === 0 ? li(c.t_fatia) : 0)} ac={li(c.t_furo)} /><Tx x={0} y={320} s={56} o={li(k)}>{LAB[i]}</Tx></g>)}</g> : null}
          {/* 3 · furos alinhados */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={840} r={480} p={0.5} />{[OUT3, OUT1, OUT2].map((f, i) => <g key={i} transform={`translate(${300 + i * 260} 850)`}><Fat f={mix(f, MESMO)} ac={al} cor={al > 0.5 ? NOIR.cinza : NOIR.branco} /></g>)}{atr > 0.01 ? <Set x1={70} x2={190 + 790 * atr} y={850} /> : <Set x1={70} x2={90 + 100 * par} y={850} bate={al < 0.1 ? li(c.p_outra) : 0} />}<Tx x={540} y={1180} s={54} cor={al > 0.5 ? VIVA : NOIR.branco} o={Math.max(li(c.p_outra), al)}>{al > 0.5 ? "furos na mesma linha" : "uma segura a outra"}</Tx></g> : null}
          {/* 4 · você, três vezes */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={840} r={480} p={0.5} />{voz.map((k, i) => <g key={i} transform={`translate(${300 + i * 260} 830)`} opacity={0.25 + 0.75 * li(k)}><Fat f={MESMO} ac={li(c.v_mesmo)} /><Tx x={0} y={318} s={56}>você</Tx></g>)}<Set x1={70} x2={90 + 900 * prog(t, c.v_mesmo - 0.5, 0.7, ease.inOut)} y={830} /></g> : null}
          {/* 5 · nome errado */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={850} r={480} p={0.5} /><rect x={260} y={560} width={560} height={600} rx={34} {...L} stroke={NOIR.branco} strokeWidth={14} fill={FUNDO} /><Tx x={540} y={660} s={60}>proposta</Tx><path d="M330 900 H750 M330 970 H750 M330 1040 H620" {...L} stroke={NOIR.cinza} strokeWidth={12} /><rect x={310} y={714} width={460} height={110} rx={20} {...L} stroke={VIVA} strokeWidth={13 * li(c.a_errado) + 0.01} /><Tx x={540} y={788} s={62} cor={VIVA}>nome errado</Tx></g> : null}
          {/* 6 · colega */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.5} /><path d="M80 1180 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={250} y={1174} s={1.5} pose="apontando" tom="luz" />{["valor", "data", "parcela"].map((x, i) => <g key={x} transform={`translate(690 ${640 + i * 170})`} opacity={0.3 + 0.7 * li(c.a_valor + i * 0.45)}><rect x={-230} y={-66} width={460} height={132} rx={26} {...L} stroke={A.hex} strokeWidth={12} fill={FUNDO} /><Tx x={0} y={22} s={64}>{x}</Tx></g>)}</g> : null}
          {/* 7 · cliente */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.5} /><path d="M80 1180 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={250} y={1174} s={1.5} pose="celular" tom="luz" />{["nome", "documento"].map((x, i) => <g key={x} transform={`translate(690 ${720 + i * 190})`} opacity={0.3 + 0.7 * li(c.a_cliente + 0.5 + i * 0.4)}><rect x={-230} y={-72} width={460} height={144} rx={26} {...L} stroke={A.hex} strokeWidth={12} fill={FUNDO} /><Tx x={0} y={22} s={64}>{x}</Tx></g>)}</g> : null}
          {/* 8 · amanhã */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={840} r={480} p={0.6} cor={li(c.a_amanha) > 0.5 ? A.hex : NOIR.branco} />{[0, 1].map((i) => { const k = i ? li(c.a_amanha) : 1 - 0.6 * li(c.a_amanha); return <g key={i} transform={`translate(${i ? 770 : 310} 830)`} opacity={0.35 + 0.65 * k}><rect x={-180} y={-200} width={360} height={400} rx={34} {...L} stroke={i ? A.hex : NOIR.branco} strokeWidth={13} fill={FUNDO} /><path d="M-180 -110 H180 M-90 -240 V-170 M90 -240 V-170" {...L} stroke={i ? A.hex : NOIR.branco} strokeWidth={13} /><Tx x={0} y={70} s={i ? 72 : 84}>{i ? "amanhã" : "hoje"}</Tx></g>; })}<path d="M516 830 H562 M540 804 L566 830 L540 856" {...L} stroke={NOIR.branco} strokeWidth={13} opacity={li(c.a_amanha)} /><Tx x={540} y={1160} s={56} o={li(c.a_amanha)}>olho descansado</Tx></g> : null}
          {/* 9 · furos diferentes */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={840} r={480} p={0.6} cor={A.hex} />{[OUT1, MESMO, OUT2].map((f, i) => <g key={i} transform={`translate(${300 + i * 260} 830)`}><Fat f={f} cor={i === 0 ? A.hex : NOIR.branco} /><Tx x={0} y={318} s={i === 1 ? 52 : 50}>{["colega", "cliente", "amanhã"][i]}</Tx></g>)}<Set x1={70} x2={90 + 100 * prog(t, c.a_mesma - 1.6, 0.5, ease.inOut)} y={830} bate={li(c.a_mesma - 0.9)} /></g> : null}
          {/* 10 · igual × outro lugar */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={540} y={840} r={500} p={0.6} cor={li(c.d_lugar) > 0.5 ? A.hex : NOIR.branco} /><g transform="translate(200 830) scale(0.92)" opacity={1 - 0.5 * li(c.d_lugar)}><Fat f={MESMO} ac={1} /><g transform="translate(190 0)"><Fat f={MESMO} ac={1} /></g><Tx x={95} y={330} s={58} cor={VIVA}>iguais</Tx></g><path d="M540 600 V1130" {...L} stroke={NOIR.cinza} strokeWidth={7} strokeDasharray="18 18" /><g transform="translate(706 830) scale(0.92)" opacity={0.25 + 0.75 * li(c.d_lugar - 0.6)}><Fat f={MESMO} cor={A.hex} /><g transform="translate(190 0)"><Fat f={DENTRO} cor={A.hex} /></g><Tx x={95} y={330} s={58} cor={A.hex}>diferentes</Tx></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={fat - 0.2} linhas={[{ texto: "ESTE QUEIJO", size: 88 }, { texto: "EXPLICA ACIDENTE", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fat + 0.25} ate={fur - 0.2} linhas={[{ texto: "CADA PROTEÇÃO", size: 82 }, { texto: "É UMA FATIA", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fur + 0.25} ate={voc - 0.2} linhas={[{ texto: "O ERRO PROCURA", size: 78 }, { texto: "O FURO", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={voc + 0.25} ate={err - 0.2} linhas={[{ texto: "A SUA PROPOSTA", size: 78 }, { texto: "PASSA POR QUEM?", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={err + 0.25} ate={col - 0.2} linhas={[{ texto: "VOCÊ LEU 3 VEZES", size: 78 }, { texto: "E PASSOU", cor: "verde", size: 94 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={col + 0.25} ate={cli - 0.2} linhas={[{ texto: "UM COLEGA VÊ", size: 84 }, { texto: "OS NÚMEROS", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cli + 0.25} ate={ama - 0.2} linhas={[{ texto: "O CLIENTE VÊ", size: 84 }, { texto: "OS DADOS DELE", cor: "verde", size: 84 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ama + 0.25} ate={mes - 0.2} linhas={[{ texto: "E VOCÊ OLHA", size: 84 }, { texto: "SÓ AMANHÃ", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={mes + 0.25} ate={fim - 0.2} linhas={[{ texto: "AGORA O ERRO", size: 84 }, { texto: "BATE E PARA", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "PRECISA DE FURO", size: 78 }, { texto: "EM OUTRO LUGAR", cor: "verde", size: 80 }]} top={250} respiro={20} />
    </div>
  );
};
