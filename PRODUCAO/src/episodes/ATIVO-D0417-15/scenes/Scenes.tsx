import React from "react";
import type { Timeline } from "../../types";
import { DS } from "../../../theme";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0417-15 — "A escovinha da escada rolante" (grade 17/04/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * Degraus entre cerdas → vão e cadarço → cerda toca, pé recua → megafone × toque → olhar no alto, degrau no chão → quatro pontos de tombo → pano, luz, fita → ir na frente → criança pela mão → cerda acesa.
 * Desenhos ilustrativos. Fontes na Parte A do roteiro.
 */
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; anchor?: "middle" | "start" | "end"; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, anchor = "middle", children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} strokeWidth={0} opacity={o}>{children}</text>;

const L = { fill: "none", stroke: NOIR.branco, strokeWidth: 10, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
const VIVA = DS.cor.alerta.hex;
/** Escada rolante de frente (base em 0, ~620 × 520): `m` movimento 0–1, `kb` cor das cerdas. */
export const Esr: React.FC<{ x: number; y: number; s?: number; k: string; kb: string; m: number }> = ({ x, y, s = 1, k, kb, m }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={14}><path d="M-310 0 L-170 -520 M310 0 L170 -520 M-400 0 L-236 -520 M400 0 L236 -520" />{[0, 1, 2, 3, 4, 5, 6].map((i) => { const q = (i + m) / 7, e = Math.pow(q, 1.35), yy = -520 + 520 * e, w = 170 + 140 * e - 34; return <path key={i} d={`M${-w} ${yy} H${w}`} strokeWidth={8 + 10 * e} opacity={0.35 + 0.65 * e} />; })}{[-1, 1].map((d) => Array.from({ length: 15 }, (_, i) => { const q = i / 14, e = Math.pow(q, 1.35), yy = -512 + 500 * e, xx = d * (170 + 140 * e); return <path key={`${d}${i}`} d={`M${xx} ${yy} L${xx - d * (20 + 22 * e)} ${yy + 6}`} stroke={kb} strokeWidth={8 + 6 * e} />; }))}</g>;
/** Tênis de lado (sola em 0, bico para a direita, ~300 × 170). */
export const Ten: React.FC<{ x: number; y: number; s?: number; k: string; kc?: string }> = ({ x, y, s = 1, k, kc }) => <g transform={`translate(${x} ${y}) scale(${s})`} {...L} stroke={k} strokeWidth={15}><path d="M-150 -30 V-150 Q-130 -176 -96 -156 L-40 -156 Q-20 -110 50 -92 Q140 -76 150 -30 Z" fill={FUNDO} /><path d="M-150 -30 H150 V0 H-150 Z" fill={FUNDO} /><path d="M-50 -130 L-16 -148 M-26 -106 L10 -126 M0 -90 L36 -110" stroke={kc ?? k} /></g>;
/** Fileira de cerdas saindo de uma parede à direita (base em 0). */
const Cer: React.FC<{ x: number; y: number; k: string; d?: number }> = ({ x, y, k, d = 0 }) => <g transform={`translate(${x} ${y})`} {...L}><path d="M0 -420 V40" stroke={NOIR.cinza} strokeWidth={17} />{Array.from({ length: 9 }, (_, i) => <path key={i} d={`M-8 ${-190 + i * 20} q-50 ${4 + 10 * d} ${-96 + 30 * d} ${10 + 20 * d}`} stroke={k} strokeWidth={11} />)}</g>;

export const Volante: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const seg = (id: string) => tl.scenes.find((k) => k.id === id)?.start ?? 0;
  const w = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.25));
  const vao = seg("vao") - 0.05, enc = seg("encosta") - 0.05, vir = seg("virada") - 0.05, aca = seg("acao") - 0.05, cha = c.a_chao - 0.6, pon = c.a_degrau - 1.0, res = c.a_seque - 1.3, fre = c.a_frente - 1.1, cri = c.a_crianca - 0.5, fim = seg("desfecho") - 0.05;
  const s1 = w(-0.5, vao - 0.2), s2 = w(vao, enc - 0.2), s3 = w(enc, vir - 0.2), s4 = w(vir, aca - 0.2), s5 = w(aca, cha - 0.2), s6 = w(cha, pon - 0.2), s7 = w(pon, res - 0.2), s8 = w(res, fre - 0.2), s9 = w(fre, cri - 0.2), s10 = w(cri, fim - 0.2), s11 = prog(t, fim, 0.3);
  const li = (k: number) => prog(t, k - 0.3, 0.3);
  const ac = (k: number) => (li(k) > 0.5 ? A.hex : NOIR.branco);
  const av = (k: number) => (li(k) > 0.5 ? VIVA : NOIR.branco);
  const H = (p: { v?: boolean }) => <Halo x={540} y={880} r={480} p={0.55} cor={p.v ? VIVA : A.hex} />;
  const rc = 110 * li(c.p_pe);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[{ t: 0, s: 1.03, y: 0 }, { t: c.h_escovinha, s: 1.0, e: ease.inOut }, { t: c.h_sapato, s: 1.02, e: ease.inOut }, { t: c.t_vao, s: 1.0, e: ease.inOut }, { t: c.t_cadarco, s: 1.02, e: ease.inOut }, { t: c.t_tenis, s: 1.0, e: ease.inOut }, { t: c.p_encosta, s: 1.02, e: ease.inOut }, { t: c.p_pe, s: 1.0, e: ease.inOut }, { t: c.v_grita, s: 1.02, e: ease.inOut }, { t: c.v_toca, s: 1.0, e: ease.inOut }, { t: c.a_cima, s: 1.02, e: ease.inOut }, { t: c.a_chao, s: 1.0, e: ease.inOut }, { t: c.a_machucar, s: 1.02, e: ease.inOut }, { t: c.a_degrau, s: 1.0, e: ease.inOut }, { t: c.a_vidro, s: 1.02, e: ease.inOut }, { t: c.a_molhado, s: 1.0, e: ease.inOut }, { t: c.a_prego, s: 1.02, e: ease.inOut }, { t: c.a_seque, s: 1.0, e: ease.inOut }, { t: c.a_fita, s: 1.02, e: ease.inOut }, { t: c.a_frente, s: 1.0, e: ease.inOut }, { t: c.a_cuidado, s: 1.02, e: ease.inOut }, { t: c.a_crianca, s: 1.0, e: ease.inOut }, { t: c.d_aviso, s: 1.02, e: ease.inOut }, { t: c.d_tombo, s: 1.0, e: ease.inOut }]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · degraus entre cerdas */}
          {s1 > 0.01 ? <g opacity={s1}><H /><Esr x={540} y={1150} k={NOIR.branco} kb={A.hex} m={(t * 0.5) % 1} />{li(c.h_sapato) > 0.01 ? <g opacity={li(c.h_sapato)}><Ten x={620} y={1120} s={0.8} k={NOIR.branco} /><path d={`M470 1150 L${470 + 300 * li(c.h_sapato)} ${1150 - 230 * li(c.h_sapato)}`} {...L} stroke={VIVA} strokeWidth={24} /></g> : null}</g> : null}
          {/* 2 · o vão que prende */}
          {s2 > 0.01 ? <g opacity={s2}><H v /><path d="M120 1110 H720 V1170" {...L} stroke={NOIR.branco} strokeWidth={17} /><path d="M790 700 V1170" {...L} stroke={NOIR.branco} strokeWidth={17} /><path d="M724 1116 H786 V1170 H724 Z" {...L} stroke={av(c.t_vao)} strokeWidth={9} fill={li(c.t_vao) > 0.5 ? VIVA : FUNDO} fillOpacity={0.5} /><Ten x={430 + 130 * li(c.t_tenis)} y={1100} s={1.1} k={li(c.t_tenis) > 0.5 ? VIVA : NOIR.branco} kc={av(c.t_cadarco)} />{li(c.t_cadarco) > 0.01 ? <path d="M470 980 Q650 850 756 1150" {...L} stroke={VIVA} strokeWidth={13} strokeDasharray="520" strokeDashoffset={520 * (1 - prog(t, c.t_cadarco - 0.2, 0.7))} /> : null}</g> : null}
          {/* 3 · a cerda toca, o pé volta */}
          {s3 > 0.01 ? <g opacity={s3}><H /><path d="M120 1110 H760" {...L} stroke={NOIR.branco} strokeWidth={17} /><Cer x={860} y={1100} k={ac(c.p_encosta)} d={li(c.p_encosta) * (1 - li(c.p_pe))} /><Ten x={470 + 130 * li(c.p_encosta) - rc - 60 * li(c.p_pe)} y={1096} s={1.1} k={ac(c.p_pe)} />{li(c.p_pe) > 0.01 ? <path d="M560 830 H300 m46 -46 l-46 46 l46 46" {...L} stroke={A.hex} strokeWidth={20} opacity={li(c.p_pe)} /> : null}</g> : null}
          {/* 4 · não grita, toca */}
          {s4 > 0.01 ? <g opacity={s4}><H /><g opacity={1 - 0.65 * li(c.v_toca)} {...L} stroke={NOIR.cinza} strokeWidth={16}><path d="M150 870 H220 L390 740 V1080 L220 950 H150 Z M190 950 L214 1060 H270 L250 972" fill={FUNDO} /></g>{li(c.v_grita) > 0.01 ? <path d={`M140 1090 L${140 + 290 * li(c.v_grita)} ${1090 - 360 * li(c.v_grita)}`} {...L} stroke={VIVA} strokeWidth={24} /> : null}<g opacity={0.35 + 0.65 * li(c.v_toca)}><Cer x={920} y={1080} k={ac(c.v_toca)} d={0.4 * li(c.v_toca)} /><Ten x={650} y={1076} s={0.9} k={NOIR.branco} /></g></g> : null}
          {/* 5 · o cliente olha para cima */}
          {s5 > 0.01 ? <g opacity={s5}><H /><path d="M180 620 H900 V1150 H180 Z" {...L} stroke={NOIR.cinza} strokeWidth={13} /><path d="M540 620 V690 M490 740 Q490 690 540 690 Q590 690 590 740 Z" {...L} stroke={ac(c.a_cima)} strokeWidth={14} /><path d="M690 720 H850 V880 H690 Z M770 720 V880 M690 800 H850" {...L} stroke={ac(c.a_cima + 0.6)} strokeWidth={13} /><Figura t={t} x={370} y={1146} s={1.15} pose="pe" tom="luz" />{[0, 1].map((i) => <path key={i} d={i ? "M440 860 L640 820" : "M420 830 L500 760"} {...L} stroke={A.hex} strokeWidth={13} strokeDasharray="24 20" opacity={li(c.a_cima + 0.5 * i)} />)}</g> : null}
          {/* 6 · e o chão? */}
          {s6 > 0.01 ? <g opacity={s6}><H v /><path d="M140 1060 H560 V1140 H940" {...L} stroke={av(c.a_chao)} strokeWidth={20} /><Figura t={t} x={400 + 70 * prog(t, cha, 2.6, ease.linear)} y={1054} s={1.15} pose="andando" fase={t * 1.1} tom="luz" />{li(c.a_machucar) > 0.01 ? <g opacity={li(c.a_machucar)}><path d="M700 860 L780 1010 H620 Z" {...L} stroke={VIVA} strokeWidth={17} fill={FUNDO} /><path d="M700 910 V954 M700 982 V984" {...L} stroke={VIVA} strokeWidth={17} /></g> : null}</g> : null}
          {/* 7 · quatro pontos */}
          {s7 > 0.01 ? <g opacity={s7}><H v />{([["degrau", c.a_degrau], ["vidro", c.a_vidro], ["molhado", c.a_molhado], ["prego", c.a_prego]] as [string, number][]).map(([a, k], i) => <g key={a} transform={`translate(${170 + (i % 2) * 380} ${640 + Math.floor(i / 2) * 270})`} opacity={0.35 + 0.65 * li(k)}><rect width={360} height={246} rx={22} {...L} stroke={av(k)} strokeWidth={14} fill={FUNDO} /><g transform="translate(180 88)" {...L} stroke={av(k)} strokeWidth={14}>{i === 0 ? <path d="M-90 -14 H0 V36 H90" /> : i === 1 ? <path d="M-50 -56 H50 V50 H-50 Z M-26 14 L22 -34 M-4 28 L30 -6" /> : i === 2 ? <path d="M0 -58 Q-46 2 -36 24 Q-26 48 0 48 Q26 48 36 24 Q46 2 0 -58 Z" /> : <path d="M-36 -56 H36 M-9 -56 V28 L0 56 L9 28 V-56" />}</g><Tx x={180} y={212} s={54} cor={av(k)}>{a}</Tx></g>)}</g> : null}
          {/* 8 · seque, acenda, marque */}
          {s8 > 0.01 ? <g opacity={s8}><H />{([["seque", c.a_seque], ["luz", c.a_seque + 0.9], ["fita", c.a_fita]] as [string, number][]).map(([a, k], i) => <g key={a} transform={`translate(${230 + i * 310} 890)`} opacity={0.35 + 0.65 * li(k)}><g {...L} stroke={ac(k)} strokeWidth={15}><rect x={-136} y={-190} width={272} height={380} rx={24} fill={FUNDO} />{i === 0 ? <path d="M-84 -50 Q-30 -130 20 -90 Q90 -110 84 -30 Q70 40 0 20 Q-80 40 -84 -50 Z M-40 -40 Q0 -70 40 -36" /> : i === 1 ? <path d="M0 -150 V-110 M-62 -30 Q-62 -110 0 -110 Q62 -110 62 -30 Z M0 0 V36 M-60 0 L-80 32 M60 0 L80 32" /> : <path d="M-70 -130 H70 V40 H-70 Z M-70 -66 L70 -24 M-70 -40 L70 2" />}</g><Tx x={0} y={142} s={62} cor={ac(k)}>{a}</Tx></g>)}</g> : null}
          {/* 9 · um passo à frente */}
          {s9 > 0.01 ? <g opacity={s9}><H /><path d="M140 1060 H640 V1140 H940" {...L} stroke={ac(c.a_cuidado)} strokeWidth={18} /><Figura t={t} x={580} y={1054} s={1.05} pose="pe" tom="verde" /><Figura t={t} x={270} y={1054} s={1.05} pose="andando" fase={t * 0.9} tom="luz" />{li(c.a_cuidado) > 0.01 ? <g opacity={li(c.a_cuidado)}><path d="M400 600 H900 V730 H680 L630 776 L620 730 H400 Z" {...L} stroke={A.hex} strokeWidth={14} fill={FUNDO} /><Tx x={650} y={688} s={60} cor={A.hex}>degrau aqui</Tx></g> : null}</g> : null}
          {/* 10 · criança pela mão */}
          {s10 > 0.01 ? <g opacity={s10}><H /><path d="M680 1150 V640 H900 V1150 M850 900 V930" {...L} stroke={NOIR.cinza} strokeWidth={16} /><Figura t={t} x={330} y={1146} s={1.3} pose="pe" tom="luz" /><Figura t={t} x={520} y={1146} s={0.78} pose="pe" tom={li(c.a_crianca) > 0.5 ? "verde" : "luz"} /><path d="M390 990 L478 1040" {...L} stroke={ac(c.a_crianca + 0.8)} strokeWidth={22} /><path d="M140 1150 H940" {...L} stroke={NOIR.cinza} strokeWidth={13} /></g> : null}
          {/* 11 · um passo antes */}
          {s11 > 0.01 ? <g opacity={s11}><H /><path d="M120 1110 H680 V1170 H940" {...L} stroke={NOIR.branco} strokeWidth={17} /><Ten x={330} y={1096} s={1.1} k={NOIR.branco} /><g opacity={0.35 + 0.65 * li(c.d_aviso)}><path d="M640 1084 V880" {...L} stroke={ac(c.d_aviso)} strokeWidth={17} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M632 ${900 + i * 24} q-40 4 -84 12`} {...L} stroke={ac(c.d_aviso)} strokeWidth={11} />)}</g><g opacity={0.3 + 0.7 * li(c.d_tombo)} {...L} stroke={ac(c.d_tombo)} strokeWidth={17}><path d="M810 960 V1110 m-44 -44 l44 44 l44 -44" /></g></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={vao - 0.2} linhas={[{ texto: "NÃO É PARA", size: 112 }, { texto: "O SAPATO", cor: "verde", size: 128 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vao + 0.2} ate={enc - 0.2} linhas={[{ texto: "EXISTE UM", size: 112 }, { texto: "VÃO ALI", cor: "verde", size: 132 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={enc + 0.2} ate={vir - 0.2} linhas={[{ texto: "ELA ENCOSTA", size: 104 }, { texto: "ANTES", cor: "verde", size: 140 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={vir + 0.2} ate={aca - 0.2} linhas={[{ texto: "NÃO GRITA.", size: 112 }, { texto: "TOCA", cor: "verde", size: 144 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={aca + 0.2} ate={cha - 0.2} linhas={[{ texto: "NA VISITA,", size: 112 }, { texto: "OLHO NO ALTO", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cha + 0.2} ate={pon - 0.2} linhas={[{ texto: "E O", size: 128 }, { texto: "CHÃO?", cor: "verde", size: 140 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={pon + 0.2} ate={res - 0.2} linhas={[{ texto: "ONDE ALGUÉM", size: 100 }, { texto: "SE MACHUCA?", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={res + 0.2} ate={fre - 0.2} linhas={[{ texto: "RESOLVA", size: 124 }, { texto: "O QUE DER", cor: "verde", size: 124 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fre + 0.2} ate={cri - 0.2} linhas={[{ texto: "NO RESTO,", size: 112 }, { texto: "VÁ NA FRENTE", cor: "verde", size: 104 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={cri + 0.2} ate={fim - 0.2} linhas={[{ texto: "CRIANÇA?", size: 120 }, { texto: "PELA MÃO", cor: "verde", size: 128 }]} top={250} respiro={20} />
      <TituloNoir t={t} at={fim + 0.2} ate={c.cta_quer - 0.2} linhas={[{ texto: "UM PASSO", size: 124 }, { texto: "ANTES", cor: "verde", size: 140 }]} top={250} respiro={20} />
    </div>
  );
};
