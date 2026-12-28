import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0131-15 — "O museu olha os seus pés" (grade 31/01/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * O visitante e as pegadas → o mapa da sala com o tempo em cada parada → todo mundo diz "gostei" → o cliente que ficou quatro minutos na
 * varanda → três marcas na planta e a mensagem que começa por elas. Tempos ilustrativos; fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
/** Par de pegadas (`g` em graus). */
export const Pe: React.FC<{ x: number; y: number; g?: number; s?: number; cor?: string; o?: number }> = ({ x, y, g = 0, s = 1, cor = A.hex, o = 1 }) => o < 0.01 ? null : <g transform={`translate(${x} ${y}) rotate(${g}) scale(${s})`} fill={cor} opacity={o}>{[-17, 17].map((d) => <g key={d} transform={`translate(${d} ${d > 0 ? -10 : 10})`}><ellipse cx={0} cy={-13} rx={11} ry={19} /><ellipse cx={0} cy={19} rx={9} ry={10} /></g>)}</g>;
/** Quadro na parede. */
const Quadro: React.FC<{ x: number; k: number }> = ({ x, k }) => <g transform={`translate(${x} 680)`}><rect x={-105} y={-90} width={210} height={180} rx={8} {...L} fill={FUNDO} />{k === 0 ? <path d="M-78 58 L-24 -30 L18 32 L44 -6 L80 58 Z" {...L} strokeWidth={7} /> : k === 1 ? <g {...L} strokeWidth={7}><circle cx={0} cy={-22} r={30} /><path d="M-58 66 Q0 -8 58 66" /></g> : <g {...L} strokeWidth={7}><path d="M-60 -50 H20 V20 H-60 Z M-10 -10 H64 V54 H-10 Z" /></g>}</g>;
/** Balão de fala. */
const Bal: React.FC<{ x: number; y: number; w: number; txt: string; s?: number; cor?: string; o?: number; bico?: number }> = ({ x, y, w, txt, s = 56, cor = NOIR.branco, o = 1, bico = 0 }) => o < 0.01 ? null : <g transform={`translate(${x} ${y})`} opacity={o}><path d={`M${-w / 2 + 28} -52 H${w / 2 - 28} Q${w / 2} -52 ${w / 2} -24 V24 Q${w / 2} 52 ${w / 2 - 28} 52 H${bico + 26} L${bico} 88 L${bico - 26} 52 H${-w / 2 + 28} Q${-w / 2} 52 ${-w / 2} 24 V-24 Q${-w / 2} -52 ${-w / 2 + 28} -52 Z`} {...L} strokeWidth={8} stroke={cor} fill={FUNDO} /><Tx x={0} y={s * 0.35} s={s} cor={cor}>{txt}</Tx></g>;
/** Pegadas ao longo de um caminho (só trechos retos). */
const Trilha: React.FC<{ pts: [number, number][]; p: number; s?: number; cor?: string; passo?: number }> = ({ pts, p, s = 0.62, cor = A.hex, passo = 58 }) => { const out: React.ReactNode[] = []; let ac = 0; const tot = pts.slice(1).reduce((m, b, i) => m + Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1]), 0); pts.slice(1).forEach((b, i) => { const a = pts[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.max(1, Math.round(l / passo)), g = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI + 90; for (let q = 0; q < n; q++) { const d = ac + (q + 0.5) * l / n, k = (q + 0.5) / n; out.push(<Pe key={`${i}${q}`} x={a[0] + (b[0] - a[0]) * k} y={a[1] + (b[1] - a[1]) * k} g={g} s={s} cor={cor} o={Math.max(0, Math.min(1, (p * tot - d) / 40 + 1)) * (p > 0.005 ? 1 : 0)} />); } ac += l; }); return <g>{out}</g>; };
/** Planta do apartamento vista de cima (860 × 560, canto em 90, 570); `v` acende a varanda. */
export const Apto: React.FC<{ v?: number; rot?: boolean }> = ({ v = 0, rot = true }) => <g><rect x={730} y={570} width={220} height={560} fill={v > 0.02 ? DS.cor.acento.deep : FUNDO} opacity={v > 0.02 ? 0.4 + 0.6 * v : 1} /><path d="M90 570 H950 V1130 H90 Z M730 570 V760 M730 940 V1130 M90 850 H260 M360 850 H430 M430 570 V640 M430 740 V850 M430 850 V900 M430 1010 V1130" {...L} strokeWidth={9} />{rot ? <><Tx x={255} y={640} s={42} cor={NOIR.cinza}>cozinha</Tx><Tx x={255} y={1105} s={42} cor={NOIR.cinza}>quarto</Tx><Tx x={580} y={640} s={42} cor={NOIR.cinza}>sala</Tx><Tx x={840} y={640} s={42} cor={v > 0.5 ? A.hex : NOIR.cinza}>varanda</Tx></> : null}</g>;
const Parada: React.FC<{ x: number; y: number; r: number; p: number; txt: string; s?: number }> = ({ x, y, r, p, txt, s = 52 }) => p < 0.01 ? null : <g opacity={Math.min(1, p * 2)}><circle cx={x} cy={y} r={r * p} fill={DS.cor.acento.deep} stroke={A.hex} strokeWidth={8} /><Tx x={x} y={y + s * 0.35} s={s} cor={A.hex} o={prog(p, 0.6, 0.4)}>{txt}</Tx></g>;

