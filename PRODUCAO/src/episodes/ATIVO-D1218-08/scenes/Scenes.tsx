import React from "react";
import type { Timeline } from "../../types";
import {
  A, CamNoir, Figura, Halo, Holofote, Icone, NOIR, Pilula, TituloNoir, ease, luz, prog,
} from "../../../estilos/pictograma";

/**
 * ATIVO-D1218-08 — "A assinatura que faltou" (grade 18/12/2026 · 08h · E SE…? · Pictograma).
 * Sem corte seco: o casal sob o holofote e o contrato entre eles; o vendedor assina, a linha do cônjuge fica vazia →
 * a lei (casado: autorização do cônjuge; salvo separação absoluta) → sem a assinatura, o contrato racha: ANULÁVEL →
 * travelling para o primeiro contato: antes do preço, o estado civil; três perguntas e a certidão → duas assinaturas
 * acendem, o processo apaga → CtaNoir. CC arts. 1.647, I e 1.649 (anulável).
 */
const CHAO = 1180;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const Chao: React.FC = () => <line x1={-400} y1={CHAO} x2={1480} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;

/** Contrato em linha fina com duas linhas de assinatura. a/b = progresso de cada assinatura; racha = 0..1. */
const Contrato: React.FC<{ x: number; y: number; p: number; a: number; b: number; racha?: number; vazioB?: number; corA?: string; corB?: string }> = ({ x, y, p, a, b, racha = 0, vazioB = 0, corA = NOIR.branco, corB = NOIR.branco }) => {
  const w = 300, h = 380;
  const borda = racha > 0.5 ? NOIR.vermelho : NOIR.branco;
  const ass = (x0: number, y0: number, k: number, cor: string) => k > 0.01 ? (
    <path d={`M${x0} ${y0} c 14 -26 22 -26 26 0 s 14 18 24 -8 s 12 -14 22 4 s 16 10 28 -6`} fill="none" stroke={cor} strokeWidth={4} strokeLinecap="round" strokeDasharray={140} strokeDashoffset={140 * (1 - k)} />
  ) : null;
  const meio = (lado: number) => `translate(${lado * 22 * racha} ${racha * 10}) rotate(${lado * 4 * racha} ${x} ${y + h / 2})`;
  return (
    <g opacity={p}>
      {[-1, 1].map((lado) => (
        <g key={lado} transform={meio(lado)} clipPath={`url(#meia${lado < 0 ? "E" : "D"}${y})`}>
          <rect x={x - w / 2} y={y} width={w} height={h} rx={10} fill="rgba(10,10,10,0.9)" stroke={borda} strokeWidth={3} />
          {[0, 1, 2, 3, 4].map((i) => <line key={i} x1={x - w / 2 + 34} y1={y + 54 + i * 34} x2={x + w / 2 - 34 - (i === 4 ? 90 : 0)} y2={y + 54 + i * 34} stroke="rgba(244,244,242,0.35)" strokeWidth={3} />)}
          <line x1={x - w / 2 + 24} y1={y + h - 70} x2={x - 16} y2={y + h - 70} stroke="rgba(244,244,242,0.6)" strokeWidth={2.5} />
          <line x1={x + 16} y1={y + h - 70} x2={x + w / 2 - 24} y2={y + h - 70} stroke={vazioB > 0.5 ? NOIR.vermelho : "rgba(244,244,242,0.6)"} strokeWidth={vazioB > 0.5 ? 4 : 2.5} strokeDasharray={vazioB > 0.5 ? "8 8" : undefined} />
          {ass(x - w / 2 + 34, y + h - 82, a, corA)}
          {ass(x + 26, y + h - 82, b, corB)}
        </g>
      ))}
      <defs>
        <clipPath id={`meiaE${y}`}><rect x={x - w} y={y - 60} width={w} height={h + 120} /></clipPath>
        <clipPath id={`meiaD${y}`}><rect x={x} y={y - 60} width={w} height={h + 120} /></clipPath>
      </defs>
      {racha > 0.05 ? <path d={`M${x} ${y - 10} l -14 60 l 18 50 l -16 70 l 14 60 l -12 80 l 10 70`} fill="none" stroke={NOIR.vermelho} strokeWidth={3} opacity={racha} /> : null}
    </g>
  );
};

