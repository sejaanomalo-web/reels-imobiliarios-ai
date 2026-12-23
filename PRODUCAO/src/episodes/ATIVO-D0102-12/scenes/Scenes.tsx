import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Contorno, LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0102-12 — "Dez reais por mensagem" (grade 02/01/2027 · 12h · E SE…? · Planta técnica v2).
 * Folha 1: a mensagem ganha etiqueta de preço → vira extrato, linha por linha → o total corre e NADA DE NOVO → o preço real: um olho,
 * a atenção do cliente (alvo do mergulho). Folha 2: parede com três portas; só passa a mensagem que leva imóvel, resposta ou próximo passo.
 * Premissa hipotética; valores ilustrativos.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const TELA = { x: 90, y: 60, w: 900, h: 744 };
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 24, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.06em" opacity={fade(p)}>{texto}</text>
);
/** Carimbo retangular que bate na folha. */
const Bate: React.FC<{ x: number; y: number; w: number; h?: number; l1: string; l2?: string; p: number; cor: string; rot?: number; size?: number }> = ({ x, y, w, h = 130, l1, l2, p, cor, rot = -4, size = 42 }) => (
  p > 0.01 ? <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${1 + 0.5 * (1 - clamp01(p * 1.4))})`} opacity={fade(p)}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={10} fill="rgba(7,8,10,0.95)" stroke={cor} strokeWidth={TRACO + 3} />
    <text y={l2 ? -4 : size * 0.36} textAnchor="middle" fill={cor} fontFamily={M} fontWeight={700} fontSize={size}>{l1}</text>
    {l2 ? <text y={44} textAnchor="middle" fill={cor} fontFamily={M} fontWeight={700} fontSize={size}>{l2}</text> : null}
  </g> : null
);

/** Balão de mensagem em linha de projeto, centrado em (x, y). */
export const Msg: React.FC<{ x: number; y: number; w: number; h: number; p?: number; cor: string; texto?: string; size?: number; traco?: number }> = ({ x, y, w, h, p = 1, cor, texto, size = 40, traco = TRACO + 1 }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M${-w / 2 + 22} ${-h / 2} H${w / 2 - 22} q22 0 22 22 V${h / 2 - 22} q0 22 -22 22 H${-w / 2 + h * 0.62} L${-w / 2 + h * 0.2} ${h / 2 + h * 0.26} V${h / 2} H${-w / 2 + 22} q-22 0 -22 -22 V${-h / 2 + 22} q0 -22 22 -22 Z`} fill="rgba(7,8,10,0.92)" stroke={cor} strokeWidth={traco} strokeLinejoin="round" pathLength={1} strokeDasharray={`${p} 1.01`} />
    {texto ? <text y={size * 0.35} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={size} opacity={fade(p)}>{texto}</text> : null}
  </g>
);
/** Etiqueta de preço pendurada por um fio. */
export const EtiquetaPreco: React.FC<{ x: number; y: number; texto: string; p: number; cor: string; rot?: number; s?: number }> = ({ x, y, texto, p, cor, rot = 0, s = 1 }) => (
  p > 0.01 ? <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} opacity={fade(p)}>
    <path d="M0 0 V54" stroke={cor} strokeWidth={4} /><path d="M0 48 L58 92 V200 q0 16 -16 16 H-42 q-16 0 -16 -16 V92 Z" transform="translate(0 0) scale(2.1 1)" fill="rgba(7,8,10,0.96)" stroke={cor} strokeWidth={TRACO} strokeLinejoin="round" /><circle cy={80} r={10} fill="none" stroke={cor} strokeWidth={5} />
    <text y={174} textAnchor="middle" fill={cor} fontFamily={M} fontWeight={700} fontSize={62}>{texto}</text>
  </g> : null
);

