import React from "react";
import type { Timeline } from "../../types";
import {
  A, aa, CamNoir, Figura, Halo, Holofote, Icone, NOIR, Pilula, TituloNoir, ease, luz, prog,
} from "../../../estilos/pictograma";

/**
 * ATIVO-D1219-08 — "O dono que não mora" (grade 19/12/2026 · 08h · E SE…? · Pictograma).
 * Sem corte seco: o comprador com a chave diante da casa; dentro, outra figura sentada com a luz acesa; a porta tem
 * cadeado → a matrícula desce com USUFRUTO; pais doam aos filhos e ficam com o uso → de volta à casa: DONO fora,
 * USUFRUTUÁRIO dentro, até morrer ou renunciar → DONO ≠ MORADOR → captação: lupa na matrícula, VENDA + RENÚNCIA
 * assinam em verde → a porta abre e o comprador entra → CtaNoir. CC arts. 1.391, 1.394 e 1.410, I.
 */
const CHAO = 1180;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const Chao: React.FC = () => <line x1={-400} y1={CHAO} x2={1480} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;

/** Casa em linha fina; janela acesa; porta com cadeado (tranca 0..1) ou aberta (abre 0..1). */
const Casa: React.FC<{ x: number; p?: number; janela?: number; tranca?: number; abre?: number; cor?: string }> = ({ x, p = 1, janela = 0, tranca = 0, abre = 0, cor = NOIR.branco }) => {
  const w = 380, h = 330, y = CHAO - h;
  return (
    <g opacity={p}>
      <path d={`M${x - w / 2 - 20} ${y + 6} L${x} ${y - 130} L${x + w / 2 + 20} ${y + 6}`} fill="none" stroke={cor} strokeWidth={4} strokeLinejoin="round" />
      <rect x={x - w / 2} y={y} width={w} height={h} fill="rgba(8,8,8,0.85)" stroke={cor} strokeWidth={4} />
      <rect x={x + 40} y={y + 60} width={110} height={90} fill={`rgba(244,244,242,${0.4 * janela})`} stroke={cor} strokeWidth={3} />
      <line x1={x + 95} y1={y + 60} x2={x + 95} y2={y + 150} stroke={cor} strokeWidth={2} />
      <g transform={`translate(${x - 150} ${y + 150}) scale(${1 - 0.85 * abre} 1)`}>
        <rect x={0} y={0} width={100} height={180} fill="rgba(8,8,8,0.95)" stroke={tranca > 0.5 ? NOIR.vermelho : cor} strokeWidth={3.5} />
        <circle cx={80} cy={95} r={6} fill={cor} />
      </g>
      {abre > 0 ? <rect x={x - 150} y={y + 150} width={100} height={180} fill={`rgba(244,244,242,${0.3 * abre})`} /> : null}
    </g>
  );
};

/** Matrícula em linha fina; marca = 0..1 destaca a linha do usufruto; ass = [venda, renúncia]. */
const Matricula: React.FC<{ x: number; y: number; p: number; marca?: number; ass?: [number, number] }> = ({ x, y, p, marca = 0, ass = [0, 0] }) => {
  const w = 340, h = 440;
  const rab = (x0: number, y0: number, k: number) => k > 0.01 ? (
    <path d={`M${x0} ${y0} c 12 -22 20 -22 24 0 s 12 16 22 -7 s 11 -12 20 4 s 14 8 24 -5`} fill="none" stroke={A.hex} strokeWidth={4} strokeLinecap="round" strokeDasharray={130} strokeDashoffset={130 * (1 - k)} />
  ) : null;
  return (
    <g opacity={p}>
      <rect x={x - w / 2} y={y} width={w} height={h} rx={10} fill="rgba(10,10,10,0.92)" stroke={NOIR.branco} strokeWidth={3} />
      <rect x={x - w / 2 + 30} y={y + 34} width={150} height={14} rx={4} fill="rgba(244,244,242,0.55)" />
      {[0, 1, 2, 4, 5].map((i) => <line key={i} x1={x - w / 2 + 30} y1={y + 90 + i * 40} x2={x + w / 2 - 30 - (i === 5 ? 80 : 0)} y2={y + 90 + i * 40} stroke="rgba(244,244,242,0.32)" strokeWidth={3} />)}
      <rect x={x - w / 2 + 22} y={y + 90 + 3 * 40 - 22} width={(w - 44) * marca} height={44} rx={8} fill={aa(0.18 * marca)} stroke={A.hex} strokeWidth={marca > 0.05 ? 3 : 0} />
      <line x1={x - w / 2 + 24} y1={y + h - 50} x2={x - 16} y2={y + h - 50} stroke="rgba(244,244,242,0.55)" strokeWidth={2.5} />
      <line x1={x + 16} y1={y + h - 50} x2={x + w / 2 - 24} y2={y + h - 50} stroke="rgba(244,244,242,0.55)" strokeWidth={2.5} />
      {rab(x - w / 2 + 34, y + h - 62, ass[0])}
      {rab(x + 28, y + h - 62, ass[1])}
    </g>
  );
};

