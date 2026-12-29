import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0219-15 — "O QR code que funciona rasgado" (grade 19/02/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Código com o canto arrancado → informação a mais → nasceu na fábrica → o anúncio chega rasgado → repita o essencial e teste → funciona pela metade.
 * O desenho do código é ilustrativo e não leva a nenhum endereço. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
const N = 15, LADO = 28;
const olho = (i: number, j: number) => [[0, 0], [0, N - 5], [N - 5, 0]].some(([a, b]) => i >= a && i < a + 5 && j >= b && j < b + 5);
/** Código ilustrativo (~420 de lado, centro em 0): `ras` 0–1 canto arrancado, `v` 0–1 módulos em verde. */
export const Qrc: React.FC<{ ras?: number; v?: number; suj?: number }> = ({ ras = 0, v = 0, suj = 0 }) => {
  const cor = v > 0.5 ? A.hex : NOIR.branco, o = -(N * LADO) / 2;
  const mods: React.ReactNode[] = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    if (olho(i, j) || (i * 7 + j * 11 + i * j * 3) % 5 > 2) continue;
    const canto = i + j > 21, som = canto ? ras : 0;
    if (som > 0.98) continue;
    mods.push(<rect key={`${i}-${j}`} x={o + j * LADO + 2 + som * 60} y={o + i * LADO + 2 + som * 90} width={LADO - 4} height={LADO - 4} rx={5} fill={cor} opacity={1 - som} />);
  }
  return <g>{mods}{[[0, 0], [0, N - 5], [N - 5, 0]].map(([a, b]) => <g key={`${a}${b}`} transform={`translate(${o + b * LADO} ${o + a * LADO})`}><rect x={9} y={9} width={5 * LADO - 18} height={5 * LADO - 18} rx={18} fill="none" stroke={cor} strokeWidth={17} /><rect x={44} y={44} width={5 * LADO - 88} height={5 * LADO - 88} rx={8} fill={cor} /></g>)}{ras > 0.01 ? <path d="M214 24 L170 60 L186 96 L128 128 L120 176 L72 184 L40 214" {...L} stroke={VIVA} strokeWidth={9} opacity={ras} /> : null}{suj > 0.01 ? <g opacity={suj}><path d="M-60 40 Q-10 -40 60 10 Q120 60 40 100 Q-50 120 -60 40 Z" fill="#59606E" opacity={0.92} /><path d="M-190 -20 L190 -120 M-150 190 L10 120" {...L} stroke={VIVA} strokeWidth={13} /></g> : null}</g>;
};
/** Celular em pé (~150 × 270). */
const Cel: React.FC<{ ok?: number }> = ({ ok = 0 }) => <g><rect x={-78} y={-140} width={156} height={280} rx={28} {...L} stroke={NOIR.branco} strokeWidth={12} fill={FUNDO} /><path d="M-18 -114 H18" {...L} stroke={NOIR.cinza} strokeWidth={7} />{ok > 0.01 ? <g opacity={ok}><circle r={50} fill={A.hex} /><path d="M-24 2 L-6 20 L26 -18" {...L} stroke={DS.cor.acento.ink} strokeWidth={13} /></g> : null}</g>;
/** Anúncio (~360 × 470): foto em cima, dados embaixo; `r` 0–1 parte de baixo arrancada; `v` borda verde. */
export const Anu: React.FC<{ r?: number; v?: number }> = ({ r = 0, v = 0 }) => { const cor = v > 0.5 ? A.hex : NOIR.branco; return <g><path d={r > 0.4 ? "M-180 40 V-205 Q-180 -235 -150 -235 H150 Q180 -235 180 -205 V40 L130 66 L80 34 L20 70 L-40 36 L-100 68 L-140 42 Z" : "M-180 205 V-205 Q-180 -235 -150 -235 H150 Q180 -235 180 -205 V205 Q180 235 150 235 H-150 Q-180 235 -180 205 Z"} {...L} stroke={cor} strokeWidth={12} fill={FUNDO} /><g {...L} stroke={NOIR.branco} strokeWidth={9}><path d="M-140 0 H140" /><rect x={-116} y={-190} width={110} height={100} rx={8} /><path d="M-61 -190 V-90 M-116 -140 H-6" /><path d="M22 0 V-46 Q22 -66 42 -66 H112 Q132 -66 132 -46 V0" /></g>{r < 0.98 ? <g transform={`translate(${70 * r} ${190 * r}) rotate(${22 * r})`} opacity={1 - r}><Tx x={0} y={92} s={46} cor={A.hex}>preço</Tx><Tx x={0} y={146} s={46}>bairro</Tx><Tx x={0} y={200} s={46}>seu nome</Tx></g> : null}</g>; };

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const dad = c.t_sorte - 0.6, fab = c.p_fabrica - 1.5, anu = c.v_rasgado - 2.0, rep = c.a_repita - 0.8, tes = c.a_teste - 1.5, fim = c.d_funciona - 0.95;
  const s1 = w(-0.5, dad - 0.2), s2 = w(dad, fab - 0.2), s3 = w(fab, anu - 0.2), s4 = w(anu, rep - 0.2), s5 = w(rep, tes - 0.2), s6 = w(tes, fim - 0.2), s7 = prog(t, fim, 0.3);
  const ra = prog(t, c.h_pedacinho - 0.4, 0.5, ease.in), le = prog(t, c.h_funciona - 0.6, 0.35, ease.out), ex = prog(t, c.t_informacao - 0.4, 0.4, ease.out), rc = prog(t, c.t_trinta - 1.2, 1.1, ease.inOut);
  const gr = prog(t, c.v_foto + 0.1, 0.6, ease.in), li = (k: number) => prog(t, k - 0.3, 0.35), foc = [c.a_nome + 0.55, c.a_imagem - 0.1, c.a_imagem + 0.9].map((k) => prog(t, k - 0.3, 0.3));
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_pedacinho, s: 1.0, e: ease.inOut }, { t: c.h_funciona, s: 1.02, e: ease.inOut }, { t: c.t_sorte, s: 1.0, e: ease.inOut }, { t: c.t_informacao, s: 1.02, e: ease.inOut }, { t: c.t_trinta, s: 1.0, e: ease.inOut }, { t: c.p_fabrica, s: 1.02, e: ease.inOut }, { t: c.p_sujar, s: 1.0, e: ease.inOut }, { t: c.v_rasgado, s: 1.02, e: ease.inOut }, { t: c.v_foto, s: 1.0, e: ease.inOut }, { t: c.v_preco, s: 1.02, e: ease.inOut }, { t: c.v_voce, s: 1.0, e: ease.inOut }, { t: c.a_repita, s: 1.02, e: ease.inOut }, { t: c.a_bairro, s: 1.0, e: ease.inOut }, { t: c.a_imagem, s: 1.02, e: ease.inOut }, { t: c.a_teste, s: 1.0, e: ease.inOut }, { t: c.a_pedaco, s: 1.02, e: ease.inOut }, { t: c.a_fica, s: 1.0, e: ease.inOut }, { t: c.a_falar, s: 1.02, e: ease.inOut }, { t: c.d_funciona, s: 1.0, e: ease.inOut }, { t: c.d_metade, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · rasgado e lido */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={540} y={860} r={480} p={0.6} /><g transform={`translate(${540 - 130 * le} 870) scale(${1.15 - 0.12 * le})`}><Qrc ras={ra} v={le} /></g><g transform={`translate(${1000 - 170 * le} 880) scale(1.15)`} opacity={le}><Cel ok={prog(t, c.h_funciona - 0.25, 0.25)} /></g></g> : null}
          {/* 2 · informação a mais */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={540} y={860} r={480} p={0.5} /><g transform="translate(540 760) scale(0.8)"><Qrc v={0} /></g><g opacity={ex}>{Array.from({ length: 10 }, (_, i) => { const f = i > 6; return <rect key={i} x={135 + i * 82} y={1000} width={66} height={84} rx={12} {...L} stroke={f ? A.hex : NOIR.branco} strokeWidth={9} fill={f ? A.hex : FUNDO} fillOpacity={f ? rc : 1} strokeDasharray={f && rc < 0.5 ? "14 14" : undefined} />; })}</g><Tx x={540} y={1160} s={56} cor={A.hex} o={prog(t, c.t_trinta - 0.3, 0.3)}>até uns 30%</Tx></g> : null}
          {/* 3 · a fábrica */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.5} /><path d="M60 1080 H1020 M60 1150 H1020" {...L} stroke={NOIR.cinza} strokeWidth={10} />{[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={130 + i * 164} cy={1115} r={24} {...L} stroke={NOIR.cinza} strokeWidth={8} />)}{[-1, 0, 1].map((k) => { const x = 540 + k * 440 + ((t - fab) * 60) % 440 - 100; return <g key={k} transform={`translate(${x} 890)`}><rect x={-170} y={-190} width={340} height={376} rx={22} {...L} stroke={NOIR.branco} strokeWidth={12} fill={FUNDO} /><g transform="scale(0.62)"><Qrc suj={prog(t, c.p_sujar - 0.4 + k * 0.1, 0.35)} /></g></g>; })}</g> : null}
          {/* 4 · o anúncio rasgado */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.5} /><path d="M80 1180 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><g transform={`translate(${540 - 170 * gr} ${850 + 20 * gr}) scale(1.05)`}><Anu r={gr} /></g>{[760, 900].map((x, i) => <g key={x} opacity={prog(t, c.v_foto - 0.2 + i * 0.15, 0.3)}><Figura t={t} x={x} y={1174} s={1.15} pose="celular" tom="cinza" flip /></g>)}<g opacity={prog(t, c.v_preco - 0.3, 0.25)}><Tx x={370} y={1010} s={54} cor={VIVA}>sem preço</Tx></g><Tx x={370} y={1082} s={54} cor={VIVA} o={prog(t, c.v_preco + 0.25, 0.25)}>sem bairro</Tx><Tx x={370} y={1152} s={54} cor={VIVA} o={prog(t, c.v_voce - 0.3, 0.25)}>sem você</Tx></g> : null}
          {/* 5 · repetir o essencial */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} />{["texto", "imagem", "vídeo"].map((x, i) => <g key={x} transform={`translate(${230 + i * 310} 860)`} opacity={0.45 + 0.55 * Math.max(foc[i], i === 0 ? li(c.a_repita) : 0)}><rect x={-140} y={-250} width={280} height={530} rx={26} {...L} stroke={foc[i] > 0.5 ? A.hex : NOIR.branco} strokeWidth={12} fill={FUNDO} /><Tx x={0} y={-180} s={54} cor={foc[i] > 0.5 ? A.hex : NOIR.branco}>{x}</Tx><path d="M-104 -146 H104" {...L} stroke={NOIR.cinza} strokeWidth={8} />{["bairro", "quartos", "preço", "nome"].map((y, k) => <Tx key={y} x={0} y={-72 + k * 92} s={50} cor={NOIR.branco} o={i === 0 ? li(c.a_bairro + k * (c.a_nome - c.a_bairro) / 3) : foc[i]}>{y}</Tx>)}</g>)}</g> : null}
          {/* 6 · o teste */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><path d="M80 1180 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={230} y={1174} s={1.35} pose="celular" tom="luz" /><g transform={`translate(${400 + 30 * prog(t, c.a_pedaco - 0.5, 0.5)} 760) scale(0.62)`} opacity={li(c.a_pedaco)}><Anu r={1} v={1} /></g>{([["onde fica?", c.a_fica], ["com quem falo?", c.a_falar]] as [string, number][]).map(([x, k], i) => <g key={x} opacity={li(k)}><rect x={420} y={880 + i * 140} width={530} height={112} rx={26} {...L} stroke={A.hex} strokeWidth={11} fill={DS.cor.acento.deep} /><Tx x={685} y={955 + i * 140} s={56} cor={NOIR.branco}>{x}</Tx></g>)}</g> : null}
          {/* 7 · pela metade */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={500} p={0.75} cor={A.hex} /><g transform="translate(540 960) scale(1.45)"><Anu r={prog(t, c.d_metade - 0.5, 0.45, ease.in)} v={1} /><g opacity={prog(t, c.d_funciona - 0.3, 0.3)}><rect x={-150} y={-60} width={300} height={74} rx={16} fill={A.hex} /><Tx x={0} y={-6} s={44} cor={DS.cor.acento.ink}>bairro + nome</Tx></g></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={dad - 0.2} linhas={[{ texto: "RASGOU", size: 92 }, { texto: "E FUNCIONA", cor: "verde", size: 98 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={dad + 0.25} ate={fab - 0.2} linhas={[{ texto: "ELE GUARDA", size: 88 }, { texto: "INFORMAÇÃO A MAIS", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fab + 0.25} ate={anu - 0.2} linhas={[{ texto: "NASCEU NA FÁBRICA", size: 76 }, { texto: "PRONTO PRA SUJAR", cor: "verde", size: 80 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={anu + 0.25} ate={rep - 0.2} linhas={[{ texto: "SEU ANÚNCIO", size: 86 }, { texto: "CHEGA RASGADO", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={rep + 0.25} ate={tes - 0.2} linhas={[{ texto: "REPITA", size: 90 }, { texto: "O ESSENCIAL", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={tes + 0.25} ate={fim - 0.2} linhas={[{ texto: "FAÇA O TESTE", size: 86 }, { texto: "SÓ UM PEDAÇO", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "FUNCIONA ATÉ", size: 86 }, { texto: "PELA METADE", cor: "verde", size: 92 }]} top={250} respiro={20} />
    </div>
  );
};
