import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0107-21 — "Invisível por cinco mil" (grade 07/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * O prédio de R$ 505 mil some da busca até R$ 500 mil → os outros aparecem, ele não → bate no vidro do lado de fora → o filtro recusou, não o cliente →
 * o teste: valor redondo, quartos, vaga, bairro → campo em branco ou conversa com o dono → alguém viu? Valores ilustrativos, site fictício.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
const Tx: React.FC<{ y: number; s?: number; x?: number; cor?: string; children: React.ReactNode }> = ({ y, s = 60, x = 0, cor = INK, children }) => <text x={x} y={y} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={s} fill={cor} stroke="none">{children}</text>;
/** Celular grande deitado sobre o palco: recorta o que rola dentro. */
const Tela: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
  <g transform="translate(0 14) scale(0.9)"><defs><clipPath id={id}><rect x={-372} y={-222} width={744} height={444} rx={26} /></clipPath></defs><rect x={-400} y={-250} width={800} height={500} rx={48} fill="#22252C" stroke={INK} strokeWidth={12} /><rect x={-372} y={-222} width={744} height={444} rx={26} fill="#3A4A60" /><g clipPath={`url(#${id})`}>{children}</g></g>
);
/** O imóvel como personagem: prédio com rosto e etiqueta de preço. */
export const Ape: React.FC<{ t: number; s?: number; humor?: "feliz" | "triste" | "espanto"; preco?: string; verde?: boolean; bate?: number; o?: number }> = ({ t, s = 1, humor = "feliz", preco, verde = false, bate = 0, o = 1 }) => { const pis = (t * 0.37) % 1 < 0.04; const b = bate * Math.abs(Math.sin(t * 9)); return (
  <g transform={`scale(${s})`} opacity={o} stroke={INK} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round"><path d="M-60 170 V214 h-26 M60 170 V214 h26" strokeWidth={18} fill="none" /><path d={`M-130 40 Q-190 ${60 - 90 * b} -196 ${10 - 60 * b} M130 40 Q190 80 200 ${110 - 40 * b}`} strokeWidth={18} fill="none" />
    <rect x={-130} y={-190} width={260} height={360} rx={12} fill="#C9B79C" /><path d="M-150 -190 H150 V-226 H-150 Z" fill="#6E3A2C" />{[-84, 0, 84].map((x) => <rect key={x} x={x - 26} y={-160} width={52} height={50} fill="#8FA7B8" strokeWidth={7} />)}
    <g strokeWidth={8}>{[-46, 46].map((x) => <g key={x}><ellipse cx={x} cy={-50} rx={27} ry={pis ? 4 : humor === "espanto" ? 34 : 29} fill="#F4F4F2" /><circle cx={x + 6} cy={-48} r={pis ? 0 : 10} fill={INK} stroke="none" /></g>)}<path d={humor === "feliz" ? "M-34 8 Q0 44 34 8" : humor === "triste" ? "M-30 30 Q0 0 30 30" : "M-15 20 a15 18 0 1 0 30 0 a15 18 0 1 0 -30 0"} fill={humor === "espanto" ? INK : "none"} /></g>
    {preco ? <g transform="translate(0 112)"><rect x={-176} y={-46} width={352} height={92} rx={18} fill={verde ? A.hex : "#F4F4F2"} /><Tx y={20} s={58} cor={verde ? DS.cor.acento.ink : INK}>{preco}</Tx></g> : null}</g>
); };
/** Campo de busca do site fictício. */
const Campo: React.FC<{ y: number; k: string; v?: string; p?: number; on?: boolean; w?: number }> = ({ y, k, v, p = 1, on = false, w = 660 }) => p < 0.01 ? null : <g transform={`translate(0 ${y})`} opacity={p} stroke={INK} strokeWidth={8}><rect x={-w / 2} y={-46} width={w} height={92} rx={18} fill={on ? A.hex : "#E8E2D6"} /><text x={-w / 2 + 30} y={18} fontFamily={F.sans} fontWeight={800} fontSize={48} fill={on ? DS.cor.acento.ink : INK} stroke="none">{k}</text>{v ? <text x={w / 2 - 30} y={18} textAnchor="end" fontFamily={F.sans} fontWeight={800} fontSize={48} fill={on ? DS.cor.acento.ink : INK} stroke="none">{v}</text> : null}</g>;
const Lupa: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} stroke={INK} strokeLinecap="round"><path d="M44 44 L110 110" strokeWidth={34} /><circle r={62} fill="#8FA7B8" fillOpacity={0.55} strokeWidth={16} /></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_comprador - 0.45;
  const t3 = c.p_foto - 0.75;
  const t4 = c.v_recusou - 1.05;
  const t5 = c.a_teste - 0.85;
  const t6 = c.a_sumir - 0.55;
  const t7 = c.a_dono - 2.0;
  const t8 = c.d_ligou - 1.9;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o apê de 505", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.014, hits: [c.h_cinco, c.h_procura, c.h_existe], punch: [{ at: c.h_existe, s: 1.06 }],
      svg: (t) => { const f = prog(t, c.h_existe - 0.9, 0.5); return (
        <>
          <Pop t={t} at={-0.4} x={540} y={650}><Ape t={t} s={1.0} preco={t > c.h_cinco - 0.5 ? "R$ 505 mil" : "R$ …"} humor={f > 0.3 ? "espanto" : "feliz"} o={1 - 0.78 * f} /></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor={f > 0.5 ? "espanto" : "feliz"} olhar={0.5} braco={gesto(t, 0.1, 40, 130)} />
          {t > c.h_procura - 0.4 ? <Personagem t={t} x={1000 - 210 * prog(t, c.h_procura - 0.4, 0.35)} y={FLOOR} s={0.84} v={VIS.comprador} flip seed={2} humor="neutro" olhar={0.8 * Math.sin(t * 3)} braco={120} /> : null}
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.h_existe - 0.25} x={540} y={650} texto="INVISÍVEL" cor="red" size={120} rot={-6} />,
      selo: (t) => <Selo t={t} at={0.02} texto={t > c.h_procura - 0.1 ? "BUSCA: ATÉ R$ 500 MIL" : "À VENDA"} size={50} />,
    },
    {
      id: "2 a busca", a: t2, b: t3, clima: "dados", vin: 0.78, push: 0.012, hits: [c.t_limite, c.t_buscar, c.t_aparecem, c.t_nao], punch: [{ at: c.t_nao, s: 1.06 }],
      svg: (t) => { const r = t > c.t_aparecem - 0.35; return (
        <>
          <Pop t={t} at={t2 - 0.05} x={540} y={630}><Tela id="b1">
            {!r ? <g><Campo y={-110} k="Preço até" v={t > c.t_limite - 0.2 ? "R$ 500 mil" : ""} on={t > c.t_limite - 0.2} /><g transform={`translate(0 80) scale(${1 - 0.08 * prog(t, c.t_buscar - 0.1, 0.1)})`}><rect x={-200} y={-56} width={400} height={112} rx={56} fill={A.hex} stroke={INK} strokeWidth={9} /><Tx y={22} s={62} cor={DS.cor.acento.ink}>BUSCAR</Tx></g></g>
              : <g>{["R$ 470 mil", "R$ 490 mil", "R$ 498 mil"].map((k, i) => <g key={k} opacity={prog(t, c.t_aparecem - 0.3 + i * 0.14, 0.18)} transform={`translate(${-236 + i * 236} -8)`}><g transform="translate(0 -20)"><Ape t={t + i} s={0.72} /></g><rect x={-108} y={118} width={216} height={64} rx={12} fill="#F4F4F2" stroke={INK} strokeWidth={6} /><Tx y={162} s={36}>{k}</Tx></g>)}</g>}
          </Tela></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.comprador} seed={2} acentos={ac} humor="feliz" olhar={0.3 * Math.sin(t * 3)} braco={gesto(t, c.t_buscar - 0.4, 40, 150)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.t_nao - 0.15} x={540} y={862} texto="O SEU, NÃO" cor="red" size={86} rot={-4} />,
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O COMPRADOR BUSCA" size={52} />,
    },
    {
      id: "3 do lado de fora", a: t3, b: t4, clima: "tensao", vin: 0.82, push: 0.014, hits: [c.p_foto, c.p_fora], punch: [{ at: c.p_fora, s: 1.05 }],
      svg: (t) => (
        <>
          <g transform="translate(320 640) scale(0.6)"><rect x={-300} y={-360} width={600} height={720} rx={54} fill="#22252C" stroke={INK} strokeWidth={16} /><rect x={-266} y={-326} width={532} height={652} rx={30} fill="#3A4A60" stroke={INK} strokeWidth={10} />{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${-126 + (i % 2) * 252} ${-160 + Math.floor(i / 2) * 310})`}><Ape t={t + i} s={0.72} /></g>)}</g>
          <g transform={`translate(${790 - 14 * Math.abs(Math.sin(t * 9)) * prog(t, c.p_fora - 1.0, 0.3)} 640)`}><Ape t={t} s={0.98} humor={t > c.p_fora - 0.9 ? "triste" : "feliz"} preco="R$ 505 mil" bate={prog(t, c.p_fora - 1.0, 0.3)} /></g>
          <Personagem t={t} x={540} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.4} braco={gesto(t, c.p_foto - 0.2, 10, 60)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.p_fora - 0.1} x={540} y={862} texto="FORA DA TELA" cor="red" size={78} rot={-3} />,
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="FOTO BOA, TEXTO BOM" cor="red" size={50} />,
    },
    {
      id: "4 o filtro recusou", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.014, hits: [c.v_recusou, c.v_filtro], punch: [{ at: c.v_filtro, s: 1.07 }],
      svg: (t) => { const q = prog(t, c.v_filtro - 0.35, 0.45); return (
        <>
          <Pop t={t} at={t4 - 0.05} x={540} y={640}><g stroke={INK} strokeWidth={12} strokeLinejoin="round"><path d="M-280 -60 H280 L70 130 V240 L-70 190 V130 Z" fill="#59606E" /><rect x={-300} y={-100} width={600} height={64} rx={16} fill="#8C939F" /><Tx y={56} s={54} cor="#F4F4F2">ATÉ 500</Tx></g></Pop>
          <g transform={`translate(${540 + 300 * q} ${480 + 110 * q - 60 * Math.sin(q * Math.PI)}) rotate(${26 * q})`}><Ape t={t} s={0.52} humor={q > 0.1 ? "espanto" : "feliz"} preco="R$ 505 mil" /></g>
          <Personagem t={t} x={540} y={FLOOR} s={0.86} v={VIS.comprador} seed={2} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, c.v_recusou - 0.3, 10, 60)} bracoE={-gesto(t, c.v_recusou - 0.3, 10, 60)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.v_filtro - 0.1} x={540} y={858} texto="FILTRO RECUSOU" cor="red" size={80} rot={-4} />,
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NÃO FOI O CLIENTE" cor="green" size={52} />,
    },
    {
      id: "5 o teste", a: t5, b: t6, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_procure, c.a_redondo, c.a_quartos, c.a_vaga, c.a_bairro], punch: [{ at: c.a_bairro, s: 1.04 }],
      svg: (t) => (
        <>
          {t < c.a_redondo - 0.55 ? <Pop t={t} at={t5 - 0.05} x={520} y={600}><Lupa s={1.9} /></Pop> : <Pop t={t} at={c.a_redondo - 0.55} x={540} y={630}><Tela id="b2">{([["Valor redondo", "R$ 500 mil", c.a_redondo], ["Quartos", "2", c.a_quartos], ["Vaga", "1", c.a_vaga], ["Bairro", "Centro", c.a_bairro]] as [string, string, number][]).map(([k, v, at], i) => <Campo key={k} y={-160 + i * 107} k={k} v={v} on p={prog(t, at - 0.3, 0.2)} w={690} />)}</Tela></Pop>}
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="feliz" braco={gesto(t, c.a_procure - 0.3, 10, 150)} />
        </>
      ),
      html: (t) => (<>{t < c.a_redondo - 0.6 ? <Etiqueta t={t} at={c.a_procure - 0.1} x={540} y={860} texto="PROCURE O SEU" cor="green" size={60} /> : null}</>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="O TESTE DE HOJE" cor="green" />,
    },
    {
      id: "6 o campo vazio", a: t6, b: t7, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_sumir, c.a_campo], punch: [{ at: c.a_campo, s: 1.05 }],
      svg: (t) => { const k = prog(t, c.a_campo + 0.1, 0.25); return (
        <>
          <Pop t={t} at={t6 - 0.05} x={540} y={620}><Tela id="b3"><Tx y={-140} s={50} cor="#F4F4F2">Cadastro do imóvel</Tx><Campo y={-50} k="Quartos" v="2" w={690} /><Campo y={62} k="Vaga" v={k > 0.5 ? "1" : "?"} on={k > 0.5} w={690} /><Campo y={172} k="Bairro" v="Centro" w={690} />{k < 0.5 && t > c.a_campo - 0.7 ? <rect x={-345} y={16} width={690} height={92} rx={18} fill="none" stroke={DS.cor.alerta.fundo} strokeWidth={14} /> : null}</Tela></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor={k > 0.5 ? "feliz" : "espanto"} braco={gesto(t, c.a_campo - 0.4, 10, 150)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.a_campo + 0.15} x={540} y={812} texto="COMPLETE" cor="green" size={84} rot={-3} />,
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="SUMIU? CONFIRA" cor="green" />,
    },
    {
      id: "7 mostre ao dono", a: t7, b: t8, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_dono, c.a_dono + 1.0], punch: [{ at: c.a_dono, s: 1.04 }],
      svg: (t) => (
        <>
          {([["R$ 500 mil", "aparece", -1], ["R$ 505 mil", "não aparece", 1]] as [string, string, number][]).map(([k, v, l]) => <Pop key={k} t={t} at={t7 + (l > 0 ? 0.25 : 0.05)} x={540 + l * 215} y={600}><g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-200} y={-120} width={400} height={240} rx={24} fill={l < 0 ? A.hex : "#E8E2D6"} /><Tx y={-10} s={64} cor={l < 0 ? DS.cor.acento.ink : INK}>{k}</Tx><Tx y={68} s={46} cor={l < 0 ? DS.cor.acento.ink : INK}>{v}</Tx></g></Pop>)}
          <Personagem t={t} x={300} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, t7 + 0.1, 10, 130)} />
          <Personagem t={t} x={785} y={FLOOR} s={0.86} v={VIS.lider} flip seed={6} humor={t > c.a_dono + 0.8 ? "feliz" : "espanto"} olhar={0.5} braco={gesto(t, c.a_dono + 0.7, 10, 110)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.a_dono + 0.75} x={540} y={850} texto="DECIDAM JUNTOS" cor="green" size={80} rot={-3} />,
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="É O PREÇO?" cor="green" />,
    },
    {
      id: "8 alguém viu", a: t8, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_ligou, c.d_viu], punch: [{ at: c.d_viu, s: 1.06 }],
      svg: (t) => { const k = prog(t, c.d_viu - 0.8, 0.5); return (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <g transform="translate(540 630)"><Tela id="b4">{[-1, 1].map((l) => <g key={l} transform={`translate(${l * 258} 10)`}><Ape t={t + l} s={0.76} /></g>)}<g transform={`translate(0 ${10 + 420 * (1 - k)})`}><Ape t={t} s={0.98} /><rect x={-170} y={-236} width={340} height={424} rx={22} fill="none" stroke={A.hex} strokeWidth={14} /></g></Tela></g>
          <Personagem t={t} x={300} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor={k > 0.5 ? "feliz" : "neutro"} olhar={0.4} braco={gesto(t, c.d_viu - 0.4, 10, 150)} />
          <Personagem t={t} x={785} y={FLOOR} s={0.86} v={VIS.comprador} flip seed={2} humor={k > 0.5 ? "feliz" : "neutro"} olhar={0.4} braco={gesto(t, c.d_viu - 0.2, 10, 130)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.d_viu - 0.1} x={540} y={862} texto="ALGUÉM VIU?" cor="green" size={84} rot={-3} />,
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ANTES DE TUDO" cor="green" />,
      flash: c.d_viu,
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
