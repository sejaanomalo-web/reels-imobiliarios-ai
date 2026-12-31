import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0411-15 — "O último furo do tênis" (grade 11/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Furo aceso → tornozelo → calcanhar e alça → menos bolha → faltava mostrar → quatro portas → dono que não usa → zelador → três respostas → visita certa → funcionando → porta que acende.
 * Desenhos ilustrativos. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
const FUR: [number, number][] = [[-164, -14], [-112, -46], [-60, -80], [-8, -116]];
/** Tênis de perfil, bico à esquerda (centro em 0, ~700 × 400): `f` cor do furo extra, `a` 0–1 alça do cadarço, `c` cor do calcanhar. */
export const Ten: React.FC<{ x: number; y: number; s?: number; k?: string; f: string; a?: number; c?: string }> = ({ x, y, s = 1, k = NOIR.branco, f, a = 0, c }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k}><path d="M-340 116 Q-344 30 -230 12 Q-130 -20 -70 -110 L-4 -196 Q30 -222 62 -196 Q96 -112 176 -128 Q226 -138 250 -196 Q300 -210 312 -150 Q318 -60 340 116 Z" strokeWidth={17} fill={FUNDO} /><path d="M-344 116 H344 Q356 180 304 184 H-300 Q-356 180 -344 116 Z" strokeWidth={17} fill={FUNDO} /><path d="M-230 12 Q-196 60 -206 112" strokeWidth={11} stroke={NOIR.cinza} />{c ? <path d="M250 -196 Q300 -210 312 -150 Q318 -60 340 116 H238 Q222 -40 212 -140 Q236 -156 250 -196 Z" strokeWidth={15} stroke={c} fill={FUNDO} /> : null}{FUR.map(([p, q]) => <g key={p}><circle cx={p + 46} cy={q + 30} r={11} strokeWidth={9} /><path d={`M${p + 36} ${q + 24} L${p - 8} ${q - 6}`} strokeWidth={12} /></g>)}{a > 0 ? <path d="M38 -86 Q84 -70 100 -112" strokeWidth={13} stroke={A.hex} strokeDasharray="200" strokeDashoffset={200 * (1 - a)} /> : null}{a > 0 ? <path d="M100 -112 Q152 -66 104 -40 Q58 -36 100 -112" strokeWidth={13} stroke={A.hex} opacity={a} /> : null}<circle cx={100} cy={-112} r={f === NOIR.branco ? 11 : 20} strokeWidth={f === NOIR.branco ? 9 : 12} stroke={f} /></g>;
/** Porta com ícone (base em 0, 200 × 330): `i` 0 bicicleta, 1 caixa, 2 máquina, 3 mesa; `on` acesa. */
export const Por: React.FC<{ x: number; y: number; s?: number; i: number; on: boolean }> = ({ x, y, s = 1, i, on }) => { const k = on ? A.hex : NOIR.cinza; return <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k}><rect x={-100} y={-330} width={200} height={330} rx={12} strokeWidth={16} fill={FUNDO} /><circle cx={70} cy={-60} r={9} strokeWidth={9} />{i === 0 ? <g strokeWidth={10}><circle cx={-42} cy={-172} r={30} /><circle cx={42} cy={-172} r={30} /><path d="M-42 -172 L-12 -222 H30 L42 -172 M-12 -222 L4 -172 H-42 M4 -172 L30 -222 M22 -240 H40 M-24 -234 H0" /></g> : i === 1 ? <g strokeWidth={11}><rect x={-52} y={-240} width={104} height={92} rx={6} /><path d="M-52 -212 H52 M0 -240 V-212" /></g> : i === 2 ? <g strokeWidth={11}><rect x={-52} y={-254} width={104} height={118} rx={10} /><circle cy={-184} r={30} /><path d="M-32 -234 H-8" /></g> : <g strokeWidth={11}><path d="M-60 -190 H60 M-44 -190 V-142 M44 -190 V-142" /><circle cx={-28} cy={-226} r={14} /><circle cx={28} cy={-226} r={14} /></g>}</g>; };
/** Bicicleta (centro em 0, ~340 × 210). */
const Bic: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><circle cx={-110} cy={40} r={66} /><circle cx={110} cy={40} r={66} /><path d="M-110 40 L-44 -70 H76 L110 40 M-44 -70 L4 40 H-110 M4 40 L76 -70 L64 -108 H100 M-70 -96 H-26 M-48 -96 L-44 -70" /></g>;
/** Balão (centro em 0, `w` × `h`, bico para baixo em `b`). */
const Bla: React.FC<{ x: number; y: number; w: number; h: number; k: string; b?: number }> = ({ x, y, w, h, k, b = 0 }) => <path transform={`translate(${x} ${y})`} d={`M${-w / 2 + 24} ${-h / 2} H${w / 2 - 24} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 24} V${h / 2 - 24} Q${w / 2} ${h / 2} ${w / 2 - 24} ${h / 2} H${b + 34} L${b} ${h / 2 + 52} L${b - 22} ${h / 2} H${-w / 2 + 24} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 24} V${-h / 2 + 24} Q${-w / 2} ${-h / 2} ${-w / 2 + 24} ${-h / 2} Z`} {...L} stroke={k} strokeWidth={15} fill={FUNDO} />;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const ond = seg("onde") - 0.05, ser = seg("serve") - 0.05, bol = c.p_bolha - 1.8, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, don = c.a_dono - 0.7, zel = c.a_zelador - 1.7, por = c.a_portas - 0.9, ped = c.a_pedala - 1.9, fun = c.a_funcionando - 1.8, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, ond - 0.2), s2 = w(ond, ser - 0.2), s3 = w(ser, bol - 0.2), s4 = w(bol, vir - 0.2), s5 = w(vir, aca - 0.2), s6 = w(aca, don - 0.2), s7 = w(don, zel - 0.2), s8 = w(zel, por - 0.2), s9 = w(por, ped - 0.2), s10 = w(ped, fun - 0.2), s11 = w(fun, fim - 0.2), s12 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={870} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_tenis, s: 1.0, e: ease.inOut }, { t: c.h_furo, s: 1.02, e: ease.inOut }, { t: c.t_tornozelo, s: 1.0, e: ease.inOut }, { t: c.p_calcanhar, s: 1.02, e: ease.inOut }, { t: c.p_alca, s: 1.0, e: ease.inOut }, { t: c.p_bolha, s: 1.02, e: ease.inOut }, { t: c.v_ali, s: 1.0, e: ease.inOut }, { t: c.v_mostrar, s: 1.02, e: ease.inOut }, { t: c.a_bicicletario, s: 1.0, e: ease.inOut }, { t: c.a_lavanderia, s: 1.02, e: ease.inOut }, { t: c.a_dono, s: 1.0, e: ease.inOut }, { t: c.a_zelador, s: 1.02, e: ease.inOut }, { t: c.a_portas, s: 1.0, e: ease.inOut }, { t: c.a_tres, s: 1.02, e: ease.inOut }, { t: c.a_pedala, s: 1.0, e: ease.inOut }, { t: c.a_casa, s: 1.02, e: ease.inOut }, { t: c.a_funcionando, s: 1.0, e: ease.inOut }, { t: c.d_valor, s: 1.02, e: ease.inOut }, { t: c.d_mostrou, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o furo que sobra */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Ten x={540} y={900} s={1.1} f={ac(c.h_furo)} /></g> : null}
          {/* 2 · perto do tornozelo */}
          {s2 > 0.01 ? <g opacity={s2}><H /><Ten x={490} y={1000} s={1.24} f={A.hex} /><path d={`M790 ${650 + 10 * Math.sin(t * 4)} L660 ${800 + 6 * Math.sin(t * 4)} m0 -52 l0 52 l52 0`} {...L} stroke={ac(c.t_tornozelo)} strokeWidth={17} /><Tx x={760} y={640} s={60} cor={ac(c.t_tornozelo)}>aqui</Tx></g> : null}
          {/* 3 · segura o calcanhar */}
          {s3 > 0.01 ? <g opacity={s3}><H /><Ten x={540} y={920} s={1.14} f={A.hex} a={prog(t, c.p_alca - 0.4, 0.7)} c={ac(c.p_calcanhar)} /><path d="M960 830 H920 m22 -24 l-24 24 l24 24" {...L} stroke={A.hex} strokeWidth={15} opacity={li(c.p_calcanhar)} /></g> : null}
          {/* 4 · menos atrito, menos bolha */}
          {s4 > 0.01 ? <g opacity={s4}><H />{([["atrito", c.p_bolha - 0.9], ["bolha", c.p_bolha]] as [string, number][]).map(([a, k], i) => <g key={a} opacity={0.3 + 0.7 * li(k)}><rect x={210} y={650 + i * 250} width={660} height={200} rx={28} {...L} stroke={ac(k)} strokeWidth={17} fill={FUNDO} /><Tx x={470} y={782 + i * 250} s={104} cor={ac(k)}>{a}</Tx><path d={`M760 ${690 + i * 250} V${810 + i * 250} m-44 -44 l44 44 l44 -44`} {...L} stroke={ac(k)} strokeWidth={19} /></g>)}</g> : null}
          {/* 5 · faltava mostrar */}
          {s5 > 0.01 ? <g opacity={s5}><H /><Ten x={600} y={1000} s={0.94} f={ac(c.v_mostrar)} /><g opacity={li(c.v_mostrar)}><Figura t={t} x={200} y={1186} s={1.0} pose="apontando" tom="luz" /><path d="M330 760 Q480 640 660 838" {...L} stroke={A.hex} strokeWidth={13} strokeDasharray="24 22" /></g></g> : null}
          {/* 6 · quatro portas do prédio */}
          {s6 > 0.01 ? <g opacity={s6}><H />{[c.a_bicicletario, c.a_bicicletario + 0.9, c.a_lavanderia, c.a_lavanderia + 0.7].map((k, i) => <Por key={i} x={330 + (i % 2) * 420} y={880 + Math.floor(i / 2) * 300} s={0.82} i={i} on={li(k) > 0.5} />)}</g> : null}
          {/* 7 · nem o dono usa */}
          {s7 > 0.01 ? <g opacity={s7}><H v /><path d="M130 1176 H950" {...L} stroke={NOIR.cinza} strokeWidth={14} /><Figura t={t} x={270} y={1168} s={1.12} pose="cabisbaixo" tom="luz" />{[0, 1].map((i) => <g key={i}><Por x={580 + i * 250} y={1170} s={1.04} i={i * 2} on={false} /><path d={`M${490 + i * 250} 1140 L${670 + i * 250} 850`} {...L} stroke={VIVA} strokeWidth={18} opacity={li(c.a_dono + 1.4)} /></g>)}<g opacity={li(c.a_dono + 0.5)}><Tx x={705} y={760} s={84} cor={NOIR.branco}>10 anos</Tx></g></g> : null}
          {/* 8 · vinte minutos com o zelador */}
          {s8 > 0.01 ? <g opacity={s8}><H /><Figura t={t} x={290} y={1172} s={1.06} pose="apontando" tom="verde" /><Figura t={t} x={790} y={1172} s={1.06} pose="pe" tom="luz" flip /><g opacity={li(c.a_zelador)} {...L} stroke={A.hex} strokeWidth={12}><circle cx={900} cy={1000} r={36} /><path d="M900 1036 V1110 M900 1080 h24 M900 1104 h24 M876 1026 L850 1088" /></g><g opacity={0.3 + 0.7 * li(c.a_zelador + 0.9)}><Bla x={520} y={690} w={600} h={150} k={ac(c.a_zelador + 0.9)} b={-170} /><Tx x={520} y={712} s={60} cor={ac(c.a_zelador + 0.9)}>me mostra tudo?</Tx></g></g> : null}
          {/* 9 · porta aberta e três respostas */}
          {s9 > 0.01 ? <g opacity={s9}><H /><g {...L} stroke={ac(c.a_portas)}><rect x={130} y={700} width={240} height={470} rx={12} strokeWidth={17} fill={li(c.a_portas) > 0.5 ? A.hex : FUNDO} fillOpacity={li(c.a_portas) > 0.5 ? 0.35 : 1} /><path d="M130 700 L40 760 V1230 L130 1170 Z" strokeWidth={17} fill={FUNDO} opacity={li(c.a_portas)} transform="translate(60 0)" /></g>{([["funciona?", c.a_tres + 0.9], ["quem usa?", c.a_tres + 1.9], ["paga à parte?", c.a_tres + 2.9]] as [string, number][]).map(([a, k], i) => <g key={a} opacity={0.3 + 0.7 * li(k)}><rect x={430} y={690 + i * 170} width={530} height={136} rx={24} {...L} stroke={ac(k)} strokeWidth={15} fill={FUNDO} /><Tx x={695} y={778 + i * 170} s={64} cor={ac(k)}>{a}</Tx></g>)}</g> : null}
          {/* 10 · a visita certa */}
          {s10 > 0.01 ? <g opacity={s10}><H /><g opacity={0.3 + 0.7 * li(c.a_pedala)}><Bic x={300} y={760} s={0.94} k={ac(c.a_pedala)} /><path d="M520 760 H620 m-34 -34 l34 34 l-34 34" {...L} stroke={ac(c.a_pedala)} strokeWidth={15} /><Por x={800} y={890} s={0.76} i={0} on={li(c.a_pedala) > 0.5} /></g><g opacity={0.3 + 0.7 * li(c.a_casa)}><g {...L} stroke={ac(c.a_casa)} strokeWidth={15}><rect x={206} y={960} width={190} height={124} rx={12} fill={FUNDO} /><path d="M170 1116 H432 L404 1084 H198 Z" /></g><path d="M520 1050 H620 m-34 -34 l34 34 l-34 34" {...L} stroke={ac(c.a_casa)} strokeWidth={15} /><Por x={800} y={1180} s={0.76} i={3} on={li(c.a_casa) > 0.5} /></g></g> : null}
          {/* 11 · só o que você viu funcionando */}
          {s11 > 0.01 ? <g opacity={s11}><H /><g transform="translate(540 900)" {...L} stroke={ac(c.a_funcionando)}><rect x={-190} y={-270} width={380} height={540} rx={26} strokeWidth={19} fill={FUNDO} /><circle cy={40} r={132} strokeWidth={17} /><path d={`M${-90 * Math.cos(t * 3)} ${40 - 90 * Math.sin(t * 3)} Q0 40 ${90 * Math.cos(t * 3)} ${40 + 90 * Math.sin(t * 3)}`} strokeWidth={13} /><path d="M-140 -190 H-40" strokeWidth={15} /><circle cx={120} cy={-190} r={22} strokeWidth={13} /></g><g opacity={li(c.a_funcionando)} transform="translate(770 690)"><circle r={74} fill={A.hex} /><path d="M-32 2 l22 24 l42 -52" {...L} stroke={NOIR.fundo} strokeWidth={17} /></g></g> : null}
          {/* 12 · porta que acende */}
          {s12 > 0.01 ? <g opacity={s12}><H /><Figura t={t} x={270} y={1172} s={1.1} pose="apontando" tom="luz" /><Por x={690} y={1170} s={1.62} i={0} on={li(c.d_mostrou - 0.4) > 0.5} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={ond - 0.2} linhas={[{ texto: "UM FURO QUE", size: 106 }, { texto: "NINGUÉM USA", cor: "verde", size: 106 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ond + 0.25} ate={ser - 0.2} linhas={[{ texto: "O ÚLTIMO,", size: 112 }, { texto: "FORA DA LINHA", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ser + 0.25} ate={bol - 0.2} linhas={[{ texto: "PRENDE", size: 124 }, { texto: "O CALCANHAR", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={bol + 0.25} ate={vir - 0.2} linhas={[{ texto: "O PÉ NÃO", size: 112 }, { texto: "ESCORREGA", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={aca - 0.2} linhas={[{ texto: "SÓ FALTAVA", size: 108 }, { texto: "MOSTRAR", cor: "verde", size: 130 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.25} ate={don - 0.2} linhas={[{ texto: "SEU PRÉDIO", size: 108 }, { texto: "TEM FUROS ASSIM", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={don + 0.25} ate={zel - 0.2} linhas={[{ texto: "NEM O DONO", size: 108 }, { texto: "USA", cor: "verde", size: 140 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={zel + 0.25} ate={por - 0.2} linhas={[{ texto: "20 MINUTOS", size: 108 }, { texto: "COM O ZELADOR", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={por + 0.25} ate={ped - 0.2} linhas={[{ texto: "ABRA A PORTA,", size: 96 }, { texto: "3 RESPOSTAS", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ped + 0.25} ate={fun - 0.2} linhas={[{ texto: "LEVE À", size: 124 }, { texto: "VISITA CERTA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fun + 0.25} ate={fim - 0.2} linhas={[{ texto: "SÓ PROMETA", size: 108 }, { texto: "O QUE VOCÊ VIU", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "SEM MOSTRAR,", size: 98 }, { texto: "SEM VALOR", cor: "verde", size: 116 }]} top={250} respiro={20} />
    </div>
  );
};
