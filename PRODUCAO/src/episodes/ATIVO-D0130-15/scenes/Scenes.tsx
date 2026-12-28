import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, IconeTraco, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0130-15 — "A fila que travou" (grade 30/01/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Três caixas e três filas; a escolhida trava → uma fila só para todos os caixas → as cinco filas do corretor → a lista única com nome, de onde
 * veio e a hora → o cliente que não sabe que está na fila errada. Ícones ilustrativos; fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;
const Ic: React.FC<{ n: React.ComponentProps<typeof IconeTraco>["nome"]; x: number; y: number; s: number; cor: string }> = ({ n, x, y, s, cor }) => <g transform={`translate(${x} ${y}) scale(${s / 40})`}><IconeTraco nome={n} cor={cor} w={3.4} /></g>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
/** Balcão do caixa (centro do tampo em 0). */
export const Caixa: React.FC<{ x: number; y: number; cor?: string; s?: number }> = ({ x, y, cor = NOIR.branco, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={8}><path d="M-46 0 H62 V-70 H-46 Z" fill={FUNDO} /><rect x={-10} y={-124} width={58} height={40} rx={8} fill={FUNDO} /><path d="M19 -84 V-70" /></g>;
const Y3 = [740, 930, 1120];
/** Fila de bonecos que termina em `x`; `av` 0–1 é o avanço de um lugar. */
const Fila: React.FC<{ t: number; x: number; y: number; n: number; av: number; d?: number; s?: number; tom?: "luz" | "cinza" | "apagado"; ult?: boolean }> = ({ t, x, y, n, av, d = 118, s = 0.56, tom = "luz", ult = false }) => <g>{Array.from({ length: n }, (_, i) => <Figura key={i} t={t + i * 0.3} x={x - i * d + av * d} y={y} s={s} pose={av > 0.02 && av < 0.98 ? "andando" : "pe"} fase={t * 1.4 + i * 0.3} tom={ult && i === n - 1 ? "verde" : tom} p={i === 0 && av > 0.7 ? 1 - (av - 0.7) / 0.3 : 1} />)}</g>;
/** Passo de fila: anda no começo de cada ciclo. */
const passo = (t: number, per: number, off = 0) => Math.min(1, (((t + off) % per + per) % per) / (per * 0.55));

export const Filas: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.35) * (1 - prog(t, b, 0.3));
  const tres = 1 - prog(t, c.p_so - 1.6, 0.35), uma = w(c.p_so - 1.25, c.v_clientes - 0.55), cin = w(c.v_clientes - 0.7, c.a_lista - 2.1), lis = w(c.a_lista - 1.75, c.d_errada - 1.25), fim = prog(t, c.d_errada - 1.1, 0.3);
  const tr = prog(t, c.h_trava - 0.2, 0.25), dem = prog(t, c.t_demorada - 0.3, 0.3), pr = prog(t, c.t_preso - 0.25, 0.25), seg = prog(t, c.p_demora - 0.25, 0.25), solta = prog(t, c.p_demora + 1.1, 0.3);
  const cic = Math.floor(t / 1.1), ld = passo(t, 1.1), al = cic % 2 ? 2 : 1;
  const IC: ["chat" | "aviao" | "casa" | "telefone" | "documento", number][] = [["chat", c.v_clientes - 0.4], ["aviao", c.v_clientes + 2.0], ["casa", c.v_clientes + 3.0], ["telefone", c.v_perdida - 0.5], ["documento", c.v_perdida + 0.75]];
  const olha = prog(t, c.v_olha - 0.5, 0.35);
  const topo = prog(t, c.a_topo - 0.7, 0.6, ease.inOut), bx = prog(t, c.a_baixo - 0.9, 1.5, ease.linear);
  const LN: [string, "chat" | "telefone" | "casa" | "documento", string, number, number][] = [["Rui", "telefone", "11h05", 1, 2], ["Lia", "casa", "10h40", 2, 1], ["Ana", "chat", "9h10", 3, 0]];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.05, y: 0 },
        { t: c.h_filas, s: 1.0, e: ease.inOut },
        { t: c.h_trava, s: 1.03, e: ease.inOut },
        { t: c.t_demorada, s: 1.0, e: ease.inOut },
        { t: c.t_anda, s: 1.02, e: ease.inOut },
        { t: c.p_so, s: 1.0, e: ease.inOut },
        { t: c.p_chamando, s: 1.02, e: ease.inOut },
        { t: c.v_clientes, s: 1.0, e: ease.inOut },
        { t: c.v_cinco, s: 1.03, e: ease.inOut },
        { t: c.v_olha, s: 1.0, e: ease.inOut },
        { t: c.a_colunas, s: 1.02, e: ease.inOut },
        { t: c.a_topo, s: 1.0, e: ease.inOut },
        { t: c.a_baixo, s: 1.02, e: ease.inOut },
        { t: c.d_errada, s: 1.0, e: ease.inOut },
        { t: c.d_cliente, s: 1.03, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · três caixas, três filas */}
          {tres > 0.01 ? <g opacity={tres}><Halo x={700} y={860} r={460} p={0.5} cor={tr > 0.5 ? undefined : A.hex} />{Y3.map((y, i) => { const m = i === 1; return <g key={y} opacity={dem * (1 - prog(t, c.t_anda - 0.3, 0.3)) > 0.5 && !m ? 0.35 : 1}><path d={`M70 ${y + 8} H1000`} stroke={m && tr > 0.5 ? NOIR.vermelho : NOIR.cinza} strokeWidth={6} opacity={0.6} /><Caixa x={900} y={y + 4} cor={m && tr > 0.5 ? NOIR.vermelho : NOIR.branco} />
              {m ? <><Fila t={t} x={720} y={y} n={4} av={0} s={0.6} ult />{dem > 0.01 ? <g opacity={dem}><Ic n="relogio" x={812} y={y - 128} s={70} cor={NOIR.vermelho} /></g> : null}{pr > 0.01 ? <rect x={300} y={y - 176} width={400} height={194} rx={26} fill="none" stroke={NOIR.vermelho} strokeWidth={8} strokeDasharray="22 16" opacity={pr} /> : null}</> : <Fila t={t} x={720} y={y} n={i ? 5 : 6} av={passo(t, 1.25, i * 0.6)} s={0.6} />}</g>; })}</g> : null}
          {/* 2 · uma fila só */}
          {uma > 0.01 ? <g opacity={uma}><Halo x={420} y={900} r={460} p={0.6} cor={A.hex} />{Y3.map((y, i) => <g key={y}><path d={`M560 938 Q660 938 700 ${y + 8} H990`} stroke={i === 0 && seg > 0.5 ? NOIR.vermelho : A.hex} strokeWidth={6} fill="none" opacity={0.55} /><Caixa x={900} y={y + 4} cor={i === 0 && seg > 0.5 ? NOIR.vermelho : A.hex} /></g>)}
            <path d="M40 938 H560" stroke={A.hex} strokeWidth={6} opacity={0.55} /><Fila t={t} x={420} y={930} n={4} av={passo(t, 1.1)} s={0.6} />
            <Figura t={t} x={790} y={740} s={0.6} pose="pe" tom={seg > 0.5 ? "cinza" : "luz"} />{seg > 0.01 ? <g opacity={seg}><Ic n="relogio" x={690} y={640} s={66} cor={NOIR.vermelho} /></g> : null}
            <Figura t={t} x={545 + 245 * ld} y={930 + (Y3[al] - 930) * ld} s={0.6} pose={ld < 0.98 ? "andando" : "pe"} fase={t * 1.4} tom="verde" />{solta > 0.01 ? <Tx x={250} y={1130} s={56} cor={A.hex} o={solta}>a fila anda</Tx> : null}</g> : null}
          {/* 3 · as cinco filas do corretor */}
          {cin > 0.01 ? <g opacity={cin}><Halo x={540} y={860} r={500} p={0.5} cor={olha > 0.5 ? undefined : A.hex} />{IC.map(([n, q], i) => { const k = prog(t, q - 0.25, 0.3, ease.out), x = 150 + i * 195, ap = i ? olha : 0; return k < 0.01 ? null : <g key={n} opacity={k * (1 - 0.62 * ap)}><g transform={`translate(${x} ${640 + 40 * (1 - k)})`}><rect x={-78} y={-78} width={156} height={156} rx={34} fill={FUNDO} stroke={ap > 0.5 ? NOIR.cinza : A.hex} strokeWidth={8} /><Ic n={n} x={0} y={0} s={92} cor={ap > 0.5 ? NOIR.cinza : NOIR.branco} /></g>{[0, 1, 2].map((j) => <Figura key={j} t={t + j} x={x} y={890 + j * 135} s={0.44} pose="pe" tom={ap > 0.5 ? "cinza" : "luz"} p={prog(t, q + 0.1 + j * 0.12, 0.3)} />)}{ap > 0.3 ? <Tx x={x} y={760} s={64} cor={NOIR.vermelho} o={ap}>?</Tx> : null}</g>; })}</g> : null}
          {/* 4 · a lista única */}
          {lis > 0.01 ? <g opacity={lis}><Halo x={520} y={860} r={500} p={0.55} cor={A.hex} /><rect x={90} y={560} width={860} height={590} rx={30} {...L} fill={FUNDO} /><path d="M90 670 H950" {...L} strokeWidth={7} /><path d="M370 560 V1150 M690 560 V1150" stroke={NOIR.cinza} strokeWidth={5} opacity={prog(t, c.a_colunas - 0.3, 0.3)} />
            <Tx x={230} y={634} s={50} cor={A.hex} o={prog(t, c.a_nome - 0.25, 0.25)}>nome</Tx><Tx x={530} y={634} s={50} cor={A.hex} o={prog(t, c.a_veio - 0.4, 0.25)}>de onde veio</Tx><Tx x={820} y={634} s={50} cor={A.hex} o={prog(t, c.a_hora - 0.25, 0.25)}>hora</Tx>
            {LN.map(([n, ic, h, de, pa]) => { const y = 750 + 160 * ((de - 1) + (pa - (de - 1)) * topo), v = topo > 0.5 && pa === 0, ok = bx > pa / 3 + 0.08; return <g key={n} transform={`translate(0 ${y})`}>{v ? <rect x={104} y={-68} width={832} height={136} rx={20} fill={DS.cor.acento.deep} stroke={A.hex} strokeWidth={7} opacity={prog(t, c.a_topo - 0.2, 0.25)} /> : null}<Tx x={230} y={22} s={66} cor={ok ? A.hex : NOIR.branco} o={prog(t, c.a_lista - 0.9 + de * 0.25, 0.3)}>{n}</Tx><g opacity={prog(t, c.a_veio - 0.3, 0.3)}><Ic n={ic} x={530} y={0} s={80} cor={ok ? A.hex : NOIR.branco} /></g><Tx x={820} y={22} s={62} cor={ok ? A.hex : NOIR.branco} o={prog(t, c.a_hora - 0.2, 0.3)}>{h}</Tx></g>; })}</g> : null}
          {/* 5 · a fila errada */}
          {fim > 0.01 ? <g opacity={fim}><Halo x={420} y={900} r={440} p={0.5} /><path d="M70 1138 H1000" stroke={NOIR.cinza} strokeWidth={7} opacity={0.6} /><g transform="translate(860 1132) scale(1.7)"><Caixa x={0} y={0} cor={NOIR.cinza} /></g><Tx x={870} y={860} s={56} cor={NOIR.cinza}>ninguém</Tx><Figura t={t} x={400} y={1130} s={1.5} pose={t > c.d_cliente - 0.3 ? "celular" : "pe"} tom="verde" /><g opacity={prog(t, c.d_cliente - 0.2, 0.3)}><Ic n="relogio" x={640} y={800} s={130} cor={NOIR.vermelho} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.h_trava - 0.7} linhas={[{ texto: "VOCÊ ESCOLHE", size: 88 }, { texto: "A MENOR FILA", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.h_trava - 0.4} ate={c.p_so - 1.6} linhas={[{ texto: "E ELA", size: 92 }, { texto: "TRAVA", cor: "verde", size: 120 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_so - 1.1} ate={c.v_clientes - 0.75} linhas={[{ texto: "UMA FILA SÓ", size: 92 }, { texto: "PARA TODOS", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_clientes - 0.55} ate={c.v_olha - 0.8} linhas={[{ texto: "OS SEUS CLIENTES", size: 76 }, { texto: "EM CINCO FILAS", cor: "verde", size: 88 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_olha - 0.5} ate={c.a_lista - 2.1} linhas={[{ texto: "E VOCÊ SÓ OLHA", size: 80 }, { texto: "PARA UMA", cor: "verde", size: 112 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_lista - 1.6} ate={c.d_errada - 1.25} linhas={[{ texto: "JUNTE TUDO", size: 92 }, { texto: "NUMA LISTA", cor: "verde", size: 108 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_errada - 1.05} ate={c.cta_quer - 0.2} linhas={[{ texto: "NA FILA ERRADA,", size: 80 }, { texto: "E ELE NEM SABE", cor: "verde", size: 88 }]} top={270} respiro={20} />
    </div>
  );
};
