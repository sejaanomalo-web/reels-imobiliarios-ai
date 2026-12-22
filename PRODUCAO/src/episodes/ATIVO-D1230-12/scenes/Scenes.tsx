import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import { A, aa, CamNoir, Figura, Halo, Holofote, Icone, type IconeNome, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D1230-12 — "E se o imóvel viesse com bula?" (grade 30/12/2026 · 12h · E SE…? · Pictograma).
 * Sem corte seco: uma casa em linha fina; dela sai uma folha que se desdobra (BULA) → INDICADO PARA acende em verde,
 * CONTRAINDICADO PARA em vermelho, três carros e uma vaga → o comprador errado some antes da visita → travelling para o
 * anúncio: duas linhas escritas e os fatos em ícones → uma figura se afasta, a outra chega à porta e tudo acende.
 * Premissa hipotética; casa e textos ilustrativos.
 */
const CHAO = 1180;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const L = "rgba(244,244,242,0.75)";
const Chao: React.FC = () => <line x1={-600} y1={CHAO} x2={1680} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;
const Casa: React.FC<{ x: number; p?: number; cor?: string }> = ({ x, p = 1, cor = NOIR.branco }) => (
  <g opacity={p} fill="none" stroke={cor} strokeWidth={4} strokeLinejoin="round">
    <path d={`M${x - 130} ${CHAO} V${CHAO - 180} L${x} ${CHAO - 290} L${x + 130} ${CHAO - 180} V${CHAO}`} />
    <rect x={x - 38} y={CHAO - 108} width={76} height={108} />
    <rect x={x - 104} y={CHAO - 156} width={46} height={46} /><rect x={x + 58} y={CHAO - 156} width={46} height={46} />
  </g>
);
const Carro: React.FC<{ x: number; y: number; p: number; cor: string }> = ({ x, y, p, cor }) => (
  <g transform={`translate(${x} ${y})`} opacity={p} fill="none" stroke={cor} strokeWidth={4} strokeLinejoin="round" strokeLinecap="round">
    <path d="M-52 14 V-6 L-34 -10 L-20 -32 H18 L34 -10 L52 -4 V14 Z" /><circle cx={-28} cy={16} r={10} /><circle cx={28} cy={16} r={10} />
  </g>
);
const Tx: React.FC<{ x: number; y: number; texto: string; p?: number; cor?: string; size?: number; anchor?: "start" | "middle" }> = ({ x, y, texto, p = 1, cor = NOIR.branco, size = 30, anchor = "start" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={F.sans} fontWeight={800} fontSize={size} fill={cor} opacity={p}>{texto}</text>
);

/* ------------------------------------------------------------ 1 · a bula ------------------------------------------------------------ */
const FX = 90;
export const BulaCena: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini2 = c.v_admite - 1.0;
  const on = 1 - prog(t, ini2, 0.5);
  if (on <= 0.001) return null;
  const cena = luz(t, 0.05, 99, 0.5);
  const abre = prog(t, 0.15, 0.7, ease.out);
  const ind = prog(t, c.t_indicado - 0.05, 0.4);
  const contra = prog(t, c.t_contraindica - 0.15, 0.4);
  const vaga = prog(t, c.t_vaga - 0.4, 0.4);
  const perdida = prog(t, c.p_perdida - 0.3, 0.8);
  const evita = prog(t, c.p_estranho - 0.2, 0.5);
  const y0 = 560;
  const h = 480 * abre;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.14, x: -120, y: 30 }, { t: c.t_indicado, s: 1.0, e: ease.inOut }, { t: c.t_contraindica, s: 1.03, x: 20, y: -20, e: ease.inOut }, { t: c.p_estranho, s: 1.0, e: ease.inOut }, { t: ini2, s: 1.18, x: -160, y: 40, e: ease.in }]}>
        <Svg>
          <Chao />
          <Holofote x={810} chao={CHAO} w={420} p={0.55 * cena} />
          <Casa x={810} p={cena} />
          {/* a folha que sai da casa e se desdobra */}
          {abre > 0.01 ? (
            <g opacity={abre}>
              <path d={`M680 1010 L${FX + 520} ${y0 + h * 0.7}`} stroke={L} strokeWidth={3} strokeDasharray="4 10" />
              <rect x={FX} y={y0} width={520} height={h} rx={12} fill="rgba(8,8,8,0.94)" stroke={NOIR.branco} strokeWidth={4} />
              {[1, 2, 3].map((i) => <line key={i} x1={FX} y1={y0 + (h * i) / 4} x2={FX + 520} y2={y0 + (h * i) / 4} stroke="rgba(244,244,242,0.12)" strokeWidth={2} />)}
            </g>
          ) : null}
          {/* linhas ainda em branco, preenchidas pela fala */}
          {([[146, 250, ind], [198, 330, c.t_casa], [244, 260, c.t_silencio], [324, 340, contra], [376, 230, c.t_tres], [422, 400, c.t_vaga]] as [number, number, number][]).map(([y, w, q], i) => (
            <rect key={y} x={FX + 34} y={y0 + y - 20} width={w} height={14} rx={7} fill="rgba(244,244,242,0.22)" opacity={prog(t, 0.6 + i * 0.06, 0.3) * (i === 0 || i === 3 ? 1 - Math.min(1, q * 2) : 1 - prog(t, q - 0.4, 0.2))} />
          ))}
          <Tx x={FX + 260} y={y0 + 66} anchor="middle" texto="BULA DO IMÓVEL" size={36} p={prog(t, 0.55, 0.4)} />
          <Tx x={FX + 34} y={y0 + 146} texto="INDICADO PARA" cor={A.hex} size={32} p={ind} />
          <Tx x={FX + 34} y={y0 + 198} texto="Trabalha em casa" size={34} p={prog(t, c.t_casa - 0.4, 0.4)} />
          <Tx x={FX + 34} y={y0 + 244} texto="Quer silêncio" size={34} p={prog(t, c.t_silencio - 0.15, 0.4)} />
          <Tx x={FX + 34} y={y0 + 324} texto="CONTRAINDICADO PARA" cor={NOIR.vermelho} size={32} p={contra} />
          <Tx x={FX + 34} y={y0 + 376} texto="Três carros" size={34} p={prog(t, c.t_tres - 0.15, 0.4)} />
          <Tx x={FX + 34} y={y0 + 422} texto="A garagem tem uma vaga" size={34} p={vaga} />
          {/* três carros, uma vaga */}
          {[0, 1, 2].map((i) => <Carro key={i} x={300 + i * 135} y={1150} p={prog(t, c.t_tres - 0.15 + i * 0.12, 0.35) * (1 - evita)} cor={i > 0 && vaga > 0.5 ? NOIR.vermelho : NOIR.branco} />)}
          {/* a visita perdida que não acontece */}
          <Figura t={t} x={360 - 230 * perdida} y={CHAO} s={0.42} pose="andando" tom="cinza" p={evita * (1 - 0.8 * perdida)} flip />
          <Figura t={t} x={600} y={CHAO} s={0.42} pose="pe" tom="luz" p={evita} />
        </Svg>
        <Pilula t={t} at={c.p_cliente - 0.1} ate={ini2 - 0.1} x={810} y={800} texto="SEU TEMPO E O DELE" tom="verde" size={28} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.t_indicado - 0.3} linhas={[{ texto: "E SE O IMÓVEL", size: 66 }, { texto: "VIESSE COM BULA?", cor: "verde", size: 76 }]} top={290} />
      <TituloNoir t={t} at={c.t_indicado - 0.1} ate={c.p_estranho - 0.4} linhas={[{ texto: "PARA QUEM SERVE", size: 62 }, { texto: "E PARA QUEM NÃO", cor: "vermelho", size: 70 }]} top={290} />
      <TituloNoir t={t} at={c.p_estranho - 0.2} ate={ini2} linhas={[{ texto: "PARECE ESTRANHO,", size: 58 }, { texto: "EVITA VISITA PERDIDA", cor: "verde", size: 64 }]} top={290} />
    </div>
  );
};

