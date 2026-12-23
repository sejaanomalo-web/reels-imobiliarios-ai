import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, IconeTraco, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0113-12 — "E se o imóvel fosse vendido no meio da visita?" (grade 13/01/2027 · 12h · E SE…? · Pictograma cinematográfico).
 * A placa VENDIDO cai na sala → os móveis imaginados se apagam e a porta fecha → o cliente vai ver com outro corretor →
 * o imóvel some, o cliente não → segundo imóvel, chave e pergunta na saída → os dois entram pela outra porta. Hipótese criativa.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
type Nome = React.ComponentProps<typeof IconeTraco>["nome"];
const FUNDO = "rgba(9,9,9,0.97)";
const Ico: React.FC<{ nome: Nome; x: number; y: number; s?: number; cor?: string; p?: number }> = ({ nome, x, y, s = 1, cor, p = 1 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${2.6 * s})`} opacity={p}><IconeTraco nome={nome} cor={cor} w={3.4} /></g>;
/** Sala vista de frente: parede, janela e piso em linha. */
export const Sala: React.FC<{ o?: number }> = ({ o = 1 }) => <g opacity={o} fill="none" stroke={NOIR.branco} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round"><path d={`M100 ${CHAO} V600 H980 V${CHAO}`} /><g strokeWidth={7} opacity={0.7}><rect x={700} y={680} width={200} height={190} /><path d="M800 680 V870 M700 775 H900" /></g></g>;
/** Placa VENDIDO pendurada; `p` = queda. */
export const Vendido: React.FC<{ x: number; y: number; p: number; s?: number; bal?: number }> = ({ x, y, p, s = 1, bal = 0 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y - 420 * (1 - p)}) rotate(${bal}) scale(${s})`} opacity={Math.min(1, p * 2)}><path d="M-120 -64 L0 -150 L120 -64" fill="none" stroke={NOIR.vermelho} strokeWidth={8} /><rect x={-210} y={-64} width={420} height={128} rx={18} fill={FUNDO} stroke={NOIR.vermelho} strokeWidth={11} /><text y={24} textAnchor="middle" fill={NOIR.branco} fontFamily="Manrope" fontWeight={800} fontSize={74}>VENDIDO</text></g>;
/** Porta; `abre` 0–1. */
export const Porta: React.FC<{ x: number; abre?: number; s?: number; o?: number; cor?: string }> = ({ x, abre = 0, s = 1, o = 1, cor = NOIR.branco }) => o < 0.01 ? null : <g transform={`translate(${x} ${CHAO}) scale(${s})`} opacity={o} stroke={cor} strokeWidth={11} strokeLinejoin="round" strokeLinecap="round">{abre > 0.01 ? <rect x={-124} y={-440} width={248} height={440} fill={A.hex} opacity={0.75 * abre} stroke="none" style={{ filter: `drop-shadow(0 0 60px ${A.hex})` }} /> : null}<path d="M-134 0 V-450 H134 V0" fill="none" /><path d={`M-120 0 V-436 L${120 - 170 * abre} ${-436 - 26 * abre} V${22 * abre} Z`} fill={FUNDO} strokeWidth={9} /><circle cx={84 - 160 * abre} cy={-212} r={13} fill={cor} stroke="none" /></g>;
const Chave: React.FC<{ x: number; y: number; s: number; cor?: string; rot?: number; o?: number }> = ({ x, y, s, cor = NOIR.branco, rot = 0, o = 1 }) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} fill="none" stroke={cor} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" opacity={o}><circle cx={-60} r={38} /><path d="M-22 0 H96 M60 0 V32 M92 0 V38" /></g>;
const Balao: React.FC<{ x: number; y: number; w: number; h: number; o: number; cor?: string; children?: React.ReactNode }> = ({ x, y, w, h, o, cor = NOIR.branco, children }) => o < 0.01 ? null : <g opacity={o} transform={`translate(${x} ${y})`}><path d={`M${-w / 2 + 30} ${-h / 2} H${w / 2 - 30} q30 0 30 30 V${h / 2 - 30} q0 30 -30 30 H-10 l-44 48 v-48 H${-w / 2 + 30} q-30 0 -30 -30 V${-h / 2 + 30} q0 -30 30 -30 Z`} fill={FUNDO} stroke={cor} strokeWidth={9} strokeLinejoin="round" />{children}</g>;

