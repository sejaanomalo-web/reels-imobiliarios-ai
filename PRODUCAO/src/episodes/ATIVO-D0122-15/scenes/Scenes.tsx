import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, IconeTraco, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0122-15 — "Antes de acender o fogo" (grade 22/01/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * O prato em minutos e o relógio que volta → tudo no lugar → cebola, molho e faca, o pedido e a chama → o cliente diz eu quero e a gaveta
 * está vazia → quatro potes por imóvel → a mesa posta. Fontes: Guia Michelin, Escoffier School e Merriam-Webster.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const Ic: React.FC<{ n: React.ComponentProps<typeof IconeTraco>["nome"]; x: number; y: number; s: number; cor: string }> = ({ n, x, y, s, cor }) => <g transform={`translate(${x} ${y}) scale(${s / 40})`}><IconeTraco nome={n} cor={cor} w={3.4} /></g>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
/** Chama em linha, com leve oscilação. */
export const Chama: React.FC<{ x: number; y: number; s: number; t: number; cor?: string; o?: number }> = ({ x, y, s, t, cor = A.hex, o = 1 }) => o < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.05 * Math.sin(t * 9))} ${s * (1 + 0.1 * Math.sin(t * 11))})`} opacity={o}><path d="M0 0 C-60 0 -70 -60 -30 -100 C-26 -76 -10 -74 -8 -92 C-6 -120 -10 -140 6 -170 C20 -130 66 -96 60 -50 C56 -14 34 0 0 0 Z" fill={cor} opacity={0.3} /><path d="M0 0 C-60 0 -70 -60 -30 -100 C-26 -76 -10 -74 -8 -92 C-6 -120 -10 -140 6 -170 C20 -130 66 -96 60 -50 C56 -14 34 0 0 0 Z" fill="none" stroke={cor} strokeWidth={9} strokeLinejoin="round" /></g>;
/** Prato com comida e vapor (origem no centro da base). */
export const Prato: React.FC<{ x: number; y: number; s: number; t: number; vapor?: number; cor?: string; o?: number }> = ({ x, y, s, t, vapor = 1, cor = NOIR.branco, o = 1 }) => o < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} {...L} stroke={cor}><path d="M-190 -30 H190 Q170 0 110 0 H-110 Q-170 0 -190 -30 Z" fill={FUNDO} /><path d="M-110 -34 Q-90 -110 0 -110 Q90 -110 110 -34" fill={FUNDO} />{vapor > 0.02 ? [-60, 0, 60].map((v, i) => <path key={v} d={`M${v} -140 q${18 * Math.sin(t * 3 + i)} -26 0 -52 q${-18 * Math.sin(t * 3 + i)} -26 0 -52`} opacity={vapor * (0.55 + 0.35 * Math.sin(t * 4 + i))} />) : null}</g>;
/** Pote de vidro com tampa (origem no centro da base). */
export const Pote: React.FC<{ x: number; y: number; s: number; cor?: string; cheio?: number; o?: number; children?: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, cheio = 1, o = 1, children }) => o < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-62 0 Q-74 0 -74 -14 V-104 Q-74 -122 -56 -124 H56 Q74 -122 74 -104 V-14 Q74 0 62 0 Z" fill={FUNDO} stroke={cor} strokeWidth={10} strokeLinejoin="round" /><rect x={-60} y={-152} width={120} height={28} rx={8} fill={FUNDO} stroke={cor} strokeWidth={9} />{cheio > 0.02 ? <rect x={-64} y={-10 - 80 * cheio} width={128} height={80 * cheio} rx={8} fill={cor} opacity={0.3} /> : null}{children}</g>;
const Chef: React.FC<{ x: number; s: number }> = ({ x, s }) => <g transform={`translate(${x} ${CHAO - 45 - 262 * s}) scale(${s})`} stroke={NOIR.branco} strokeWidth={8} fill={FUNDO} strokeLinejoin="round"><path d="M-30 0 V-34 C-62 -38 -56 -84 -22 -78 C-14 -104 14 -104 22 -78 C56 -84 62 -38 30 -34 V0 Z" /></g>;
const Bancada: React.FC<{ y: number }> = ({ y }) => <g><rect x={70} y={y} width={940} height={CHAO - y} rx={10} fill={FUNDO} stroke={NOIR.branco} strokeWidth={10} /><path d={`M100 ${y + 44} H980`} stroke={NOIR.branco} strokeWidth={5} opacity={0.4} /></g>;
const Relogio: React.FC<{ x: number; y: number; r: number; h: number; o: number }> = ({ x, y, r, h, o }) => o < 0.01 ? null : <g transform={`translate(${x} ${y})`} opacity={o} stroke={A.hex} fill="none" strokeLinecap="round"><circle r={r} fill={FUNDO} strokeWidth={12} />{Array.from({ length: 12 }, (_, i) => <path key={i} d={`M0 ${-r + 18} V${-r + 34}`} strokeWidth={7} transform={`rotate(${i * 30})`} />)}<path d={`M0 0 V${-r * 0.5}`} strokeWidth={13} transform={`rotate(${h * 30})`} /><path d={`M0 0 V${-r * 0.72}`} strokeWidth={9} transform={`rotate(${h * 360})`} /></g>;

export const Cozinha: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const BY = 1010;
  const hook = 1 - prog(t, c.t_frances - 1.05, 0.35), volta = prog(t, c.h_horas - 0.5, 0.35);
  const coz = prog(t, c.t_frances - 0.85, 0.35) * (1 - prog(t, c.v_quero - 1.5, 0.3));
  const vir = prog(t, c.v_quero - 1.25, 0.35) * (1 - prog(t, c.a_quatro - 0.75, 0.3));
  const met = prog(t, c.a_quatro - 0.5, 0.35) * (1 - prog(t, c.d_esfria - 0.7, 0.3)), fim = prog(t, c.d_esfria - 0.45, 0.35);
  const fogo = prog(t, c.p_fogo - 0.2, 0.3), ped = prog(t, c.p_pedido - 0.3, 0.35, ease.out), gav = prog(t, c.v_cebola - 0.45, 0.35, ease.out);
  const IT: [number, string, number][] = [[180, "cebola", c.p_cebola], [350, "molho", c.p_molho]];
  const Q: [number, number, string, string, React.ComponentProps<typeof IconeTraco>["nome"], number][] = [[262, 790, "matrícula", "atualizada", "documento", c.a_matricula], [748, 790, "condomínio", "e IPTU", "dinheiro", c.a_condominio], [262, 1100, "o que o dono", "aceita", "pessoa", c.a_dono], [748, 1100, "lista para o", "comprador", "check", c.a_comprador]];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.04, y: 0 },
        { t: c.h_horas, s: 1.0, e: ease.inOut },
        { t: c.t_frances, s: 1.0, e: ease.inOut },
        { t: c.p_cebola, s: 1.04, e: ease.inOut },
        { t: c.p_faca, s: 1.0, e: ease.inOut },
        { t: c.p_fogo, s: 1.05, e: ease.inOut },
        { t: c.v_quero, s: 1.0, e: ease.inOut },
        { t: c.v_cebola, s: 1.05, e: ease.inOut },
        { t: c.a_quatro, s: 1.0, e: ease.inOut },
        { t: c.a_condominio, s: 1.03, e: ease.inOut },
        { t: c.a_comprador, s: 1.0, e: ease.inOut },
        { t: c.d_mesa, s: 1.04, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o prato em minutos, o trabalho em horas */}
          {hook > 0.01 ? <g opacity={hook}><Halo x={540} y={900} r={440} p={0.55} cor={volta > 0.5 ? A.hex : undefined} />
            <Relogio x={540} y={665} r={130} h={6 - 5 * prog(t, c.h_horas - 0.3, 2.2, ease.inOut)} o={volta} />
            <path d={`M240 ${CHAO - 120} H840 M300 ${CHAO - 120} V${CHAO} M780 ${CHAO - 120} V${CHAO}`} {...L} /><Prato x={540} y={CHAO - 128 - 40 * (1 - prog(t, -0.2, 0.4, ease.out))} s={0.95} t={t} />
            <Figura t={t} x={190} y={CHAO} s={1.0} pose="pe" /></g> : null}
          {/* 2 e 3 · a bancada */}
          {coz > 0.01 ? <g opacity={coz}><Halo x={540} y={860} r={440} p={0.55} cor={fogo > 0.5 ? A.hex : undefined} />
            <Figura t={t} x={540} y={CHAO - 45} s={1.3} pose={fogo > 0.5 ? "bracosAbertos" : "pe"} /><Chef x={540} s={1.3} /><Bancada y={BY} />
            {IT.map(([x, k, at]) => { const p = prog(t, at - 0.25, 0.3, ease.out); return <g key={k}><Pote x={x} y={BY - 8} s={0.92} cor={p > 0.5 ? A.hex : NOIR.branco} cheio={p} o={0.35 + 0.65 * p} /><Tx x={x} y={BY - 176} s={46} o={p}>{k}</Tx></g>; })}
            {(() => { const p = prog(t, c.p_faca - 0.25, 0.3, ease.out); return <g opacity={0.35 + 0.65 * p} stroke={p > 0.5 ? A.hex : NOIR.branco} strokeWidth={10} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={`M660 ${BY - 24} H770 V${BY - 62} Q700 ${BY - 66} 660 ${BY - 24} Z M770 ${BY - 44} H830`} /></g>; })()}
            <Tx x={745} y={BY - 92} s={46} o={prog(t, c.p_faca - 0.2, 0.3) * (1 - fogo)}>faca</Tx>
            <Chama x={925} y={BY - 6} s={0.42} t={t} o={fogo} /><g {...L} stroke={fogo > 0.5 ? A.hex : NOIR.branco}><path d={`M865 ${BY - 170} H985 V${BY - 106} Q985 ${BY - 84} 963 ${BY - 84} H887 Q865 ${BY - 84} 865 ${BY - 106} Z`} fill={FUNDO} /></g>
            {ped > 0.01 ? <g transform={`translate(925 ${520 + 100 * ped})`} opacity={ped * (1 - 0.4 * fogo)}><rect x={-88} y={0} width={176} height={176} rx={12} fill={FUNDO} stroke={NOIR.branco} strokeWidth={9} /><Tx x={0} y={66} s={42}>pedido</Tx><path d="M-54 104 H54 M-54 138 H20" stroke={NOIR.branco} strokeWidth={7} opacity={0.6} strokeLinecap="round" /></g> : null}
            <Tx x={420} y={630} s={84} cor={A.hex} o={prog(t, c.t_frances - 0.2, 0.4) * (1 - prog(t, c.p_cebola - 0.5, 0.3))}>mise en place</Tx>
          </g> : null}
          {/* 4 · eu quero */}
          {vir > 0.01 ? <g opacity={vir}><Halo x={540} y={880} r={440} p={0.55} />
            <Figura t={t} x={230} y={CHAO} s={1.15} pose="comemorando" tom="verde" /><g opacity={prog(t, c.v_quero - 0.3, 0.3)}><path d="M80 610 H440 Q470 610 470 640 V740 Q470 770 440 770 H300 L250 820 V770 H80 Q50 770 50 740 V640 Q50 610 80 610 Z" transform="translate(20 0)" fill={FUNDO} stroke={A.hex} strokeWidth={10} strokeLinejoin="round" /><Tx x={280} y={712} s={66} cor={A.hex}>EU QUERO</Tx></g>
            <Figura t={t} x={600} y={CHAO} s={1.1} pose={gav > 0.5 ? "cabisbaixo" : "pe"} />
            <rect x={730} y={840} width={260} height={CHAO - 840} rx={12} fill={FUNDO} stroke={NOIR.branco} strokeWidth={10} />{[0, 1, 2].map((i) => <g key={i} transform={`translate(${i === 1 ? -46 * gav : 0} ${860 + i * 108})`}><rect x={752} y={0} width={216} height={88} rx={8} fill={FUNDO} stroke={i === 1 && gav > 0.5 ? NOIR.vermelho : NOIR.branco} strokeWidth={8} /><path d="M838 44 H882" stroke={NOIR.branco} strokeWidth={9} strokeLinecap="round" /></g>)}
            <Tx x={850} y={790} s={56} cor={NOIR.vermelho} o={gav}>cadê?</Tx></g> : null}
          {/* 5 · quatro potes por imóvel */}
          {met > 0.01 ? <g opacity={met}><Halo x={540} y={880} r={460} p={0.55} cor={A.hex} />
            <path d={`M90 804 H990 M90 1114 H990`} stroke={NOIR.branco} strokeWidth={8} opacity={0.5} strokeLinecap="round" />
            {Q.map(([x, y, a, k, n, at]) => { const p = prog(t, at - 0.35, 0.35, ease.out); return <g key={a}><Pote x={x - 120} y={y} s={1.1} cor={p > 0.4 ? A.hex : NOIR.branco} cheio={p} o={0.35 + 0.65 * p}><g opacity={p}><Ic n={n} x={0} y={-60} s={80} cor={NOIR.branco} /></g></Pote><Tx x={x - 26} y={y - 82} s={a.length > 9 ? 37 : 42} anchor="start" o={p}>{a}</Tx><Tx x={x - 26} y={y - 30} s={42} anchor="start" cor={A.hex} o={p}>{k}</Tx></g>; })}</g> : null}
          {/* 6 · a mesa posta */}
          {fim > 0.01 ? <g opacity={fim}><Halo x={540} y={900} r={440} p={0.6} cor={A.hex} />
            <path d={`M230 ${CHAO - 150} H850 M290 ${CHAO - 150} V${CHAO} M790 ${CHAO - 150} V${CHAO}`} {...L} stroke={A.hex} /><Prato x={540} y={CHAO - 158} s={0.95} t={t} vapor={prog(t, c.d_mesa - 0.5, 0.4)} cor={A.hex} />
            <Tx x={540} y={760} s={150} cor={A.hex} o={1 - 0.55 * prog(t, c.d_esfria - 0.1, 0.6) + 0.55 * prog(t, c.d_mesa - 0.3, 0.4)}>SIM</Tx>
            <Figura t={t} x={170} y={CHAO} s={1.05} pose="pe" tom="verde" /><Figura t={t} x={890} y={CHAO} s={1.05} pose="pe" /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.h_horas - 0.75} linhas={[{ texto: "PRONTO EM", size: 88 }, { texto: "MINUTOS", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.h_horas - 0.35} ate={c.t_frances - 0.95} linhas={[{ texto: "TRABALHO", size: 88 }, { texto: "DE HORAS", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_frances - 0.55} ate={c.p_pedido - 0.8} linhas={[{ texto: "CADA COISA", size: 86 }, { texto: "NO LUGAR", cor: "verde", size: 94 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_pedido - 0.4} ate={c.v_quero - 1.4} linhas={[{ texto: "SÓ FALTA", size: 86 }, { texto: "ACENDER", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_quero - 1.0} ate={c.a_quatro - 0.65} linhas={[{ texto: "E QUANDO", size: 86 }, { texto: "ELE QUISER?", cor: "verde", size: 90 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_quatro - 0.3} ate={c.d_esfria - 0.6} linhas={[{ texto: "4 POTES POR", size: 84 }, { texto: "IMÓVEL", cor: "verde", size: 98 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_esfria - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "A MESA", size: 90 }, { texto: "JÁ POSTA", cor: "verde", size: 96 }]} top={270} respiro={20} />
    </div>
  );
};
