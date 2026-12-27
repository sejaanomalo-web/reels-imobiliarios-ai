import React from "react";
import { C, DS, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A } from "../../NOV26/kit";
import { LINHA, Prancha, TRACO, TituloFolha, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0130-18 — "O site que foi bater de porta em porta" (grade 30/01/2027 · 18h · HISTÓRIA QUE ENSINA · Planta técnica v2).
 * Folha 1: a tela do site com a foto escura e os US$ 200 por semana; o mapa de Nova York com a rota de casa em casa; a barra que dobra.
 * Folha 2 (mergulho): o anúncio parado há 60 dias; três visitas; o que mudou no imóvel; a porta. Fontes na Parte A do roteiro.
 */
const TOP = 380;
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
const CARD = { x: 390, y: 600, w: 300, h: 220 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

const LJ = { fill: "none", strokeLinejoin: "round" as const, strokeLinecap: "round" as const };
/** Casa em elevação (base em 0, 300 de largura). */
const Casa: React.FC<{ x: number; y: number; s?: number; cor?: string; p?: number }> = ({ x, y, s = 1, cor = C.text, p = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><Tr d="M-120 0 V-130 L0 -230 L120 -130 V0 Z" p={p} cor={cor} w={11} fill={ESC} /><Tr d="M-30 0 V-86 H30 V0 M-92 -96 H-52 V-56 H-92 Z M52 -96 H92 V-56 H52 Z" p={p} cor={cor} w={8} /></g>;
/** Janela do site (800 × 560, canto em 0). */
export const Janela: React.FC<{ foto: string; children?: React.ReactNode; p?: number }> = ({ foto, children, p = 1 }) => <g><Tr d="M24 0 H776 Q800 0 800 24 V536 Q800 560 776 560 H24 Q0 560 0 536 V24 Q0 0 24 0 Z" p={p} cor={C.text} w={11} fill={ESC} /><path d="M0 76 H800" stroke={C.text} strokeWidth={7} opacity={p} />{[42, 82, 122].map((x) => <circle key={x} cx={x} cy={38} r={12} fill={C.muted} opacity={p} />)}<g opacity={p}><rect x={50} y={120} width={360} height={300} rx={16} fill={foto === C.warn ? "rgba(0,0,0,0.85)" : ESC} stroke={foto} strokeWidth={9} /><Casa x={230} y={392} s={0.98} cor={foto} /></g>{children}</g>;
/** Porta (base em 0, 260 × 470); `ab` abre e mostra a luz verde. */
export const Porta: React.FC<{ ab: number; cor?: string }> = ({ ab, cor = C.text }) => <g {...LJ} stroke={cor} strokeWidth={12}><rect x={-140} y={-480} width={280} height={480} rx={8} fill={ab > 0.05 ? A.hex : ESC} fillOpacity={ab > 0.05 ? 0.85 * ab : 1} /><path d={`M-120 -460 L${120 - 170 * ab} ${-460 - 0 * ab + 34 * ab} V${-34 * ab} L-120 0 Z`} fill={DS.cor.fundo.base} strokeWidth={10} /><circle cx={84 - 150 * ab} cy={-230} r={14} fill={cor} strokeWidth={0} /></g>;
/** Mão que bate. */
const Mao: React.FC<{ x: number; y: number; b: number }> = ({ x, y, b }) => <g transform={`translate(${x + 26 * (1 - b)} ${y})`} {...LJ} stroke={A.hex} strokeWidth={12}><path d="M0 -56 Q-34 -50 -34 -18 V26 Q-34 60 4 60 H54 L150 96 M0 -56 H50 Q70 -52 76 -30 L160 -4" fill={ESC} /><path d="M-34 -14 H14 M-34 14 H10" strokeWidth={8} />{b > 0.6 ? <path d="M-64 -52 L-96 -76 M-70 0 H-108 M-64 50 L-96 74" strokeWidth={9} /> : null}</g>;
/** Câmera fotográfica (centro em 0). */
const Foto: React.FC<{ x: number; y: number; s?: number; cor?: string; f?: number }> = ({ x, y, s = 1, cor = A.hex, f = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...LJ} stroke={cor} strokeWidth={13}><path d="M-120 -60 H-64 L-40 -98 H40 L64 -60 H120 V90 H-120 Z" fill={ESC} /><circle cx={0} cy={14} r={50} />{f > 0.05 ? <path d="M150 -90 L186 -118 M160 -40 H206 M118 -122 L130 -164" opacity={f} /> : null}</g>;
const bate = (t: number, ts: number[]) => ts.reduce((m, q) => Math.max(m, 1 - Math.abs(t - q) / 0.16), 0);
/** Quarteirões da cidade e a rota de porta em porta. */
const ROTA = "M130 690 V560 H330 V420 H530 V560 H730 V300 H930 V190";
const PTS: [number, number][] = [[330, 500], [530, 480], [730, 420], [930, 200]];

/* ------------------------------------------------ 1 · o site e a cidade ------------------------------------------------ */
export const Site: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.v_parado - 1.5, 0.6, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA), card = prog(t, c.v_parado - 1.9, 0.25);
  const site = 1 - prog(t, c.p_york - 0.95, 0.3), po = prog(t, c.h_porta - 0.6, 0.35) * (1 - prog(t, c.t_faturava - 1.6, 0.3)), rec = prog(t, c.t_faturava - 0.2, 0.3) * (1 - prog(t, c.t_fotos - 1.9, 0.3)), ru = prog(t, c.t_fotos - 0.2, 0.3), man = prog(t, c.p_manual - 0.4, 0.3);
  const cid = prog(t, c.p_york - 0.7, 0.4) * (1 - prog(t, c.p_dobrou - 1.7, 0.3)), rota = prog(t, c.p_camera + 0.2, 1.9, ease.inOut), bar = prog(t, c.p_dobrou - 1.35, 0.35), dob = prog(t, c.p_dobrou - 0.35, 0.5, ease.out);
  const esc = 1 - 0.22 * po, bt = bate(t, [c.h_porta - 0.1, c.h_porta + 0.35, c.h_porta + 0.8, c.h_porta + 1.6, c.h_porta + 2.0]);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.05 }, { t: c.h_site, s: 1.0, e: ease.inOut }, { t: c.h_porta, s: 1.02, e: ease.inOut }, { t: c.t_faturava, s: 1.0, e: ease.inOut }, { t: c.t_fotos, s: 1.03, e: ease.inOut }, { t: c.p_manual, s: 1.0, e: ease.inOut }, { t: c.p_york, s: 1.02, e: ease.inOut }, { t: c.p_camera, s: 1.0, e: ease.inOut }, { t: c.p_dobrou, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <g opacity={m.outros * (1 - 0.92 * card)}>
            {site > 0.01 ? <g opacity={site}><g transform={`translate(${140 - 60 * po} ${130 + 60 * po}) scale(${esc})`} opacity={1 - 0.75 * po}><Janela foto={ru > 0.5 ? C.warn : C.text} p={prog(t, -0.3, 0.6)}>{[0, 1, 2].map((i) => <path key={i} d={`M460 ${160 + i * 62} H${i === 2 ? 620 : 740}`} stroke={C.muted} strokeWidth={16} strokeLinecap="round" />)}<Tt x={606} y={400} s={46} cor={C.muted} o={(1 - rec) * (1 - ru)}>alugue aqui</Tt></Janela></g>
              {po > 0.01 ? <g opacity={po}><g transform="translate(560 720) scale(1.18)"><Porta ab={0} cor={A.hex} /></g><Mao x={800} y={400} b={bt} /></g> : null}
              {rec > 0.01 ? <g opacity={rec}><rect x={575} y={420} width={400} height={200} rx={22} fill={ESC} stroke={C.warn} strokeWidth={10} /><Tt x={775} y={520} s={86} cor={C.warn}>US$ 200</Tt><Tt x={775} y={588} s={50} cor={C.text}>por semana</Tt></g> : null}
              <Tt x={740} y={570} s={62} cor={C.warn} o={ru * (1 - man)}>foto ruim</Tt>
              {man > 0.01 ? <g opacity={man}><g {...LJ} stroke={C.text} strokeWidth={11}><path d="M590 330 H900 V680 H590 Z" fill={ESC} /><path d="M640 470 H850 M640 530 H850 M640 590 H780" strokeWidth={9} stroke={C.muted} /></g><Tt x={745} y={410} s={56}>manual</Tt><path d="M570 700 L920 310" stroke={C.warn} strokeWidth={20} strokeLinecap="round" opacity={prog(t, c.p_manual + 0.05, 0.2)} /></g> : null}</g> : null}
            {cid > 0.01 ? <g opacity={cid}>{[0, 1, 2, 3, 4].map((i) => [0, 1, 2, 3].map((j) => <rect key={`${i}${j}`} x={58 + i * 200} y={110 + j * 150 - (j ? 10 : 0)} width={144} height={j ? 104 : 94} rx={8} fill={ESC} stroke={LINHA} strokeWidth={6} opacity={0.55} />))}<Tr d={ROTA} p={rota} cor={A.hex} w={16} />{PTS.map(([x, y], i) => { const k = prog(t, c.p_camera + 0.2 + 1.9 * [0.28, 0.45, 0.72, 0.96][i], 0.2, ease.out); return <g key={i} opacity={0.35 + 0.65 * k}><Casa x={x} y={y + 44} s={0.62} cor={k > 0.5 ? A.hex : C.text} /></g>; })}<g opacity={prog(t, c.p_camera - 0.3, 0.25)}><Foto x={190} y={640} s={0.85} f={bate(t, [c.p_camera + 0.8, c.p_camera + 1.3, c.p_camera + 1.8, c.p_camera + 2.2])} /></g></g> : null}
            {bar > 0.01 ? <g opacity={bar}><path d="M160 660 H920" stroke={C.text} strokeWidth={10} strokeLinecap="round" /><rect x={250} y={460} width={210} height={200} fill={ESC} stroke={C.text} strokeWidth={11} /><rect x={620} y={660 - 200 - 200 * dob} width={210} height={200 + 200 * dob} fill={dob > 0.3 ? A.hex : ESC} stroke={A.hex} strokeWidth={11} /><Tt x={355} y={430} s={64}>US$ 200</Tt><Tt x={725} y={220} s={72} cor={A.hex} o={prog(t, c.p_dobrou - 0.1, 0.2)}>US$ 400</Tt><Tt x={355} y={738} s={52} cor={C.muted}>antes</Tt><Tt x={725} y={738} s={52} cor={A.hex}>depois</Tt></g> : null}
          </g>
          <g opacity={card}><rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={18} fill={ESC} stroke={C.warn} strokeWidth={9} /><Tt x={540} y={730} s={62} cor={C.text}>anúncio</Tt></g>
        </g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_faturava - 1.7, 0.2))} size={58}>UM SITE <G>NA SUA PORTA</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_faturava - 1.4, 0.3) * (1 - prog(t, c.t_fotos - 1.9, 0.2))} size={58}>AIRBNB, <G>2009</G></TituloFolha>
      <TituloFolha p={prog(t, c.t_fotos - 1.6, 0.3) * (1 - prog(t, c.p_york - 0.95, 0.2))} size={58}>O PROBLEMA: <G>AS FOTOS</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_york - 0.65, 0.3) * (1 - prog(t, c.p_dobrou - 1.7, 0.2))} size={58}>NOVA YORK, <G>CASA A CASA</G></TituloFolha>
      <TituloFolha p={prog(t, c.p_dobrou - 1.35, 0.3) * (1 - prog(t, c.v_parado - 1.8, 0.2))} size={58}>A SEMANA <G>DOBROU</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · o anúncio parado ------------------------------------------------ */
