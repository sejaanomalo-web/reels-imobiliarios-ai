import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, NOIR, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0102-08 — "O imposto que não começou" (grade 02/01/2027 · 08h · AGORA · Pictograma cinematográfico).
 * A folha de 1º de janeiro perde o carimbo → a marca CBS anda de JAN para MAR → um dono em cinco, quatro casas e R$ 240 mil →
 * o dono da notícia velha puxa o aluguel → dois grupos, dois avisos → o inquilino fica.
 * Fontes: STF (21/12/2026, via Exame e Lefosse) e LC 214/2025. Pessoas e números de imóveis ilustrativos.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const Tx: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = NOIR.branco, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
/** Porta em linha, base em (x, CHAO). */
export const Porta: React.FC<{ x: number; cor?: string; aberta?: number; s?: number }> = ({ x, cor = NOIR.branco, aberta = 0, s = 1 }) => <g transform={`translate(${x} ${CHAO}) scale(${s})`} fill={FUNDO} stroke={cor} strokeWidth={11 / s} strokeLinejoin="round"><path d="M-170 0 V-560 H170 V0" />{aberta > 0.01 ? <><rect x={-140} y={-530} width={280} height={530} fill={cor} opacity={0.22 * aberta} stroke="none" /><path d={`M-140 0 V-530 L${140 - 190 * aberta} ${-530 + 46 * aberta} V${46 * aberta * 0.6} Z`} /></> : <><rect x={-136} y={-526} width={272} height={526} /><circle cx={94} cy={-262} r={15} /></>}</g>;
/** Folha de calendário 360 × 400, centrada. */
export const Folhinha: React.FC<{ x: number; y: number; s?: number; mes: string; dia?: string; cor?: string }> = ({ x, y, s = 1, mes, dia = "1", cor = NOIR.branco }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-180} y={-190} width={360} height={390} rx={34} fill={FUNDO} stroke={cor} strokeWidth={11 / s} /><path d="M-180 -92 H180 M-90 -226 V-160 M90 -226 V-160" stroke={cor} strokeWidth={11 / s} strokeLinecap="round" /><text y={-112} textAnchor="middle" fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={60}>{mes}</text><text y={138} textAnchor="middle" fill={cor} fontFamily="Manrope" fontWeight={800} fontSize={230}>{dia}</text></g>;
const Chapa: React.FC<{ x: number; y: number; w: number; h?: number; k: string; s: number; cor?: string; p?: number }> = ({ x, y, w, h = 110, k, s, cor = NOIR.branco, p = 1 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${0.8 + 0.2 * p})`} opacity={p}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill={FUNDO} stroke={cor} strokeWidth={9} /><Tx x={0} y={s * 0.36} s={s} cor={cor}>{k}</Tx></g>;
const CasaP: React.FC<{ x: number; y: number; s?: number; cor?: string; p?: number }> = ({ x, y, s = 1, cor = NOIR.branco, p = 1 }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${s})`} opacity={p} fill={FUNDO} stroke={cor} strokeWidth={10 / s} strokeLinejoin="round"><path d="M-84 90 V-14 L0 -88 L84 -14 V90 Z" /><path d="M-22 90 V26 H22 V90" /></g>;
const Seta: React.FC<{ x: number; y: number; h: number; cor: string; p: number }> = ({ x, y, h, cor, p }) => p < 0.01 ? null : <path d={`M${x} ${y} V${y - h * p} M${x - 44} ${y - h * p + 48} L${x} ${y - h * p} L${x + 44} ${y - h * p + 48}`} fill="none" stroke={cor} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={p} />;
const MES: [string, number][] = [["JAN", 220], ["FEV", 540], ["MAR", 860]];

