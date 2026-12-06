import React from "react";
import type { Timeline } from "../../types";
import {
  A, aa, CamNoir, Figura, Halo, Holofote, Icone, NOIR, Pilula, TituloNoir, ease, luz, prog,
} from "../../../estilos/pictograma";

/**
 * ATIVO-D1219-18 — "A placa na fachada" (grade 19/12/2026 · 18h · HISTÓRIA QUE ENSINA · Pictograma).
 * Sem corte seco: uma rua de casas em linha fina; o fogo sobe (1666, Londres) e as casas viram cinza → uma casa
 * reconstruída: nasce o seguro contra incêndio → a placa de metal acende na fachada e a brigada chega → a placa fica
 * sozinha no escuro: quem cobre esta casa? → o contrato de aluguel: a linha do seguro contra fogo, o proprietário, "salvo
 * contrato", escreva quem paga → as duas assinaturas e a casa em paz → CtaNoir. Lei 8.245/1991, art. 22, VIII.
 */
const CHAO = 1180;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const Chao: React.FC = () => <line x1={-400} y1={CHAO} x2={1480} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;

/** Casa estreita em linha fina (telhado alto); cinza = 0..1 apaga e tracejado. */
const Sobrado: React.FC<{ x: number; w: number; h: number; p?: number; cinza?: number; cor?: string; placa?: number }> = ({ x, w, h, p = 1, cinza = 0, cor = NOIR.branco, placa = 0 }) => {
  const y = CHAO - h;
  const c = cinza > 0.5 ? NOIR.cinza : cor;
  return (
    <g opacity={p * (1 - 0.55 * cinza)}>
      <path d={`M${x - w / 2 - 8} ${y + 4} L${x} ${y - w * 0.55} L${x + w / 2 + 8} ${y + 4}`} fill="none" stroke={c} strokeWidth={3.5} strokeLinejoin="round" strokeDasharray={cinza > 0.5 ? "8 8" : undefined} />
      <rect x={x - w / 2} y={y} width={w} height={h} fill="rgba(8,8,8,0.85)" stroke={c} strokeWidth={3.5} strokeDasharray={cinza > 0.5 ? "8 8" : undefined} />
      {[0, 1].map((i) => <rect key={i} x={x - w / 2 + 18 + i * (w / 2 - 6)} y={y + 30} width={w / 2 - 30} height={46} fill="none" stroke={c} strokeWidth={2.5} />)}
      <rect x={x - 22} y={CHAO - 92} width={44} height={92} fill="none" stroke={c} strokeWidth={3} />
      {placa > 0.01 ? (
        <g opacity={placa}>
          <rect x={x - 30} y={y + 100} width={60} height={46} rx={5} fill={aa(0.2)} stroke={A.hex} strokeWidth={3.5} />
          <circle cx={x} cy={y + 123} r={11} fill="none" stroke={A.hex} strokeWidth={3} />
        </g>
      ) : null}
    </g>
  );
};

/** Chama em linha (vermelho), tremendo com t. */
const Chama: React.FC<{ t: number; x: number; y: number; s: number; p: number; fase?: number }> = ({ t, x, y, s, p, fase = 0 }) => {
  if (p <= 0.01) return null;
  const k = 1 + 0.12 * Math.sin(t * 9 + fase);
  const h = 120 * s * k * p;
  return (
    <path d={`M${x - 34 * s} ${y} C ${x - 44 * s} ${y - h * 0.5}, ${x - 6 * s} ${y - h * 0.6}, ${x + 4 * Math.sin(t * 7 + fase) * s} ${y - h} C ${x + 10 * s} ${y - h * 0.55}, ${x + 46 * s} ${y - h * 0.45}, ${x + 34 * s} ${y} Z`}
      fill="rgba(255,107,94,0.14)" stroke={NOIR.vermelho} strokeWidth={3} strokeLinejoin="round" opacity={p} />
  );
};

const RUA = [{ x: 110, w: 150, h: 300 }, { x: 290, w: 170, h: 360 }, { x: 470, w: 150, h: 280 }, { x: 640, w: 160, h: 340 }, { x: 820, w: 160, h: 300 }, { x: 990, w: 150, h: 330 }];

