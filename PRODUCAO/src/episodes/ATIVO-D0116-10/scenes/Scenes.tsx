import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, Casa, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0116-10 — "Cinco Joões na agenda" (grade 16/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O telefone toca e é "o João" → cinco linhas iguais → o disfarce → apartamento, permuta ou encanador → ele lembra, você não →
 * quatro palavras no contato (nome, o que procura, bairro, mês) → a ligação atendida pelo assunto. Situação e nomes fictícios.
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
const ENC = { ...VIS.B, terno: "#59606E", sombraTerno: "#4A505C", gravata: undefined, cabeloTipo: "careca" as const };
const TRO = { ...VIS.comprador, cabeloTipo: "coque" as const, terno: "#8A6448", sombraTerno: "#73523A" };
const RED = DS.cor.alerta.fundo;
/** Celular em pé tocando, com o nome do contato em uma ou mais linhas. */
export const Tocando: React.FC<{ t: number; linhas: string[]; claro?: boolean; s?: number }> = ({ t, linhas, claro = false, s = 1 }) => <g transform={`scale(${s}) rotate(${4 * Math.sin(t * 34) * (Math.sin(t * 5) > 0 ? 1 : 0.15)})`} stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={-170} y={-215} width={340} height={430} rx={46} fill="#22252C" /><rect x={-144} y={-186} width={288} height={372} rx={26} fill={claro ? A.hex : "#3A4A60"} />{linhas.map((k, i) => <Tx key={k} y={(linhas.length > 1 ? -112 : -60) + i * 68} s={linhas.length > 1 ? (i ? 46 : 66) : 82} cor={claro ? DS.cor.acento.ink : "#F4F4F2"}>{k}</Tx>)}<circle cx={-70} cy={124} r={40} fill={RED} /><circle cx={70} cy={124} r={40} fill={claro ? "#F4F4F2" : A.hex} /></g>;
/** Lista de contatos iguais; `n` linhas visíveis. */
export const Agenda: React.FC<{ n: number; erro?: boolean }> = ({ n, erro = false }) => <g stroke={INK} strokeWidth={10}><rect x={-330} y={-225} width={660} height={450} rx={34} fill="#22252C" strokeWidth={12} />{[0, 1, 2, 3, 4].map((i) => i < n ? <g key={i} transform={`translate(0 ${-164 + i * 82})`}><rect x={-298} y={-35} width={596} height={70} rx={16} fill={erro ? RED : "#F4F4F2"} strokeWidth={6} /><circle cx={-252} r={22} fill="#8C939F" strokeWidth={5} /><Tx x={-120} y={20} s={56} cor={erro ? "#F4F4F2" : INK}>João</Tx></g> : null)}</g>;
/** Cartão do contato completo; `p` por linha. */
const Contato: React.FC<{ p: number[] }> = ({ p }) => { const L = [["NOME", "João"], ["PROCURA", "2 quartos"], ["BAIRRO", "Centro"], ["MÊS", "janeiro"]]; return <g stroke={INK} strokeWidth={10}><rect x={-410} y={-228} width={820} height={456} rx={34} fill="#22252C" strokeWidth={12} />{L.map(([a, b], i) => <g key={a} transform={`translate(0 ${-162 + i * 108})`}><rect x={-376} y={-46} width={752} height={92} rx={18} fill={p[i] > 0.5 ? A.hex : "#59606E"} strokeWidth={6} /><Tx x={-215} y={18} s={48} cor={p[i] > 0.5 ? DS.cor.acento.ink : "#F4F4F2"}>{a}</Tx>{p[i] > 0.5 ? <Tx x={155} y={22} s={64} cor={DS.cor.acento.ink}>{b}</Tx> : null}</g>)}</g>; };
/** Setas da permuta e cano com gota. */
const Troca: React.FC = () => <g fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round">{[INK, "#F4F4F2"].map((k) => <g key={k} stroke={k} strokeWidth={k === INK ? 34 : 16}><path d="M-80 -34 H70 L36 -68 M70 -34 L36 0" /><path d="M80 46 H-70 L-36 12 M-70 46 L-36 80" /></g>)}</g>;
const Cano: React.FC = () => <g stroke={INK} strokeWidth={11} strokeLinejoin="round"><path d="M-90 -50 H40 V40 H-10 V0 H-90 Z" fill="#8C939F" /><rect x={-24} y={32} width={78} height={28} rx={8} fill="#59606E" /><path d="M15 76 Q42 112 15 126 Q-12 112 15 76 Z" fill="#8FA7B8" strokeWidth={8} /></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_aqui - 0.62;
  const t3 = c.h_cinco - 1.05;
  const t4 = c.t_responde - 0.4;
  const t5 = c.t_torce - 0.4;
  const t6 = c.p_apartamento - 1.25;
  const t7 = c.p_iguais - 1.35;
  const t8 = c.v_lembra - 0.4;
  const t9 = c.v_sabe - 0.75;
  const t10 = c.a_quatro - 2.1;
  const t11 = c.a_dois - 0.95;
  const t12 = c.a_segundos - 0.7;
  const t13 = c.d_ligar - 0.7;
  const t14 = c.d_aquele - 1.2;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 toca", a: 0, b: t2, clima: "evento", vin: 0.82, push: 0.018, hits: [c.h_telefone], punch: [{ at: c.h_telefone, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={-0.4} x={540} y={650}><Tocando t={t} linhas={["João"]} s={1.05} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, 0.1, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="O TELEFONE TOCA" size={54} />,
    },
    {
      id: "2 é o João", a: t2, b: t3, clima: "dilema", vin: 0.82, push: 0.014, hits: [c.h_aqui], punch: [{ at: c.h_aqui + 0.5, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t2 + 0.05} x={440} y={620}><Balao w={760} h={270} t={t} bico={-0.3}><Tx y={36} s={92}>Aqui é o João!</Tx></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, t2 + 0.1, 10, 165)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} humor="espanto" olhar={0.6} />
          {t > c.h_aqui + 0.7 ? <Pop t={t} at={c.h_aqui + 0.7} x={940} y={760}><Tx y={60} s={190} cor={RED}>?</Tx></Pop> : null}
        </>
      ),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="DO OUTRO LADO" />,
    },
    {
      id: "3 cinco Joões", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.02, hits: [c.h_cinco], punch: [{ at: c.h_cinco + 0.6, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t3 - 0.05} x={540} y={650}><Agenda n={1 + Math.floor(Math.max(0, t - c.h_cinco + 0.55) / 0.17)} erro={t > c.h_cinco + 0.85} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.5 * Math.sin(t * 6)} />
          <Suor t={t} x={800} y={1090} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="5 JOÕES NA AGENDA" cor="red" size={54} />,
    },
    {
      id: "4 tudo bem", a: t4, b: t5, clima: "neutra", vin: 0.84, push: 0.012, hits: [c.t_responde], punch: [{ at: c.t_responde + 1.2, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.t_responde - 0.1} x={575} y={630}><Balao w={780} h={280} t={t} bico={0.4}><Tx y={36} s={86}>Oi, João! Tudo bem?</Tx></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={gesto(t, t4, 10, 165)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={-0.4} braco={gesto(t, t4 + 0.1, 10, 165)} />
          <Suor t={t} x={930} y={1100} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="VOCÊ DISFARÇA" />,
    },
    {
      id: "5 torce", a: t5, b: t6, clima: "tensao", vin: 0.78, push: 0.02, hits: [c.t_torce, c.t_imovel], punch: [{ at: c.t_imovel, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} cor="#F4F4F2" p={0.45} />
          <Pop t={t} at={t5 + 0.1} x={540} y={610}><g stroke={INK} strokeWidth={11}><rect x={-400} y={-150} width={800} height={300} rx={150} fill="#F4F4F2" /><circle cx={-60} cy={204} r={32} fill="#F4F4F2" /><circle cx={-30} cy={266} r={18} fill="#F4F4F2" /></g><Tx y={-14} s={72}>Fala o imóvel…</Tx>{t > c.t_imovel - 0.1 ? <Tx y={80} s={72} cor={RED}>fala, vai!</Tx> : null}</Pop>
          <Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.8 * Math.sin(t * 5)} />
          <Suor t={t} x={790} y={1070} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="E TORCE" cor="red" />,
    },
    {
      id: "6 qual João", a: t6, b: t7, clima: "dados", vin: 0.82, push: 0.012, hits: [c.p_apartamento, c.p_permuta, c.p_encanador], punch: [{ at: c.p_encanador, s: 1.05 }],
      svg: (t) => (
        <>
          {([[225, CLI, c.p_apartamento, "APÊ"], [540, TRO, c.p_permuta, "PERMUTA"], [855, ENC, c.p_encanador, "ENCANADOR"]] as [number, typeof CLI, number, string][]).map(([x, v, at, k], i) => t > at - 0.45 ? <g key={k}><Personagem t={t} x={x} y={FLOOR} s={0.84} v={v} seed={2 + i} humor="feliz" olhar={0} braco={gesto(t, at - 0.2, 10, 60)} /><Pop t={t} at={at - 0.25} x={x} y={650}><rect x={-142} y={-150} width={284} height={300} rx={28} fill="#F4F4F2" stroke={INK} strokeWidth={11} /><g transform="translate(0 -34)">{i === 0 ? <g transform="translate(0 86) scale(0.62)"><Casa w={260} /></g> : i === 1 ? <Troca /> : <g transform="scale(0.92)"><Cano /></g>}</g><Tx y={128} s={40}>{k}</Tx></Pop></g> : null)}
        </>
      ),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="QUAL JOÃO?" />,
    },
    {
      id: "7 três iguais", a: t7, b: t8, clima: "dilema", vin: 0.84, push: 0.014, hits: [c.p_iguais], punch: [{ at: c.p_iguais, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t7 - 0.05} x={540} y={680}><Agenda n={5} erro={t > c.p_iguais - 0.15} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.2} braco={gesto(t, c.p_iguais - 0.2, 10, 70)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.p_iguais - 0.15} x={540} y={680} texto="TUDO IGUAL" cor="red" size={108} rot={-6} />,
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="NA AGENDA" />,
    },
    {
      id: "8 ele lembra", a: t8, b: t9, clima: "ganho", vin: 0.76, push: 0.016, hits: [c.v_lembra], punch: [{ at: c.v_lembra, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={820} cor={aa(1)} p={0.8} />
          <Pop t={t} at={t8 + 0.1} x={540} y={620}><Balao w={760} h={260} t={t} bico={0} cor={A.hex}><Tx y={34} s={86} cor={DS.cor.acento.ink}>Lembro de você!</Tx></Balao></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, t8 + 0.1, 10, 140)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ELE" cor="green" />,
      flash: c.v_lembra,
    },
    {
      id: "9 você não", a: t9, b: t10, clima: "tensao", vin: 0.78, push: 0.02, hits: [c.v_sabe], punch: [{ at: c.v_sabe, s: 1.08 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t9 + 0.05} x={540} y={640}><Tx y={140} s={440} cor={RED}>?</Tx></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={gesto(t, c.v_sabe - 0.3, 10, 70)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="VOCÊ NÃO SABE QUEM É" cor="red" size={54} />,
    },
    {
      id: "10 quatro coisas", a: t10, b: t11, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_quatro], punch: [{ at: c.a_quatro, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t10 - 0.05} x={540} y={620}><g stroke={INK} strokeWidth={12}><rect x={-330} y={-130} width={660} height={260} rx={36} fill={t > c.a_quatro - 0.2 ? A.hex : "#F4F4F2"} /></g><Tx y={34} s={t > c.a_quatro - 0.2 ? 104 : 72} cor={t > c.a_quatro - 0.2 ? DS.cor.acento.ink : INK}>{t > c.a_quatro - 0.2 ? "4 COISAS" : "Contato novo"}</Tx></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.a_quatro - 0.2, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NO PRÓXIMO CONTATO" cor="green" size={52} />,
    },
    {
      id: "11 o contato completo", a: t11, b: t12, clima: "explicacao", vin: 0.76, push: 0.008, hits: [c.a_dois, c.a_centro, c.a_janeiro], punch: [{ at: c.a_janeiro, s: 1.04 }, { at: c.a_mes, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t11 - 0.05} x={540} y={680}><g transform="scale(0.92)"><Contato p={[prog(t, c.a_dois - 0.75, 0.15), prog(t, c.a_dois - 0.1, 0.15), prog(t, c.a_centro - 0.1, 0.15), prog(t, c.a_janeiro - 0.1, 0.15)]} />{(() => { const k = t > c.a_mes - 0.15 ? 3 : t > c.a_mes - 1.1 ? 2 : t > c.a_procura - 0.5 ? 1 : t > c.a_nome - 0.1 ? 0 : -1; return k < 0 ? null : <rect x={-392} y={-224 + k * 108} width={784} height={124} rx={26} fill="none" stroke="#F4F4F2" strokeWidth={12} />; })()}</g></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.3 * Math.sin(t * 2)} braco={gesto(t, c.a_dois - 0.3, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="SALVE ASSIM" cor="green" />,
    },
    {
      id: "12 dez segundos", a: t12, b: t13, clima: "explicacao", vin: 0.78, push: 0.016, hits: [c.a_segundos], punch: [{ at: c.a_segundos, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t12 - 0.05} x={540} y={630}><g stroke={INK} strokeWidth={14}><rect x={-34} y={-232} width={68} height={52} rx={10} fill="#8C939F" /><circle r={184} fill="#F4F4F2" /><path d={`M0 0 L${130 * Math.sin((t - t12) * 0.9)} ${-130 * Math.cos((t - t12) * 0.9)}`} stroke={RED} strokeWidth={16} strokeLinecap="round" /></g><Tx y={118} s={74}>10 s</Tx><circle r={18} fill={INK} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.a_segundos + 0.9, 150, 20)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ANTES DE GUARDAR O CELULAR" cor="green" size={46} />,
    },
    {
      id: "13 toca de novo", a: t13, b: t14, clima: "evento", vin: 0.8, push: 0.018, hits: [c.d_ligar], punch: [{ at: c.d_ligar, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t13 - 0.05} x={540} y={650}><Tocando t={t} linhas={["João", "2 quartos", "Centro"]} claro s={1.05} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.d_ligar - 0.2, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="QUANDO ELE LIGAR" cor="green" size={54} />,
    },
    {
      id: "14 atende pelo assunto", a: t14, b: tFim, clima: "ganho", vin: 0.74, push: 0.012, hits: [c.d_aquele], punch: [{ at: c.d_aquele, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={940} cor={aa(1)} p={0.75} />
          <Pop t={t} at={t14 + 0.1} x={560} y={620}><Balao w={840} h={340} t={t} bico={0.4} cor={A.hex}><Tx y={t > c.d_aquele - 0.3 ? -30 : 34} s={86} cor={DS.cor.acento.ink}>Oi, João!</Tx>{t > c.d_aquele - 0.3 ? <Tx y={74} s={66} cor={DS.cor.acento.ink}>E o 2 quartos no Centro?</Tx> : null}</Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={gesto(t, c.d_aquele + 0.4, 10, 150)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, t14, 10, 165)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="VOCÊ JÁ SABE QUEM É" cor="green" size={54} />,
      flash: c.d_aquele,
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
