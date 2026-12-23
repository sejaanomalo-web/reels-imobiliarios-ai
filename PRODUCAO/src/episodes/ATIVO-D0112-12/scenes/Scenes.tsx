import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, IconeTraco, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0112-12 — "E se a porta fizesse três perguntas?" (grade 12/01/2027 · 12h · E SE…? · Pictograma cinematográfico).
 * A chave gira e a porta não abre → três perguntas → corretor do lado de fora, cliente repetindo tudo → a chave × a lembrança →
 * um minuto no carro com a ficha → as três luzes acendem e a porta abre. Hipótese criativa.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
type Nome = React.ComponentProps<typeof IconeTraco>["nome"];
const FUNDO = "rgba(9,9,9,0.97)";
const Ico: React.FC<{ nome: Nome; x: number; y: number; s?: number; cor?: string; p?: number }> = ({ nome, x, y, s = 1, cor, p = 1 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${2.6 * s})`} opacity={p}><IconeTraco nome={nome} cor={cor} w={3.4} /></g>;
/** Porta com três luzes no alto; `abre` 0–1. */
export const Porta: React.FC<{ x: number; luzes: number[]; abre?: number; tremor?: number; s?: number; o?: number }> = ({ x, luzes, abre = 0, tremor = 0, s = 1, o = 1 }) => o < 0.01 ? null : <g transform={`translate(${x} ${CHAO}) scale(${s})`} opacity={o} stroke={NOIR.branco} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round">
  {abre > 0.01 ? <rect x={-124} y={-440} width={248} height={440} fill={A.hex} opacity={0.75 * abre} stroke="none" style={{ filter: `drop-shadow(0 0 60px ${A.hex})` }} /> : null}
  <path d="M-134 0 V-450 H134 V0" fill="none" /><g transform={`translate(${tremor} 0)`}><path d={`M-120 0 V-436 L${120 - 170 * abre} ${-436 - 26 * abre} V${22 * abre} Z`} fill={FUNDO} strokeWidth={9} /><circle cx={84 - 160 * abre} cy={-212} r={13} fill={NOIR.branco} stroke="none" /></g>
  {luzes.map((l, i) => <circle key={i} cx={-86 + i * 86} cy={-512} r={27} fill={l > 0.5 ? A.hex : FUNDO} stroke={l > 0.5 ? A.hex : NOIR.cinza} strokeWidth={8} style={{ filter: l > 0.5 ? `drop-shadow(0 0 18px ${A.hex})` : undefined }} />)}</g>;
const Chave: React.FC<{ x: number; y: number; s: number; cor?: string; rot?: number; o?: number }> = ({ x, y, s, cor = NOIR.branco, rot = 0, o = 1 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill="none" stroke={cor} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={o}><circle cx={-60} r={38} /><path d="M-22 0 H96 M60 0 V32 M92 0 V38" /></g>;
/** Carro de frente para o lado, com alguém dentro. */
const Carro: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill={FUNDO} stroke={NOIR.branco} strokeWidth={10} strokeLinejoin="round"><path d="M-190 -34 V-90 Q-186 -110 -160 -114 L-104 -122 L-60 -178 Q-50 -190 -30 -190 H66 Q84 -190 94 -176 L130 -118 L176 -106 Q192 -100 192 -82 V-34 Z" /><path d="M-56 -122 L-24 -164 H98 L112 -122 Z" fill="none" strokeWidth={8} /><circle cx={34} cy={-146} r={15} fill={A.hex} stroke="none" /><path d="M8 -122 Q34 -142 60 -122 Z" fill={A.hex} stroke="none" /><circle cx={-108} cy={-34} r={36} /><circle cx={112} cy={-34} r={36} /></g>;

export const PortaQuePergunta: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const e1 = 1 - prog(t, c.t_primeira - 0.7, 0.3);
  const e2 = prog(t, c.t_primeira - 0.5, 0.3) * (1 - prog(t, c.p_fora - 1.45, 0.3));
  const e3 = prog(t, c.p_fora - 1.2, 0.35) * (1 - prog(t, c.v_chave - 0.75, 0.3));
  const e4 = prog(t, c.v_chave - 0.5, 0.3) * (1 - prog(t, c.a_visita - 1.1, 0.3));
  const e5 = prog(t, c.a_visita - 0.85, 0.35) * (1 - prog(t, c.d_lembra - 0.6, 0.25));
  const e6 = prog(t, c.d_lembra - 0.4, 0.3);
  const tr = t > c.h_abrisse - 0.4 && t < c.h_abrisse + 0.5 ? 7 * Math.sin(t * 52) : 0;
  const abre = prog(t, c.d_lembra + 0.1, 0.9, ease.inOut), anda = prog(t, c.d_frente - 0.9, 1.4, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.02, y: 0 },
        { t: c.h_abrisse, s: 1.04, y: 0, e: ease.inOut },
        { t: c.h_perguntas, s: 1.0, e: ease.inOut },
        { t: c.t_segunda, s: 1.02, e: ease.inOut },
        { t: c.t_terceira + 0.6, s: 1.0, e: ease.inOut },
        { t: c.p_chave, s: 1.03, e: ease.inOut },
        { t: c.p_novo, s: 1.0, e: ease.inOut },
        { t: c.v_lembrar, s: 1.04, e: ease.inOut },
        { t: c.a_visita, s: 1.0, e: ease.inOut },
        { t: c.a_ficha, s: 1.03, e: ease.inOut },
        { t: c.a_pergunta, s: 1.0, e: ease.inOut },
        { t: c.d_frente, s: 1.04, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a chave gira, a porta não abre */}
          {e1 > 0.01 ? <g opacity={e1}><Halo x={600} y={860} r={380} p={0.55} /><Porta x={620} luzes={[0, 0, 0]} tremor={tr} s={1} />{[0, 1, 2].map((i) => { const p = prog(t, c.h_perguntas - 0.5 + i * 0.16, 0.2); return <text key={i} x={534 + i * 86} y={695} textAnchor="middle" fill={NOIR.branco} fontFamily="Manrope" fontWeight={800} fontSize={40} opacity={p}>?</text>; })}<Figura t={t} x={320} y={CHAO} s={1.0} pose="apontando" tom="verde" /><Chave x={448} y={962} s={0.42} cor={A.hex} rot={12 * Math.sin(tr)} /></g> : null}
          {/* 2 · as três perguntas */}
          {e2 > 0.01 ? <g opacity={e2}><Halo x={540} y={820} r={400} p={0.5} />{([["familia", c.t_primeira], ["pin", c.t_segunda], ["casa", c.t_terceira]] as [Nome, number][]).map(([n, at], i) => { const p = prog(t, at - 0.2, 0.25); const x = 230 + i * 310; return <g key={n} opacity={0.18 + 0.82 * p}><circle cx={x} cy={690} r={128} fill={FUNDO} stroke={p > 0.5 ? A.hex : NOIR.cinza} strokeWidth={9} style={{ filter: p > 0.5 ? `drop-shadow(0 0 18px ${A.hex})` : undefined }} /><Ico nome={n} x={x} y={690} s={1.35} cor={p > 0.5 ? NOIR.branco : NOIR.cinza} />{i === 2 ? <path d="M786 754 L914 626" stroke={NOIR.vermelho} strokeWidth={15} strokeLinecap="round" opacity={prog(t, c.t_terceira + 1.0, 0.25)} /> : null}</g>; })}<Figura t={t} x={540} y={CHAO} s={0.9} pose="pe" tom="verde" /></g> : null}
          {/* 3 · do lado de fora */}
          {e3 > 0.01 ? <g opacity={e3}><Halo x={440} y={860} r={380} p={0.4} /><Porta x={230} luzes={[0, 0, 0]} s={0.92} /><Figura t={t} x={500} y={CHAO} s={0.92} pose="cabisbaixo" tom="cinza" /><Chave x={600} y={985} s={0.4} cor={NOIR.cinza} o={prog(t, c.p_chave - 0.3, 0.3)} rot={20} />
            <Figura t={t} x={810} y={CHAO} s={0.92} pose={t > c.p_cliente - 0.2 ? "apontando" : "pe"} flip p={prog(t, c.p_cliente - 0.5, 0.35)} />{[0, 1, 2].map((i) => { const p = prog(t, c.p_cliente + 0.5 + i * 0.6, 0.25); return p < 0.01 ? null : <g key={i} opacity={p} transform={`translate(${770 - 20 * i} ${800 - i * 118})`}><rect x={-150} y={-44} width={300} height={88} rx={28} fill={FUNDO} stroke={NOIR.vermelho} strokeWidth={8} /><path d="M-104 0 H104" stroke={NOIR.vermelho} strokeWidth={12} strokeLinecap="round" strokeDasharray="34 24" /></g>; })}</g> : null}
          {/* 4 · chave × lembrança */}
          {e4 > 0.01 ? <g opacity={e4}><Halo x={540} y={820} r={420} p={0.55} cor={t > c.v_lembrar - 0.2 ? A.hex : "#FFFFFF"} /><g opacity={1 - 0.65 * prog(t, c.v_conversa - 0.5, 0.35)}><Chave x={270} y={730} s={1.35} /></g>
            <g opacity={prog(t, c.v_conversa - 0.5, 0.3)}><path d="M560 600 h330 q36 0 36 36 v170 q0 36 -36 36 h-196 l-66 66 v-66 h-68 q-36 0 -36 -36 v-170 q0 -36 36 -36 Z" fill={FUNDO} stroke={t > c.v_lembrar - 0.2 ? A.hex : NOIR.branco} strokeWidth={10} strokeLinejoin="round" />{[["familia", 632], ["pin", 726], ["casa", 820]].map(([n, x], i) => <Ico key={n as string} nome={n as Nome} x={x as number} y={722} s={0.72} cor={A.hex} p={prog(t, c.v_lembrar - 0.2 + i * 0.14, 0.2)} />)}</g>
            <Figura t={t} x={340} y={CHAO} s={0.8} pose="pe" tom="verde" /><Figura t={t} x={720} y={CHAO} s={0.8} pose="pe" /></g> : null}
          {/* 5 · um minuto no carro */}
          {e5 > 0.01 ? <g opacity={e5}><Halo x={540} y={820} r={400} p={0.55} cor={A.hex} /><Carro x={290} y={CHAO} s={1.12} />
            <g opacity={prog(t, c.a_minuto - 0.35, 0.3)}><circle cx={290} cy={700} r={112} fill={FUNDO} stroke={NOIR.branco} strokeWidth={10} /><path d={`M290 700 L${290 + 74 * Math.sin((t - c.a_minuto) * 2.2)} ${700 - 74 * Math.cos((t - c.a_minuto) * 2.2)}`} stroke={A.hex} strokeWidth={11} strokeLinecap="round" /><circle cx={290} cy={700} r={10} fill={A.hex} /></g>
            <g opacity={prog(t, c.a_ficha - 0.4, 0.35)}><rect x={556} y={560} width={400} height={500} rx={28} fill={FUNDO} stroke={NOIR.branco} strokeWidth={10} />{(["familia", "pin", "casa"] as Nome[]).map((n, i) => { const y = 650 + i * 156, p = prog(t, c.a_ficha - 0.1 + i * 0.2, 0.3), falta = i === 2; const q = prog(t, c.a_pergunta - 1.1, 0.3); return <g key={n} opacity={p}><Ico nome={n} x={632} y={y} s={0.95} cor={falta && q < 0.5 ? NOIR.cinza : A.hex} />{falta ? <g><text x={800} y={y + 34} textAnchor="middle" fill={q > 0.5 ? A.hex : NOIR.vermelho} fontFamily="Manrope" fontWeight={800} fontSize={100} opacity={prog(t, c.a_faltou - 0.2, 0.25)}>?</text></g> : <path d={`M706 ${y - 18} h196 M706 ${y + 22} h130`} stroke={NOIR.branco} strokeWidth={12} strokeLinecap="round" />}</g>; })}</g></g> : null}
          {/* 6 · a porta abre */}
          {e6 > 0.01 ? <g opacity={e6}><Halo x={620} y={860} r={460} p={0.5 + 0.4 * abre} cor={A.hex} /><Porta x={640} luzes={[0, 1, 2].map((i) => prog(t, c.d_lembra - 0.25 + i * 0.13, 0.15))} abre={abre} s={1} /><Figura t={t} x={340 + 230 * anda} y={CHAO} s={0.98 - 0.08 * anda} pose={anda > 0.02 && anda < 0.98 ? "andando" : "pe"} fase={anda * 4} tom="verde" /><Figura t={t} x={170 + 190 * anda} y={CHAO} s={0.96} pose={anda > 0.02 && anda < 0.98 ? "andando" : "pe"} fase={anda * 4 + 0.5} /></g> : null}
        </svg>
        <Pilula t={t} at={c.t_primeira} ate={c.p_fora - 1.5} x={230} y={870} texto="QUEM VEM?" tom="branco" size={32} />
        <Pilula t={t} at={c.t_segunda} ate={c.p_fora - 1.5} x={540} y={870} texto="POR QUÊ?" tom="branco" size={32} />
        <Pilula t={t} at={c.t_terceira} ate={c.p_fora - 1.5} x={850} y={870} texto="O QUE NÃO?" tom="branco" size={32} />
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_primeira - 0.75} linhas={[{ texto: "E SE A PORTA", size: 80 }, { texto: "PERGUNTASSE?", cor: "verde", size: 88 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_primeira - 0.35} ate={c.p_fora - 1.5} linhas={[{ texto: "TRÊS RESPOSTAS", size: 80 }, { texto: "PARA ENTRAR", cor: "verde", size: 88 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_fora - 1.0} ate={c.v_chave - 0.8} linhas={[{ texto: "DO LADO DE FORA", size: 76 }, { texto: "COM A CHAVE", cor: "verde", size: 88 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_chave - 0.35} ate={c.a_visita - 1.15} linhas={[{ texto: "O QUE ABRE", size: 80 }, { texto: "É LEMBRAR", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_visita - 0.65} ate={c.d_lembra - 0.65} linhas={[{ texto: "UM MINUTO", size: 80 }, { texto: "COM A FICHA", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_lembra - 0.35} ate={c.cta_quer - 0.2} linhas={[{ texto: "QUEM LEMBRA", size: 80 }, { texto: "ENTRA NA FRENTE", cor: "verde", size: 80 }]} top={270} respiro={20} />
    </div>
  );
};
