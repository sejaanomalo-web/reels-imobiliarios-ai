import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0313-15 — "O GPS não briga com você" (grade 13/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Carro passa reto pela entrada → não pergunta, não repete, recalcula → parte de onde você está → o cliente troca apartamento por casa com quintal e o corretor cobra → o que mudou? filho, banco → rota nova conferida → lista velha riscada → data anotada → cliente que não existe mais → carro chega pela rota nova.
 * Mapa ilustrativo, sem marca de aplicativo. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Pino de destino (ponta em 0). */
const Pin: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = A.hex }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={14 / Math.sqrt(s)}><path d="M0 0 C-60 -70 -70 -100 -70 -128 A70 70 0 1 1 70 -128 C70 -100 60 -70 0 0 Z" fill={FUNDO} /><circle cy={-128} r={22} /></g>;
/** Carro visto de cima (~70 × 120, centro em 0). */
const Car: React.FC<{ x: number; y: number; r?: number; s?: number; cor?: string }> = ({ x, y, r = 0, s = 1, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...L} stroke={cor} strokeWidth={11}><rect x={-34} y={-58} width={68} height={116} rx={24} fill={FUNDO} /><path d="M-22 -22 Q0 -36 22 -22 L18 0 H-18 Z M-18 30 H18" /></g>;
/** Mapa: a rua sobe, a entrada antiga vira em y=900 e a nova em y=640. `y` do carro na rua, `x` andando na rua nova; `velha`/`nova` acendem as rotas. */
export const Mpg: React.FC<{ cy: number; cx?: number; velha: number; nova: number; erro?: number }> = ({ cy, cx = 0, velha, nova, erro = 0 }) => <g><g {...L} stroke={NOIR.cinza} strokeWidth={84} opacity={0.35}><path d="M400 1160 V590 M400 900 H800 V640 M400 640 H800" /></g><path d="M400 1130 V900 H800 V680" {...L} stroke={erro > 0.5 ? VIVA : A.hex} strokeWidth={16} strokeDasharray={erro > 0.5 ? "30 26" : undefined} opacity={velha} /><path d={`M400 ${Math.min(cy, 1130)} V640 H760`} {...L} stroke={A.hex} strokeWidth={16} pathLength={1} strokeDasharray={`${nova} 1`} opacity={nova > 0.01 ? 1 : 0} /><Pin x={800} y={640} s={0.6} /><Car x={400 + cx} y={cy} r={cx > 4 ? 90 : 0} cor={NOIR.branco} s={1.05} /></g>;
/** Prédio pequeno (~150 × 210, base em 0). */
const Pdi: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={13 / Math.sqrt(s)}><rect x={-75} y={-210} width={150} height={210} fill={FUNDO} />{[0, 1, 2].map((i) => <path key={i} d={`M-36 ${-170 + i * 56} h14 M22 ${-170 + i * 56} h14`} />)}</g>;
/** Casa com árvore (~260 × 200, base em 0). */
const Csq: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={13 / Math.sqrt(s)}><path d="M-130 0 V-100 L-50 -170 L30 -100 V0 Z" fill={FUNDO} /><path d="M-70 0 V-56 H-30 V0 M90 0 V-60" /><circle cx={90} cy={-104} r={46} fill={FUNDO} /></g>;
/** Balão com rabicho para baixo (centro em 0). */
const Blo: React.FC<{ x: number; y: number; w: number; h: number; cor: string; lado?: number; children: React.ReactNode }> = ({ x, y, w, h, cor, lado = -1, children }) => <g transform={`translate(${x} ${y})`}><path d={`M${-w / 2} ${-h / 2} H${w / 2} V${h / 2} H${lado * 20 + 34} L${lado * 50} ${h / 2 + 54} L${lado * 20 - 34} ${h / 2} H${-w / 2} Z`} {...L} stroke={cor} strokeWidth={14} fill={FUNDO} />{children}</g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const cal = seg("calcula") - 0.05, pon = seg("ponto") - 0.05, vir = seg("virada") - 0.05, per = seg("acao") - 0.05, nov = c.a_nova - 1.0, vel = c.a_velho - 1.25, dat = c.a_data - 0.65, exi = c.a_data + 1.75, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, cal - 0.2), s2 = w(cal, pon - 0.2), s3 = w(pon, vir - 0.2), s4 = w(vir, per - 0.2), s5 = w(per, nov - 0.2), s6 = w(nov, vel - 0.2), s7 = w(vel, dat - 0.2), s8 = w(dat, exi - 0.2), s9 = w(exi, fim - 0.2), s10 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const sobe = 1110 - 340 * prog(t, 0.1, Math.max(1.4, c.h_entrada + 0.7), ease.inOut), errou = li(c.h_entrada + 0.1);
  const troca = li(c.v_quintal - 0.9), segue = prog(t, fim + 0.2, Math.max(1.6, c.d_mapa - fim), ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_entrada, s: 1.0, e: ease.inOut }, { t: c.h_briga, s: 1.02, e: ease.inOut }, { t: c.t_ouviu, s: 1.0, e: ease.inOut }, { t: c.t_recalcula, s: 1.02, e: ease.inOut }, { t: c.p_agora, s: 1.0, e: ease.inOut }, { t: c.p_deveria, s: 1.02, e: ease.inOut }, { t: c.v_rota, s: 1.0, e: ease.inOut }, { t: c.v_quintal, s: 1.02, e: ease.inOut }, { t: c.v_disse, s: 1.0, e: ease.inOut }, { t: c.a_mudou, s: 1.02, e: ease.inOut }, { t: c.a_filho, s: 1.0, e: ease.inOut }, { t: c.a_banco, s: 1.02, e: ease.inOut }, { t: c.a_nova, s: 1.0, e: ease.inOut }, { t: c.a_valendo, s: 1.02, e: ease.inOut }, { t: c.a_velho, s: 1.0, e: ease.inOut }, { t: c.a_data, s: 1.02, e: ease.inOut }, { t: c.a_existe, s: 1.0, e: ease.inOut }, { t: c.d_entrada, s: 1.02, e: ease.inOut }, { t: c.d_mapa, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · passou reto */}
          {s1 > 0.01 ? <g opacity={s1} transform="translate(0 40)"><Halo x={540} y={860} r={480} p={0.6} cor={errou > 0.5 && t < c.h_briga - 0.4 ? VIVA : A.hex} /><Mpg cy={sobe} velha={1 - 0.45 * errou} nova={prog(t, c.h_briga - 0.5, 0.6, ease.inOut)} erro={errou} /></g> : null}
          {/* 2 · não pergunta, não repete, recalcula */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} />{([["você não ouviu?", 660, c.t_ouviu, 0], ["volte!", 850, c.t_ouviu + 1.0, 0], ["nova rota", 1040, c.t_recalcula, 1]] as [string, number, number, number][]).map(([a, y, k, sim]) => <g key={a} opacity={0.35 + 0.65 * li(k)}><rect x={170} y={y - 78} width={740} height={150} rx={28} {...L} stroke={li(k) > 0.5 ? (sim ? A.hex : VIVA) : NOIR.cinza} strokeWidth={14} fill={FUNDO} /><Tx x={500} y={y + 18} s={64}>{a}</Tx>{li(k + 0.25) > 0.03 ? <path d={sim ? `M806 ${y} L830 ${y + 24} L870 ${y - 28}` : `M812 ${y - 26} L864 ${y + 26} M864 ${y - 26} L812 ${y + 26}`} {...L} stroke={sim ? A.hex : VIVA} strokeWidth={18} opacity={li(k + 0.25)} /> : null}</g>)}</g> : null}
          {/* 3 · de onde você está */}
          {s3 > 0.01 ? <g opacity={s3} transform="translate(0 40)"><Halo x={400} y={770} r={300} p={0.6 * li(c.p_agora)} cor={A.hex} /><Mpg cy={770} velha={0.35 * (1 - li(c.p_deveria + 0.4))} nova={prog(t, c.p_agora - 0.2, 0.7, ease.inOut)} erro={1} /><circle cx={400} cy={770} r={92 + 26 * ((t * 0.9) % 1)} {...L} stroke={A.hex} strokeWidth={9} opacity={li(c.p_agora) * (1 - ((t * 0.9) % 1))} /><Tx x={220} y={790} s={60} cor={A.hex} o={li(c.p_agora)}>aqui</Tx><g opacity={li(c.p_deveria)}><circle cx={640} cy={900} r={44} {...L} stroke={VIVA} strokeWidth={12} strokeDasharray="20 16" /><Tx x={640} y={1020} s={60} cor={VIVA}>não ali</Tx></g></g> : null}
          {/* 4 · o cliente muda o pedido */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.55} cor={li(c.v_disse) > 0.5 ? VIVA : A.hex} /><Blo x={300} y={690} w={370} h={270} cor={troca > 0.5 ? A.hex : NOIR.branco} lado={-1}><g opacity={(1 - troca)}><Pdi x={0} y={104} s={0.95} /></g><g opacity={troca}><Csq x={20} y={86} s={1.05} cor={A.hex} /></g></Blo><g opacity={li(c.v_disse - 1.0)}><Blo x={770} y={690} w={390} h={270} cor={li(c.v_disse) > 0.5 ? VIVA : NOIR.branco} lado={1}><Tx x={0} y={-28} s={54}>mas você</Tx><Tx x={0} y={48} s={54} cor={VIVA}>disse apto!</Tx></Blo></g></g> : null}
          {/* 5 · o que mudou? */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><Blo x={610} y={650} w={620} h={180} cor={ac(c.a_mudou)} lado={-1}><Tx x={0} y={26} s={74} cor={ac(c.a_mudou)}>o que mudou?</Tx></Blo>{([["um filho", 480, c.a_filho], ["o banco", 790, c.a_banco]] as [string, number, number][]).map(([a, x, k], i) => <g key={a} opacity={0.25 + 0.75 * li(k)}><rect x={x - 140} y={840} width={280} height={310} rx={28} {...L} stroke={ac(k)} strokeWidth={13} fill={FUNDO} />{i ? <g {...L} stroke={ac(k)} strokeWidth={12}><path d={`M${x - 78} 930 L${x} 880 L${x + 78} 930 Z M${x - 52} 950 V1024 M${x} 950 V1024 M${x + 52} 950 V1024 M${x - 80} 1044 H${x + 80}`} /></g> : <g {...L} stroke={ac(k)} strokeWidth={12}><circle cx={x} cy={916} r={36} /><path d={`M${x - 48} 1044 V1010 Q${x - 48} 968 ${x} 968 Q${x + 48} 968 ${x + 48} 1010 V1044 Z`} /></g>}<Tx x={x} y={1118} s={52} cor={ac(k)}>{a}</Tx></g>)}</g> : null}
          {/* 6 · a rota nova, conferida */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><rect x={180} y={570} width={720} height={560} rx={28} {...L} strokeWidth={14} fill={FUNDO} />{(["casa", "quintal", "até quanto?"] as const).map((a, i) => { const k = c.a_nova + 0.75 + i * 0.5, y = 680 + i * 170; return <g key={a} opacity={0.35 + 0.65 * li(k)}><rect x={236} y={y - 46} width={92} height={92} rx={20} {...L} stroke={ac(k)} strokeWidth={12} />{li(i === 2 ? c.a_valendo : k + 0.1) > 0.03 ? <path d={`M258 ${y} L276 ${y + 20} L308 ${y - 22}`} {...L} stroke={A.hex} strokeWidth={15} opacity={li(i === 2 ? c.a_valendo : k + 0.1)} /> : null}<Tx x={376} y={y + 24} s={70} anchor="start">{a}</Tx></g>; })}</g> : null}
          {/* 7 · tire o que ficou velho */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} />{[250, 540].map((x, i) => { const k = li(c.a_velho - 0.35 + i * 0.25); return <g key={x} opacity={1 - 0.45 * k} transform={`translate(0 ${26 * k})`}><rect x={x - 125} y={640} width={250} height={380} rx={26} {...L} stroke={k > 0.5 ? VIVA : NOIR.branco} strokeWidth={13} fill={FUNDO} /><Pdi x={x} y={950} s={1.0} cor={k > 0.5 ? VIVA : NOIR.branco} />{k > 0.05 ? <path d={`M${x - 90} 690 L${x + 90} 970`} {...L} stroke={VIVA} strokeWidth={18} opacity={k} /> : null}</g>; })}<rect x={705} y={640} width={250} height={380} rx={26} {...L} stroke={A.hex} strokeWidth={14} fill={FUNDO} /><Csq x={844} y={905} s={0.68} cor={A.hex} /><Tx x={830} y={1110} s={58} cor={A.hex}>esta fica</Tx></g> : null}
          {/* 8 · a data */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.55} cor={A.hex} /><rect x={230} y={590} width={620} height={500} rx={32} {...L} stroke={ac(c.a_data)} strokeWidth={15} fill={FUNDO} /><path d="M230 710 H850 M370 550 V630 M710 550 V630" {...L} stroke={ac(c.a_data)} strokeWidth={15} /><Tx x={540} y={870} s={130} cor={ac(c.a_data)}>13/03</Tx><Tx x={540} y={1000} s={58}>mudou para casa</Tx></g> : null}
          {/* 9 · o cliente que não existe mais */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={860} r={480} p={0.55} cor={VIVA} /><rect x={190} y={570} width={330} height={560} rx={44} {...L} strokeWidth={15} fill={FUNDO} /><Pdi x={355} y={930} s={1.15} cor={VIVA} /><Tx x={355} y={1040} s={56} cor={VIVA}>novo apto!</Tx><path d="M560 850 H660 M632 820 L662 850 L632 880" {...L} stroke={VIVA} strokeWidth={14} /><Tx x={800} y={660} s={96} cor={VIVA} o={li(c.a_existe)}>?</Tx></g> : null}
          {/* 10 · chegou pela rota nova */}
          {s10 > 0.01 ? <g opacity={s10} transform="translate(0 40)"><Halo x={540} y={860} r={480} p={0.65} cor={A.hex} /><Mpg cy={770 - 130 * Math.min(1, segue * 2.6)} cx={300 * Math.max(0, (segue - 0.385) / 0.615)} velha={0.4 * (1 - li(c.d_mapa - 0.4))} nova={1} erro={1} /></g> : null}
        </svg>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s4 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={250} y={1200} s={0.98} pose="pe" tom="luz" /><Figura t={t} x={830} y={1200} s={0.98} pose={t > c.v_disse - 0.4 ? "bracosAbertos" : "pe"} tom={t > c.v_disse - 0.4 ? "cinza" : "verde"} /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s5 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={210} y={1190} s={1.0} pose="pe" tom="verde" /></svg></div>
        <div style={{ position: "absolute", left: 0, top: 0, opacity: s9 }}><svg width={1080} height={1920} style={{ overflow: "visible" }}><Figura t={t} x={800} y={1170} s={1.25} pose="pe" tom={t > c.a_existe - 0.4 ? "fantasma" : "cinza"} /></svg></div>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={cal - 0.2} linhas={[{ texto: "ERROU A ENTRADA", size: 80 }, { texto: "SEM BRONCA", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cal + 0.25} ate={pon - 0.2} linhas={[{ texto: "ELE NÃO COBRA", size: 88 }, { texto: "SÓ RECALCULA", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pon + 0.25} ate={vir - 0.2} linhas={[{ texto: "PARTE DE ONDE", size: 88 }, { texto: "VOCÊ ESTÁ", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={per - 0.2} linhas={[{ texto: "O CLIENTE TAMBÉM", size: 76 }, { texto: "MUDA A ROTA", cor: "verde", size: 92 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={per + 0.25} ate={nov - 0.2} linhas={[{ texto: "NÃO DISCUTA", size: 96 }, { texto: "PERGUNTE", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={nov + 0.25} ate={vel - 0.2} linhas={[{ texto: "REPITA COM ELE", size: 84 }, { texto: "A ROTA NOVA", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vel + 0.25} ate={dat - 0.2} linhas={[{ texto: "TIRE DA LISTA", size: 88 }, { texto: "O QUE É VELHO", cor: "verde", size: 84 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={dat + 0.25} ate={exi - 0.2} linhas={[{ texto: "ANOTE", size: 104 }, { texto: "A DATA", cor: "verde", size: 110 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={exi + 0.25} ate={fim - 0.2} linhas={[{ texto: "UM MÊS DEPOIS", size: 86 }, { texto: "PARA QUEM?", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "ERRAR É NORMAL", size: 82 }, { texto: "SIGA A ROTA", cor: "verde", size: 96 }]} top={250} respiro={20} />
    </div>
  );
};