/* ------------------------------------------------ 1 · o extrato ------------------------------------------------ */
const FRASES = ["“Oi, sumido”", "“Só passando para saber”", "“Bom dia” com flor", "“E aí, alguma novidade?”", "“Viu minha mensagem?”", "“Oi, tudo bem?”"];
const OLHO = { x: 540, y: 400 };
const CARD = { x: 450, y: 326, w: 180, h: 149 };
const LH = 88;
export const Extrato: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_enviar - 1.0, 0.8, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA);
  const gancho = 1 - prog(t, c.t_sumido - 0.7, 0.4);
  const ext = prog(t, c.t_sumido - 0.45, 0.45) * (1 - prog(t, c.v_preco - 0.75, 0.4));
  const vir = prog(t, c.v_preco - 0.5, 0.5);
  /* linhas lançadas: 3 na fala, depois o mês corre */
  const n = prog(t, c.t_sumido - 0.1, 0.25) + prog(t, c.t_saber - 0.1, 0.25) + prog(t, c.t_flor - 0.1, 0.25) + 61 * prog(t, c.p_fim - 0.1, c.p_gastado - c.p_fim + 0.4, ease.inOut);
  const off = Math.max(0, n - 5) * LH;
  const total = Math.round(n) * 10;
  const bat = (i: number) => (i < 3 ? prog(t, [c.t_dez, c.t_mais, c.t_outros][i] - 0.12, 0.2) : 1);
  const ate = prog(t, c.v_atencao - 0.2, 0.5);
  const abre = prog(t, c.v_preco - 0.35, 0.7, ease.out) * (1 - 0.9 * Math.max(0, 1 - Math.abs(t - (c.v_atencao - 0.32)) / 0.14));
  const preco = t > c.h_dez - 0.15;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[
        { t: 0, s: 1.1, y: 10 },
        { t: c.h_cliente, s: 1.02, e: ease.inOut },
        { t: c.h_dez, s: 1.06, y: -14, e: ease.inOut },
        { t: c.t_sumido, s: 1.0, y: 0, e: ease.inOut },
        { t: c.p_fim, s: 1.0 },
        { t: c.p_novo, s: 1.05, e: ease.inOut },
        { t: c.v_preco, s: 1.0, e: ease.inOut },
      ]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              {/* a mensagem com etiqueta */}
              <g opacity={gancho} transform={`translate(${900 * prog(t, c.h_cliente + 0.3, 0.01) * 0} 0)`}>
                <Msg x={540} y={270} w={700} h={260} p={prog(t, -0.5, 0.9, ease.out)} cor={LINHA} texto="“Oi, sumido”" size={84} />
                <EtiquetaPreco x={690} y={400} texto={preco ? "R$ 10" : "R$ ?"} p={prog(t, c.h_mensagem - 0.2, 0.35)} cor={preco ? C.warn : C.text} rot={7 * Math.sin(t * 2.4) * (1 - 0.6 * prog(t, 1.5, 2))} s={1.25 + 0.12 * Math.max(0, 1 - Math.abs(t - c.h_dez) / 0.25)} />
                <Rot x={330} y={560} texto="CADA ENVIO" p={prog(t, c.h_mensagem, 0.4)} cor={C.text} size={36} />
                <path d="M452 548 H540" stroke={C.text} strokeWidth={5} strokeDasharray="10 9" opacity={prog(t, c.h_mensagem + 0.1, 0.4)} />
              </g>
              {/* o extrato do mês */}
              {ext > 0.001 ? (
                <g opacity={ext}>
                  <defs><clipPath id="extD0102"><rect x={110} y={176} width={860} height={446} /></clipPath></defs>
                  <Contorno {...TELA} p={prog(t, c.t_sumido - 0.5, 0.7, ease.out)} />
                  <Rot x={140} y={136} texto="EXTRATO DE MENSAGENS" p={1} cor={C.text} size={36} anchor="start" />
                  <line x1={90} y1={168} x2={990} y2={168} stroke={LINHA} strokeWidth={TRACO * 0.7} opacity={0.7} />
                  <g clipPath="url(#extD0102)">
                    {Array.from({ length: 64 }, (_, i) => {
                      const y = 238 + i * LH - off; const k = clamp01(n - i);
                      if (k <= 0 || y < 120 || y > 720) return null;
                      return (
                        <g key={i} opacity={fade(k)}>
                          <text x={140} y={y} fill={C.text} fontFamily={F.sans} fontWeight={800} fontSize={42}>{FRASES[i % 6]}</text>
                          <text x={940} y={y} textAnchor="end" fill={C.warn} fontFamily={M} fontWeight={700} fontSize={42} opacity={bat(i)}>−R$ 10</text>
                          <line x1={140} y1={y + 28} x2={940} y2={y + 28} stroke={LINHA} strokeWidth={TRACO * 0.5} opacity={0.3} />
                        </g>
                      );
                    })}
                  </g>
                  <line x1={90} y1={640} x2={990} y2={640} stroke={LINHA} strokeWidth={TRACO * 0.7} opacity={0.7} />
                  <Rot x={140} y={744} texto="TOTAL" p={1} cor={C.text} size={46} anchor="start" />
                  <text x={940} y={752} textAnchor="end" fill={C.warn} fontFamily={M} fontWeight={700} fontSize={82}>R$ {total}</text>
                  <Bate x={540} y={405} w={620} h={130} l1="NADA DE NOVO" p={prog(t, c.p_novo - 0.45, 0.3)} cor={C.warn} rot={-5} size={68} />
                </g>
              ) : null}
              {/* o preço real: a atenção */}
              {vir > 0.001 ? (
                <g opacity={vir}>
                  <path d={`M190 ${OLHO.y} Q540 ${OLHO.y - 470 * abre} 890 ${OLHO.y} Q540 ${OLHO.y + 470 * abre} 190 ${OLHO.y} Z`} fill="rgba(7,8,10,0.6)" stroke={ate > 0.5 ? A.hex : LINHA} strokeWidth={TRACO + 3} strokeLinejoin="round" />
                  <g opacity={clamp01(abre * 1.6 - 0.5)}><circle cx={OLHO.x} cy={OLHO.y} r={160} fill={aa(0.12 * ate)} stroke={ate > 0.5 ? A.hex : LINHA} strokeWidth={TRACO + 2} />{Array.from({ length: 24 }, (_, i) => { const a = (i * Math.PI) / 12; return <line key={i} x1={540 + 132 * Math.cos(a)} y1={400 + 132 * Math.sin(a)} x2={540 + 152 * Math.cos(a)} y2={400 + 152 * Math.sin(a)} stroke={ate > 0.5 ? A.hex : LINHA} strokeWidth={5} />; })}</g>
                  <Rot x={540} y={730} texto="A ATENÇÃO DO CLIENTE" p={ate} cor={A.hex} size={46} />
                </g>
              ) : null}
            </g>
            <g opacity={clamp01(abre * 1.6 - 0.5) * vir}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill="rgba(7,8,10,0.95)" stroke={ate > 0.5 ? A.hex : LINHA} strokeWidth={TRACO} /><Msg x={540} y={392} w={110} h={62} cor={ate > 0.5 ? A.hex : LINHA} traco={5} /></g>
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_sumido - 0.65, 0.2))} size={58}>CADA MENSAGEM: <R>{preco ? "R$ 10" : "R$ ?"}</R></TituloFolha>
      <TituloFolha p={prog(t, c.t_sumido - 0.4, 0.35) * (1 - prog(t, c.p_novo - 0.7, 0.2))} size={58}>O EXTRATO <R>DO MÊS</R></TituloFolha>
      <TituloFolha p={prog(t, c.p_novo - 0.45, 0.35) * (1 - prog(t, c.v_preco - 0.7, 0.2))} size={58}>E NADA <R>DE NOVO</R></TituloFolha>
      <TituloFolha p={prog(t, c.v_preco - 0.45, 0.35) * (1 - prog(t, c.a_enviar - 0.75, 0.2))} size={58}>O PREÇO É <G>A ATENÇÃO</G></TituloFolha>
      <SeloPlanta texto="HIPÓTESE · VALORES ILUSTRATIVOS" p={prog(t, c.t_dez, 0.4) * (1 - prog(t, c.v_preco - 0.8, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · as três portas ------------------------------------------------ */
const PORTAS = [
  { x: 240, l: ["IMÓVEL", "QUE COMBINA"], cue: "a_imovel" },
  { x: 540, l: ["RESPOSTA", "QUE ELE PEDIU"], cue: "a_resposta" },
  { x: 840, l: ["PRÓXIMO PASSO", "COM DATA"], cue: "a_passo" },
];
const PAREDE = 560;
const Ico: React.FC<{ i: number; x: number; y: number; cor: string }> = ({ i, x, y, cor }) => (
  <g transform={`translate(${x} ${y})`} fill="none" stroke={cor} strokeWidth={TRACO + 2} strokeLinejoin="round" strokeLinecap="round">
    {i === 0 ? <path d="M-46 44 V-6 L0 -46 L46 -6 V44 Z M-13 44 V12 H13 V44" /> : i === 1 ? <path d="M-50 -38 H50 V26 H-8 L-32 48 V26 H-50 Z M-22 -6 L-6 8 L22 -18" /> : <path d="M-46 -34 H46 V44 H-46 Z M-46 -10 H46 M-24 -46 V-26 M24 -46 V-26 M-14 18 L-3 28 L18 6" />}
  </g>
);
export const Portas: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_enviar - 0.25;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const base = prog(t, ini, 0.7, ease.out);
  const fecha = prog(t, c.a_espere - 1.5, 0.4) * (1 - prog(t, c.d_menos - 0.4, 0.4));
  const fim = prog(t, c.d_leitura - 0.35, 0.5);
  const vazia = prog(t, c.a_espere - 1.2, 0.7, ease.out);
  const bateu = prog(t, c.a_espere - 0.5, 0.4);
  const some = 1 - prog(t, c.d_menos - 0.5, 0.35);
  const cli = { x: 540, y: 175 };
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_tres, s: 1.0 }, { t: c.a_resposta, s: 1.03, y: 8, e: ease.inOut }, { t: c.a_espere, s: 1.03, y: -10, e: ease.inOut }, { t: c.d_menos, s: 1.0, y: 0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={base} tom={fim > 0.5 ? "accent" : "linha"} />
          {/* o cliente, do outro lado da parede */}
          <g opacity={base} transform={`translate(${cli.x} ${cli.y})`} fill={fim > 0.5 ? aa(0.22) : "rgba(7,8,10,0.94)"} stroke={fim > 0.5 ? A.hex : C.text} strokeWidth={TRACO + 1} strokeLinejoin="round"><circle cy={-52} r={30} /><path d="M-56 48 q0 -64 56 -64 q56 0 56 64 Z" /></g>
          <Rot x={640} y={176} texto={fim > 0.5 ? "ELE LÊ" : "O CLIENTE"} p={base} cor={fim > 0.5 ? A.hex : C.text} size={36} anchor="start" />
          {/* a parede com três vãos */}
          {[[90, 170], [310, 470], [610, 770], [910, 990]].map(([a, z]) => <rect key={a} x={a} y={PAREDE - 11} width={(z - a) * base} height={22} fill={LINHA} opacity={0.9} />)}
          {PORTAS.map((q, i) => {
            const p = prog(t, c[q.cue] - 0.25, 0.4);
            const ab = p * (1 - fecha);
            const viaja = prog(t, c[q.cue] - 0.1, 0.75, ease.inOut);
            const ang = (-88 * ab * Math.PI) / 180;
            const cor = p > 0.5 ? A.hex : LINHA;
            const repete = fim > 0 ? ((t - c.d_leitura) * 0.9 + i * 0.33 + 3) % 1 : 0;
            const yM = 690 - 150 * viaja;
            return (
              <g key={q.cue} opacity={base}>
                <line x1={q.x - 70} y1={PAREDE} x2={q.x - 70 + 140 * Math.cos(ang)} y2={PAREDE + 140 * Math.sin(ang)} stroke={cor} strokeWidth={TRACO + 5} strokeLinecap="round" />
                <path d={`M${q.x + 70} ${PAREDE} A140 140 0 0 0 ${q.x - 70} ${PAREDE - 140}`} fill="none" stroke={cor} strokeWidth={3} strokeDasharray="8 9" opacity={0.7 * ab} />
                <g opacity={0.28 + 0.72 * p}>
                  <Ico i={i} x={q.x} y={330} cor={cor} />
                  <text x={q.x} y={442} textAnchor="middle" fill={p > 0.5 ? C.text : C.muted} stroke="rgba(7,8,10,0.9)" strokeWidth={8} paintOrder="stroke" fontFamily={F.sans} fontWeight={800} fontSize={34}>{q.l[0]}</text>
                  <text x={q.x} y={482} textAnchor="middle" fill={p > 0.5 ? C.text : C.muted} stroke="rgba(7,8,10,0.9)" strokeWidth={8} paintOrder="stroke" fontFamily={F.sans} fontWeight={800} fontSize={34}>{q.l[1]}</text>
                </g>
                {viaja > 0.01 && viaja < 1 ? <Msg x={q.x} y={yM} w={104} h={60} cor={A.hex} /> : null}
                <path d={`M${q.x} 268 L${540 + (i - 1) * 74} ${i === 1 ? 240 : 206}`} stroke={A.hex} strokeWidth={TRACO} strokeDasharray="12 10" opacity={prog(t, c[q.cue] + 0.5, 0.35)} />
                {fim > 0.01 ? <circle cx={q.x + (540 + (i - 1) * 74 - q.x) * repete} cy={268 + ((i === 1 ? 240 : 206) - 268) * repete} r={13} fill={A.hex} opacity={fim} /> : null}
              </g>
            );
          })}
          <Rot x={540} y={700} texto="A MENSAGEM LEVA O QUÊ?" p={prog(t, c.a_enviar + 0.2, 0.4) * (1 - prog(t, c.a_imovel - 0.4, 0.3))} cor={C.text} size={40} />
          {/* a mensagem vazia para na parede */}
          {vazia > 0.01 && some > 0.01 ? <g opacity={some}><Msg x={540} y={760 - 105 * vazia + 34 * bateu} w={330} h={84} cor={C.warn} texto="“Oi, sumido”" size={42} /></g> : null}
          <Bate x={800} y={752} w={330} h={84} l1="ESPERE" p={prog(t, c.a_espere - 0.12, 0.3) * some} cor={C.warn} rot={-4} size={50} />
          <Rot x={540} y={700} texto="POUCAS E ÚTEIS" p={prog(t, c.d_menos - 0.1, 0.4)} cor={A.hex} size={50} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.a_espere - 1.4, 0.2))} size={58}>LEVA <G>UMA DAS TRÊS?</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_espere - 1.15, 0.35) * (1 - prog(t, c.d_menos - 0.45, 0.2))} size={58}>VAZIA <R>NÃO PASSA</R></TituloFolha>
      <TituloFolha p={prog(t, c.d_menos - 0.2, 0.35)} size={58}>MANDE MENOS, <G>DIGA MAIS</G></TituloFolha>
    </div>
  );
};
