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
 * ATIVO-D0108-10 — "Esse eu já vi" (grade 08/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O portão abre e o cliente já conhece → foi com outro corretor → os dois na calçada → anúncios com fotos diferentes e sem endereço → ninguém perguntou →
 * a mensagem com nome e fachada → só volte se mudou preço, obra ou andar → troque o imóvel → o sábado salvo. Cena ilustrativa, prédio fictício.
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
/** Celular grande deitado sobre o palco: recorta o que rola dentro. */
const Tela: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
  <g transform="translate(0 14) scale(0.9)"><defs><clipPath id={id}><rect x={-372} y={-222} width={744} height={444} rx={26} /></clipPath></defs><rect x={-400} y={-250} width={800} height={500} rx={48} fill="#22252C" stroke={INK} strokeWidth={12} /><rect x={-372} y={-222} width={744} height={444} rx={26} fill="#3A4A60" /><g clipPath={`url(#${id})`}>{children}</g></g>
);
/** Fachada de prédio com portaria e número; `cinza` apaga. */
export const Fach: React.FC<{ s?: number; cor?: string; num?: string; cinza?: boolean }> = ({ s = 1, cor = "#C9B79C", num = "210", cinza = false }) => (
  <g transform={`scale(${s})`} stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-150} y={-210} width={300} height={420} fill={cinza ? "#6E7480" : cor} /><path d="M-172 -210 H172 V-246 H-172 Z" fill={cinza ? "#59606E" : "#6E3A2C"} />{[-166, -72, 22].flatMap((y) => [-92, 0, 92].map((x) => <rect key={`${x}${y}`} x={x - 28} y={y} width={56} height={62} fill={cinza ? "#8C939F" : "#8FA7B8"} strokeWidth={7} />))}<rect x={-44} y={112} width={88} height={98} fill="#5D4636" /><rect x={54} y={120} width={84} height={52} rx={8} fill="#F4F4F2" strokeWidth={6} /><Tx x={96} y={158} s={36}>{num}</Tx></g>
);
/** Portão da rua; `k` 0→1 abre as duas folhas. */
export const Portao: React.FC<{ k: number }> = ({ k }) => <g stroke={INK} strokeWidth={11} strokeLinejoin="round"><rect x={-250} y={-430} width={500} height={430} fill="#2B3448" />{[-1, 1].map((l) => <g key={l} transform={`translate(${l * 250} 0) scale(${-l * (1 - 0.78 * k)} 1)`}><rect x={0} y={-420} width={250} height={420} fill="#59606E" fillOpacity={0.35} />{[42, 92, 142, 192].map((x) => <path key={x} d={`M${x} -416 V-4`} strokeWidth={20} />)}{[42, 92, 142, 192].map((x) => <path key={`c${x}`} d={`M${x} -416 V-4`} stroke="#8C939F" strokeWidth={9} />)}<path d="M4 -300 H246 M4 -110 H246" strokeWidth={14} /></g>)}{[-275, 275].map((x) => <rect key={x} x={x - 32} y={-480} width={64} height={480} fill="#8F8A80" />)}</g>;
/** Anúncio com foto (0 sala, 1 varanda) e a linha do endereço vazia. */
const Anuncio: React.FC<{ n: 0 | 1; foto: number; end: number }> = ({ n, foto, end }) => <g stroke={INK} strokeWidth={9} strokeLinejoin="round"><rect x={-205} y={-215} width={410} height={430} rx={24} fill="#E8E2D6" /><rect x={-175} y={-185} width={350} height={230} rx={12} fill={n ? "#8FA7B8" : "#A49E92"} />
  {n ? <g><path d="M-175 -20 H175 V45 H-175 Z" fill="#59606E" /><path d="M-175 -70 H175" strokeWidth={12} />{[-130, -78, -26, 26, 78, 130].map((x) => <path key={x} d={`M${x} -70 V-14`} strokeWidth={8} />)}<circle cx={96} cy={-130} r={30} fill="#F4F4F2" /></g> : <g><rect x={-120} y={-150} width={110} height={74} fill="#8FA7B8" /><path d="M-90 -40 H120 V26 H-90 Z M-90 -40 V-74 H120 V-40" fill="#6E7480" /></g>}
  {foto < 1 ? <rect x={-175} y={-185} width={350} height={230} rx={12} fill="#3A4A60" opacity={1 - foto} /> : null}<Tx y={104} s={42}>{n ? "Apê com varanda" : "2 quartos, vaga"}</Tx><g opacity={end}><rect x={-175} y={132} width={350} height={62} rx={12} fill={DS.cor.alerta.fundo} strokeWidth={6} /><Tx y={176} s={38} cor="#F4F4F2">Endereço: ?</Tx></g></g>;