/* ---------------------------------------------------------------- 1 · Londres, o fogo e a placa ---------------------------------------------------------------- */
export const Londres: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.v_pergunta - 0.6, 0.45);
  if (on <= 0.001) return null;
  const rua = luz(t, 0, c.s_primeiros - 0.5, 0.5, 0.45);
  const fogo = prog(t, c.h_fogo - 0.3, 0.8, ease.out) * (1 - prog(t, c.h_cinza - 0.1, 0.6));
  const cinza = prog(t, c.h_cinza - 0.2, 0.5);
  const casa = prog(t, c.s_primeiros - 0.4, 0.5, ease.out);
  const placa = prog(t, c.p_placa - 0.25, 0.4, ease.out);
  const brig = prog(t, c.p_brigada - 0.4, 1.4, ease.inOut);
  const onde = prog(t, c.p_onde - 0.2, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.08, y: -10 }, { t: c.h_fogo, s: 1.0, e: ease.out }, { t: c.h_cinza, s: 1.03, y: -6 }, { t: c.s_primeiros, s: 1.0, e: ease.out }, { t: c.p_placa, s: 1.08, y: -16, e: ease.out }, { t: c.p_brigada, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          {rua > 0.01 ? (
            <g opacity={rua}>
              <Holofote x={540} chao={CHAO} w={900} p={0.55} cor={fogo > 0.2 ? "#FFD9D2" : "#FFFFFF"} />
              {fogo > 0.01 ? <Halo x={540} y={900} r={520} p={0.45 * fogo} cor={NOIR.vermelho} /> : null}
              {RUA.map((k, i) => <Sobrado key={i} x={k.x} w={k.w} h={k.h} p={prog(t, 0.1 + i * 0.08, 0.4)} cinza={cinza} />)}
              {RUA.map((k, i) => <Chama key={`f${i}`} t={t} x={k.x + (i % 2 ? 20 : -16)} y={CHAO - k.h - k.w * 0.3} s={0.9 + 0.2 * (i % 3)} p={fogo * prog(t, c.h_fogo - 0.3 + i * 0.12, 0.4)} fase={i * 1.7} />)}
            </g>
          ) : null}
          {casa > 0.01 ? (
            <g opacity={casa}>
              <Holofote x={600} chao={CHAO} w={460} p={0.85} />
              {placa > 0.01 ? <Halo x={600} y={CHAO - 380 + 123} r={160 + 60 * onde} p={0.35 * placa} cor={A.hex} /> : null}
              <Sobrado x={600} w={240} h={380} placa={placa} />
              <Icone t={t} nome="documento" x={260} y={880} r={56} tom={t > c.s_incendio - 0.2 ? "verde" : "branco"} brilho={t > c.s_incendio - 0.2} p={prog(t, c.s_seguros - 0.3, 0.4) * (1 - prog(t, c.p_segurada - 0.3, 0.4))} />
              {[0, 1, 2].map((i) => <Figura key={i} t={t} x={-120 + 300 * brig + i * 90} y={CHAO} s={0.36} pose={brig > 0.02 && brig < 0.98 ? "andando" : "pe"} fase={t * 2 + i} tom="cinza" p={prog(t, c.p_brigada - 0.4, 0.3)} />)}
            </g>
          ) : null}
        </Svg>
        <Pilula t={t} at={c.h_milhares - 0.1} ate={c.s_primeiros - 0.5} x={540} y={600} texto="MILHARES DE CASAS" tom="vermelho" size={28} />
        <Pilula t={t} at={c.s_seguros - 0.1} ate={c.p_segurada - 0.3} x={260} y={1000} texto="SEGURO CONTRA INCÊNDIO" tom="verde" size={24} />
        <Pilula t={t} at={c.p_placa - 0.1} ate={c.v_pergunta - 0.6} x={600} y={620} texto="PLACA DE METAL" tom="verde" size={28} cheia />
        <Pilula t={t} at={c.p_brigada - 0.1} ate={c.v_pergunta - 0.6} x={250} y={1215} texto="BRIGADA DA SEGURADORA" tom="branco" size={22} />
        <Pilula t={t} at={c.p_onde - 0.1} ate={c.v_pergunta - 0.6} x={800} y={1215} texto="SABIA ONDE" tom="verde" size={22} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.s_primeiros - 0.5} linhas={[{ texto: "LONDRES,", size: 60 }, { texto: "1666", cor: "vermelho", size: 120 }]} top={300} />
      <TituloNoir t={t} at={c.s_primeiros - 0.3} ate={c.p_segurada - 0.4} linhas={[{ texto: "NASCE O", size: 60 }, { texto: "SEGURO", cor: "verde", size: 110 }]} top={300} />
      <TituloNoir t={t} at={c.p_segurada - 0.25} ate={c.v_pergunta - 0.6} linhas={[{ texto: "UMA PLACA", size: 60 }, { texto: "NA FACHADA", cor: "verde", size: 100 }]} top={300} />
    </div>
  );
};

