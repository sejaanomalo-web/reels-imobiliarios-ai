import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0115-10 — "Vinte mil mais barato" (grade 15/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O print → mesma sala, dois preços → o dono avisou só um, ou o anúncio é antigo → o cliente compara os corretores →
 * agradecer, ligar, corrigir e responder com a hora. Situação e valores ilustrativos.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
/** Balão de fala; `pontos` = silêncio (três pontos que pulsam). */
export const Balao: React.FC<{ w: number; h: number; t: number; pontos?: boolean; bico?: number; cor?: string; children?: React.ReactNode }> = ({ w, h, t, pontos = false, bico = 1, cor = "#F4F4F2", children }) => (
  <g strokeLinejoin="round"><path d={`M${-w / 2 + 40} ${-h / 2} H${w / 2 - 40} q40 0 40 40 V${h / 2 - 40} q0 40 -40 40 H${bico * 70 + 30} L${bico * 90} ${h / 2 + 62} L${bico * 70 - 40} ${h / 2} H${-w / 2 + 40} q-40 0 -40 -40 V${-h / 2 + 40} q0 -40 40 -40 Z`} fill={cor} stroke={INK} strokeWidth={10} />
    {pontos ? [-1, 0, 1].map((i) => <circle key={i} cx={i * 74} r={24 + 7 * Math.sin(t * 5 - i * 0.9)} fill={INK} />) : null}{children}</g>
);
const Suor: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => <g>{[0, 1, 2].map((i) => { const k = (t * 1.3 + i / 3) % 1; return <path key={i} transform={`translate(${x + (i - 1) * 96} ${y + 90 * k}) scale(${1 - 0.4 * k})`} d="M0 -26 Q22 6 0 20 Q-22 6 0 -26 Z" fill="#8FA7B8" stroke={INK} strokeWidth={5} opacity={1 - k} />; })}</g>;
const Tx: React.FC<{ y: number; s?: number; x?: number; cor?: string; children: React.ReactNode }> = ({ y, s = 60, x = 0, cor = INK, children }) => <text x={x} y={y} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={s} fill={cor} stroke="none">{children}</text>;
export const CLI = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
export const DONO = { ...VIS.comprador, cabeloTipo: "careca" as const, terno: "#3A4A60", sombraTerno: "#2C394C" };
/** Anúncio com a foto da sala e o preço (cerca de 420 × 460, centrado). */
export const Anuncio: React.FC<{ preco: string; cor?: string }> = ({ preco, cor = "#F4F4F2" }) => <g stroke={INK} strokeWidth={11} strokeLinejoin="round"><rect x={-210} y={-230} width={420} height={460} rx={30} fill="#F4F4F2" /><rect x={-178} y={-198} width={356} height={250} rx={14} fill="#5B6F86" /><rect x={-150} y={-172} width={150} height={104} rx={8} fill="#A9C4DE" /><path d="M-75 -172 V-68" strokeWidth={7} /><path d="M-178 12 H178 V38 Q178 52 164 52 H-164 Q-178 52 -178 38 Z" fill="#8A6448" /><path d="M20 12 V-40 Q20 -66 46 -66 H134 Q160 -66 160 -40 V12 Z" fill="#B5483A" /><path d="M20 -16 H160" strokeWidth={7} /><rect x={-178} y={84} width={356} height={112} rx={20} fill={cor} /><Tx y={164} s={72} cor={cor === "#F4F4F2" ? INK : cor === A.hex ? DS.cor.acento.ink : "#F4F4F2"}>{preco}</Tx></g>;
const Faixa: React.FC<{ k: string; w?: number; s?: number; cor?: string }> = ({ k, w = 760, s = 68, cor = "#F4F4F2" }) => <g><rect x={-w / 2} y={-60} width={w} height={120} rx={28} fill={cor} stroke={INK} strokeWidth={11} /><Tx y={s * 0.35} s={s} cor={cor === "#F4F4F2" ? INK : cor === A.hex ? DS.cor.acento.ink : "#F4F4F2"}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const RED = DS.cor.alerta.fundo;
  const t2 = c.h_seu - 0.75;
  const t3 = c.h_barato - 1.1;
  const t4 = c.t_sala - 0.5;
  const t5 = c.t_errado - 1.75;
  const t6 = c.p_dono - 0.55;
  const t7 = c.p_antigo - 1.35;
  const t8 = c.p_desconfia - 1.3;
  const t9 = c.v_precos - 1.05;
  const t10 = c.v_corretores - 0.75;
  const t11 = c.a_obrigado - 0.45;
  const t12 = c.a_ligue - 0.45;
  const t13 = c.a_corrija - 0.45;
  const t14 = c.a_mande - 0.7;
  const t15 = c.d_data - 0.75;
  const t16 = c.d_solto - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o print", a: 0, b: t2, clima: "evento", vin: 0.84, push: 0.016, hits: [c.h_print], punch: [{ at: c.h_print, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={-0.4} x={540} y={640} rot={-4}><g transform="scale(0.98)"><Anuncio preco="480 MIL" /></g></Pop>
          <Personagem t={t} x={270} y={FLOOR} s={0.92} v={CLI} seed={2} acentos={ac} humor="neutro" olhar={0.6} braco={gesto(t, 0.1, 10, 140)} />
          <Personagem t={t} x={800} y={FLOOR} s={0.92} v={VIS.A} flip seed={3} humor="feliz" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="CHEGOU UM PRINT" size={54} />,
    },
    {
      id: "2 não é o seu", a: t2, b: t3, clima: "dilema", vin: 0.82, push: 0.014, hits: [c.h_seu], punch: [{ at: c.h_seu, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t2 + 0.05} x={470} y={610}><Balao w={800} h={270} t={t} bico={0.3}><Tx y={36} s={88}>Não é o seu?</Tx></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="neutro" olhar={0.6} braco={gesto(t, c.h_seu - 0.2, 10, 100)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} humor="espanto" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ESSE IMÓVEL" />,
    },
    {
      id: "3 mais barato", a: t3, b: t4, clima: "conflito", vin: 0.78, push: 0.02, hits: [c.h_barato], punch: [{ at: c.h_barato - 0.7, s: 1.08 }],
      svg: (t) => (
        <>
          <Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.4 * Math.sin(t * 6)} braco={gesto(t, t3 + 0.1, 10, 60)} />
          <Suor t={t} x={790} y={1080} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.h_barato - 0.8} x={540} y={640} texto="20 MIL A MENOS" cor="red" size={104} rot={-4} />,
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NO OUTRO ANÚNCIO" cor="red" />,
    },
    {
      id: "4 dois anúncios", a: t4, b: t5, clima: "neutra", vin: 0.86, push: 0.012, hits: [c.t_sala, c.t_foto, c.t_preco], punch: [{ at: c.t_preco, s: 1.05 }],
      svg: (t) => { const p = t > c.t_preco - 0.15; return (
        <>
          <Pop t={t} at={t4 - 0.05} x={300} y={650} rot={-2}><Anuncio preco="500 MIL" cor={p ? RED : undefined} /></Pop>
          <Pop t={t} at={c.t_sala - 0.1} x={780} y={650} rot={2}><Anuncio preco="480 MIL" cor={p ? A.hex : undefined} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.8 * Math.sin(t * 3)} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto={t > c.t_preco - 0.15 ? "DOIS PREÇOS" : "A MESMA SALA"} cor={t > c.t_preco - 0.15 ? "red" : undefined} size={54} />,
    },
    {
      id: "5 preço errado", a: t5, b: t6, clima: "tensao", vin: 0.78, push: 0.018, hits: [c.t_errado], punch: [{ at: c.t_errado - 0.1, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} cor="#F4F4F2" p={0.5} />
          <Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.t_errado - 0.45} x={540} y={670} texto="PREÇO ERRADO" cor="red" size={110} rot={-5} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="AGORA VOCÊ É O DO" cor="red" size={52} />,
    },
    {
      id: "6 avisou um só", a: t6, b: t7, clima: "dilema", vin: 0.84, push: 0.012, hits: [c.p_dono], punch: [{ at: c.p_dono + 1.2, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.p_dono + 0.35} x={440} y={590}><Balao w={720} h={240} t={t} bico={-0.1}><Tx y={32} s={82}>Baixei o preço!</Tx></Balao></Pop>
          <Personagem t={t} x={400} y={FLOOR} s={0.88} v={DONO} flip seed={6} acentos={ac} humor="feliz" olhar={0.7} braco={gesto(t, c.p_dono + 0.2, 10, 90)} />
          <Personagem t={t} x={160} y={FLOOR} s={0.84} v={VIS.B} seed={4} humor="feliz" olhar={0.6} />
          <Personagem t={t} x={840} y={FLOOR} s={0.88} v={VIS.A} seed={3} humor="neutro" olhar={0.8} />
          {t > c.p_dono + 1.5 ? <Pop t={t} at={c.p_dono + 1.5} x={915} y={740}><Tx y={60} s={180} cor={RED}>?</Tx></Pop> : null}
        </>
      ),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="TALVEZ TENHA AVISADO SÓ UM" size={48} />,
    },
    {
      id: "7 anúncio antigo", a: t7, b: t8, clima: "memoria", vin: 0.82, push: 0.014, hits: [c.p_antigo], punch: [{ at: c.p_antigo, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t7 - 0.05} x={540} y={640} rot={3}><g opacity={0.72}><Anuncio preco="480 MIL" /></g></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.2} braco={gesto(t, c.p_antigo - 0.3, 10, 60)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.p_antigo - 0.15} x={540} y={640} texto="ANÚNCIO ANTIGO?" cor="red" size={88} rot={-6} />,
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="OU ENTÃO" />,
    },
    {
      id: "8 desconfia", a: t8, b: t9, clima: "conflito", vin: 0.84, push: 0.014, hits: [c.p_desconfia], punch: [{ at: c.p_desconfia, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t8 + 0.1} x={540} y={620}><Balao w={560} h={250} t={t} bico={0.5}><Tx y={36} s={96}>Em quem?</Tx></Balao></Pop>
          <Personagem t={t} x={190} y={FLOOR} s={0.86} v={VIS.B} seed={4} humor="triste" olhar={0.6} />
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="bravo" olhar={0.9 * Math.sin(t * 2.6)} />
          <Personagem t={t} x={890} y={FLOOR} s={0.86} v={VIS.A} flip seed={3} humor="triste" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ELE DESCONFIA DOS DOIS" cor="red" size={52} />,
    },
    {
      id: "9 comparava preços", a: t9, b: t10, clima: "dados", vin: 0.82, push: 0.012, hits: [c.v_precos], punch: [{ at: c.v_precos, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t9 - 0.05} x={300} y={600} rot={-3}><Faixa k="500 MIL" w={420} s={88} /></Pop>
          <Pop t={t} at={t9 + 0.15} x={780} y={600} rot={3}><Faixa k="480 MIL" w={420} s={88} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="neutro" olhar={0.8 * Math.sin(t * 3)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="COMEÇOU ASSIM" />,
    },
    {
      id: "10 compara corretores", a: t10, b: t11, clima: "ganho", vin: 0.78, push: 0.02, hits: [c.v_corretores], punch: [{ at: c.v_corretores, s: 1.08 }],
      svg: (t) => (
        <>
          <Holofote x={270} chao={FLOOR} w={460} cor="#F4F4F2" p={0.45} /><Holofote x={810} chao={FLOOR} w={460} cor={aa(1)} p={0.8} />
          <Personagem t={t} x={270} y={FLOOR} s={0.98} v={VIS.B} seed={4} humor="neutro" olhar={0.5} />
          <Personagem t={t} x={810} y={FLOOR} s={0.98} v={VIS.A} flip seed={3} acentos={ac} humor="neutro" olhar={0.5} />
          <Pop t={t} at={c.v_corretores - 0.25} x={540} y={650}><circle r={130} fill={A.hex} stroke={INK} strokeWidth={13} /><Tx y={44} s={124} cor={DS.cor.acento.ink}>OU</Tx></Pop>
        </>
      ),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="TERMINOU ASSIM" cor="green" />,
      flash: c.v_corretores,
    },
    {
      id: "11 obrigado", a: t11, b: t12, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_obrigado], punch: [{ at: c.a_obrigado + 0.3, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.a_obrigado - 0.35} x={540} y={620}><Balao w={840} h={340} t={t} bico={-0.35} cor={A.hex}><Tx y={-26} s={74} cor={DS.cor.acento.ink}>Obrigado pelo aviso!</Tx>{t > c.a_obrigado + 0.8 ? <Tx y={78} s={74} cor={DS.cor.acento.ink}>Confirmo e já volto.</Tx> : null}</Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0.6} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.a_obrigado, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="1. RESPONDA" cor="green" />,
    },
    {
      id: "12 ligue", a: t12, b: t13, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_ligue], punch: [{ at: c.a_ligue + 1.2, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.a_ligue + 0.1} x={320} y={510}><Balao w={520} h={190} t={t} bico={0.1}><Tx y={24} s={62}>Qual é o valor?</Tx></Balao></Pop>
          {t > c.a_ligue + 1.2 ? <Pop t={t} at={c.a_ligue + 1.2} x={740} y={760}><Balao w={440} h={190} t={t} bico={0.2} cor={A.hex}><Tx y={26} s={76} cor={DS.cor.acento.ink}>480 mil</Tx></Balao></Pop> : null}
          <Personagem t={t} x={290} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.a_ligue - 0.2, 10, 165)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.9} v={DONO} flip seed={6} humor="feliz" olhar={0.6} braco={gesto(t, c.a_ligue + 0.4, 10, 165)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="2. LIGUE PARA O DONO" cor="green" size={52} />,
    },
    {
      id: "13 corrija", a: t13, b: t14, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_corrija], punch: [{ at: c.a_corrija + 0.6, s: 1.04 }],
      svg: (t) => (
        <>
          {[0, 1, 2].map((i) => { const ok = t > c.a_corrija + 0.2 + i * 0.4; return <Pop key={i} t={t} at={t13 - 0.05 + i * 0.1} x={215 + i * 325} y={640}><g transform="scale(0.7)"><Anuncio preco={ok ? "480 MIL" : "500 MIL"} cor={ok ? A.hex : RED} /></g></Pop>; })}
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6 * Math.sin(t * 3)} braco={gesto(t, c.a_corrija, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="3. CORRIJA TODOS" cor="green" />,
    },
    {
      id: "14 mande com hora", a: t14, b: t15, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_mande, c.a_dez], punch: [{ at: c.a_dez, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.a_mande - 0.3} x={540} y={620}><Balao w={820} h={350} t={t} bico={0.35}><Tx y={-34} s={92}>480 mil</Tx><rect x={-370} y={6} width={740} height={100} rx={22} fill={A.hex} opacity={prog(t, c.a_mande + 0.9, 0.2)} />{t > c.a_mande + 0.9 ? <Tx y={78} s={62} cor={DS.cor.acento.ink}>Confirmado hoje, 10h</Tx> : null}</Balao></Pop>
          <Personagem t={t} x={310} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.a_mande, 10, 130)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.92} v={CLI} flip seed={2} humor="feliz" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="4. MANDE AO CLIENTE" cor="green" size={52} />,
    },
    {
      id: "15 preço com data", a: t15, b: t16, clima: "ganho", vin: 0.74, push: 0.012, hits: [c.d_data], punch: [{ at: c.d_data, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.75} />
          <Pop t={t} at={t15 - 0.05} x={540} y={550}><Faixa k="480 MIL" w={560} s={100} /></Pop>
          <Pop t={t} at={c.d_data - 0.2} x={540} y={720}><Faixa k="HOJE, 10H" w={560} s={92} cor={A.hex} /></Pop>
          <Personagem t={t} x={310} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.d_data, 10, 140)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={CLI} flip seed={2} humor="feliz" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="PREÇO COM DATA" cor="green" />,
      flash: c.d_data,
    },
    {
      id: "16 preço solto", a: t16, b: tFim, clima: "tensao", vin: 0.78, push: 0.016, hits: [c.d_solto], punch: [{ at: c.d_solto, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t16 - 0.05} x={540} y={600} rot={8 * Math.sin(t * 3)}><Faixa k="500 MIL?" w={600} s={104} cor={RED} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="bravo" olhar={0.2} braco={gesto(t, c.d_solto, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="PREÇO SOLTO" cor="red" />,
    },
  ];
};

export const Planos: React.FC<{ t: number; shots: Shot[] }> = ({ t, shots }) => {
  const s = shots.find((q) => t >= q.a && t < q.b);
  if (!s) return null;
  return (
    <>
      <Raios t={t} clima={s.clima} vin={s.vin} />
      <CamCartoon t={t} t0={s.a} push={s.push} punch={s.punch} hits={s.hits}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>{s.svg?.(t)}</svg>
        {s.html?.(t)}
      </CamCartoon>
      {s.selo?.(t)}
      {s.flash !== undefined ? <Flash t={t} at={s.flash} /> : null}
    </>
  );
};