const Cartao: React.FC<{ p: number; topo: string; k: string }> = ({ p, topo, k }) => p < 0.01 ? null : <g opacity={p} transform={`scale(${0.7 + 0.3 * p})`} stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-122} y={-150} width={244} height={300} rx={26} fill={A.hex} /><Tx y={18} s={topo.length > 2 ? 86 : 104} cor={DS.cor.acento.ink}>{topo}</Tx><rect x={-122} y={68} width={244} height={82} rx={0} fill="#F4F4F2" /><Tx y={128} s={54}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_outro - 0.5;
  const t3 = c.t_calcada - 1.45;
  const t4 = c.p_anuncio - 0.5;
  const t5 = c.v_escondeu - 0.65;
  const t6 = c.a_predio - 1.75;
  const t7 = c.a_volte - 1.2;
  const t8 = c.a_troque - 0.95;
  const t9 = c.d_quinta - 1.35;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o portão abre", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.014, hits: [c.h_portao, c.h_vi], punch: [{ at: c.h_vi, s: 1.07 }],
      svg: (t) => { const v = t > c.h_vi - 0.7; return (
        <>
          <Pop t={t} at={-0.4} x={540} y={640}><Fach s={0.86} /></Pop>
          <g transform={`translate(540 ${FLOOR})`}><Portao k={prog(t, c.h_portao - 0.45, 0.5)} /></g>
          <Personagem t={t} x={215} y={FLOOR} s={0.86} v={VIS.A} seed={3} humor={v ? "espanto" : "feliz"} olhar={0.7} braco={v ? gesto(t, c.h_vi - 0.4, 85, 20) : gesto(t, c.h_portao - 0.4, 20, 85)} />
          <Personagem t={t} x={870} y={FLOOR} s={0.86} v={VIS.comprador} flip seed={2} acentos={ac} humor={v ? "neutro" : "feliz"} olhar={0.6} braco={gesto(t, c.h_vi - 0.5, 10, 95)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.h_vi - 0.55} x={540} y={660} texto="ESSE EU JÁ VI" cor="red" size={104} rot={-5} />,
      selo: (t) => <Selo t={t} at={0.02} texto="A VISITA" />,
    },
    {
      id: "2 com outro corretor", a: t2, b: t3, clima: "memoria", vin: 0.8, push: 0.012, hits: [c.t_outro, c.t_semana], punch: [{ at: c.t_semana, s: 1.04 }],
      svg: (t) => (
        <>
          <g transform="translate(540 640)"><Fach s={0.86} /></g>
          <Personagem t={t} x={320} y={FLOOR} s={0.86} v={VIS.B} seed={1} humor="feliz" olhar={0.7} braco={gesto(t, c.t_outro - 0.3, 10, 130)} />
          <Personagem t={t} x={760} y={FLOOR} s={0.86} v={VIS.comprador} flip seed={2} humor="feliz" olhar={0.5} braco={80} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.t_semana - 0.1} x={540} y={850} texto="SEMANA PASSADA" cor="white" size={76} rot={-3} />,
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="COM OUTRO CORRETOR" cor="red" size={50} />,
    },
    {
      id: "3 na calçada", a: t3, b: t4, clima: "tensao", vin: 0.84, push: 0.016, hits: [c.t_calcada], punch: [{ at: c.t_calcada + 0.7, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t3 - 0.05} x={315} y={620}><Balao w={320} h={190} t={t} pontos bico={-0.4} /></Pop><Pop t={t} at={t3 + 0.1} x={765} y={620}><Balao w={320} h={190} t={t + 0.6} pontos bico={0.4} /></Pop>
          <g transform={`translate(540 ${FLOOR})`}><Portao k={0} /></g>
          <Personagem t={t} x={290} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.7 * Math.sin(t * 3)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.86} v={VIS.comprador} flip seed={2} humor="neutro" olhar={0.7 * Math.sin(t * 2.4)} braco={gesto(t, c.t_calcada + 0.4, 10, 60)} />
          <Suor x={290} y={1070} t={t} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.t_calcada + 0.55} x={540} y={855} texto="SEM VISITA" cor="red" size={86} rot={-4} />,
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="E AGORA?" cor="red" />,
    },
    {
      id: "4 os dois anúncios", a: t4, b: t5, clima: "dados", vin: 0.78, push: 0.012, hits: [c.p_anuncio, c.p_fotos, c.p_endereco], punch: [{ at: c.p_endereco, s: 1.05 }],
      svg: (t) => (
        <>
          {([0, 1] as const).map((n) => <Pop key={n} t={t} at={t4 - 0.05 + n * 0.15} x={315 + n * 450} y={648}><g transform="scale(0.95)"><Anuncio n={n} foto={prog(t, c.p_fotos - 0.35 + n * 0.2, 0.2)} end={prog(t, c.p_endereco - 0.3, 0.2)} /></g></Pop>)}
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.comprador} seed={2} acentos={ac} humor={t > c.p_endereco - 0.2 ? "espanto" : "neutro"} olhar={0.9 * Math.sin(t * 2.6)} braco={gesto(t, c.p_anuncio, 10, 135)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="O MESMO IMÓVEL" size={52} />,
    },
    {
      id: "5 ninguém perguntou", a: t5, b: t6, clima: "dilema", vin: 0.8, push: 0.016, hits: [c.v_escondeu, c.v_perguntou], punch: [{ at: c.v_perguntou, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t5 - 0.05} x={540} y={590}><Balao w={420} h={250} t={t} bico={-1}><Tx y={70} s={210} cor={DS.cor.alerta.fundo}>?</Tx></Balao></Pop>
          <Holofote x={780} chao={FLOOR} w={520} p={0.85} />
          <Personagem t={t} x={290} y={FLOOR} s={0.86} v={VIS.A} seed={3} humor={t > c.v_perguntou - 0.3 ? "espanto" : "neutro"} olhar={0.7} braco={gesto(t, c.v_perguntou - 0.3, 10, 140)} />
          <Personagem t={t} x={780} y={FLOOR} s={0.88} v={VIS.comprador} flip seed={2} acentos={ac} humor="neutro" olhar={0.4} braco={gesto(t, c.v_escondeu - 0.3, 10, 70)} bracoE={-gesto(t, c.v_escondeu - 0.3, 10, 70)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.v_perguntou - 0.45} x={540} y={855} texto="NINGUÉM PERGUNTOU" cor="red" size={74} rot={-3} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="A VIRADA" cor="green" />,
    },
    {
      id: "6 a mensagem", a: t6, b: t7, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_predio, c.a_fachada, c.a_entrou], punch: [{ at: c.a_entrou, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t6 - 0.05} x={540} y={620}><Tela id="m1"><rect x={-340} y={-196} width={680} height={266} rx={26} fill="#E8E2D6" stroke={INK} strokeWidth={8} />
            <g opacity={prog(t, c.a_predio - 0.3, 0.2)}><Tx x={96} y={-92} s={46}>Edifício Aurora</Tx><Tx x={96} y={-34} s={40}>Rua das Flores</Tx></g>
            {t > c.a_fachada - 0.4 ? <g transform="translate(-232 -54)" opacity={prog(t, c.a_fachada - 0.4, 0.2)}><Fach s={0.48} /></g> : <rect x={-314} y={-170} width={164} height={214} rx={14} fill="#A49E92" stroke={INK} strokeWidth={6} />}
            <g opacity={prog(t, c.a_entrou - 0.55, 0.2)}><rect x={-340} y={92} width={680} height={104} rx={24} fill={A.hex} stroke={INK} strokeWidth={8} /><Tx y={161} s={50} cor={DS.cor.acento.ink}>Você já entrou neste aqui?</Tx></g></Tela></Pop>
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.a_predio - 0.5, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ANTES DE MARCAR" cor="green" />,
    },
    {
      id: "7 o que mudou", a: t7, b: t8, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_volte, c.a_preco, c.a_obra, c.a_andar], punch: [{ at: c.a_andar, s: 1.04 }],
      svg: (t) => (
        <>
          {t < c.a_preco - 0.35 ? <Pop t={t} at={t7 - 0.05} x={540} y={630}><Fach s={0.9} /></Pop> : null}
          {([["R$", "PREÇO", c.a_preco], ["NOVO", "OBRA", c.a_obra], ["7º", "ANDAR", c.a_andar]] as [string, string, number][]).map(([a, k, at], i) => <g key={k} transform={`translate(${270 + i * 270} 640)`}><Cartao p={prog(t, at - 0.25, 0.18)} topo={a} k={k} /></g>)}
          <Personagem t={t} x={300} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.a_preco - 0.3, 10, 130)} />
          <Personagem t={t} x={785} y={FLOOR} s={0.86} v={VIS.comprador} flip seed={2} humor={t > c.a_preco ? "feliz" : "neutro"} olhar={0.5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="SÓ VOLTE SE MUDOU" cor="green" size={52} />,
    },
    {
      id: "8 troque o imóvel", a: t8, b: t9, clima: "dados", vin: 0.78, push: 0.014, hits: [c.a_troque, c.a_troque + 0.6], punch: [{ at: c.a_troque + 0.5, s: 1.05 }],
      svg: (t) => { const k = prog(t, c.a_troque - 0.1, 0.45); return (
        <>
          <g transform={`translate(${540 - 230 * k} 610) scale(${1 - 0.15 * k})`} opacity={1 - 0.35 * k}><Fach s={0.82} cinza={k > 0.4} />{k > 0.4 ? <path d="M-110 -130 L110 130 M110 -130 L-110 130" stroke={INK} strokeWidth={46} strokeLinecap="round" /> : null}{k > 0.4 ? <path d="M-110 -130 L110 130 M110 -130 L-110 130" stroke={DS.cor.alerta.fundo} strokeWidth={26} strokeLinecap="round" /> : null}</g>
          <g transform={`translate(${1240 - 480 * k} 610)`}><Fach s={0.82} cor={A.hex} num="48" /></g>
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.7} braco={gesto(t, c.a_troque - 0.2, 10, 120)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.a_troque + 0.45} x={540} y={862} texto="TROQUE ANTES DE SAIR" cor="green" size={68} rot={-3} />,
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="NADA MUDOU?" cor="green" />,
    },
    {
      id: "9 o sábado salvo", a: t9, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_quinta, c.d_sabado], punch: [{ at: c.d_sabado, s: 1.06 }],
      svg: (t) => { const q = prog(t, c.d_quinta - 0.25, 0.2), sa = prog(t, c.d_sabado - 0.25, 0.25); return (
        <>
          <Pop t={t} at={t9 - 0.05} x={540} y={600}><g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-390} y={-170} width={780} height={330} rx={26} fill="#E8E2D6" />{(["QUI", "SEX", "SÁB"]).map((d, i) => { const on = i === 0 ? q : i === 2 ? sa : 0; return <g key={d} transform={`translate(${-250 + i * 250} 0)`}><rect x={-108} y={-136} width={216} height={264} rx={18} fill={on > 0.5 ? A.hex : "#F4F4F2"} strokeWidth={8} /><Tx y={-62} s={60} cor={on > 0.5 ? DS.cor.acento.ink : INK}>{d}</Tx>{i === 0 && q > 0.5 ? <Tx y={92} s={150} cor={DS.cor.acento.ink}>?</Tx> : null}{i === 2 && sa > 0.1 ? <path d="M-52 34 l38 42 l72 -88" fill="none" stroke={DS.cor.acento.ink} strokeWidth={24} strokeLinecap="round" pathLength={1} strokeDasharray={`${sa} 1.01`} /> : null}</g>; })}</g></Pop>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={300} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.d_sabado - 0.2, 10, 150)} />
          <Personagem t={t} x={785} y={FLOOR} s={0.86} v={VIS.comprador} flip seed={2} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.d_sabado, 10, 150)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.d_sabado - 0.05} x={540} y={856} texto="SÁBADO SALVO" cor="green" size={84} rot={-3} />,
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="UMA PERGUNTA" cor="green" />,
      flash: c.d_sabado,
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