/* ---------------------------------------------------------------- 1 · o casal e o contrato ---------------------------------------------------------------- */
export const Casal: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.v_preco - 0.6, 0.45);
  if (on <= 0.001) return null;
  const assA = prog(t, c.h_sozinho - 0.5, 0.7, ease.out);
  const vazio = prog(t, c.h_conjuge - 0.1, 0.3);
  const lei = prog(t, c.l_lei - 0.2, 0.4);
  const racha = prog(t, c.n_anulada - 0.15, 0.5, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.08, y: -12 }, { t: c.h_conjuge, s: 1.0, e: ease.out }, { t: c.l_lei, s: 1.03, y: -6 }, { t: c.n_anulada, s: 1.07, y: -14, e: ease.out }]}>
        <Svg>
          <Chao />
          <Holofote x={220} chao={CHAO} w={360} p={prog(t, 0, 0.6) * 0.85} />
          <Holofote x={860} chao={CHAO} w={360} p={vazio * 0.75} cor={vazio > 0.5 && lei < 0.5 ? "#FFD9D4" : "#FFFFFF"} />
          {racha > 0 ? <Halo x={540} y={860} r={260} p={0.3 * racha} cor={NOIR.vermelho} /> : null}
          <Figura t={t} x={220} y={CHAO} s={0.55} pose={t > c.h_vendedor - 0.2 && t < c.h_conjuge ? "apontando" : "pe"} tom="luz" />
          <Figura t={t} x={860} y={CHAO} s={0.55} pose={racha > 0.5 ? "cabisbaixo" : "pe"} tom={lei > 0.5 ? "luz" : "cinza"} flip p={prog(t, c.h_conjuge - 0.4, 0.4)} />
          <Contrato x={540} y={700} p={prog(t, 0.1, 0.5)} a={assA} b={0} vazioB={vazio} racha={racha} />
          {lei > 0 && racha < 0.5 ? <Icone t={t} nome="familia" x={540} y={620} r={46} tom={t > c.l_autorizacao - 0.2 ? "verde" : "branco"} p={lei * (1 - racha)} /> : null}
          {racha > 0.3 ? <Icone t={t} nome="x" x={540} y={620} r={50} tom="vermelho" brilho p={racha} /> : null}
        </Svg>
        <Pilula t={t} at={c.h_vendedor - 0.1} ate={c.h_conjuge - 0.2} x={220} y={590} texto="VENDEDOR" tom="branco" size={26} />
        <Pilula t={t} at={c.h_sozinho - 0.1} ate={c.l_lei - 0.3} x={220} y={590} texto="ASSINOU" tom="verde" size={28} />
        <Pilula t={t} at={c.h_conjuge - 0.1} ate={c.l_lei - 0.3} x={860} y={590} texto="CÔNJUGE: NÃO" tom="vermelho" size={26} />
        <Pilula t={t} at={c.l_casado - 0.1} ate={c.l_separacao - 0.3} x={540} y={1128} texto="CASADO = 2 ASSINATURAS" tom="verde" size={26} />
        <Pilula t={t} at={c.l_separacao - 0.1} ate={c.n_assinatura - 0.3} x={540} y={1128} texto="SALVO SEPARAÇÃO ABSOLUTA" tom="cinza" size={24} />
        <Pilula t={t} at={c.n_anulada - 0.1} ate={c.v_preco - 0.6} x={540} y={1128} texto="VENDA ANULÁVEL" tom="vermelho" size={30} cheia />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.l_lei - 0.4} linhas={[{ texto: "E SE SÓ UM", size: 60 }, { texto: "ASSINASSE?", cor: "verde", size: 104 }]} top={300} />
      <TituloNoir t={t} at={c.l_lei - 0.25} ate={c.n_assinatura - 0.4} linhas={[{ texto: "A LEI PEDE", size: 60 }, { texto: "O CÔNJUGE", cor: "verde", size: 104 }]} top={300} />
      <TituloNoir t={t} at={c.n_assinatura - 0.25} ate={c.v_preco - 0.6} linhas={[{ texto: "SEM A ASSINATURA,", size: 56 }, { texto: "PODE CAIR", cor: "vermelho", size: 104 }]} top={300} />
    </div>
  );
};