/* ---------------------------------------------------------------- 1 · a porta trancada ---------------------------------------------------------------- */
export const Porta: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.v_dono - 0.6, 0.45);
  if (on <= 0.001) return null;
  const casaA = 1 - prog(t, c.u_matricula - 0.5, 0.45);
  const doc = luz(t, c.u_matricula - 0.4, c.o_dono - 0.5, 0.45, 0.45);
  const casaC = prog(t, c.o_dono - 0.5, 0.45, ease.out);
  const casaP = Math.max(casaA, casaC);
  const tranca = prog(t, c.h_morar - 0.15, 0.3);
  const marca = prog(t, c.u_usufruto - 0.15, 0.4, ease.out);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.08, y: -10 }, { t: c.h_morar, s: 1.0, e: ease.out }, { t: c.u_matricula, s: 1.04, y: -8 }, { t: c.o_dono, s: 1.0, e: ease.out }, { t: c.o_renunciar, s: 1.06, y: -12 }]}>
        <Svg>
          <Chao />
          {casaP > 0.01 ? (
            <g opacity={casaP}>
              <Holofote x={230} chao={CHAO} w={340} p={0.85} cor={t > c.o_dono - 0.3 ? "#FFFFFF" : "#FFFFFF"} />
              <Holofote x={700} chao={CHAO} w={460} p={0.55} cor="#FFE6BE" />
              <Casa x={700} janela={1} tranca={tranca} />
              <Figura t={t} x={790} y={CHAO} s={0.42} pose="sentado" tom={t > c.o_mora - 0.2 && t > c.o_dono ? "luz" : "cinza"} flip />
              <Figura t={t} x={230} y={CHAO} s={0.55} pose={t > c.h_morar && t < c.u_matricula ? "cabisbaixo" : "pe"} tom={t > c.o_dono - 0.2 ? "verde" : "luz"} item="chave" />
              <Icone t={t} nome="chave" x={292} y={1050} r={26} tom={t > c.o_dono - 0.2 ? "verde" : "branco"} p={prog(t, 0.3, 0.4)} />
              {tranca > 0 ? <Icone t={t} nome="cadeado" x={600} y={1030} r={34} tom="vermelho" brilho p={tranca} /> : null}
              {tranca > 0 && t < c.u_matricula ? <Halo x={600} y={1030} r={150} p={0.3 * tranca} cor={NOIR.vermelho} /> : null}
            </g>
          ) : null}
          {doc > 0.01 ? (
            <g opacity={doc}>
              <Holofote x={540} chao={CHAO} w={520} p={0.7} />
              <Matricula x={540} y={600} p={1} marca={marca} />
              <Icone t={t} nome="familia" x={540} y={1110} r={48} tom={t > c.u_usar - 0.2 ? "verde" : "branco"} p={prog(t, c.u_pais - 0.2, 0.4)} />
            </g>
          ) : null}
        </Svg>
        <Pilula t={t} at={c.h_pagasse - 0.1} ate={c.h_morar - 0.2} x={230} y={640} texto="PAGOU TUDO" tom="verde" size={26} />
        <Pilula t={t} at={c.h_morar - 0.1} ate={c.u_matricula - 0.4} x={600} y={640} texto="NÃO ENTRA" tom="vermelho" size={28} cheia />
        <Pilula t={t} at={c.u_usufruto - 0.05} ate={c.o_dono - 0.5} x={540} y={790} texto="USUFRUTO" tom="verde" size={30} cheia />
        <Pilula t={t} at={c.u_pais - 0.1} ate={c.u_usar - 0.2} x={540} y={1210} texto="PAIS DOAM AOS FILHOS" tom="branco" size={26} />
        <Pilula t={t} at={c.u_usar - 0.1} ate={c.o_dono - 0.5} x={540} y={1210} texto="E FICAM COM O USO" tom="verde" size={26} />
        <Pilula t={t} at={c.o_dono - 0.1} ate={c.v_dono - 0.6} x={230} y={640} texto="DONO" tom="verde" size={30} />
        <Pilula t={t} at={c.o_mora - 0.1} ate={c.v_dono - 0.6} x={790} y={590} texto="MORA · ALUGA · DECIDE" tom="branco" size={24} />
        <Pilula t={t} at={c.o_renunciar - 0.2} ate={c.v_dono - 0.6} x={540} y={1210} texto="ATÉ MORRER OU RENUNCIAR" tom="cinza" size={26} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.u_matricula - 0.4} linhas={[{ texto: "COMPROU E", size: 60 }, { texto: "NÃO MORA?", cor: "verde", size: 104 }]} top={300} />
      <TituloNoir t={t} at={c.u_matricula - 0.25} ate={c.o_dono - 0.45} linhas={[{ texto: "NA MATRÍCULA:", size: 60 }, { texto: "USUFRUTO", cor: "verde", size: 104 }]} top={300} />
      <TituloNoir t={t} at={c.o_dono - 0.3} ate={c.v_dono - 0.6} linhas={[{ texto: "O DONO", size: 60 }, { texto: "FICA DE FORA", cor: "vermelho", size: 96 }]} top={300} />
    </div>
  );
};