/* ------------------------------------------------------------ 2 · as duas linhas ------------------------------------------------------------ */
const FATOS: { nome: IconeNome | "carro" | "escada"; cue: string; rot: string }[] = [
  { nome: "carro", cue: "a_vagas", rot: "VAGAS" },
  { nome: "escada", cue: "a_escadas", rot: "ESCADAS" },
  { nome: "audio", cue: "a_rua", rot: "BARULHO" },
  { nome: "pin", cue: "a_escola", rot: "ESCOLA" },
];
export const DuasLinhas: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_admite - 1.0;
  const on = luz(t, ini, c.cta_quer - 0.2, 0.6, 0.45);
  if (on <= 0.001) return null;
  const cena = prog(t, ini + 0.1, 0.6, ease.out);
  const serio = prog(t, c.v_serio - 0.4, 0.5);
  const l1 = prog(t, c.a_indicado - 0.15, 0.4);
  const l2 = prog(t, c.a_nao - 0.15, 0.4);
  const sai = prog(t, c.d_afasta - 0.3, 1.2, ease.inOut);
  const vem = prog(t, c.d_aproxima - 0.4, 1.2, ease.inOut);
  const fim = prog(t, c.d_certo - 0.3, 0.5);
  const final = prog(t, c.d_afasta - 0.7, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.1, y: 30 }, { t: c.a_anuncio, s: 1.0, e: ease.inOut }, { t: c.a_fatos, s: 1.04, y: -20, e: ease.inOut }, { t: c.d_afasta - 0.4, s: 1.0, y: 0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={620} p={0.55 * cena} cor={fim > 0.5 ? A.hex : "#FFFFFF"} />
          {/* o anúncio */}
          <g opacity={cena * (1 - final)}>
            <rect x={210} y={540} width={660} height={330} rx={16} fill="rgba(8,8,8,0.94)" stroke={l2 > 0.5 || serio > 0.5 ? A.hex : NOIR.branco} strokeWidth={4} />
            <Tx x={540} y={600} anchor="middle" texto="O ANÚNCIO" size={36} />
            <line x1={250} y1={626} x2={830} y2={626} stroke={L} strokeWidth={2} />
            <g opacity={1 - prog(t, c.a_anuncio - 0.3, 0.4)}>
              {[0, 1, 2].map((i) => <g key={i}><Icone nome="check" x={290} y={760 + (i - 1) * 62} r={20} tom="verde" p={i === 0 ? 0 : serio} /><line x1={330} y1={760 + (i - 1) * 62} x2={i === 0 ? 700 : 780 - i * 50} y2={760 + (i - 1) * 62} stroke={i === 0 ? NOIR.vermelho : L} strokeWidth={10} strokeLinecap="round" /></g>)}
            </g>
            {[[704, l1], [790, l2]].map(([y, p]) => <rect key={y} x={260} y={y} width={420} height={18} rx={9} fill="rgba(244,244,242,0.22)" opacity={prog(t, c.a_anuncio, 0.4) * (1 - p)} />)}
            <Tx x={260} y={720} texto="Indicado para…" cor={A.hex} size={44} p={l1} />
            <Tx x={260} y={806} texto="Não indicado para…" cor={NOIR.vermelho} size={44} p={l2} />
          </g>
          {/* os fatos */}
          {FATOS.map((f, i) => {
            const p = prog(t, c[f.cue] - 0.15, 0.35) * (1 - final);
            const x = 210 + i * 220;
            return <g key={f.rot}>{f.nome === "carro" || f.nome === "escada" ? (
              <g opacity={p}>
                <circle cx={x} cy={990} r={54} fill="rgba(8,8,8,0.9)" stroke={A.hex} strokeWidth={3} />
                {f.nome === "carro" ? <g transform={`translate(${x} 994) scale(0.66)`}><Carro x={0} y={4} p={1} cor={A.hex} /></g> : <path d={`M${x - 30} 1014 H${x - 14} V1000 H${x + 2} V986 H${x + 18} V972 H${x + 32}`} fill="none" stroke={A.hex} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round" />}
              </g>
            ) : <Icone nome={f.nome} x={x} y={990} r={54} tom="verde" p={p} />}<Tx x={x} y={1090} anchor="middle" texto={f.rot} size={30} p={p} /></g>;
          })}
          {/* o desfecho: um se afasta, o outro chega */}
          <Casa x={540} p={final} cor={fim > 0.5 ? A.hex : NOIR.branco} />
          <Figura t={t} x={300 - 260 * sai} y={CHAO} s={0.62} pose={sai > 0.02 && sai < 0.98 ? "andando" : "pe"} tom="cinza" p={final * (1 - 0.75 * sai)} flip />
          <Figura t={t} x={1000 - 260 * vem} y={CHAO} s={0.62} pose={vem > 0.02 && vem < 0.98 ? "andando" : fim > 0.5 ? "comemorando" : "pe"} tom="luz" p={final} flip />
          {fim > 0.01 ? <Halo x={560} y={1000} r={360} p={0.2 * fim} cor={A.hex} /> : null}
          {fim > 0.01 ? <line x1={400} y1={CHAO} x2={680} y2={CHAO} stroke={aa(0.6 * fim)} strokeWidth={8} /> : null}
        </Svg>
        <Pilula t={t} at={c.v_limite - 0.1} ate={c.a_anuncio - 0.2} x={540} y={960} texto="UM LIMITE ADMITIDO" tom="vermelho" size={30} />
        <Pilula t={t} at={c.v_serio - 0.1} ate={c.a_anuncio - 0.2} x={540} y={1050} texto="O RESTO GANHA CRÉDITO" tom="verde" size={30} />
        <Pilula t={t} at={c.a_fatos - 0.1} ate={c.a_vagas - 0.1} x={540} y={980} texto="SÓ COM FATOS" tom="branco" size={32} />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.2} ate={c.a_anuncio - 0.65} linhas={[{ texto: "ADMITIR UM LIMITE", size: 60 }, { texto: "DÁ CRÉDITO", cor: "verde", size: 80 }]} top={290} />
      <TituloNoir t={t} at={c.a_anuncio - 0.05} ate={c.d_afasta - 0.8} linhas={[{ texto: "NO ANÚNCIO,", size: 62 }, { texto: "DUAS LINHAS", cor: "verde", size: 80 }]} top={290} />
      <TituloNoir t={t} at={c.d_afasta - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "AFASTA O ERRADO,", size: 60 }, { texto: "APROXIMA O CERTO", cor: "verde", size: 70 }]} top={290} />
    </div>
  );
};
