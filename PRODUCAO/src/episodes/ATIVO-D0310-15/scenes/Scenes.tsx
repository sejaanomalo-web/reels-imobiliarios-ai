import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0310-15 — "A tomada de furo maior" (grade 10/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Duas tomadas → 4 e 4,8 milímetros → forno, secadora e ar → o pino grosso não entra → parede medida, tomada esquecida → que aparelhos? → cozinha e lavanderia → a rede e a voltagem → eletricista → foto na ficha → adaptador e fio quente → parede e fio.
 * Desenho simplificado; tomadas de 10 A e 20 A do padrão brasileiro. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Tomada do padrão brasileiro (~300 × 300): `r` raio do furo; `cor` da moldura; `cf` cor do furo. */
export const Tmd: React.FC<{ x: number; y: number; s?: number; r?: number; cor?: string; cf?: string }> = ({ x, y, s = 1, r = 20, cor = NOIR.branco, cf = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={14 / Math.sqrt(s)}><rect x={-160} y={-150} width={320} height={300} rx={34} fill={FUNDO} /><path d="M-118 0 L-74 -76 H74 L118 0 L74 76 H-74 Z" />{[[-56, 10], [0, -14], [56, 10]].map(([a, b]) => <circle key={a} cx={a} cy={b} r={r} stroke={cf} strokeWidth={11 / Math.sqrt(s)} />)}</g>;
/** Plugue visto de lado, pinos para a esquerda: `g` grossura do pino. */
const Plg: React.FC<{ x: number; y: number; s?: number; g?: number; cor?: string }> = ({ x, y, s = 1, g = 26, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={14 / Math.sqrt(s)}><path d="M0 -84 H70 L130 -40 V40 L70 84 H0 Z" fill={FUNDO} /><path d="M130 0 H190 Q250 0 250 60 V150" />{[-48, 0, 48].map((k) => <rect key={k} x={-104} y={k - g / 2} width={98} height={g} rx={g / 2} fill={cor} strokeWidth={4} />)}</g>;
/** Forno elétrico em linha (240 × 200; base em 0). */
const Frn: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={13 / Math.sqrt(s)}><rect x={-130} y={-200} width={260} height={200} rx={20} fill={FUNDO} /><rect x={-104} y={-138} width={156} height={104} rx={12} /><path d="M-76 -62 H24" /><circle cx={90} cy={-146} r={13} /><circle cx={90} cy={-92} r={13} /><path d="M78 -44 H102" /></g>;
/** Secadora em linha (220 × 270; base em 0). */
const Scd: React.FC<{ x: number; y: number; s?: number; cor?: string; g?: number }> = ({ x, y, s = 1, cor = NOIR.branco, g = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={13 / Math.sqrt(s)}><rect x={-112} y={-270} width={224} height={270} rx={20} fill={FUNDO} /><path d="M-112 -210 H112 M-80 -240 H-30 M60 -240 H80" /><circle cy={-104} r={74} /><path transform={`rotate(${g} 0 -104)`} d="M-40 -104 Q-16 -140 0 -104 T40 -104" /></g>;
/** Ar-condicionado em linha (280 × 110) com vento. */
const Arc: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={13 / Math.sqrt(s)}><rect x={-140} y={-110} width={280} height={110} rx={22} fill={FUNDO} /><path d="M-104 -34 H104 M-84 34 Q-104 62 -84 90 M0 34 Q-20 62 0 90 M84 34 Q64 62 84 90" /></g>;
/** Fio saindo de um ponto: `q` 0–1 esquenta. */
const Fio: React.FC<{ d: string; q: number; t: number }> = ({ d, q, t }) => <g {...L}><path d={d} stroke={q > 0.5 ? VIVA : NOIR.branco} strokeWidth={24 + 8 * q * Math.abs(Math.sin(t * 5))} /><path d={d} stroke={FUNDO} strokeWidth={7} /></g>;
/** Trena esticada: `p` 0–1. */
const Trn: React.FC<{ x: number; y: number; l: number; p: number; cor?: string }> = ({ x, y, l, p, cor = NOIR.branco }) => <g transform={`translate(${x} ${y})`} {...L} stroke={cor} strokeWidth={11}><path d={`M0 -26 V26 M0 0 H${l * p} M${l * p} -26 V26`} />{Array.from({ length: 9 }, (_, i) => (i + 1) / 10 < p ? <path key={i} d={`M${((i + 1) / 10) * l} -14 V14`} strokeWidth={7} /> : null)}</g>;
const Crt: React.FC<{ x: number; y: number; r?: number; o?: number }> = ({ x, y, r = 56, o = 1 }) => o < 0.02 ? null : <g transform={`translate(${x} ${y}) scale(${r / 56})`} opacity={o}><circle r={56} {...L} stroke={A.hex} strokeWidth={13} fill={FUNDO} /><path d="M-26 2 L-6 22 L30 -20" {...L} stroke={A.hex} strokeWidth={15} /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const med = seg("medida") - 0.05, ene = seg("energia") - 0.05, pin = c.p_grosso - 0.75, vir = seg("virada") - 0.05, per = seg("acao") - 0.05, coz = c.a_cozinha - 1.35, red = c.a_aguenta - 2.35, ele = c.a_eletricista - 0.95, fot = c.a_foto - 0.45, ada = c.a_adaptador - 1.55, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, med - 0.2), s2 = w(med, ene - 0.2), s3 = w(ene, pin - 0.2), s4 = w(pin, vir - 0.2), s5 = w(vir, per - 0.2), s6 = w(per, coz - 0.2), s7 = w(coz, red - 0.2), s8 = w(red, ele - 0.2), s9 = w(ele, fot - 0.2), s10 = w(fot, ada - 0.2), s11 = w(ada, fim - 0.2), s12 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const bate = 150 * prog(t, c.p_grosso - 0.45, 0.4, ease.in) - 34 * prog(t, c.p_grosso - 0.02, 0.2);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_tomadas, s: 1.0, e: ease.inOut }, { t: c.h_maior, s: 1.02, e: ease.inOut }, { t: c.t_quatro, s: 1.0, e: ease.inOut }, { t: c.t_cinco, s: 1.02, e: ease.inOut }, { t: c.p_energia, s: 1.0, e: ease.inOut }, { t: c.p_secadora, s: 1.02, e: ease.inOut }, { t: c.p_grosso, s: 1.0, e: ease.inOut }, { t: c.p_proposito, s: 1.02, e: ease.inOut }, { t: c.v_parede, s: 1.0, e: ease.inOut }, { t: c.v_tomada, s: 1.02, e: ease.inOut }, { t: c.a_aparelhos, s: 1.0, e: ease.inOut }, { t: c.a_cozinha, s: 1.02, e: ease.inOut }, { t: c.a_aguenta, s: 1.0, e: ease.inOut }, { t: c.a_voltagem, s: 1.02, e: ease.inOut }, { t: c.a_eletricista, s: 1.0, e: ease.inOut }, { t: c.a_foto, s: 1.02, e: ease.inOut }, { t: c.a_adaptador, s: 1.0, e: ease.inOut }, { t: c.a_fio, s: 1.02, e: ease.inOut }, { t: c.d_parede, s: 1.0, e: ease.inOut }, { t: c.d_fio, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · duas tomadas */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><Tmd x={290} y={850} s={1.25} r={20} /><Tmd x={790} y={850} s={1.25} r={24} cor={ac(c.h_maior)} cf={ac(c.h_maior)} /><Tx x={290} y={1140} s={60}>comum</Tx><Tx x={790} y={1140} s={60} cor={ac(c.h_maior)}>furo maior</Tx></g> : null}
          {/* 2 · os milímetros */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} />{([[290, 80, "4 mm", c.t_quatro, "10 A"], [790, 96, "4,8 mm", c.t_cinco, "20 A"]] as [number, number, string, number, string][]).map(([x, r, a, k, b], i) => <g key={a} opacity={0.4 + 0.6 * li(k)}><circle cx={x} cy={790} r={r} {...L} stroke={i ? A.hex : NOIR.branco} strokeWidth={16} fill={FUNDO} /><path d={`M${x - r} 640 V670 M${x + r} 640 V670 M${x - r} 655 H${x + r}`} {...L} stroke={NOIR.cinza} strokeWidth={10} /><Tx x={x} y={1030} s={104} cor={i ? A.hex : NOIR.branco}>{a}</Tx><Tx x={x} y={1130} s={60}>{b}</Tx></g>)}</g> : null}
          {/* 3 · quem puxa mais energia */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Tmd x={540} y={690} s={0.8} r={24} cor={A.hex} cf={A.hex} />{([[210, c.p_forno, "forno"], [540, c.p_secadora, "secadora"], [860, c.p_secadora + 0.85, "ar"]] as [number, number, string][]).map(([x, k, a], i) => <g key={a} opacity={0.42 + 0.58 * li(k)}><path d={`M${540 + (i - 1) * 60} 812 V850 H${x} V${i === 2 ? 905 : 880}`} {...L} stroke={ac(k)} strokeWidth={10} />{i === 0 ? <Frn x={x} y={1100} s={0.95} cor={ac(k)} /> : i === 1 ? <Scd x={x} y={1100} s={0.76} cor={ac(k)} g={t * 200} /> : <Arc x={x} y={1010} s={0.85} cor={ac(k)} />}<Tx x={x} y={1176} s={54} cor={ac(k)}>{a}</Tx></g>)}</g> : null}
          {/* 4 · o pino não entra */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><g {...L} stroke={NOIR.branco} strokeWidth={15}><rect x={150} y={640} width={150} height={420} rx={24} fill={FUNDO} />{[-72, 0, 72].map((k) => <path key={k} d={`M300 ${850 + k - 10} H230 M300 ${850 + k + 10} H230`} strokeWidth={8} />)}</g><Plg x={620 - bate} y={850} s={1.5} g={30} cor={li(c.p_grosso) > 0.5 ? VIVA : NOIR.branco} /><g opacity={li(c.p_proposito + 1.35)} transform="translate(560 1120) rotate(-4)"><rect x={-250} y={-66} width={500} height={132} rx={20} {...L} stroke={VIVA} strokeWidth={15} fill={FUNDO} /><Tx x={0} y={28} s={80} cor={VIVA}>AQUI, NÃO</Tx></g></g> : null}
          {/* 5 · mede a parede, esquece a tomada */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><path d="M110 1170 H970 M160 1170 V600 H920 V1170" {...L} stroke={NOIR.cinza} strokeWidth={13} /><Trn x={200} y={690} l={680} p={prog(t, c.v_parede - 0.9, 1.0, ease.inOut)} cor={A.hex} /><Tx x={540} y={800} s={72} o={li(c.v_parede)}>3 metros</Tx><Tmd x={780} y={1030} s={0.56} r={20} cor={li(c.v_tomada) > 0.5 ? VIVA : NOIR.cinza} cf={li(c.v_tomada) > 0.5 ? VIVA : NOIR.cinza} /><Tx x={780} y={918} s={76} cor={VIVA} o={li(c.v_tomada)}>?</Tx></g> : null}
          {/* 6 · a pergunta */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><path d="M330 580 H930 Q960 580 960 610 V880 Q960 910 930 910 H470 L380 985 L396 910 H330 Q300 910 300 880 V610 Q300 580 330 580 Z" {...L} stroke={A.hex} strokeWidth={15} fill={FUNDO} /><Tx x={630} y={720} s={76}>que aparelhos</Tx><Tx x={630} y={826} s={76} cor={A.hex}>você vai levar?</Tx></g> : null}
          {/* 7 · cozinha e lavanderia */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} />{([[290, c.a_cozinha, "cozinha"], [790, c.a_cozinha + 0.95, "lavanderia"]] as [number, number, string][]).map(([x, k, a], i) => <g key={a} opacity={0.42 + 0.58 * li(k)}><rect x={x - 215} y={590} width={430} height={480} rx={26} {...L} stroke={ac(k)} strokeWidth={14} fill={FUNDO} />{i ? <Scd x={x - 80} y={1040} s={0.95} g={t * 200} /> : <Frn x={x - 62} y={1040} s={0.95} />}<Tmd x={x + (i ? 118 : 108)} y={690} s={0.46} r={24} cor={ac(k + 1.0)} cf={ac(k + 1.0)} /><Tx x={x} y={1150} s={60} cor={ac(k)}>{a}</Tx></g>)}</g> : null}
          {/* 8 · a rede e a voltagem */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} />{([["a rede aguenta?", 690, c.a_aguenta], ["127 ou 220 volts?", 940, c.a_voltagem]] as [string, number, number][]).map(([a, y, k], i) => <g key={a} opacity={0.45 + 0.55 * li(k)}><rect x={120} y={y - 95} width={840} height={190} rx={28} {...L} stroke={ac(k)} strokeWidth={14} fill={FUNDO} /><circle cx={225} cy={y} r={50} {...L} stroke={ac(k)} strokeWidth={12} /><Tx x={225} y={y + 21} s={60}>{String(i + 1)}</Tx><Tx x={610} y={y + 24} s={i ? 66 : 70} cor={ac(k)}>{a}</Tx></g>)}<Tx x={540} y={1150} s={58}>pergunte ao dono</Tx></g> : null}
          {/* 9 · o eletricista */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Tmd x={730} y={840} s={1.25} r={24} cor={ac(c.a_eletricista)} cf={ac(c.a_eletricista)} /><Tx x={640} y={1150} s={62}>eletricista responde</Tx></g> : null}
          {/* 10 · foto na ficha */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><rect x={250} y={570} width={580} height={600} rx={28} {...L} stroke={ac(c.a_foto + 1.1)} strokeWidth={15} fill={FUNDO} /><Tx x={540} y={656} s={62}>ficha do imóvel</Tx><path d="M300 690 H780" {...L} stroke={NOIR.cinza} strokeWidth={9} /><g transform={`translate(0 ${-60 * (1 - li(c.a_foto + 0.1))})`} opacity={li(c.a_foto + 0.1)}><rect x={310} y={726} width={240} height={220} rx={16} {...L} stroke={A.hex} strokeWidth={11} /><Tmd x={430} y={836} s={0.52} r={24} /></g><Tx x={680} y={820} s={64} cor={A.hex} o={li(c.a_foto + 0.5)}>20 A</Tx><Tx x={680} y={910} s={64} cor={A.hex} o={li(c.a_foto + 0.8)}>220 V</Tx><path d="M310 1010 H770 M310 1070 H770 M310 1130 H600" {...L} stroke={NOIR.cinza} strokeWidth={10} /></g> : null}
          {/* 11 · o adaptador */}
          {s11 > 0.01 ? <g opacity={s11}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><Tmd x={240} y={760} s={0.95} r={20} /><g opacity={li(c.a_adaptador - 0.3)}><rect x={420} y={690} width={170} height={140} rx={24} {...L} stroke={VIVA} strokeWidth={14} fill={FUNDO} /><path d="M392 734 H420 M392 786 H420" {...L} stroke={VIVA} strokeWidth={18} /></g><Plg x={704} y={760} s={0.95} g={30} /><Tx x={505} y={640} s={56} cor={VIVA} o={li(c.a_adaptador)}>adaptador</Tx><Fio d="M240 905 V1070 H950" q={li(c.a_fio - 0.4)} t={t} /><Tx x={600} y={1160} s={62} cor={li(c.a_fio - 0.4) > 0.5 ? VIVA : NOIR.branco}>o fio da parede</Tx></g> : null}
          {/* 12 · parede e fio */}
          {s12 > 0.01 ? <g opacity={s12}><Halo x={540} y={860} r={480} p={0.65} cor={A.hex} /><path d="M120 1080 H960" {...L} stroke={NOIR.cinza} strokeWidth={13} /><Scd x={330} y={1070} s={1.45} g={t * 200} cor={ac(c.d_parede)} /><Trn x={168} y={640} l={324} p={li(c.d_parede)} cor={A.hex} /><Tmd x={800} y={740} s={0.8} r={24} cor={ac(c.d_fio)} cf={ac(c.d_fio)} /><path d="M800 862 V1000 Q800 1030 770 1030 H500" {...L} stroke={ac(c.d_fio)} strokeWidth={18} /><Tx x={330} y={1160} s={60}>na parede</Tx><Tx x={800} y={1160} s={60} cor={ac(c.d_fio)}>no fio?</Tx><Crt x={530} y={640} r={48} o={li(c.d_parede + 0.3)} /></g> : null}
        </svg>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s5 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={380} y={1168} s={0.92} pose="apontando" tom="luz" /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s6 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={210} y={1200} s={0.98} pose="apontando" tom="verde" /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s9 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={290} y={1090} s={1.1} pose="apontando" tom="verde" /></svg></div>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={med - 0.2} linhas={[{ texto: "POR QUE O FURO", size: 84 }, { texto: "É MAIOR?", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={med + 0.25} ate={ene - 0.2} linhas={[{ texto: "OLHE", size: 104 }, { texto: "DE PERTO", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ene + 0.25} ate={pin - 0.2} linhas={[{ texto: "PARA QUEM PUXA", size: 82 }, { texto: "MAIS ENERGIA", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pin + 0.25} ate={vir - 0.2} linhas={[{ texto: "O PINO GROSSO", size: 84 }, { texto: "NÃO ENTRA", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={per - 0.2} linhas={[{ texto: "NA VISITA, NINGUÉM", size: 66 }, { texto: "OLHA A TOMADA", cor: "verde", size: 84 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={per + 0.25} ate={coz - 0.2} linhas={[{ texto: "PERGUNTE", size: 104 }, { texto: "ANTES", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={coz + 0.25} ate={red - 0.2} linhas={[{ texto: "PROCURE O", size: 94 }, { texto: "FURO GRANDE", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={red + 0.25} ate={ele - 0.2} linhas={[{ texto: "NÃO ACHOU?", size: 94 }, { texto: "DUAS PERGUNTAS", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ele + 0.25} ate={fot - 0.2} linhas={[{ texto: "ELE NÃO SABE?", size: 88 }, { texto: "CHAME", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fot + 0.25} ate={ada - 0.2} linhas={[{ texto: "TIRE A FOTO", size: 92 }, { texto: "E ANOTE", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ada + 0.25} ate={fim - 0.2} linhas={[{ texto: "ENGANA A TOMADA", size: 76 }, { texto: "NÃO O FIO", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "CABE NA PAREDE", size: 82 }, { texto: "E NO FIO?", cor: "verde", size: 104 }]} top={250} respiro={20} />
    </div>
  );
};