export const Imposto: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const e1 = 1 - prog(t, c.t_cbs - 0.5, 0.3);
  const e2 = prog(t, c.t_cbs - 0.3, 0.3) * (1 - prog(t, c.p_dono - 1.3, 0.3));
  const e3 = prog(t, c.p_dono - 1.05, 0.3) * (1 - prog(t, c.p_tres - 1.05, 0.3));
  const e4 = prog(t, c.p_tres - 0.8, 0.3) * (1 - prog(t, c.v_proprietario - 1.15, 0.3));
  const e5 = prog(t, c.v_proprietario - 0.9, 0.3) * (1 - prog(t, c.a_separe - 0.55, 0.3));
  const e6 = prog(t, c.a_separe - 0.3, 0.3) * (1 - prog(t, c.d_aviso - 0.6, 0.3));
  const e7 = prog(t, c.d_aviso - 0.4, 0.35);
  const car = prog(t, c.h_imposto - 0.25, 0.25, ease.out), nao = prog(t, c.h_nao - 0.15, 0.35);
  const jan = prog(t, c.t_janeiro - 0.9, 0.4), sup = prog(t, c.t_supremo - 0.35, 0.35), anda = prog(t, c.t_supremo + 0.5, c.t_marco - c.t_supremo - 0.5, ease.inOut), mx = 220 + 640 * anda, mar = anda > 0.97;
  const um = prog(t, c.p_fisica - 0.6, 0.35), mil = prog(t, c.p_duzentos - 0.3, 0.3), conta = prog(t, c.p_tres - 0.1, 0.5);
  const velha = prog(t, c.v_velha - 0.35, 0.3), sobe = prog(t, c.v_aumentar - 0.1, 0.8, ease.inOut);
  const dt = prog(t, c.a_data - 0.2, 0.3), ct = prog(t, c.a_contador - 0.3, 0.3), g2 = prog(t, c.a_dois - 0.5, 0.35), ch = prog(t, c.a_chega - 0.3, 0.3);
  const msg = prog(t, c.d_aviso - 0.2, 0.3), fica = prog(t, c.d_inquilino - 0.35, 0.35);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.02, y: 0 },
        { t: c.h_nao, s: 1.05, e: ease.inOut },
        { t: c.t_cbs, s: 1.0, e: ease.inOut },
        { t: c.t_janeiro, s: 1.03, e: ease.inOut },
        { t: c.t_marco, s: 1.0, e: ease.inOut },
        { t: c.p_fisica, s: 1.03, e: ease.inOut },
        { t: c.p_tres, s: 1.0, e: ease.inOut },
        { t: c.p_duzentos + 0.6, s: 1.03, e: ease.inOut },
        { t: c.v_proprietario, s: 1.0, e: ease.inOut },
        { t: c.v_aumentar + 0.5, s: 1.04, e: ease.inOut },
        { t: c.a_separe, s: 1.0, e: ease.inOut },
        { t: c.a_dois, s: 1.02, e: ease.inOut },
        { t: c.d_inquilino, s: 1.04, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a folha de 1º de janeiro */}
          {e1 > 0.01 ? <g opacity={e1}><Halo x={540} y={860} r={430} p={0.75} /><Folhinha x={540} y={840} s={1.35} mes="JANEIRO" /><g transform={`translate(0 ${60 * nao}) rotate(${-9 - 5 * nao} 540 1110) translate(540 1110) scale(${1.5 - 0.5 * car}) translate(-540 -1110)`} opacity={car * (1 - 0.75 * nao)}><rect x={210} y={1025} width={660} height={170} rx={22} fill={FUNDO} stroke={nao > 0.5 ? NOIR.cinza : NOIR.vermelho} strokeWidth={14} /><Tx x={540} y={1148} s={112} cor={nao > 0.5 ? NOIR.cinza : NOIR.vermelho}>IMPOSTO</Tx></g></g> : null}
          {/* 2 · a marca anda no calendário */}
          {e2 > 0.01 ? <g opacity={e2}><Halo x={mx} y={920} r={380} p={0.7} cor={mar ? A.hex : undefined} /><path d="M100 1150 H980" stroke={NOIR.cinza} strokeWidth={8} strokeLinecap="round" />{MES.map(([m, x], i) => { const lit = i === 2 && mar; const a = i === 0 ? 1 - anda : 1; return <Folhinha key={m} x={x} y={1000} s={0.72} mes={m} dia={i === 1 ? "" : "1"} cor={lit ? A.hex : i === 0 && a > 0.6 && jan > 0.5 ? NOIR.branco : NOIR.cinza} />; })}
            <g transform={`translate(${mx} ${720 - 60 * Math.sin(Math.PI * anda)})`}><Chapa x={0} y={0} w={270} h={130} k="CBS" s={92} cor={mar ? A.hex : NOIR.branco} p={prog(t, c.t_cbs - 0.2, 0.3)} /><path d="M-24 72 L0 104 L24 72" fill="none" stroke={mar ? A.hex : NOIR.branco} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" opacity={jan} /></g>
            <g transform="translate(540 590)" opacity={sup * (1 - prog(t, c.t_marco - 0.9, 0.3))} fill={FUNDO} stroke={NOIR.branco} strokeWidth={9} strokeLinejoin="round"><path d="M-120 -20 L0 -78 L120 -20 Z M-130 74 H130 M-86 -12 V66 M-30 -12 V66 M30 -12 V66 M86 -12 V66" /></g></g> : null}
          {/* 3 · nem todo dono */}
          {e3 > 0.01 ? <g opacity={e3}><Halo x={540} y={900} r={420} p={0.65} />{[0, 1, 2, 3, 4].map((i) => <Figura key={i} t={t} x={170 + i * 185} y={1150} s={1.16} pose="pe" tom={i === 2 ? (um > 0.5 ? "verde" : "luz") : um > 0.5 ? "apagado" : "luz"} fase={i} p={prog(t, c.p_dono - 1.0 + i * 0.08, 0.25)} />)}</g> : null}
          {/* 4 · os dois critérios */}
          {e4 > 0.01 ? <g opacity={e4}><Halo x={540} y={820} r={430} p={0.65} />{[0, 1, 2, 3].map((i) => <CasaP key={i} x={195 + i * 230} y={650} s={1.12} cor={i === 3 ? A.hex : NOIR.branco} p={prog(t, c.p_tres - 0.7 + i * 0.14, 0.2)} />)}<Chapa x={540} y={845} w={720} k="MAIS DE 3 IMÓVEIS" s={64} p={conta} /><Tx x={540} y={968} s={64} cor={NOIR.cinza} o={mil}>E</Tx><Chapa x={540} y={1070} w={850} h={130} k="MAIS DE R$ 240 MIL/ANO" s={62} cor={A.hex} p={mil} /></g> : null}
          {/* 5 · a notícia velha puxa o aluguel */}
          {e5 > 0.01 ? <g opacity={e5}><Halo x={540} y={880} r={430} p={0.65} cor={sobe > 0.3 ? NOIR.vermelho : undefined} /><Figura t={t} x={250} y={CHAO} s={0.98} pose={sobe > 0.1 ? "apontando" : "celular"} item="celular" /><Chapa x={330} y={620} w={480} k="IMPOSTO EM JAN" s={52} cor={velha > 0.5 ? NOIR.cinza : NOIR.branco} p={prog(t, c.v_proprietario - 0.2, 0.3)} /><path d="M100 620 H560" stroke={NOIR.vermelho} strokeWidth={13} strokeLinecap="round" pathLength={1} strokeDasharray={`${velha} 1.01`} opacity={velha > 0.01 ? 1 : 0} /><g transform={`translate(0 ${-150 * sobe})`}><Chapa x={770} y={1060} w={360} h={150} k="ALUGUEL" s={70} cor={sobe > 0.15 ? NOIR.vermelho : NOIR.branco} p={prog(t, c.v_proprietario + 0.3, 0.3)} /></g><Seta x={770} y={800} h={150} cor={NOIR.vermelho} p={sobe} /></g> : null}
          {/* 6 · dois grupos, dois avisos */}
          {e6 > 0.01 ? <g opacity={e6}><Halo x={540} y={850} r={430} p={0.6} cor={ch > 0.5 ? A.hex : undefined} />
            <rect x={110} y={530} width={860} height={350} rx={30} fill={FUNDO} stroke={NOIR.branco} strokeWidth={9} />{[0, 1, 2, 3].map((i) => <CasaP key={i} x={205 + i * 118} y={620} s={0.58} p={prog(t, c.a_separe - 0.1 + i * 0.12, 0.2)} />)}<Tx x={795} y={642} s={58} o={prog(t, c.a_separe + 0.6, 0.3)}>MAIS DE 3</Tx><Chapa x={330} y={785} w={380} k="1º DE MARÇO" s={54} cor={A.hex} p={dt} /><Chapa x={750} y={785} w={370} k="CONTADOR" s={56} p={ct} />
            <g opacity={g2}><rect x={110} y={920} width={860} height={240} rx={30} fill={FUNDO} stroke={ch > 0.5 ? A.hex : NOIR.branco} strokeWidth={9} />{[0, 1].map((i) => <CasaP key={i} x={205 + i * 118} y={1040} s={0.58} cor={ch > 0.5 ? A.hex : NOIR.branco} />)}<Tx x={660} y={1062} s={62} cor={ch > 0.5 ? A.hex : NOIR.branco}>{ch > 0.5 ? "NÃO CHEGA" : "1 OU 2"}</Tx></g></g> : null}
          {/* 7 · o inquilino fica */}
          {e7 > 0.01 ? <g opacity={e7}><Halo x={740} y={870} r={420} p={0.5 + 0.4 * fica} cor={A.hex} /><Porta x={760} s={0.98} cor={fica > 0.4 ? A.hex : NOIR.branco} aberta={fica} /><Figura t={t} x={330} y={CHAO} s={0.98} pose={fica > 0.4 ? "comemorando" : "celular"} item={fica > 0.4 ? undefined : "celular"} /><Chapa x={330} y={620} w={420} k="1º DE MARÇO" s={58} cor={A.hex} p={msg} /></g> : null}
        </svg>
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.h_nao - 0.35} linhas={[{ texto: "O IMPOSTO NOVO", size: 84 }, { texto: "DO ALUGUEL", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.h_nao - 0.15} ate={c.t_cbs - 0.5} linhas={[{ texto: "ONTEM ELE", size: 84 }, { texto: "NÃO COMEÇOU", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_cbs - 0.15} ate={c.p_dono - 1.35} linhas={[{ texto: "A COBRANÇA", size: 84 }, { texto: "MUDOU DE DATA", cor: "verde", size: 90 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_dono - 0.9} ate={c.v_proprietario - 1.2} linhas={[{ texto: "NÃO VALE PARA", size: 84 }, { texto: "TODO DONO", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_proprietario - 0.75} ate={c.a_separe - 0.6} linhas={[{ texto: "ELE OUVIU A", size: 84 }, { texto: "NOTÍCIA VELHA", cor: "vermelho", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_separe - 0.15} ate={c.d_aviso - 0.65} linhas={[{ texto: "DOIS GRUPOS", size: 84 }, { texto: "DOIS AVISOS", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_aviso - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "UM AVISO SEU", size: 84 }, { texto: "SEGURA ALGUÉM", cor: "verde", size: 88 }]} top={270} respiro={20} />
    </div>
  );
};
