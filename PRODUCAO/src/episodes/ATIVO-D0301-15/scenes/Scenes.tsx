import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0301-15 — "A ponta solta da trena" (grade 01/03/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Ponta balançando → anda a própria grossura → certa por fora e por dentro → quero limpo → duas perguntas → conta do preço → alto para o bairro? → dois números na autorização → de onde começa.
 * Valores do exemplo são inventados. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Trena em linha: caixa em 0, fita para a direita com `fit` px, ponta de metal deslocada `an`; `giro` balança a ponta. */
export const Trm: React.FC<{ x: number; y: number; s?: number; fit: number; an?: number; giro?: number; on?: boolean }> = ({ x, y, s = 1, fit, an = 0, giro = 0, on = false }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d={`M110 34 H${110 + fit} V82 H110 Z`} {...L} strokeWidth={12} fill={FUNDO} />{Array.from({ length: Math.max(0, Math.floor((fit - 30) / 44)) }, (_, i) => <path key={i} d={`M${110 + fit - 44 - i * 44} 82 V${i % 5 === 4 ? 50 : 62}`} {...L} stroke={NOIR.cinza} strokeWidth={8} />)}<g transform={`translate(${an} 0) rotate(${giro} ${100 + fit} 58)`}><path d={`M${70 + fit} 58 H${122 + fit} V132`} {...L} stroke={on ? A.hex : NOIR.branco} strokeWidth={18} /></g><rect x={-120} y={-130} width={240} height={222} rx={54} {...L} strokeWidth={15} fill={FUNDO} /><circle cx={0} cy={-24} r={52} {...L} stroke={NOIR.cinza} strokeWidth={11} /><path d="M-60 -130 V-154 H10 V-130" {...L} strokeWidth={12} /></g>;
/** Casinha em linha (~180 × 190, base em 0). */
const Csi: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={cor} strokeWidth={13}><path d="M-76 0 V-104 H76 V0 Z M-98 -104 L0 -188 L98 -104" fill={FUNDO} /><path d="M-20 0 V-56 H20 V0" /></g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const def = c.t_defeito - 0.45, dois = c.p_fora - 1.5, vir = c.v_preco - 0.6, lim = c.v_limpo - 2.9, per = c.a_comissao - 1.9, con = c.a_conta - 1.6, bai = c.a_bairro - 0.9, aut = c.a_autorizacao - 1.9, fim = c.d_medir - 0.7;
  const s1 = w(-0.5, def - 0.2), s2 = w(def, dois - 0.2), s3 = w(dois, vir - 0.2), s4 = w(vir, lim - 0.2), s5 = w(lim, per - 0.2), s6 = w(per, con - 0.2), s7 = w(con, bai - 0.2), s8 = w(bai, aut - 0.2), s9 = w(aut, fim - 0.2), s10 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const vai = 0.5 + 0.5 * Math.sin((t - def) * 4.2), kf = li(c.p_fora), kd = li(c.p_dentro), kc = li(c.p_certo), cm = prog(t, c.a_cinco - 0.2, 0.6, ease.inOut), tot = prog(t, c.a_vinte - 0.6, 0.6, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_ponta, s: 1.0, e: ease.inOut }, { t: c.h_solta, s: 1.02, e: ease.inOut }, { t: c.t_defeito, s: 1.0, e: ease.inOut }, { t: c.t_grossura, s: 1.02, e: ease.inOut }, { t: c.p_fora, s: 1.0, e: ease.inOut }, { t: c.p_dentro, s: 1.02, e: ease.inOut }, { t: c.p_certo, s: 1.0, e: ease.inOut }, { t: c.v_preco, s: 1.02, e: ease.inOut }, { t: c.v_limpo, s: 1.0, e: ease.inOut }, { t: c.a_comissao, s: 1.02, e: ease.inOut }, { t: c.a_imposto, s: 1.0, e: ease.inOut }, { t: c.a_conta, s: 1.02, e: ease.inOut }, { t: c.a_cinco, s: 1.0, e: ease.inOut }, { t: c.a_vinte, s: 1.02, e: ease.inOut }, { t: c.a_bairro, s: 1.0, e: ease.inOut }, { t: c.a_autorizacao, s: 1.02, e: ease.inOut }, { t: c.a_anuncio, s: 1.0, e: ease.inOut }, { t: c.a_fica, s: 1.02, e: ease.inOut }, { t: c.d_medir, s: 1.0, e: ease.inOut }, { t: c.d_comeca, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a ponta balança */}
          {s1 > 0.01 ? <g opacity={s1}><Halo x={760} y={940} r={420} p={0.75} cor={A.hex} /><Trm x={240} y={860} s={1.15} fit={120 + 330 * prog(t, 0.05, 0.9, ease.inOut)} an={8 * Math.sin(t * 13) * li(c.h_ponta)} giro={5 * Math.sin(t * 13) * li(c.h_ponta)} on={li(c.h_solta) > 0.5} /></g> : null}
          {/* 2 · anda a própria grossura */}
          {s2 > 0.01 ? <g opacity={s2}><Halo x={680} y={860} r={440} p={0.6} cor={A.hex} /><path d="M90 720 H700 V900 H90" {...L} strokeWidth={15} fill={FUNDO} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M${600 - i * 92} 900 V${i % 2 ? 850 : 822}`} {...L} stroke={NOIR.cinza} strokeWidth={10} />)}<g transform={`translate(${46 * vai} 0)`}><path d="M330 760 H760 V1070 H716 V806 H330 Z" {...L} stroke={A.hex} strokeWidth={14} fill={FUNDO} /><circle cx={420} cy={783} r={13} fill={A.hex} /><circle cx={540} cy={783} r={13} fill={A.hex} /></g><g opacity={li(c.t_grossura)}><path d="M716 1120 V1160 M760 1120 V1160 M716 1140 H760" {...L} stroke={A.hex} strokeWidth={9} /><Tx x={470} y={1160} s={54} cor={A.hex}>a grossura dela</Tx></g></g> : null}
          {/* 3 · por fora e por dentro */}
          {s3 > 0.01 ? <g opacity={s3}><Halo x={540} y={860} r={480} p={0.5} cor={A.hex} /><g opacity={0.35 + 0.65 * kf}><rect x={330} y={690} width={440} height={80} rx={8} {...L} strokeWidth={13} fill={FUNDO} /><path d="M330 662 H930" {...L} stroke={A.hex} strokeWidth={13} /><path d={`M372 648 H${318 - 12 * kf} V760`} {...L} stroke={A.hex} strokeWidth={17} /><path d="M322 640 V600 H300" {...L} stroke={NOIR.cinza} strokeWidth={0} /><Tx x={180} y={740} s={56} cor={A.hex}>puxa</Tx></g><g opacity={0.35 + 0.65 * kd}><path d="M330 880 V1130" {...L} strokeWidth={24} /><path d="M356 1010 H930" {...L} stroke={A.hex} strokeWidth={13} /><path d={`M410 996 H${366 - 10 * kd} V1100`} {...L} stroke={A.hex} strokeWidth={17} /><Tx x={180} y={1024} s={56} cor={A.hex}>encosta</Tx></g><g opacity={kc} {...L} stroke={A.hex} strokeWidth={22}><path d="M842 730 L874 764 L936 690" /><path d="M842 1080 L874 1114 L936 1040" /></g></g> : null}
          {/* 4 · preço também */}
          {s4 > 0.01 ? <g opacity={s4}><Halo x={540} y={860} r={480} p={0.5} /><path d="M80 1174 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Csi x={540} y={1170} s={1.9} /><path d="M260 690 L340 600 H820 V780 H340 Z" {...L} stroke={A.hex} strokeWidth={14} fill={FUNDO} /><circle cx={340} cy={690} r={16} {...L} stroke={A.hex} strokeWidth={9} /><Tx x={590} y={716} s={84}>preço</Tx></g> : null}
          {/* 5 · quero limpo */}
          {s5 > 0.01 ? <g opacity={s5}><Halo x={640} y={860} r={480} p={0.6} cor={A.hex} /><path d="M80 1174 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} /><Figura t={t} x={220} y={1170} s={1.08} pose="apontando" tom="luz" /><path d="M420 610 H920 Q960 610 960 650 V900 Q960 940 920 940 H470 L400 1000 L420 900 V650 Q380 610 420 610 Z" {...L} strokeWidth={13} fill={FUNDO} /><Tx x={690} y={750} s={94}>400 mil</Tx><Tx x={690} y={870} s={84} cor={A.hex} o={li(c.v_limpo)}>limpo</Tx></g> : null}
          {/* 6 · duas perguntas */}
          {s6 > 0.01 ? <g opacity={s6}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} />{([["a comissão", "já está dentro?", c.a_comissao], ["o imposto do lucro,", "você já olhou?", c.a_imposto]] as [string, string, number][]).map(([x, z, k], i) => { const q = li(k), y = 720 + i * 280; return <g key={x} opacity={0.45 + 0.55 * q}><rect x={120} y={y - 116} width={840} height={232} rx={34} {...L} strokeWidth={13} stroke={q > 0.5 ? A.hex : NOIR.branco} fill={FUNDO} /><Tx x={540} y={y - 12} s={66}>{x}</Tx><Tx x={540} y={y + 74} s={66} cor={q > 0.5 ? A.hex : NOIR.branco}>{z}</Tx></g>; })}</g> : null}
          {/* 7 · a conta */}
          {s7 > 0.01 ? <g opacity={s7}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><Tx x={400} y={660} s={56}>para sobrar</Tx><rect x={110} y={700} width={600} height={170} rx={24} {...L} strokeWidth={14} fill={FUNDO} /><Tx x={410} y={810} s={84}>400 mil</Tx><g opacity={cm}><rect x={730} y={700} width={220} height={170} rx={24} {...L} strokeWidth={14} stroke={A.hex} fill={FUNDO} /><Tx x={840} y={810} s={76} cor={A.hex}>5%</Tx><Tx x={840} y={660} s={50} cor={A.hex}>comissão</Tx></g><g opacity={tot}><path d="M110 910 V950 H950 V910 M530 950 V990" {...L} stroke={NOIR.cinza} strokeWidth={10} /><Tx x={530} y={1100} s={104} cor={A.hex}>421 mil</Tx></g></g> : null}
          {/* 8 · alto para o bairro? */}
          {s8 > 0.01 ? <g opacity={s8}><Halo x={540} y={860} r={480} p={0.5} /><path d="M80 1174 H1000" {...L} stroke={NOIR.cinza} strokeWidth={9} />{[210, 540, 870].map((x, i) => <g key={x}><Csi x={x} y={1170} s={1.25} cor={i === 1 ? VIVA : NOIR.branco} />{i === 1 ? <><path d="M540 890 V760 M490 806 L540 752 L590 806" {...L} stroke={VIVA} strokeWidth={18} /><Tx x={540} y={690} s={76} cor={VIVA}>421 mil</Tx></> : <Tx x={x} y={860} s={60}>400 mil</Tx>}</g>)}</g> : null}
          {/* 9 · dois números */}
          {s9 > 0.01 ? <g opacity={s9}><Halo x={540} y={860} r={480} p={0.6} cor={A.hex} /><path d="M190 570 H810 L890 650 V1170 H190 Z M810 570 V650 H890" {...L} strokeWidth={14} fill={FUNDO} /><Tx x={510} y={690} s={62}>autorização</Tx>{([["no anúncio", "421 mil", c.a_anuncio], ["fica com ele", "400 mil", c.a_fica]] as [string, string, number][]).map(([x, z, k], i) => { const q = li(k), y = 820 + i * 200; return <g key={x} opacity={0.35 + 0.65 * q}><rect x={240} y={y - 78} width={600} height={164} rx={24} {...L} strokeWidth={12} stroke={q > 0.5 ? A.hex : NOIR.branco} fill={FUNDO} /><Tx x={540} y={y - 16} s={46}>{x}</Tx><Tx x={540} y={y + 60} s={70} cor={A.hex}>{z}</Tx></g>; })}</g> : null}
          {/* 10 · de onde começa */}
          {s10 > 0.01 ? <g opacity={s10}><Halo x={300} y={860} r={460} p={0.75} cor={A.hex} /><path d={`M190 620 V${621 + 520 * prog(t, c.d_comeca - 0.5, 0.5)}`} {...L} stroke={A.hex} strokeWidth={16} opacity={li(c.d_comeca)} /><Tx x={300} y={592} s={54} cor={A.hex} o={li(c.d_comeca)}>começa aqui</Tx>{[["421 mil", 740], ["400 mil", 660]].map(([x, l], i) => { const g = Number(l) * prog(t, fim + 0.15 + i * 0.25, 0.6, ease.inOut), y = 720 + i * 210; return <g key={x}><rect x={198} y={y} width={Math.max(20, g)} height={140} rx={18} {...L} strokeWidth={13} fill={FUNDO} />{g > 400 ? <Tx x={198 + g / 2} y={y + 94} s={72}>{String(x)}</Tx> : null}</g>; })}</g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={def - 0.2} linhas={[{ texto: "POR QUE ELA", size: 92 }, { texto: "É SOLTA?", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={def + 0.25} ate={dois - 0.2} linhas={[{ texto: "NÃO É", size: 98 }, { texto: "DEFEITO", cor: "verde", size: 106 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={dois + 0.25} ate={vir - 0.2} linhas={[{ texto: "POR FORA", size: 96 }, { texto: "E POR DENTRO", cor: "verde", size: 90 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={lim - 0.2} linhas={[{ texto: "PREÇO", size: 98 }, { texto: "TAMBÉM TEM", cor: "verde", size: 94 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={lim + 0.25} ate={per - 0.2} linhas={[{ texto: "O DONO", size: 98 }, { texto: "QUER LIMPO", cor: "verde", size: 94 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={per + 0.25} ate={con - 0.2} linhas={[{ texto: "LIMPO", size: 98 }, { texto: "DE QUÊ?", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={con + 0.25} ate={bai - 0.2} linhas={[{ texto: "FAÇA A CONTA", size: 86 }, { texto: "COM ELE", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={bai + 0.25} ate={aut - 0.2} linhas={[{ texto: "FICOU ALTO", size: 92 }, { texto: "PARA O BAIRRO?", cor: "verde", size: 78 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aut + 0.25} ate={fim - 0.2} linhas={[{ texto: "ESCREVA OS", size: 92 }, { texto: "DOIS NÚMEROS", cor: "verde", size: 86 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "COMBINE DE", size: 90 }, { texto: "ONDE COMEÇA", cor: "verde", size: 90 }]} top={250} respiro={20} />
    </div>
  );
};