export const Museu: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.35) * (1 - prog(t, b, 0.3));
  const sala = 1 - prog(t, c.t_mapa - 1.0, 0.35), mapa = w(c.t_mapa - 0.65, c.p_saida - 0.7), saida = w(c.p_saida - 0.35, c.v_porta - 3.0), porta = w(c.v_porta - 2.65, c.v_varanda - 1.6), apto = w(c.v_varanda - 1.25, c.a_mensagem - 0.05), msg = w(c.a_mensagem + 0.2, c.d_boca - 0.35), fim = prog(t, c.d_boca - 0.2, 0.3);
  const an = prog(t, 0.0, 1.5, ease.inOut), obs = prog(t, c.h_pes - 1.6, 0.4), pes = prog(t, c.h_pes - 0.6, 0.6), nota = prog(t, c.t_estudo - 0.2, 0.3);
  const cam = prog(t, c.t_mapa - 0.4, 2.2, ease.linear), acao = prog(t, c.a_pes - 0.4, 0.35), ap = prog(t, c.a_parou - 0.25, 0.25), av = prog(t, c.a_voltou - 0.4, 0.4, ease.inOut), ad = prog(t, c.a_direto - 0.25, 0.25), cb = prog(t, c.a_mensagem + 0.35, 0.3), cp = prog(t, c.a_cabeca - 1.2, 0.3), pf = prog(t, c.d_pe - 0.4, 0.9, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.05, y: 0 },
        { t: c.h_museu, s: 1.0, e: ease.inOut },
        { t: c.h_pes, s: 1.03, e: ease.inOut },
        { t: c.t_mapa, s: 1.0, e: ease.inOut },
        { t: c.t_segundos, s: 1.03, e: ease.inOut },
        { t: c.p_saida, s: 1.0, e: ease.inOut },
        { t: c.p_caminho, s: 1.03, e: ease.inOut },
        { t: c.v_porta, s: 1.0, e: ease.inOut },
        { t: c.v_varanda, s: 1.03, e: ease.inOut },
        { t: c.a_pes, s: 1.0, e: ease.inOut },
        { t: c.a_voltou, s: 1.03, e: ease.inOut },
        { t: c.a_mensagem, s: 1.0, e: ease.inOut },
        { t: c.a_cabeca, s: 1.03, e: ease.inOut },
        { t: c.d_boca, s: 1.0, e: ease.inOut },
        { t: c.d_pe, s: 1.03, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · o visitante e quem anota */}
          {sala > 0.01 ? <g opacity={sala}><Halo x={600} y={840} r={460} p={0.5} />{[290, 560, 830].map((x, k) => <Quadro key={x} x={x} k={k} />)}<path d="M60 1138 H1020" stroke={NOIR.cinza} strokeWidth={7} opacity={0.6} />
            {[0, 1, 2, 3].map((i) => <Pe key={i} x={330 + i * 92} y={1165} g={90} s={0.72} o={pes * prog(t, c.h_pes - 0.6 + i * 0.12, 0.2)} />)}
            <Figura t={t} x={420 + 300 * an} y={1130} s={1.05} pose={an > 0.02 && an < 0.97 ? "andando" : "pe"} fase={t * 1.4} tom="verde" />
            {obs > 0.01 ? <g opacity={obs}><Figura t={t} x={190} y={1130} s={1.05} pose="pe" tom="luz" /><g transform="translate(262 950)"><rect x={-36} y={-48} width={72} height={96} rx={8} {...L} strokeWidth={7} fill={FUNDO} /><path d={`M-20 -18 H${-20 + 40 * prog(t, c.h_pes, 0.6)} M-20 6 H${-20 + 40 * prog(t, c.h_pes + 0.5, 0.6)} M-20 28 H${-20 + 24 * nota}`} {...L} stroke={A.hex} strokeWidth={6} /></g></g> : null}</g> : null}
          {/* 2 · o mapa da sala */}
          {mapa > 0.01 ? <g opacity={mapa}><Halo x={540} y={850} r={480} p={0.5} cor={A.hex} /><path d="M90 570 H950 V1130 H90 Z" {...L} fill={FUNDO} /><path d="M480 570 V760 M480 940 V1130" {...L} strokeWidth={8} />{[[200, 582], [340, 582], [640, 582], [820, 582], [200, 1118], [640, 1118], [820, 1118]].map(([x, y]) => <path key={`${x}${y}`} d={`M${x - 44} ${y} H${x + 44}`} stroke={NOIR.branco} strokeWidth={18} strokeLinecap="round" />)}
            <Trilha pts={[[130, 1040], [200, 700], [340, 850], [600, 850], [640, 1010], [820, 720]]} p={cam} /><Parada x={200} y={690} r={66} p={prog(t, c.t_mapa + 0.5, 0.3)} txt="12 s" s={48} /><Parada x={640} y={1010} r={54} p={prog(t, c.t_segundos - 0.8, 0.3)} txt="5 s" s={44} /><Parada x={810} y={730} r={112} p={prog(t, c.t_segundos - 0.2, 0.35, ease.out)} txt="48 s" s={74} /></g> : null}
          {/* 3 · na saída */}
          {saida > 0.01 ? <g opacity={saida}><Halo x={540} y={860} r={460} p={0.5} /><path d="M60 1138 H1020" stroke={NOIR.cinza} strokeWidth={7} opacity={0.6} />{[[210, "gostei"], [540, "muito bonito"], [870, "gostei"]].map(([x, tx], i) => <g key={i}><Figura t={t + i} x={x as number} y={1130} s={1.0} pose="pe" tom={i === 1 ? "luz" : "cinza"} /><Bal x={x === 870 ? 850 : x === 210 ? 220 : 540} y={i === 1 ? 640 : 760} w={i === 1 ? 420 : 260} txt={tx as string} o={prog(t, c.p_gostei - 0.5 + i * 0.3, 0.25)} /></g>)}
            {[0, 1, 2, 3, 4, 5, 6].map((i) => <Pe key={i} x={120 + i * 140} y={1165} g={90} s={0.72} o={prog(t, c.p_caminho - 0.3 + i * 0.09, 0.2)} />)}</g> : null}
          {/* 4 · o cliente na porta */}
          {porta > 0.01 ? <g opacity={porta}><Halo x={640} y={860} r={460} p={0.5} /><path d="M60 1138 H1020" stroke={NOIR.cinza} strokeWidth={7} opacity={0.6} /><rect x={150} y={640} width={250} height={494} rx={8} {...L} fill={FUNDO} /><circle cx={360} cy={900} r={14} fill={NOIR.branco} /><Figura t={t} x={640} y={1130} s={1.35} pose="pe" tom="verde" /><Bal x={680} y={640} w={460} txt="gostei…" s={64} o={prog(t, c.v_porta + 0.2, 0.25) * (1 - prog(t, c.v_pensar - 0.55, 0.2))} /><Bal x={680} y={640} w={500} txt="vou pensar" s={72} cor={NOIR.vermelho} o={prog(t, c.v_pensar - 0.3, 0.25)} /></g> : null}
          {/* 5 · a planta do apartamento e as três marcas */}
          {apto > 0.01 ? <g opacity={apto}><Halo x={700} y={850} r={480} p={0.5} cor={A.hex} /><Apto v={Math.max(prog(t, c.v_varanda - 0.2, 0.3) * (1 - acao), ap)} />
            <Trilha pts={[[345, 1080], [345, 930], [580, 850], [820, 850]]} p={prog(t, c.v_varanda - 1.1, 1.0, ease.linear)} cor={acao > 0.5 && ap < 0.5 ? NOIR.cinza : A.hex} /><Parada x={840} y={850} r={92} p={prog(t, c.v_varanda - 0.15, 0.3, ease.out) * (1 - acao)} txt="4 min" s={58} />
            <Parada x={840} y={850} r={84} p={ap} txt="parou" s={48} />{av > 0.01 ? <g><path d="M790 960 Q650 1080 560 960 Q520 860 690 800" {...L} stroke={A.hex} strokeWidth={9} strokeDasharray={`${av * 560} 900`} /><Tx x={610} y={1085} s={48} cor={A.hex} o={av}>voltou</Tx></g> : null}{ad > 0.01 ? <g opacity={ad}><path d="M160 960 H400" {...L} stroke={NOIR.vermelho} strokeWidth={9} strokeDasharray="24 20" /><Tx x={250} y={1030} s={48} cor={NOIR.vermelho}>direto</Tx></g> : null}</g> : null}
          {/* 6 · a mensagem */}
          {msg > 0.01 ? <g opacity={msg}><Halo x={540} y={820} r={480} p={0.55} cor={A.hex} /><g opacity={cb} transform={`translate(0 ${30 * (1 - cb)})`}><rect x={130} y={570} width={820} height={210} rx={40} fill={A.hex} /><Tx x={540} y={660} s={62} cor={DS.cor.acento.ink}>Vi que você voltou</Tx><Tx x={540} y={738} s={62} cor={DS.cor.acento.ink}>na varanda.</Tx></g><g opacity={cp} transform={`translate(0 ${30 * (1 - cp)})`}><rect x={130} y={810} width={820} height={210} rx={40} fill={A.hex} /><Tx x={540} y={900} s={62} cor={DS.cor.acento.ink}>O que passou</Tx><Tx x={540} y={978} s={62} cor={DS.cor.acento.ink}>pela sua cabeça?</Tx></g><Trilha pts={[[200, 1110], [880, 1110]]} p={prog(t, c.a_mensagem - 0.5, 0.8)} s={0.8} passo={92} /></g> : null}
          {/* 7 · a boca e o pé */}
          {fim > 0.01 ? <g opacity={fim}><Halo x={800} y={860} r={440} p={0.4 + 0.3 * pf} cor={A.hex} /><path d="M60 1138 H1020" stroke={NOIR.cinza} strokeWidth={7} opacity={0.6} /><g {...L} stroke={pf > 0.6 ? A.hex : NOIR.branco} opacity={0.4 + 0.6 * pf}><path d="M700 1134 V620 H980 V1134 M700 980 H980 M770 980 V1134 M840 980 V1134 M910 980 V1134" strokeWidth={9} /><circle cx={840} cy={760} r={52} strokeWidth={8} /></g><Tx x={840} y={900} s={48} cor={A.hex} o={pf}>varanda</Tx><Figura t={t} x={290} y={1130} s={1.4} pose="pe" tom="luz" /><Bal x={310} y={630} w={440} txt="vou pensar" s={64} o={prog(t, c.d_boca - 0.1, 0.25)} />{[0, 1, 2, 3, 4].map((i) => <Pe key={i} x={400 + i * 92} y={1166} g={90} s={0.8} o={Math.max(0, Math.min(1, pf * 6 - i))} />)}</g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_mapa - 1.0} linhas={[{ texto: "O MUSEU OLHA", size: 84 }, { texto: "OS SEUS PÉS", cor: "verde", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_mapa - 0.6} ate={c.p_saida - 0.7} linhas={[{ texto: "ONDE VOCÊ PAROU,", size: 76 }, { texto: "E QUANTO TEMPO", cor: "verde", size: 88 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_saida - 0.3} ate={c.v_porta - 3.0} linhas={[{ texto: "NA SAÍDA, TODOS", size: 78 }, { texto: "DIZEM: GOSTEI", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_porta - 2.6} ate={c.v_varanda - 1.6} linhas={[{ texto: "O SEU CLIENTE", size: 84 }, { texto: "FAZ IGUAL", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_varanda - 1.2} ate={c.a_pes - 0.8} linhas={[{ texto: "4 MINUTOS", size: 92 }, { texto: "NA VARANDA", cor: "verde", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_pes - 0.5} ate={c.a_mensagem - 0.4} linhas={[{ texto: "NA VISITA,", size: 84 }, { texto: "OLHE OS PÉS", cor: "verde", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_mensagem + 0.05} ate={c.d_boca - 0.4} linhas={[{ texto: "COMECE", size: 92 }, { texto: "POR ALI", cor: "verde", size: 112 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_boca - 0.15} ate={c.cta_quer - 0.2} linhas={[{ texto: "A BOCA DIZ UMA", size: 80 }, { texto: "COISA. O PÉ, OUTRA", cor: "verde", size: 80 }]} top={270} respiro={20} />
    </div>
  );
};
