import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0405-15 — "Os canos coloridos da garagem" (grade 05/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Quatro canos no teto → vermelho e verde → amarelo e marrom → a vaga embaixo → olhar para cima → mancha no cano → marca no chão → carro de capa → cano sem cor → conserto com data → altura do carro → trena no chão, gota no teto.
 * Desenhos ilustrativos; as cores dos canos são o assunto do vídeo e vêm sempre com o nome. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Cores dos canos: incêndio, água, gás (amarelo apagado) e chuva. */
const CORES = [VIVA, A.hex, "#D6CDA4", DS.apoio.pele[5]];
/** Cano na horizontal (y no centro, de x a x + w): `p` cor aparecendo 0–1. */
const Can: React.FC<{ x: number; y: number; w: number; k: string; p?: number; h?: number }> = ({ x, y, w, k, p = 1, h = 46 }) => <g><rect x={x} y={y - h / 2} width={w} height={h} rx={8} fill={FUNDO} /><rect x={x} y={y - h / 2} width={w * p} height={h} rx={8} fill={k} opacity={p > 0.01 ? 1 : 0} /><rect x={x} y={y - h / 2} width={w} height={h} rx={8} {...L} strokeWidth={13} /><rect x={x + w * 0.3} y={y - h / 2 - 10} width={34} height={h + 20} rx={6} {...L} strokeWidth={12} fill={FUNDO} /></g>;
/** Teto da garagem com os quatro canos (topo em y): `p` cor 0–1. */
export const Tet: React.FC<{ y: number; p: number }> = ({ y, p }) => <g><path d={`M110 ${y} H970`} {...L} strokeWidth={20} /><path d={`M250 ${y} V${y + 330} M830 ${y} V${y + 330}`} {...L} stroke={NOIR.cinza} strokeWidth={13} />{CORES.map((k, i) => <Can key={i} x={130} y={y + 66 + i * 78} w={820} k={k} p={Math.min(1, Math.max(0, p * 2 - i * 0.33))} />)}</g>;
/** Carro de lado (chão em 0, ~560 × 220). */
export const Car: React.FC<{ x: number; y: number; s?: number; k: string; alto?: boolean }> = ({ x, y, s = 1, k, alto }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={17}>{alto ? <path d="M-280 -46 V-236 Q-280 -262 -254 -262 H120 Q146 -262 160 -240 L206 -160 L262 -140 Q280 -132 280 -106 V-46 Z" fill={FUNDO} /> : <path d="M-280 -46 V-112 Q-278 -136 -250 -140 L-176 -152 L-104 -226 Q-94 -236 -76 -236 H62 Q82 -236 94 -222 L158 -150 L246 -132 Q280 -124 280 -96 V-46 Z" fill={FUNDO} />}<path d={alto ? "M-220 -160 V-216 H40 V-160 Z M76 -160 V-216 H108 L142 -160 Z" : "M-124 -152 L-80 -200 H-14 V-152 Z M20 -152 V-200 H56 L102 -152 Z"} strokeWidth={12} />{[-160, 164].map((q) => <circle key={q} cx={q} cy={-44} r={46} fill={FUNDO} />)}</g>;
/** Gota (ponta em 0). */
const Got: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 -40 Q-34 8 0 30 Q34 8 0 -40 Z" {...L} stroke={k} strokeWidth={13} fill={FUNDO} />;
/** Certo (centro em 0). */
const Sin: React.FC<{ x: number; y: number; o?: number; s?: number }> = ({ x, y, o = 1, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={A.hex} strokeWidth={15} opacity={o}><circle r={42} fill={FUNDO} /><path d="M-18 2 l13 14 l24 -30" /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const ver = seg("vermelho") - 0.05, ama = seg("amarelo") - 0.05, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, man = c.a_mancha - 1.1, mar = c.a_marca - 1.5, cap = c.a_capa - 1.7, zel = c.a_zelador - 1.7, sin = c.a_sindico - 1.5, alt = c.a_altura - 0.8, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, ver - 0.2), s2 = w(ver, ama - 0.2), s3 = w(ama, vir - 0.2), s4 = w(vir, aca - 0.2), s5 = w(aca, man - 0.2), s6 = w(man, mar - 0.2), s7 = w(mar, cap - 0.2), s8 = w(cap, zel - 0.2), s9 = w(zel, sin - 0.2), s10 = w(sin, alt - 0.2), s11 = w(alt, fim - 0.2), s12 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={870} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  const pinga = (t * 0.8) % 1;
  const bate = prog(t, c.a_bater - 0.9, 0.7, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_canos, s: 1.0, e: ease.inOut }, { t: c.h_cores, s: 1.02, e: ease.inOut }, { t: c.t_vermelho, s: 1.0, e: ease.inOut }, { t: c.t_verde, s: 1.02, e: ease.inOut }, { t: c.p_amarelo, s: 1.0, e: ease.inOut }, { t: c.p_marrom, s: 1.02, e: ease.inOut }, { t: c.v_cima, s: 1.0, e: ease.inOut }, { t: c.v_vaga, s: 1.02, e: ease.inOut }, { t: c.a_cima, s: 1.0, e: ease.inOut }, { t: c.a_mancha, s: 1.02, e: ease.inOut }, { t: c.a_marca, s: 1.0, e: ease.inOut }, { t: c.a_capa, s: 1.02, e: ease.inOut }, { t: c.a_zelador, s: 1.0, e: ease.inOut }, { t: c.a_sindico, s: 1.02, e: ease.inOut }, { t: c.a_altura, s: 1.0, e: ease.inOut }, { t: c.a_bater, s: 1.02, e: ease.inOut }, { t: c.d_largura, s: 1.0, e: ease.inOut }, { t: c.d_teto, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · quatro canos no teto */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Tet y={580} p={prog(t, c.h_cores - 0.9, 1.1, ease.inOut)} /><Car x={540} y={1170} s={0.92} k={NOIR.cinza} /><path d="M110 1180 H970" {...L} strokeWidth={18} /></g> : null}
          {/* 2 · vermelho e verde */}
          {s2 > 0.01 ? <g opacity={s2}><H />{([["incêndio", c.t_vermelho, 0], ["torneira", c.t_verde, 1]] as [string, number, number][]).map(([a, k, i]) => <g key={a} transform={`translate(0 ${i * 300})`} opacity={0.35 + 0.65 * li(k)}><Can x={120} y={650} w={840} k={CORES[i]} p={prog(t, k - 0.3, 0.6, ease.out)} h={96} />{i ? <g><path d="M170 740 H270 Q310 740 310 780 V800 H262 V790 H170 Z" {...L} stroke={A.hex} strokeWidth={14} fill={FUNDO} /><Got x={287} y={846} s={0.6} k={A.hex} /></g> : <path d="M240 746 Q176 806 200 850 Q216 876 240 876 Q264 876 282 850 Q304 806 262 780 Q264 806 248 812 Q250 780 240 746 Z" {...L} stroke={VIVA} strokeWidth={14} fill={FUNDO} />}<Tx x={600} y={830} s={92} cor={li(k) > 0.5 ? CORES[i] : NOIR.branco}>{a}</Tx></g>)}</g> : null}
          {/* 3 · amarelo e marrom */}
          {s3 > 0.01 ? <g opacity={s3}><H />{([["gás", c.p_amarelo, 2], ["chuva", c.p_marrom, 3]] as [string, number, number][]).map(([a, k, i], q) => <g key={a} transform={`translate(0 ${q * 300})`} opacity={0.35 + 0.65 * li(k)}><Can x={120} y={650} w={840} k={CORES[i]} p={prog(t, k - 0.3, 0.6, ease.out)} h={96} />{q ? <g><path d="M170 800 Q130 798 134 764 Q140 736 176 740 Q190 710 232 716 Q262 718 272 742 Q312 738 316 770 Q316 800 280 800 Z" {...L} strokeWidth={14} fill={FUNDO} />{[180, 226, 272].map((x) => <path key={x} d={`M${x} 826 v34`} {...L} strokeWidth={13} />)}</g> : <g {...L} strokeWidth={14}><rect x={150} y={810} width={180} height={50} rx={10} fill={FUNDO} /><path d="M196 800 Q180 770 206 744 Q212 770 226 764 Q240 780 224 800 M264 800 Q250 776 270 756 Q286 780 278 800" /></g>}<Tx x={600} y={830} s={92} cor={NOIR.branco}>{a}</Tx></g>)}</g> : null}
          {/* 4 · a vaga embaixo */}
          {s4 > 0.01 ? <g opacity={s4}><H v={li(c.v_vaga) < 0.5} /><Tet y={596} p={1} /><path d="M190 1000 V1180 H890 V1000" {...L} stroke={ac(c.v_vaga)} strokeWidth={22} /><g opacity={0.35 + 0.65 * li(c.v_vaga)}><Car x={540} y={1166} s={0.9} k={NOIR.branco} /></g></g> : null}
          {/* 5 · olhe para cima */}
          {s5 > 0.01 ? <g opacity={s5}><H /><Tet y={596} p={1} /><path d="M110 1180 H970" {...L} strokeWidth={18} /><Figura t={t} x={400} y={1172} s={1.05} pose="apontando" tom="luz" /><path d={`M690 ${1140 - 16 * Math.sin(t * 6)} V${970 - 16 * Math.sin(t * 6)} m-46 50 l46 -54 l46 54`} {...L} stroke={ac(c.a_cima)} strokeWidth={24} /></g> : null}
          {/* 6 · mancha no cano */}
          {s6 > 0.01 ? <g opacity={s6}><H v={li(c.a_mancha) > 0.5} /><path d="M110 600 H970" {...L} strokeWidth={20} /><Can x={110} y={800} w={860} k={NOIR.cinza} p={0} h={150} /><g transform={`translate(660 800) scale(${prog(t, c.a_mancha - 0.35, 0.5, ease.out)})`}><path d="M-120 -10 Q-130 -80 -50 -84 Q0 -110 60 -80 Q134 -70 122 0 Q136 70 60 82 Q0 112 -56 84 Q-126 74 -120 -10 Z" {...L} stroke={VIVA} strokeWidth={17} fill={FUNDO} /><path d="M-60 -6 Q-58 -44 -10 -44 Q46 -48 58 -4 Q58 44 4 44 Q-56 46 -60 -6 Z" {...L} stroke={VIVA} strokeWidth={12} /></g>{li(c.a_mancha + 0.4) > 0.5 ? <Got x={660} y={960 + 190 * pinga} k={VIVA} /> : null}<circle cx={660} cy={800} r={210 * li(c.a_mancha + 0.2)} {...L} stroke={NOIR.branco} strokeWidth={15} opacity={li(c.a_mancha + 0.2)} /><path d="M512 948 L400 1062" {...L} strokeWidth={30} opacity={li(c.a_mancha + 0.2)} /></g> : null}
          {/* 7 · marca no chão */}
          {s7 > 0.01 ? <g opacity={s7}><H v={li(c.a_marca) > 0.5} /><path d="M170 1180 L300 900 H780 L910 1180 Z" {...L} strokeWidth={18} /><Can x={300} y={610} w={480} k={NOIR.cinza} p={0} h={60} /><Got x={540} y={700 + 290 * pinga} k={vv(c.a_marca)} s={1.1} />{[1, 0.62, 0.28].map((r, i) => <ellipse key={i} cx={540} cy={1046} rx={150 * r * li(c.a_marca)} ry={56 * r * li(c.a_marca)} {...L} stroke={VIVA} strokeWidth={15} />)}</g> : null}
          {/* 8 · carro de capa */}
          {s8 > 0.01 ? <g opacity={s8}><H v={li(c.a_capa) > 0.5} /><Can x={130} y={620} w={820} k={NOIR.cinza} p={0} h={60} /><path d="M110 1180 H970" {...L} strokeWidth={18} /><Car x={540} y={1170} s={1.2} k={NOIR.cinza} /><g opacity={li(c.a_capa)}><path d="M180 1140 Q200 980 330 960 Q420 850 520 850 H610 Q700 850 750 940 Q890 960 900 1140 Q840 1110 780 1140 T660 1140 T540 1140 T420 1140 T300 1140 T180 1140 Z" {...L} stroke={VIVA} strokeWidth={19} fill={FUNDO} /><Tx x={540} y={1050} s={110} cor={VIVA}>?</Tx></g></g> : null}
          {/* 9 · cano sem cor */}
          {s9 > 0.01 ? <g opacity={s9}><H /><Can x={110} y={650} w={860} k={NOIR.cinza} p={0} h={110} /><Tx x={640} y={684} s={92} cor={ac(c.a_zelador)}>?</Tx><path d="M110 1180 H970" {...L} strokeWidth={18} /><Figura t={t} x={340} y={1172} s={1.24} pose="apontando" tom="luz" /><g opacity={0.35 + 0.65 * li(c.a_zelador)}><Figura t={t} x={760} y={1172} s={1.24} pose="pe" tom={li(c.a_zelador) > 0.5 ? "verde" : "luz"} /></g></g> : null}
          {/* 10 · conserto com data */}
          {s10 > 0.01 ? <g opacity={s10}><H /><rect x={230} y={580} width={620} height={600} rx={30} {...L} stroke={ac(c.a_sindico)} strokeWidth={18} fill={FUNDO} /><Tx x={540} y={700} s={84}>síndico</Tx><path d="M290 752 H790" {...L} stroke={NOIR.cinza} strokeWidth={13} /><g opacity={li(c.a_sindico + 0.4)}><Tx x={540} y={870} s={70}>conserto até</Tx></g><g opacity={li(c.a_sindico + 1.3)}><Tx x={540} y={990} s={112} cor={A.hex}>20/05</Tx><Sin x={540} y={1094} s={1.1} /></g></g> : null}
          {/* 11 · altura */}
          {s11 > 0.01 ? <g opacity={s11}><H v={bate > 0.9} /><path d="M110 610 H970" {...L} strokeWidth={20} /><Can x={130} y={760} w={820} k={bate > 0.9 ? VIVA : NOIR.cinza} p={bate > 0.9 ? 1 : 0} h={70} /><path d="M110 1180 H970" {...L} strokeWidth={18} /><Car x={-60 + 560 * bate} y={1170} s={1.38} k={bate > 0.9 ? VIVA : NOIR.branco} alto /><path d="M920 820 V1160 M886 822 H954 M886 1160 H954" {...L} stroke={ac(c.a_altura)} strokeWidth={17} opacity={li(c.a_altura)} /></g> : null}
          {/* 12 · trena × teto */}
          {s12 > 0.01 ? <g opacity={s12}><H /><Tet y={596} p={li(c.d_teto) > 0.5 ? 1 : 0} />{li(c.d_teto) > 0.5 ? <rect x={96} y={574} width={888} height={370} rx={26} {...L} stroke={A.hex} strokeWidth={17} /> : null}<g opacity={li(c.d_teto) > 0.5 ? 0.45 : 1}><path d="M190 1000 V1180 H890 V1000" {...L} strokeWidth={20} /><path d={`M${540 - 320 * prog(t, c.d_largura - 0.5, 0.6, ease.out)} 1090 H${540 + 320 * prog(t, c.d_largura - 0.5, 0.6, ease.out)} m-34 -32 l34 32 l-34 32`} {...L} stroke={li(c.d_teto) > 0.5 ? NOIR.cinza : ac(c.d_largura)} strokeWidth={18} /><Tx x={540} y={1054} s={72}>2,40 m</Tx></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={ver - 0.2} linhas={[{ texto: "CANOS", size: 120 }, { texto: "COLORIDOS", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ver + 0.25} ate={ama - 0.2} linhas={[{ texto: "NÃO É", size: 116 }, { texto: "ENFEITE", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={ama + 0.25} ate={vir - 0.2} linhas={[{ texto: "CADA COR", size: 110 }, { texto: "UM CONTEÚDO", cor: "verde", size: 96 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={aca - 0.2} linhas={[{ texto: "E EMBAIXO", size: 108 }, { texto: "A VAGA", cor: "verde", size: 120 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.25} ate={man - 0.2} linhas={[{ texto: "PARE NA VAGA", size: 96 }, { texto: "E OLHE", cor: "verde", size: 120 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={man + 0.25} ate={mar - 0.2} linhas={[{ texto: "PROCURE", size: 112 }, { texto: "UMA MANCHA", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={mar + 0.25} ate={cap - 0.2} linhas={[{ texto: "AGORA", size: 116 }, { texto: "OLHE O CHÃO", cor: "verde", size: 100 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cap + 0.25} ate={zel - 0.2} linhas={[{ texto: "CARRO", size: 116 }, { texto: "DE CAPA?", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={zel + 0.25} ate={sin - 0.2} linhas={[{ texto: "SEM COR?", size: 112 }, { texto: "PERGUNTE", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={sin + 0.25} ate={alt - 0.2} linhas={[{ texto: "CONSERTO", size: 108 }, { texto: "COM DATA", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={alt + 0.25} ate={fim - 0.2} linhas={[{ texto: "MEÇA", size: 124 }, { texto: "A ALTURA", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "A LARGURA", size: 108 }, { texto: "E O TETO", cor: "verde", size: 116 }]} top={250} respiro={20} />
    </div>
  );
};