export const VendeuNaVisita: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const e1 = 1 - prog(t, c.t_quarto - 1.45, 0.3);
  const e2 = prog(t, c.t_quarto - 1.2, 0.3) * (1 - prog(t, c.p_outro - 0.5, 0.3));
  const e3 = prog(t, c.p_outro - 0.25, 0.35) * (1 - prog(t, c.v_imovel - 0.75, 0.3));
  const e4 = prog(t, c.v_imovel - 0.5, 0.3) * (1 - prog(t, c.a_segundo - 1.5, 0.3));
  const e5 = prog(t, c.a_segundo - 1.25, 0.35) * (1 - prog(t, c.a_saida - 0.6, 0.3));
  const e6 = prog(t, c.a_saida - 0.35, 0.35) * (1 - prog(t, c.d_dono - 1.15, 0.3));
  const e7 = prog(t, c.d_dono - 0.9, 0.35);
  const cai = prog(t, c.h_vendido - 0.3, 0.45, ease.out), bal = 7 * Math.sin((t - c.h_vendido) * 7) * Math.exp(-Math.max(0, t - c.h_vendido) * 1.6);
  const q = prog(t, c.t_quarto - 0.4, 0.6), m = prog(t, c.t_mesa - 0.4, 0.6), some = prog(t, c.t_porta - 0.65, 0.3), fecha = prog(t, c.t_porta - 0.35, 0.3, ease.in);
  const foi = prog(t, c.p_corretor - 1.3, 1.3, ease.inOut), ab = prog(t, c.d_voce - 1.25, 0.6, ease.inOut), an = prog(t, c.d_voce - 0.75, 1.3, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.02, y: 0 },
        { t: c.h_vendido, s: 1.04, y: 0, e: ease.inOut },
        { t: c.h_diria, s: 1.0, e: ease.inOut },
        { t: c.t_quarto, s: 1.02, e: ease.inOut },
        { t: c.t_porta, s: 1.04, e: ease.inOut },
        { t: c.p_aparece, s: 1.0, e: ease.inOut },
        { t: c.p_corretor, s: 1.03, e: ease.inOut },
        { t: c.v_cliente, s: 1.0, e: ease.inOut },
        { t: c.a_segundo, s: 1.03, e: ease.inOut },
        { t: c.a_proximo, s: 1.0, e: ease.inOut },
        { t: c.d_voce, s: 1.04, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a placa cai no meio da visita */}
          {e1 > 0.01 ? <g opacity={e1}><Halo x={540} y={860} r={420} p={0.5} /><Sala /><Vendido x={400} y={740} p={cai} s={0.92} bal={bal} /><Figura t={t} x={340} y={CHAO} s={0.86} pose={t > c.h_vendido ? "pe" : "apontando"} tom="verde" /><Figura t={t} x={640} y={CHAO} s={0.86} pose="pe" flip />{t > c.h_diria - 0.4 ? <g opacity={prog(t, c.h_diria - 0.4, 0.25)}><circle cx={800} cy={980} r={56} fill={FUNDO} stroke={A.hex} strokeWidth={8} /><text x={800} y={1008} textAnchor="middle" fill={A.hex} fontFamily="Manrope" fontWeight={800} fontSize={78}>?</text></g> : null}</g> : null}
          {/* 2 · a casa que ele já imaginava */}
          {e2 > 0.01 ? <g opacity={e2}><Halo x={540} y={860} r={420} p={0.5 * (1 - some)} cor={A.hex} /><Sala o={1 - 0.75 * some} />
            <g fill="none" stroke={A.hex} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" strokeDasharray="20 18" opacity={1 - some}><g opacity={q}><path d={`M160 ${CHAO - 20} V990 M160 1100 H400 V${CHAO - 20} M160 1040 H250 q24 0 24 28 V1100`} /></g><g opacity={m}><path d={`M700 1050 H930 M730 1050 V${CHAO - 20} M900 1050 V${CHAO - 20} M660 ${CHAO - 20} V1100 H700 M660 1100 V1010`} /></g></g>
            <Ico nome="familia" x={265} y={890} s={0.9} cor={A.hex} p={q * (1 - some)} /><Figura t={t} x={530} y={CHAO} s={0.92} pose={some > 0.5 ? "cabisbaixo" : t > c.t_quarto - 0.3 ? "bracosAbertos" : "pe"} tom={some > 0.5 ? "cinza" : "luz"} />
            {fecha > 0.01 ? <g opacity={fecha} transform={`translate(${540 * (1 - (1.5 - 0.5 * fecha))} ${CHAO * (1 - (1.5 - 0.5 * fecha))}) scale(${1.5 - 0.5 * fecha})`}><Porta x={540} s={1.12} cor={NOIR.branco} /><Vendido x={540} y={960} p={1} s={0.56} /></g> : null}</g> : null}
          {/* 3 · vou ver o que aparece */}
          {e3 > 0.01 ? <g opacity={e3}><Halo x={330} y={860} r={340} p={0.45 * (1 - 0.6 * foi)} /><Halo x={860} y={860} r={300} p={0.6 * foi} /><Figura t={t} x={230} y={CHAO} s={0.92} pose={foi > 0.5 ? "cabisbaixo" : "bracosAbertos"} tom={foi > 0.5 ? "cinza" : "verde"} />
            <Balao x={330} y={700} w={480} h={170} o={prog(t, c.p_aparece - 0.9, 0.3) * (1 - 0.6 * foi)}><g>{[0, 1, 2].map((i) => <circle key={i} cx={-70 + i * 70} cy={10 * Math.sin(t * 7 - i)} r={20} fill={NOIR.branco} />)}</g></Balao>
            <Figura t={t} x={500 + 180 * foi} y={CHAO} s={0.92} pose={foi > 0.02 && foi < 0.98 ? "andando" : "pe"} fase={foi * 3} /><g opacity={prog(t, c.p_corretor - 0.7, 0.35)}><Figura t={t} x={900} y={CHAO} s={0.92} pose="apontando" flip /><Chave x={850} y={720} s={0.95} rot={-8} /></g></g> : null}
          {/* 4 · perder o imóvel × perder o cliente */}
          {e4 > 0.01 ? <g opacity={e4}><Halo x={300} y={840} r={300} p={0.4} /><Halo x={770} y={860} r={340} p={0.7 * prog(t, c.v_cliente - 0.4, 0.4)} cor={A.hex} /><g opacity={prog(t, c.v_imovel - 0.4, 0.3)}><Ico nome="casa" x={290} y={850} s={2.9} /><path d="M160 980 L420 720" stroke={NOIR.vermelho} strokeWidth={17} strokeLinecap="round" pathLength={1} strokeDasharray={`${prog(t, c.v_imovel + 0.2, 0.3)} 1.01`} /></g>
            <g opacity={prog(t, c.v_cliente - 0.45, 0.3)}><Figura t={t} x={680} y={CHAO} s={1.0} pose="pe" tom="verde" /><Figura t={t} x={880} y={CHAO} s={1.0} pose="pe" /></g></g> : null}
          {/* 5 · o segundo imóvel separado */}
          {e5 > 0.01 ? <g opacity={e5}><Halo x={760} y={760} r={320} p={0.7 * prog(t, c.a_segundo - 0.2, 0.4)} cor={A.hex} /><Ico nome="casa" x={300} y={760} s={2.6} cor={NOIR.branco} /><text x={300} y={984} textAnchor="middle" fill={NOIR.branco} fontFamily="Manrope" fontWeight={800} fontSize={80}>1º</text><Ico nome="casa" x={760} y={760} s={2.6} cor={A.hex} p={prog(t, c.a_segundo - 0.35, 0.3)} /><text x={760} y={984} textAnchor="middle" fill={A.hex} fontFamily="Manrope" fontWeight={800} fontSize={80} opacity={prog(t, c.a_segundo - 0.35, 0.3)}>2º</text><Chave x={740} y={1100} s={1.1} cor={A.hex} o={prog(t, c.a_chave - 0.3, 0.3)} rot={6 * Math.sin(t * 3)} /><Figura t={t} x={400} y={CHAO} s={0.42} pose="apontando" tom="verde" /></g> : null}
          {/* 6 · a pergunta da saída */}
          {e6 > 0.01 ? <g opacity={e6}><Halo x={540} y={820} r={400} p={0.55} cor={A.hex} /><rect x={150} y={540} width={780} height={380} rx={30} fill={FUNDO} stroke={NOIR.branco} strokeWidth={10} /><text x={540} y={624} textAnchor="middle" fill={NOIR.branco} fontFamily="Manrope" fontWeight={800} fontSize={54}>O próximo precisa ter:</text>
            {["Quintal", "Escola perto"].map((k, i) => { const p = prog(t, c.a_anote - 0.1 + i * 0.75, 0.3); const y = 724 + i * 116; return <g key={k}><circle cx={230} cy={y} r={36} fill={p > 0.5 ? A.hex : FUNDO} stroke={p > 0.5 ? A.hex : NOIR.cinza} strokeWidth={8} /><text x={230} y={y + 16} textAnchor="middle" fill={p > 0.5 ? "#01290B" : NOIR.branco} fontFamily="Manrope" fontWeight={800} fontSize={44}>{i + 1}</text><text x={300} y={y + 20} fill={NOIR.branco} fontFamily="Manrope" fontWeight={800} fontSize={58} opacity={p}>{k}</text><path d={`M300 ${y + 34} H850`} stroke={NOIR.cinza} strokeWidth={6} strokeLinecap="round" opacity={1 - 0.6 * p} /></g>; })}
            <Figura t={t} x={400} y={CHAO} s={0.56} pose="apontando" tom="verde" /><Figura t={t} x={680} y={CHAO} s={0.56} pose="pe" flip /></g> : null}
          {/* 7 · a outra porta */}
          {e7 > 0.01 ? <g opacity={e7}><Halo x={740} y={860} r={430} p={0.35 + 0.5 * ab} cor={A.hex} /><Porta x={220} s={0.86} o={0.75} /><Vendido x={220} y={1010} p={1} s={0.46} /><Porta x={800} abre={ab} s={0.98} /><Figura t={t} x={520 + 190 * an} y={CHAO} s={0.92 - 0.06 * an} pose={an > 0.02 && an < 0.98 ? "andando" : "pe"} fase={an * 4} tom="verde" /><Figura t={t} x={400 + 160 * an} y={CHAO} s={0.9} pose={an > 0.02 && an < 0.98 ? "andando" : "pe"} fase={an * 4 + 0.5} /></g> : null}
        </svg>
        <Pilula t={t} at={c.t_quarto} ate={c.t_porta - 0.7} x={350} y={740} texto="QUARTO DO FILHO" tom="branco" size={32} />
        <Pilula t={t} at={c.t_mesa} ate={c.t_porta - 0.7} x={800} y={960} texto="A MESA" tom="branco" size={32} />
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_quarto - 1.5} linhas={[{ texto: "NO MEIO DA VISITA", size: 72 }, { texto: "VENDERAM", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_quarto - 1.0} ate={c.t_porta - 0.75} linhas={[{ texto: "ELE JÁ SE VIA", size: 80 }, { texto: "MORANDO ALI", cor: "verde", size: 88 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_outro - 0.1} ate={c.v_imovel - 0.8} linhas={[{ texto: "VOU VER", size: 88 }, { texto: "O QUE APARECE", cor: "verde", size: 88 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_imovel - 0.35} ate={c.a_segundo - 1.55} linhas={[{ texto: "O IMÓVEL SAI", size: 80 }, { texto: "O CLIENTE FICA", cor: "verde", size: 84 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_segundo - 1.05} ate={c.a_saida - 0.65} linhas={[{ texto: "LEVE O SEGUNDO", size: 76 }, { texto: "SEPARADO", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_saida - 0.15} ate={c.d_dono - 1.2} linhas={[{ texto: "PERGUNTE", size: 84 }, { texto: "NA SAÍDA", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_dono - 0.75} ate={c.cta_quer - 0.2} linhas={[{ texto: "O CLIENTE", size: 80 }, { texto: "CONTINUOU", cor: "verde", size: 96 }]} top={270} respiro={20} />
    </div>
  );
};