export const Volta: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_parado - 1.0, fim = c.cta_quer - 0.2;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const an = 1 - prog(t, c.a_tres - 0.75, 0.3), tr = prog(t, c.a_tres - 0.45, 0.35) * (1 - prog(t, c.a_refaca - 0.5, 0.25)), rf = prog(t, c.a_refaca - 0.25, 0.3) * (1 - prog(t, c.a_mudou - 0.9, 0.25)), md = prog(t, c.a_mudou - 0.6, 0.35) * (1 - prog(t, c.d_donos - 0.9, 0.3)), pf = prog(t, c.d_donos - 0.6, 0.35);
  const nd = prog(t, c.v_voltou - 0.3, 0.25), ds = prog(t, c.v_destaque - 0.25, 0.25), tx = prog(t, c.v_destaque - 1.7, 0.25), sem = prog(t, c.a_dono + 0.3, 0.3), clar = prog(t, c.a_refaca + 0.6, 0.2), ab = prog(t, c.d_atras - 0.35, 0.6, ease.inOut);
  const MU: [string, number][] = [["pintura nova", c.a_pintura], ["vaga nova", c.a_pintura + 1.2], ["vizinho novo", c.a_pintura + 2.4]];
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_parado + 1, s: 1.02, e: ease.inOut }, { t: c.v_destaque, s: 1.0, e: ease.inOut }, { t: c.v_voltou, s: 1.03, e: ease.inOut }, { t: c.a_tres, s: 1.0, e: ease.inOut }, { t: c.a_dono, s: 1.02, e: ease.inOut }, { t: c.a_refaca, s: 1.0, e: ease.inOut }, { t: c.a_mudou, s: 1.02, e: ease.inOut }, { t: c.a_sabe, s: 1.0, e: ease.inOut }, { t: c.d_donos, s: 1.02, e: ease.inOut }, { t: c.d_atras, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {an > 0.01 ? <g opacity={an}><rect x={100} y={150} width={410} height={560} rx={22} fill={ESC} stroke={C.text} strokeWidth={11} /><rect x={135} y={185} width={340} height={270} rx={12} fill="none" stroke={C.muted} strokeWidth={7} /><Casa x={305} y={432} s={0.95} cor={C.muted} /><Tt x={305} y={566} s={84} cor={C.warn} o={prog(t, c.v_parado + 0.5, 0.3)}>60 dias</Tt><Tt x={305} y={646} s={54} cor={C.warn} o={prog(t, c.v_parado + 0.5, 0.3)}>parado</Tt>
            {([["texto", tx, true], ["destaque", ds, true], ["voltar lá", nd, false]] as [string, number, boolean][]).map(([n, k, ok], i) => <g key={n} opacity={k} transform={`translate(0 ${250 + i * 190})`}><rect x={560} y={-66} width={110} height={110} rx={18} fill={ESC} stroke={ok ? C.text : C.warn} strokeWidth={10} />{ok ? <path d="M586 -10 L608 14 L646 -40" {...LJ} stroke={C.text} strokeWidth={14} /> : <path d="M588 -38 L642 16 M642 -38 L588 16" {...LJ} stroke={C.warn} strokeWidth={14} />}<text x={700} y={10} fill={ok ? C.text : C.warn} fontFamily={F.sans} fontWeight={800} fontSize={60}>{n}</text></g>)}</g> : null}
          {tr > 0.01 ? <g opacity={tr}><path d="M130 600 H950" stroke={C.muted} strokeWidth={8} strokeDasharray="20 18" /><Tr d="M130 600 H950" p={prog(t, c.a_dono - 0.2, 1.1, ease.inOut)} cor={A.hex} w={14} />{[220, 540, 860].map((x, i) => { const k = prog(t, c.a_tres - 0.3 + i * 0.22, 0.25, ease.out), v = prog(t, c.a_dono - 0.1 + i * 0.4, 0.2) > 0.5; return <g key={x} opacity={k}><Casa x={x} y={560} s={1.05} cor={v ? A.hex : C.text} /><circle cx={x} cy={600} r={26} fill={v ? A.hex : ESC} stroke={v ? A.hex : C.text} strokeWidth={9} /></g>; })}<Tt x={540} y={736} s={62} cor={A.hex} o={sem}>ainda esta semana</Tt></g> : null}
          {rf > 0.01 ? <g opacity={rf}><rect x={110} y={190} width={500} height={440} rx={20} fill={clar > 0.5 ? DS.cor.acento.deep : "rgba(0,0,0,0.85)"} stroke={clar > 0.5 ? A.hex : C.muted} strokeWidth={11} /><Casa x={360} y={586} s={1.45} cor={clar > 0.5 ? C.text : C.muted} /><Foto x={800} y={430} s={1.0} f={bate(t, [c.a_refaca + 0.6, c.a_refaca + 1.2])} /><Tt x={540} y={738} s={62} cor={A.hex} o={clar}>no lugar, com calma</Tt></g> : null}
          {md > 0.01 ? <g opacity={md}><Casa x={270} y={600} s={1.35} cor={A.hex} />{MU.map(([n, q], i) => { const k = prog(t, q - 0.35, 0.3, ease.out); return <g key={n} opacity={k} transform={`translate(${30 * (1 - k)} ${270 + i * 150})`}><rect x={470} y={-62} width={500} height={112} rx={20} fill={ESC} stroke={A.hex} strokeWidth={9} /><Tt x={720} y={16} s={62}>{n}</Tt></g>; })}<Tt x={720} y={400} s={62} cor={C.text} o={1 - prog(t, c.a_pintura - 0.6, 0.25)}>o que mudou?</Tt><Tt x={540} y={740} s={60} cor={C.warn} o={prog(t, c.a_sabe - 0.9, 0.3)}>e o anúncio não sabe</Tt></g> : null}
          {pf > 0.01 ? <g opacity={pf}><g transform={`translate(${140 - 90 * ab} ${130 + 150 * ab}) scale(${1 - 0.45 * ab})`} opacity={1 - 0.3 * ab}><Janela foto={C.text}>{[0, 1, 2].map((i) => <path key={i} d={`M460 ${160 + i * 62} H${i === 2 ? 620 : 740}`} stroke={C.muted} strokeWidth={16} strokeLinecap="round" />)}<Tt x={606} y={400} s={46} cor={C.muted}>alugue aqui</Tt></Janela></g>{ab > 0.02 ? <g opacity={Math.min(1, ab * 2)} transform="translate(780 710) scale(1.16)"><Porta ab={ab} cor={C.text} /></g> : null}</g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.v_voltou - 0.6, 0.2))} size={58}>O SEU <G>ANÚNCIO PARADO</G></TituloFolha>
      <TituloFolha p={prog(t, c.v_voltou - 0.3, 0.3) * (1 - prog(t, c.a_tres - 0.75, 0.2))} size={58}>VOCÊ <G>NÃO VOLTOU LÁ</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_tres - 0.45, 0.3) * (1 - prog(t, c.a_refaca - 0.5, 0.2))} size={58}>VOLTE A <G>TRÊS IMÓVEIS</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_refaca - 0.25, 0.3) * (1 - prog(t, c.a_mudou - 0.9, 0.2))} size={58}>REFAÇA <G>AS FOTOS</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_mudou - 0.6, 0.3) * (1 - prog(t, c.d_donos - 0.9, 0.2))} size={58}>PERGUNTE <G>AO DONO</G></TituloFolha>
      <TituloFolha p={prog(t, c.d_donos - 0.6, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>ATRÁS <G>DA PORTA</G></TituloFolha>
    </div>
  );
};
