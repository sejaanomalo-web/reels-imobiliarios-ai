import React from "react";
import type { Timeline } from "../../types";
import { A, Celular, CamNoir, Figura, Halo, IconeTraco, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";
import { acentoAlpha as aa } from "../../../theme";

/**
 * ATIVO-D0127-15 — "O dedo na carta de vinhos" (grade 27/01/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * A vergonha na mesa → o dedo que aponta um preço → só o sommelier entende → "depende" no imóvel → três faixas no celular → ele aponta.
 * Fontes na Parte A do roteiro; preços e faixas ilustrativos.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;
const Ic: React.FC<{ n: React.ComponentProps<typeof IconeTraco>["nome"]; x: number; y: number; s: number; cor: string }> = ({ n, x, y, s, cor }) => <g transform={`translate(${x} ${y}) scale(${s / 40})`}><IconeTraco nome={n} cor={cor} w={3.4} /></g>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
/** Mão com o indicador para cima (ponta em 0,0). */
export const Dedo: React.FC<{ x: number; y: number; s?: number; r?: number; cor?: string }> = ({ x, y, s = 1, r = -24, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} {...L} stroke={cor}><path d="M-26 178 V24 Q-26 -4 0 -4 Q26 -4 26 24 V132 Q30 112 54 114 Q78 116 78 140 Q84 126 104 130 Q126 134 126 158 V236 Q126 330 30 330 Q-42 330 -72 262 L-104 196 Q-104 160 -66 172 Z" fill={FUNDO} /></g>;
const VINHOS: [number, number][] = [[250, 90], [320, 140], [210, 190], [290, 260], [240, 480]];
/** Carta de vinhos (700 × 620, centro em 0): `ac` acende a terceira linha. */
export const Carta: React.FC<{ x: number; y: number; s?: number; ac: number; r?: number }> = ({ x, y, s = 1, ac, r = 0 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-350} y={-310} width={700} height={620} rx={30} fill={FUNDO} stroke={NOIR.branco} strokeWidth={8} />{VINHOS.map(([w, p], i) => { const on = i === 2 ? ac : 0; const yy = -228 + i * 114; return <g key={p}>{on > 0.02 ? <rect x={-320} y={yy - 50} width={640} height={100} rx={22} fill={aa(0.16 * on)} stroke={A.hex} strokeWidth={7} opacity={on} /> : null}<path d={`M-285 ${yy} h${w}`} stroke={on > 0.5 ? A.hex : NOIR.cinza} strokeWidth={14} strokeLinecap="round" /><Tx x={285} y={yy + 20} s={60} anchor="end" cor={on > 0.5 ? A.hex : NOIR.branco}>{String(p)}</Tx></g>; })}</g>;
/** Mesa com três pessoas e o sommelier à direita; `en` acende o sommelier, `ver` encolhe o cliente. */
export const Mesa: React.FC<{ t: number; en: number; ver: number }> = ({ t, en, ver }) => <g>{[150, 590].map((x, i) => <g key={x} opacity={0.4}><Figura t={t + i} x={x} y={CHAO} s={1.25} pose="pe" tom="cinza" /></g>)}<Figura t={t} x={370} y={CHAO} s={1.32} pose={ver > 0.5 ? "cabisbaixo" : "pe"} /><g><rect x={50} y={985} width={650} height={210} fill={FUNDO} /><path d="M50 985 H700 M90 985 V1186 M660 985 V1186" {...L} stroke={NOIR.branco} strokeWidth={9} />{[150, 370, 590].map((x) => <path key={x} d={`M${x + 62} 975 v-34 M${x + 36} 975 h52 M${x + 38} 890 q0 52 24 52 q24 0 24 -52 Z`} {...L} stroke={NOIR.branco} strokeWidth={6} opacity={0.75} />)}</g><Figura t={t} x={860} y={CHAO} s={1.5} pose="pe" tom={en > 0.5 ? "verde" : "luz"} /><Carta x={775} y={935} s={0.2} ac={en} r={-8} /></g>;
/** Faixa de preço dentro do celular. */
const Faixa: React.FC<{ y: number; txt: string; p: number; on: number; fora?: number }> = ({ y, txt, p, on, fora = 0 }) => p < 0.02 ? null : <g opacity={p * (1 - 0.7 * fora)} transform={`translate(0 ${14 * (1 - p)})`}><rect x={250} y={y - 78} width={580} height={156} rx={34} fill={on > 0.5 ? A.hex : FUNDO} stroke={on > 0.5 ? A.hex : NOIR.branco} strokeWidth={7} /><Tx x={540} y={y + 24} s={68} cor={on > 0.5 ? "#050505" : NOIR.branco}>{txt}</Tx></g>;

export const Restaurante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.35) * (1 - prog(t, b, 0.3));
  const mes = 1 - prog(t, c.t_aponta - 1.4, 0.3), car = w(c.t_aponta - 1.1, c.p_entende - 0.75), me2 = w(c.p_entende - 0.45, c.v_imovel - 0.45), vir = w(c.v_imovel - 0.15, c.a_carta - 0.85), cel = w(c.a_carta - 0.5, c.d_fala - 1.2), fim = prog(t, c.d_fala - 0.9, 0.35);
  const ver = prog(t, c.h_vergonha - 0.3, 0.2), dd = prog(t, c.t_aponta - 0.7, 0.6, ease.out), ac = prog(t, c.t_aponta - 0.1, 0.2), dep = prog(t, c.v_depende - 0.25, 0.25), esc = prog(t, c.a_aponta - 0.15, 0.2), dc = prog(t, c.a_confortavel - 0.2, 0.9, ease.inOut), emp = prog(t, c.a_empurrar - 0.2, 0.3), fd = prog(t, c.d_aponta - 0.5, 0.45, ease.out), fa = prog(t, c.d_aponta - 0.05, 0.15);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.04, y: 0 },
        { t: c.h_vergonha, s: 1.0, e: ease.inOut },
        { t: c.t_aponta, s: 1.04, e: ease.inOut },
        { t: c.p_entende, s: 1.0, e: ease.inOut },
        { t: c.p_mesa, s: 1.03, e: ease.inOut },
        { t: c.v_imovel, s: 1.0, e: ease.inOut },
        { t: c.v_depende, s: 1.04, e: ease.inOut },
        { t: c.a_faixas, s: 1.0, e: ease.inOut },
        { t: c.a_confortavel, s: 1.03, e: ease.inOut },
        { t: c.a_empurrar, s: 1.0, e: ease.inOut },
        { t: c.d_aponta, s: 1.04, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a vergonha na mesa */}
          {mes > 0.01 ? <g opacity={mes}><Halo x={420} y={900} r={440} p={0.55} /><path d={`M50 ${CHAO} H1030`} stroke={NOIR.branco} strokeWidth={8} opacity={0.4} /><Mesa t={t} en={0} ver={ver} /><g opacity={ver}><path d="M250 560 H490 Q520 560 520 590 V690 Q520 720 490 720 H400 L370 770 L340 720 H250 Q220 720 220 690 V590 Q220 560 250 560 Z" fill={FUNDO} stroke={NOIR.vermelho} strokeWidth={7} /><Tx x={370} y={668} s={80} cor={NOIR.vermelho}>R$ ?</Tx></g></g> : null}
          {/* 2 · o dedo na carta */}
          {car > 0.01 ? <g opacity={car}><Halo x={540} y={860} r={460} p={0.55} cor={ac > 0.5 ? A.hex : undefined} /><Carta x={540} y={840} s={0.98} ac={ac} /><Dedo x={400 - 160 * (1 - dd)} y={905 + 260 * (1 - dd)} s={0.96} cor={A.hex} /><Tx x={790} y={1232} s={54} cor={A.hex} o={prog(t, c.t_aqui - 0.3, 0.3)}>“algo por aqui”</Tx></g> : null}
          {/* 3 · só o sommelier entendeu */}
          {me2 > 0.01 ? <g opacity={me2}><Halo x={840} y={860} r={400} p={0.6} cor={A.hex} /><path d={`M50 ${CHAO} H1030`} stroke={NOIR.branco} strokeWidth={8} opacity={0.4} /><Mesa t={t} en={prog(t, c.p_entende - 0.2, 0.25)} ver={0} /><g opacity={prog(t, c.p_entende - 0.1, 0.25)}><circle cx={860} cy={640} r={74} fill={FUNDO} stroke={A.hex} strokeWidth={8} /><Ic n="check" x={860} y={640} s={90} cor={A.hex} /></g><g opacity={prog(t, c.p_mesa - 0.3, 0.3)}><Tx x={370} y={690} s={66} cor={NOIR.cinza}>nenhum número</Tx></g></g> : null}
          {/* 4 · depende */}
          {vir > 0.01 ? <g opacity={vir}><Halo x={540} y={880} r={440} p={0.5} /><path d={`M50 ${CHAO} H1030`} stroke={NOIR.branco} strokeWidth={8} opacity={0.4} /><Figura t={t} x={230} y={CHAO} s={1.4} pose="apontando" tom="verde" /><Figura t={t + 1} x={850} y={CHAO} s={1.4} pose={dep > 0.5 ? "cabisbaixo" : "pe"} /><g opacity={prog(t, c.v_depende - 1.7, 0.25) * (1 - 0.6 * dep)}><rect x={70} y={560} width={360} height={150} rx={36} fill={FUNDO} stroke={NOIR.branco} strokeWidth={7} /><Tx x={250} y={660} s={72}>Quanto?</Tx></g><g opacity={dep}><rect x={530} y={600} width={480} height={170} rx={40} fill={FUNDO} stroke={NOIR.vermelho} strokeWidth={8} /><Tx x={770} y={712} s={88} cor={NOIR.vermelho}>Depende…</Tx></g></g> : null}
          {/* 5 · a carta dele: três faixas */}
          {cel > 0.01 ? <g opacity={cel}><Halo x={540} y={880} r={460} p={0.55} cor={A.hex} /><Celular x={540} y={880} w={680} h={690} tom={A.hex} />{[680, 870, 1060].map((y) => <rect key={y} x={250} y={y - 78} width={580} height={156} rx={34} fill="none" stroke={NOIR.cinza} strokeWidth={6} strokeDasharray="22 18" opacity={0.6 * prog(t, c.a_carta - 0.2, 0.3)} />)}<Tx x={540} y={894} s={64} cor={NOIR.cinza} o={prog(t, c.a_carta - 0.2, 0.3) * (1 - prog(t, c.a_quatrocentos - 0.4, 0.2))}>qual delas?</Tx><Faixa y={680} txt="até 400 mil" p={prog(t, c.a_quatrocentos - 0.25, 0.25)} on={0} /><Faixa y={870} txt="até 500 mil" p={prog(t, c.a_quinhentos - 0.25, 0.25)} on={esc} /><Faixa y={1060} txt="até 600 mil" p={prog(t, c.a_seiscentos - 0.25, 0.25)} on={0} fora={emp} />{dc > 0.01 ? <Dedo x={740 + 100 * (1 - dc)} y={905 + 260 * (1 - dc)} s={0.92} cor={NOIR.branco} /> : null}</g> : null}
          {/* 6 · não fala, mas aponta */}
          {fim > 0.01 ? <g opacity={fim}><Halo x={540} y={860} r={440} p={0.6} cor={fa > 0.5 ? A.hex : undefined} /><g opacity={1 - fd}><rect x={270} y={620} width={540} height={260} rx={60} fill={FUNDO} stroke={NOIR.branco} strokeWidth={8} /><path d="M480 880 L540 960 L600 880" fill={FUNDO} stroke={NOIR.branco} strokeWidth={8} strokeLinejoin="round" />{[430, 540, 650].map((x, i) => <circle key={x} cx={x} cy={750} r={24 + 5 * Math.sin(t * 6 + i)} fill={NOIR.cinza} />)}</g><g opacity={fd}><rect x={190} y={700} width={700} height={190} rx={40} fill={fa > 0.5 ? A.hex : FUNDO} stroke={fa > 0.5 ? A.hex : NOIR.branco} strokeWidth={8} /><Tx x={540} y={825} s={86} cor={fa > 0.5 ? "#050505" : NOIR.branco}>até 500 mil</Tx><Dedo x={700 + 160 * (1 - fd)} y={860 + 200 * (1 - fd)} s={1} cor={NOIR.branco} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_aponta - 1.4} linhas={[{ texto: "QUANTO QUER", size: 92 }, { texto: "GASTAR?", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_aponta - 1.0} ate={c.p_entende - 0.75} linhas={[{ texto: "ELE NÃO FALA", size: 88 }, { texto: "APONTA", cor: "verde", size: 112 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_entende - 0.4} ate={c.v_imovel - 0.45} linhas={[{ texto: "SÓ UM", size: 96 }, { texto: "ENTENDEU", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_imovel - 0.1} ate={c.a_carta - 0.85} linhas={[{ texto: "E NO", size: 100 }, { texto: "IMÓVEL?", cor: "verde", size: 108 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_carta - 0.4} ate={c.a_confortavel - 0.6} linhas={[{ texto: "DÊ UMA CARTA", size: 84 }, { texto: "PARA ELE", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_confortavel - 0.35} ate={c.d_fala - 1.2} linhas={[{ texto: "EM QUAL FICA", size: 84 }, { texto: "CONFORTÁVEL?", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_fala - 0.8} ate={c.cta_quer - 0.2} linhas={[{ texto: "NÃO FALA.", size: 92 }, { texto: "APONTA.", cor: "verde", size: 108 }]} top={270} respiro={20} />
    </div>
  );
};