/* ---------------------------------------------------------------- 2 · o primeiro contato ---------------------------------------------------------------- */
export const Contato: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, c.v_preco - 0.7, c.cta_quer - 0.2, 0.5, 0.45);
  if (on <= 0.001) return null;
  const estado = prog(t, c.v_estado - 0.2, 0.4);
  const fim = prog(t, c.d_duas - 0.2, 0.5, ease.out);
  const perg = [c.a_casado, c.a_regime, c.a_certidao];
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={c.v_preco - 0.7} push={0.005} keys={[{ t: c.v_preco - 0.7, s: 1.06 }, { t: c.v_preco, s: 1.0, e: ease.out }, { t: c.a_contato, s: 1.03, y: -6 }, { t: c.d_processo + 0.4, s: 1.07, y: -12, e: ease.out }]}>
        <Svg>
          <Chao />
          {fim < 0.99 ? (
            <g opacity={1 - fim}>
              <Holofote x={540} chao={CHAO} w={760} p={0.6} />
              <Icone t={t} nome="dinheiro" x={360} y={800} r={70} tom={estado > 0.5 ? "cinza" : "branco"} p={prog(t, c.v_preco - 0.3, 0.4) * (1 - prog(t, c.a_contato - 0.3, 0.4))} />
              <Icone t={t} nome="familia" x={720} y={800} r={80} tom="verde" brilho p={estado * (1 - prog(t, c.a_contato - 0.3, 0.4))} />
              {estado > 0 && t < c.a_contato ? <Halo x={720} y={800} r={200} p={0.3 * estado} cor={A.hex} /> : null}
              <Figura t={t} x={300} y={CHAO} s={0.55} pose={t > c.a_casado - 0.2 ? "apontando" : "pe"} tom="verde" p={prog(t, c.a_contato - 0.4, 0.4)} />
              <Figura t={t} x={780} y={CHAO} s={0.55} pose="pe" tom="luz" flip p={prog(t, c.a_contato - 0.3, 0.4)} />
              {t > c.a_certidao - 0.2 ? <Icone t={t} nome="documento" x={540} y={900} r={64} tom="verde" brilho p={prog(t, c.a_certidao - 0.2, 0.4)} /> : null}
            </g>
          ) : null}
          {fim > 0 ? (
            <g opacity={fim}>
              <Holofote x={540} chao={CHAO} w={420} p={0.95} cor={A.hex} />
              <Halo x={540} y={880} r={260} p={0.35} cor={A.hex} />
              <Contrato x={540} y={690} p={1} a={1} b={prog(t, c.d_duas - 0.1, 0.8, ease.out)} corA={A.hex} corB={A.hex} />
              <Icone t={t} nome="alerta" x={860} y={760} r={44} tom="cinza" p={prog(t, c.d_processo - 0.3, 0.3) * (1 - prog(t, c.d_processo + 0.4, 0.6))} />
            </g>
          ) : null}
        </Svg>
        <Pilula t={t} at={c.v_preco - 0.1} ate={c.a_contato - 0.3} x={360} y={950} texto="PREÇO" tom="cinza" size={26} />
        <Pilula t={t} at={c.v_estado - 0.1} ate={c.a_contato - 0.3} x={720} y={950} texto="ESTADO CIVIL" tom="verde" size={26} />
        <Pilula t={t} at={c.a_contato - 0.1} ate={c.a_casado - 0.3} x={540} y={590} texto="1º CONTATO" tom="branco" size={28} />
        {perg.map((at, i) => (
          <Pilula key={i} t={t} at={at - 0.1} ate={c.d_duas - 0.3} x={540} y={580 + i * 80} texto={["CASADO?", "QUAL REGIME?", "CERTIDÃO DE CASAMENTO"][i]} tom={i === 2 ? "verde" : "branco"} size={26} />
        ))}
        <Pilula t={t} at={c.d_duas - 0.1} x={540} y={590} texto="2 ASSINATURAS" tom="verde" size={30} />
        <Pilula t={t} at={c.d_processo - 0.1} x={540} y={1110} texto="0 PROCESSO" tom="cinza" size={26} />
      </CamNoir>
      <TituloNoir t={t} at={c.v_preco - 0.35} ate={c.a_contato - 0.4} linhas={[{ texto: "ANTES DO PREÇO,", size: 60 }, { texto: "ESTADO CIVIL", cor: "verde", size: 96 }]} top={300} />
      <TituloNoir t={t} at={c.a_contato - 0.25} ate={c.d_duas - 0.4} linhas={[{ texto: "NO 1º CONTATO", size: 60 }, { texto: "PERGUNTE", cor: "verde", size: 104 }]} top={300} />
      <TituloNoir t={t} at={c.d_duas - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "DUAS ASSINATURAS,", size: 56 }, { texto: "ZERO PROCESSO", cor: "verde", size: 96 }]} top={300} />
    </div>
  );
};