/* ---------------------------------------------------------------- 2 · a captação ---------------------------------------------------------------- */
export const Captacao: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, c.v_dono - 0.7, c.cta_quer - 0.2, 0.5, 0.45);
  if (on <= 0.001) return null;
  const vir = 1 - prog(t, c.a_captacao - 0.5, 0.45);
  const cap = luz(t, c.a_captacao - 0.4, c.d_le - 0.4, 0.45, 0.45);
  const fim = prog(t, c.d_le - 0.4, 0.5, ease.out);
  const marca = prog(t, c.a_usufruto - 0.15, 0.4, ease.out);
  const ass: [number, number] = [prog(t, c.a_renunciar - 0.2, 0.7, ease.out), prog(t, c.a_venda - 0.2, 0.7, ease.out)];
  const anda = prog(t, c.d_inteira - 0.3, 1.4, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={c.v_dono - 0.7} push={0.005} keys={[{ t: c.v_dono - 0.7, s: 1.06 }, { t: c.v_dono, s: 1.0, e: ease.out }, { t: c.a_captacao, s: 1.03, y: -6 }, { t: c.d_le, s: 1.0, e: ease.out }, { t: c.d_papel + 0.4, s: 1.06, y: -10 }]}>
        <Svg>
          <Chao />
          {vir > 0.01 ? (
            <g opacity={vir}>
              <Holofote x={330} chao={CHAO} w={380} p={0.75} />
              <Holofote x={750} chao={CHAO} w={380} p={0.75 * prog(t, c.v_morar - 0.2, 0.4)} />
              <Icone t={t} nome="chave" x={330} y={860} r={84} tom="branco" p={prog(t, c.v_dono - 0.3, 0.4)} />
              <Icone t={t} nome="casa" x={750} y={860} r={84} tom="verde" brilho p={prog(t, c.v_morar - 0.3, 0.4)} />
              <text x={540} y={890} textAnchor="middle" fontFamily="Manrope, sans-serif" fontWeight={800} fontSize={96} fill={NOIR.vermelho} opacity={prog(t, c.v_diferentes - 0.2, 0.3)}>≠</text>
            </g>
          ) : null}
          {cap > 0.01 ? (
            <g opacity={cap}>
              <Holofote x={540} chao={CHAO} w={620} p={0.75} />
              <Matricula x={600} y={590} p={1} marca={marca} ass={ass} />
              <Figura t={t} x={250} y={CHAO} s={0.55} pose="apontando" tom="verde" />
              <Icone t={t} nome="lupa" x={470} y={720} r={52} tom="verde" brilho p={prog(t, c.a_matricula - 0.3, 0.4)} />
            </g>
          ) : null}
          {fim > 0.01 ? (
            <g opacity={fim}>
              <Holofote x={620} chao={CHAO} w={560} p={0.95} cor={A.hex} />
              <Halo x={620} y={960} r={300} p={0.3} cor={A.hex} />
              <Casa x={700} janela={1} abre={prog(t, c.d_le, 0.6, ease.out)} cor={A.hex} />
              <Figura t={t} x={230 + 270 * anda} y={CHAO} s={0.55} pose={anda > 0.02 && anda < 0.98 ? "andando" : "pe"} tom="verde" item="chave" p={1 - prog(t, c.d_papel + 0.2, 0.5)} />
            </g>
          ) : null}
        </Svg>
        <Pilula t={t} at={c.v_dono - 0.1} ate={c.a_captacao - 0.4} x={330} y={1040} texto="SER DONO" tom="branco" size={28} />
        <Pilula t={t} at={c.v_morar - 0.1} ate={c.a_captacao - 0.4} x={750} y={1040} texto="PODER MORAR" tom="verde" size={28} />
        <Pilula t={t} at={c.a_usufruto - 0.05} ate={c.d_le - 0.4} x={600} y={790} texto="USUFRUTO?" tom="verde" size={28} cheia />
        <Pilula t={t} at={c.a_renunciar - 0.1} ate={c.d_le - 0.4} x={510} y={1080} texto="RENÚNCIA" tom="verde" size={24} />
        <Pilula t={t} at={c.a_venda - 0.1} ate={c.d_le - 0.4} x={690} y={1080} texto="VENDA" tom="verde" size={24} />
        <Pilula t={t} at={c.d_inteira - 0.1} x={700} y={600} texto="CASA INTEIRA" tom="verde" size={28} cheia />
      </CamNoir>
      <TituloNoir t={t} at={c.v_dono - 0.35} ate={c.a_captacao - 0.4} linhas={[{ texto: "DONO NÃO É", size: 60 }, { texto: "MORADOR", cor: "verde", size: 104 }]} top={300} />
      <TituloNoir t={t} at={c.a_captacao - 0.25} ate={c.d_le - 0.4} linhas={[{ texto: "NA CAPTAÇÃO,", size: 60 }, { texto: "LEIA A MATRÍCULA", cor: "verde", size: 84 }]} top={300} />
      <TituloNoir t={t} at={c.d_le - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "A CASA INTEIRA,", size: 56 }, { texto: "NÃO SÓ O PAPEL", cor: "verde", size: 88 }]} top={300} />
    </div>
  );
};