/** Contrato de aluguel em linha fina; `linha` destaca a cláusula do seguro; ass = [proprietário, inquilino]. */
const Contrato: React.FC<{ x: number; y: number; p: number; linha?: number; ass?: [number, number]; escreve?: number }> = ({ x, y, p, linha = 0, ass = [0, 0], escreve = 0 }) => {
  const w = 360, h = 460;
  const rab = (x0: number, y0: number, k: number) => k > 0.01 ? (
    <path d={`M${x0} ${y0} c 12 -22 20 -22 24 0 s 12 16 22 -7 s 11 -12 20 4 s 14 8 24 -5`} fill="none" stroke={A.hex} strokeWidth={4} strokeLinecap="round" strokeDasharray={130} strokeDashoffset={130 * (1 - k)} />
  ) : null;
  return (
    <g opacity={p}>
      <rect x={x - w / 2} y={y} width={w} height={h} rx={10} fill="rgba(10,10,10,0.92)" stroke={NOIR.branco} strokeWidth={3} />
      <rect x={x - w / 2 + 30} y={y + 34} width={170} height={14} rx={4} fill="rgba(244,244,242,0.55)" />
      {[0, 1, 2, 4, 5].map((i) => <line key={i} x1={x - w / 2 + 30} y1={y + 90 + i * 40} x2={x + w / 2 - 30 - (i === 5 ? 80 : 0)} y2={y + 90 + i * 40} stroke="rgba(244,244,242,0.32)" strokeWidth={3} />)}
      <rect x={x - w / 2 + 22} y={y + 90 + 3 * 40 - 22} width={(w - 44) * linha} height={44} rx={8} fill={aa(0.18 * linha)} stroke={A.hex} strokeWidth={linha > 0.05 ? 3 : 0} />
      {escreve > 0.01 ? <line x1={x - w / 2 + 40} y1={y + 90 + 3 * 40} x2={x - w / 2 + 40 + (w - 80) * escreve} y2={y + 90 + 3 * 40} stroke={A.hex} strokeWidth={5} strokeLinecap="round" /> : null}
      <line x1={x - w / 2 + 24} y1={y + h - 50} x2={x - 16} y2={y + h - 50} stroke="rgba(244,244,242,0.55)" strokeWidth={2.5} />
      <line x1={x + 16} y1={y + h - 50} x2={x + w / 2 - 24} y2={y + h - 50} stroke="rgba(244,244,242,0.55)" strokeWidth={2.5} />
      {rab(x - w / 2 + 34, y + h - 62, ass[0])}
      {rab(x + 28, y + h - 62, ass[1])}
    </g>
  );
};

