import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0408-15 — "A comida de mentira na vitrine" (grade 08/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Tigela na vitrine → cera, plástico e foto → tamanho, preço e dedo → cliente e azulejo velho → prédio com apartamento pronto → dez minutos → foto → etiqueta → orçamento → parecido → prato e casa.
 * Desenhos ilustrativos, fora de escala. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Tigela de macarrão com hashi (centro em 0, ~420 × 400): `k` cor. */
export const Tig: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L}><path d="M96 -40 L176 -196 M136 -34 L222 -182" stroke={NOIR.branco} strokeWidth={15} /><path d="M-160 -6 Q-150 -76 -90 -56 Q-60 -104 -8 -66 Q36 -108 78 -60 Q144 -76 156 -6" stroke={NOIR.branco} strokeWidth={15} fill={FUNDO} /><path d="M-110 -10 q18 -34 44 -2 M-40 -14 q22 -38 48 0 M36 -12 q22 -34 48 2" stroke={NOIR.branco} strokeWidth={11} /><path d="M-204 0 H204 Q196 132 84 166 H-84 Q-196 132 -204 0 Z" stroke={k} strokeWidth={20} fill={FUNDO} /><path d="M-84 166 V192 H84 V166" stroke={k} strokeWidth={16} fill={FUNDO} /></g>;
/** Vitrine (x 150–930, y 620–1170). */
export const Vit: React.FC<{ k: string }> = ({ k }) => <g {...L}><rect x={150} y={620} width={780} height={480} rx={16} stroke={k} strokeWidth={20} fill={FUNDO} /><path d="M110 1100 H970 V1176 H110 Z" stroke={k} strokeWidth={18} fill={FUNDO} /><path d="M210 690 L300 640 M210 770 L400 660" stroke={NOIR.cinza} strokeWidth={9} /></g>;
/** Etiqueta com texto (centro em 0). */
const Etq: React.FC<{ x: number; y: number; w: number; k: string; a: string; z?: number }> = ({ x, y, w, k, a, z = 62 }) => <g><path d={`M${x - w / 2} ${y - 56} H${x + w / 2 - 34} L${x + w / 2} ${y} L${x + w / 2 - 34} ${y + 56} H${x - w / 2} Z`} {...L} stroke={k} strokeWidth={14} fill={FUNDO} /><Tx x={x - 12} y={y + z * 0.35} s={z} cor={k}>{a}</Tx></g>;
/** Cozinha (centro em 0, 380 × 340): `v` velha com azulejo, senão aberta. */
const Coz: React.FC<{ x: number; y: number; s?: number; k: string; v?: boolean }> = ({ x, y, s = 1, k, v }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k}><rect x={-190} y={-170} width={380} height={340} rx={12} strokeWidth={17} fill={FUNDO} />{v ? <path d="M-190 -85 H190 M-190 0 H190 M-190 85 H190 M-95 -170 V170 M0 -170 V170 M95 -170 V170" strokeWidth={9} /> : <g><path d="M-190 90 H190 M-140 90 V20 H60 V90 M-40 -170 V-110 M-70 -110 H-10 L-24 -78 H-56 Z" strokeWidth={13} /><path d="M96 -120 H160 V-40 H96 Z" strokeWidth={11} /></g>}</g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const cer = seg("cera") - 0.05, apo = seg("aponta") - 0.05, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, dez = c.a_dez - 1.5, fot = c.a_foto - 1.9, eti = c.a_etiqueta - 1.2, orc = c.a_orcamento - 3.3, igu = c.a_igual - 1.5, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, cer - 0.2), s2 = w(cer, apo - 0.2), s3 = w(apo, vir - 0.2), s4 = w(vir, aca - 0.2), s5 = w(aca, dez - 0.2), s6 = w(dez, fot - 0.2), s7 = w(fot, eti - 0.2), s8 = w(eti, orc - 0.2), s9 = w(orc, igu - 0.2), s10 = w(igu, fim - 0.2), s11 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const vv = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={870} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_mentira, s: 1.0, e: ease.inOut }, { t: c.h_vitrine, s: 1.02, e: ease.inOut }, { t: c.t_plastico, s: 1.0, e: ease.inOut }, { t: c.t_cera, s: 1.02, e: ease.inOut }, { t: c.t_foto, s: 1.0, e: ease.inOut }, { t: c.p_tamanho, s: 1.02, e: ease.inOut }, { t: c.p_preco, s: 1.0, e: ease.inOut }, { t: c.p_aponta, s: 1.02, e: ease.inOut }, { t: c.v_reformar, s: 1.0, e: ease.inOut }, { t: c.v_velho, s: 1.02, e: ease.inOut }, { t: c.a_pronto, s: 1.0, e: ease.inOut }, { t: c.a_predio, s: 1.02, e: ease.inOut }, { t: c.a_dez, s: 1.0, e: ease.inOut }, { t: c.a_foto, s: 1.02, e: ease.inOut }, { t: c.a_etiqueta, s: 1.0, e: ease.inOut }, { t: c.a_tempo, s: 1.02, e: ease.inOut }, { t: c.a_orcamento, s: 1.0, e: ease.inOut }, { t: c.a_igual, s: 1.02, e: ease.inOut }, { t: c.d_pede, s: 1.0, e: ease.inOut }, { t: c.d_ver, s: 1.02, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · vitrine */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Vit k={ac(c.h_vitrine)} /><Tig x={540} y={870} s={0.96} k={ac(c.h_mentira)} /></g> : null}
          {/* 2 · cera, plástico, foto */}
          {s2 > 0.01 ? <g opacity={s2}><H /><g opacity={0.4 + 0.6 * li(c.t_cera)} {...L} stroke={ac(c.t_cera)} strokeWidth={16}><path d="M150 1010 V820 Q150 790 180 790 H280 Q310 790 310 820 V900 Q310 930 292 930 Q276 930 276 900 M150 1010 H310 V930" fill={FUNDO} /><path d="M230 790 V756" /><path d="M230 750 Q196 706 230 650 Q264 706 230 750 Z" strokeWidth={13} /></g><Tx x={230} y={1110} s={60} cor={ac(c.t_cera)}>cera</Tx><Tig x={530} y={880} s={0.6} k={ac(c.t_plastico)} /><Tx x={540} y={1110} s={60} cor={ac(c.t_plastico)}>plástico</Tx><g opacity={0.4 + 0.6 * li(c.t_foto)}><rect x={738} y={740} width={224} height={260} rx={12} {...L} stroke={NOIR.branco} strokeWidth={15} fill={FUNDO} /><Tig x={842} y={880} s={0.36} k={NOIR.cinza} /><Tx x={850} y={1110} s={60} cor={NOIR.branco}>foto</Tx></g>{li(c.t_foto) > 0.5 ? <g><Tx x={540} y={690} s={76} cor={A.hex}>R$ R$ R$</Tx><Tx x={850} y={690} s={76} cor={NOIR.branco}>R$</Tx></g> : null}</g> : null}
          {/* 3 · tamanho, preço, aponta */}
          {s3 > 0.01 ? <g opacity={s3}><H /><path d="M110 1180 H970" {...L} strokeWidth={18} /><rect x={470} y={620} width={490} height={470} rx={14} {...L} strokeWidth={18} fill={FUNDO} /><Tig x={700} y={820} s={0.72} k={ac(c.p_aponta)} /><g {...L} stroke={ac(c.p_tamanho)} strokeWidth={13}><path d="M556 1004 H844 M556 984 V1024 M844 984 V1024" /></g><g opacity={li(c.p_preco)}><Etq x={842} y={672} w={176} k={A.hex} a="R$" z={62} /></g><Figura t={t} x={300} y={1172} s={1.24} pose={li(c.p_aponta) > 0.5 ? "apontando" : "pe"} tom="luz" /></g> : null}
          {/* 4 · azulejo velho */}
          {s4 > 0.01 ? <g opacity={s4}><H v={li(c.v_velho) > 0.5} /><path d="M110 1180 H970" {...L} strokeWidth={18} /><Coz x={690} y={890} s={1.34} k={vv(c.v_velho)} v />{li(c.v_reformar + 1.2) > 0.5 && li(c.v_velho) < 0.5 ? <rect x={590} y={800} width={250} height={240} {...L} stroke={A.hex} strokeWidth={16} strokeDasharray="34 26" fill={FUNDO} /> : null}<Figura t={t} x={270} y={1172} s={1.24} pose={li(c.v_velho) > 0.5 ? "cabisbaixo" : "pe"} tom="luz" />{li(c.v_velho) > 0.5 ? <Tx x={270} y={740} s={130} cor={VIVA}>?</Tx> : null}</g> : null}
          {/* 5 · no mesmo prédio */}
          {s5 > 0.01 ? <g opacity={s5}><H /><path d="M110 1180 H970" {...L} strokeWidth={18} /><rect x={330} y={610} width={420} height={570} {...L} strokeWidth={20} fill={FUNDO} />{[0, 1, 2, 3].map((r) => [0, 1, 2].map((q) => { const u = r === 1 && q === 2, v = r === 2 && q === 0; return <rect key={`${r}${q}`} x={372 + q * 122} y={652 + r * 124} width={92} height={82} rx={6} {...L} stroke={u ? ac(c.a_predio) : v ? VIVA : NOIR.cinza} strokeWidth={u || v ? 17 : 11} fill={u && li(c.a_predio) > 0.5 ? A.hex : FUNDO} />; }))}<g opacity={li(c.a_predio + 0.6)}><Tx x={860} y={836} s={58} cor={A.hex}>pronto</Tx></g><Tx x={210} y={960} s={58} cor={VIVA}>velho</Tx></g> : null}
          {/* 6 · dez minutos */}
          {s6 > 0.01 ? <g opacity={s6}><H /><path d="M110 1180 H970" {...L} strokeWidth={18} /><Figura t={t} x={300} y={1172} s={1.24} pose="pe" tom="verde" /><Figura t={t} x={780} y={1172} s={1.24} pose="pe" tom="luz" /><path d="M260 620 H720 Q750 620 750 650 V750 Q750 780 720 780 H420 L340 846 L352 780 H260 Q230 780 230 750 V650 Q230 620 260 620 Z" {...L} stroke={ac(c.a_dez)} strokeWidth={15} fill={FUNDO} /><Tx x={490} y={730} s={68} cor={ac(c.a_dez)}>10 minutos?</Tx></g> : null}
          {/* 7 · foto com autorização */}
          {s7 > 0.01 ? <g opacity={s7}><H /><Coz x={540} y={840} s={1.3} k={ac(c.a_foto)} />{li(c.a_foto + 0.9) > 0.5 ? <Etq x={540} y={1130} w={520} k={A.hex} a="autorizada" z={64} /> : null}</g> : null}
          {/* 8 · etiqueta */}
          {s8 > 0.01 ? <g opacity={s8}><H /><Coz x={540} y={790} s={0.98} k={NOIR.branco} /><g opacity={0.35 + 0.65 * li(c.a_etiqueta + 0.6)}><Etq x={320} y={1070} w={400} k={ac(c.a_etiqueta + 0.6)} a="quanto?" z={64} /></g><g opacity={0.35 + 0.65 * li(c.a_tempo)}><Etq x={770} y={1070} w={400} k={ac(c.a_tempo)} a="em quantos?" z={52} /></g></g> : null}
          {/* 9 · orçamento */}
          {s9 > 0.01 ? <g opacity={s9}><H /><path d="M110 1180 H970" {...L} strokeWidth={18} /><Figura t={t} x={270} y={1172} s={1.24} pose="apontando" tom="verde" /><rect x={480} y={630} width={440} height={500} rx={16} {...L} stroke={ac(c.a_orcamento)} strokeWidth={18} fill={FUNDO} /><Tx x={700} y={726} s={66} cor={ac(c.a_orcamento)}>orçamento</Tx>{[0, 1, 2].map((i) => <g key={i} opacity={li(orc + 0.7 + i * 0.5)}><path d={`M536 ${822 + i * 92} H740`} {...L} stroke={NOIR.cinza} strokeWidth={14} /><Tx x={836} y={842 + i * 92} s={56} cor={NOIR.branco}>R$</Tx></g>)}</g> : null}
          {/* 10 · parecido */}
          {s10 > 0.01 ? <g opacity={s10}><H /><Coz x={290} y={860} s={0.98} k={A.hex} /><Coz x={790} y={860} s={0.98} k={NOIR.branco} /><Tx x={290} y={1130} s={58} cor={A.hex}>o do vizinho</Tx><Tx x={790} y={1130} s={58} cor={NOIR.branco}>o seu</Tx><path d="M506 846 q17 -26 34 0 t34 0 M506 884 q17 -26 34 0 t34 0" {...L} stroke={ac(c.a_igual)} strokeWidth={13} /></g> : null}
          {/* 11 · prato e casa */}
          {s11 > 0.01 ? <g opacity={s11}><H /><Tig x={290} y={920} s={0.82} k={ac(c.d_pede)} /><g opacity={0.35 + 0.65 * li(c.d_ver)} {...L} stroke={ac(c.d_ver)} strokeWidth={20}><path d="M630 1080 V860 L790 720 L950 860 V1080 Z" fill={FUNDO} /><path d="M690 1080 V980 H890 V1080 M690 930 H890" strokeWidth={13} /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={cer - 0.2} linhas={[{ texto: "COMIDA", size: 116 }, { texto: "DE MENTIRA", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cer + 0.25} ate={apo - 0.2} linhas={[{ texto: "MAIS CARA", size: 108 }, { texto: "QUE A FOTO", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={apo + 0.25} ate={vir - 0.2} linhas={[{ texto: "O CLIENTE VÊ", size: 96 }, { texto: "E APONTA", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.25} ate={aca - 0.2} linhas={[{ texto: "E NO IMÓVEL,", size: 96 }, { texto: "ELE VÊ ISTO", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.25} ate={dez - 0.2} linhas={[{ texto: "NO MESMO PRÉDIO", size: 78 }, { texto: "TEM UM PRONTO", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={dez + 0.25} ate={fot - 0.2} linhas={[{ texto: "PEÇA AO DONO", size: 92 }, { texto: "UMA VISITA", cor: "verde", size: 112 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fot + 0.25} ate={eti - 0.2} linhas={[{ texto: "OU ENTÃO,", size: 112 }, { texto: "UMA FOTO", cor: "verde", size: 116 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={eti + 0.25} ate={orc - 0.2} linhas={[{ texto: "COM ETIQUETA:", size: 88 }, { texto: "PREÇO E PRAZO", cor: "verde", size: 88 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={orc + 0.25} ate={igu - 0.2} linhas={[{ texto: "NÃO ACHOU?", size: 104 }, { texto: "ORÇAMENTO", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={igu + 0.25} ate={fim - 0.2} linhas={[{ texto: "PARECIDO", size: 116 }, { texto: "NÃO É IGUAL", cor: "verde", size: 108 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "NINGUÉM PEDE", size: 92 }, { texto: "SEM VER", cor: "verde", size: 124 }]} top={250} respiro={20} />
    </div>
  );
};