/* ---------------------------------------------------------------- 2 · a pergunta e o contrato ---------------------------------------------------------------- */
export const Pergunta: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, c.v_pergunta - 0.7, c.cta_quer - 0.2, 0.5, 0.45);
  if (on <= 0.001) return null;
  const vir = 1 - prog(t, c.a_aluguel - 0.5, 0.45);
  const ctr = luz(t, c.a_aluguel - 0.4, c.d_papel - 0.4, 0.45, 0.45);
  const fim = prog(t, c.d_papel - 0.4, 0.5, ease.out);
  const linha = prog(t, c.a_aluguel + 0.2, 0.5, ease.out);
  const escreve = prog(t, c.a_escreva - 0.1, 1.0, ease.inOut);
  const ass: [number, number] = [prog(t, c.d_papel - 0.2, 0.7, ease.out), prog(t, c.d_papel + 0.3, 0.7, ease.out)];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={c.v_pergunta - 0.7} push={0.005} keys={[{ t: c.v_pergunta - 0.7, s: 1.06 }, { t: c.v_pergunta, s: 1.0, e: ease.out }, { t: c.a_aluguel, s: 1.03, y: -6 }, { t: c.d_papel, s: 1.0, e: ease.out }, { t: c.d_briga + 0.4, s: 1.06, y: -10 }]}>
        <Svg>
          <Chao />
          {vir > 0.01 ? (
            <g opacity={vir}>
              <Holofote x={540} chao={CHAO} w={420} p={0.7} />
              <Halo x={540} y={860} r={260} p={0.35} cor={A.hex} />
              <rect x={410} y={760} width={260} height={200} rx={18} fill={aa(0.16)} stroke={A.hex} strokeWidth={6} />
              <circle cx={540} cy={860} r={50} fill="none" stroke={A.hex} strokeWidth={5} />
              <text x={540} y={1090} textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight={800} fontSize={96} fill={NOIR.branco} opacity={prog(t, c.v_cobre - 0.2, 0.3)}>?</text>
            </g>
          ) : null}
          {ctr > 0.01 ? (
            <g opacity={ctr}>
              <Holofote x={600} chao={CHAO} w={620} p={0.75} />
              <Contrato x={620} y={600} p={1} linha={linha} escreve={escreve} />
              <Figura t={t} x={230} y={CHAO} s={0.55} pose={t > c.a_proprietario - 0.2 && t < c.a_outra ? "apontando" : "pe"} tom={t > c.a_proprietario - 0.2 ? "verde" : "luz"} />
              <Icone t={t} nome="alerta" x={860} y={1000} r={40} tom="branco" p={prog(t, c.a_outra - 0.3, 0.4) * (1 - prog(t, c.a_escreva - 0.3, 0.3))} />
            </g>
          ) : null}
          {fim > 0.01 ? (
            <g opacity={fim}>
              <Holofote x={540} chao={CHAO} w={640} p={0.95} cor={A.hex} />
              <Halo x={540} y={940} r={300} p={0.28} cor={A.hex} />
              <Contrato x={540} y={600} p={1} linha={1} ass={ass} />
              <Figura t={t} x={220} y={CHAO} s={0.5} pose="pe" tom="verde" />
              <Figura t={t} x={860} y={CHAO} s={0.5} pose="pe" tom="verde" flip />
            </g>
          ) : null}
        </Svg>
        <Pilula t={t} at={c.v_existe - 0.1} ate={c.a_aluguel - 0.5} x={540} y={640} texto="AINDA EXISTE" tom="branco" size={26} />
        <Pilula t={t} at={c.a_aluguel - 0.1} ate={c.d_papel - 0.4} x={620} y={1128} texto="SEGURO CONTRA FOGO" tom="verde" size={26} cheia />
        <Pilula t={t} at={c.a_lei - 0.1} ate={c.a_proprietario - 0.2} x={230} y={640} texto="LEI 8.245, ART. 22" tom="branco" size={24} />
        <Pilula t={t} at={c.a_proprietario - 0.1} ate={c.d_papel - 0.4} x={230} y={640} texto="PROPRIETÁRIO" tom="verde" size={26} />
        <Pilula t={t} at={c.a_outra - 0.1} ate={c.a_escreva - 0.3} x={620} y={1200} texto="SALVO CONTRATO" tom="cinza" size={22} />
        <Pilula t={t} at={c.a_paga - 0.1} ate={c.d_papel - 0.4} x={620} y={1200} texto="QUEM PAGA?" tom="verde" size={24} />
        <Pilula t={t} at={c.d_briga - 0.1} x={540} y={1128} texto="SEM BRIGA DEPOIS" tom="verde" size={26} cheia />
      </CamNoir>
      <TituloNoir t={t} at={c.v_pergunta - 0.35} ate={c.a_aluguel - 0.4} linhas={[{ texto: "QUEM COBRE", size: 60 }, { texto: "ESTA CASA?", cor: "verde", size: 100 }]} top={300} />
      <TituloNoir t={t} at={c.a_aluguel - 0.25} ate={c.d_papel - 0.4} linhas={[{ texto: "NO ALUGUEL,", size: 60 }, { texto: "ESCREVA QUEM PAGA", cor: "verde", size: 76 }]} top={300} />
      <TituloNoir t={t} at={c.d_papel - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "COMBINADO", size: 60 }, { texto: "NO PAPEL", cor: "verde", size: 104 }]} top={300} />
    </div>
  );
};
