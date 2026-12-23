import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, Holofote, IconeTraco, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0108-12 — "E se o seu celular caísse na água?" (grade 08/01/2027 · 12h · E SE…? · Pictograma cinematográfico).
 * O celular cai e afunda → a visita das três e o cliente de hoje sobem como bolhas e se apagam → tudo espalhado lá dentro → só ele sabia →
 * tela para baixo, lista de memória com nome, imóvel e próximo passo → copia o que faltou e abre em outro aparelho → o cliente some com a conversa.
 * Hipótese criativa; nomes e horários ilustrativos.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const L = "rgba(244,244,242,0.6)";
const F0 = { fontFamily: "Manrope", fontWeight: 800 } as const;
type Nome = React.ComponentProps<typeof IconeTraco>["nome"];
/** Celular em linha, centrado na origem (240×440). `costas` mostra a traseira com a câmera. */
export const Fone: React.FC<{ x: number; y: number; s?: number; rot?: number; aceso?: number; costas?: boolean; cor?: string; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, aceso = 0, costas = false, cor = NOIR.branco, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-120} y={-220} width={240} height={440} rx={36} fill={FUNDO} stroke={cor} strokeWidth={9} />
    {costas ? <g fill="none" stroke={cor} strokeWidth={7}><rect x={-92} y={-192} width={84} height={104} rx={20} /><circle cx={-50} cy={-162} r={15} /><circle cx={-50} cy={-118} r={15} /></g> : <g><rect x={-100} y={-182} width={200} height={364} rx={14} fill={NOIR.branco} opacity={0.1 + 0.75 * aceso} /><path d="M-26 -202 H26" stroke={cor} strokeWidth={6} strokeLinecap="round" /></g>}{children}</g>
);
/** Superfície da água: três linhas de onda e o corpo escuro abaixo. */
export const Agua: React.FC<{ t: number; y: number; bate?: number; x?: number }> = ({ t, y, bate = 0, x = 540 }) => { const onda = (k: number) => { let d = ""; for (let i = 0; i <= 36; i++) { const px = -40 + i * 32; const dist = Math.abs(px - x); const r = bate * 34 * Math.exp(-dist / 190) * Math.sin(dist / 34 - t * 9); d += `${i ? "L" : "M"}${px} ${y + k * 46 + 9 * Math.sin(px / 70 + t * (1.6 - k * 0.3) + k) + r * (1 - k * 0.3)} `; } return d; }; return (
  <g><defs><linearGradient id="agua" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FA7B8" stopOpacity={0.2} /><stop offset="1" stopColor="#8FA7B8" stopOpacity={0} /></linearGradient></defs><path d={`${onda(0)} L1112 ${y + 420} L-40 ${y + 420} Z`} fill="url(#agua)" />{[0, 1, 2].map((k) => <path key={k} d={onda(k)} fill="none" stroke={NOIR.branco} strokeWidth={k ? 4 : 8} strokeLinecap="round" opacity={[0.95, 0.35, 0.18][k]} />)}</g>
); };
const Foto: React.FC = () => <g fill="none" strokeWidth={3} strokeLinejoin="round"><rect x={-18} y={-14} width={36} height={28} rx={4} /><path d="M-18 9 L-6 -3 L4 7 L10 1 L18 9" /><circle cx={9} cy={-6} r={3} /></g>;
const Ico: React.FC<{ n: Nome | "foto"; x: number; y: number; s: number; cor?: string; o?: number; bolha?: boolean }> = ({ n, x, y, s, cor = NOIR.branco, o = 1, bolha = false }) => o < 0.01 ? null : <g transform={`translate(${x} ${y})`} opacity={o}>{bolha ? <circle r={27 * s} fill={FUNDO} stroke={cor} strokeWidth={7} /> : null}<g transform={`scale(${s})`} stroke={cor}>{n === "foto" ? <Foto /> : <IconeTraco nome={n} cor={cor} w={2.6} />}</g></g>;
const DENTRO: [Nome | "foto", number, number, number][] = [["chat", -118, -170, 0], ["audio", 96, -196, 1], ["foto", -20, -96, 2], ["chat", 128, -66, 0], ["foto", -136, -20, 2], ["audio", -30, 40, 1], ["chat", 112, 66, 0], ["foto", 40, 158, 2], ["audio", -120, 136, 1], ["chat", -36, 220, 0], ["pessoa", 30, -20, 3], ["casa", 132, 190, 3]];

export const Mergulho: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const e1 = 1 - prog(t, c.p_espalhado - 0.75, 0.35);
  const e3 = prog(t, c.p_espalhado - 0.55, 0.35) * (1 - prog(t, c.v_perder - 0.4, 0.3));
  const e4 = prog(t, c.v_perder - 0.25, 0.35) * (1 - prog(t, c.a_teste - 0.55, 0.3));
  const e5 = prog(t, c.a_teste - 0.4, 0.35) * (1 - prog(t, c.d_cliente - 0.6, 0.3));
  const e6 = prog(t, c.d_cliente - 0.45, 0.35);
  const cai = prog(t, c.h_celular - 0.5, c.h_agua - c.h_celular + 0.35, ease.in), afunda = prog(t, c.h_agua - 0.1, 5.5, ease.out);
  const bate = prog(t, c.h_agua - 0.12, 0.15) * (1 - prog(t, c.h_agua + 0.3, 2.2));
  const fx = 640, fy = 540 + 330 * cai + 250 * afunda;
  const cais = prog(t, c.t_aparelho - 0.6, 0.35);
  const sobe = (at: number) => prog(t, at - 0.5, 0.9, ease.out);
  const vira = prog(t, c.a_tela - 0.15, 0.4, ease.inOut), desvira = prog(t, c.a_esqueceu - 0.2, 0.4, ease.inOut);
  const lado = prog(t, c.a_memoria - 0.7, 0.45, ease.inOut);
  const guarda = prog(t, c.a_guarde - 0.2, 0.45, ease.inOut), outro = prog(t, c.a_outro - 0.6, 0.4);
  const campos: [string, number][] = [["Nome", c.a_nome], ["Imóvel", c.a_imovel], ["Próximo passo", c.a_passo]];
  const rola = prog(t, c.d_cliente, c.d_some - c.d_cliente + 0.4, ease.inOut), some = prog(t, c.d_some - 0.35, 0.4);
  const sx = Math.max(0.05, Math.abs(Math.cos((vira + desvira) * Math.PI)));
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.0, y: 0 },
        { t: c.h_agua, s: 1.05, y: 0, e: ease.inOut },
        { t: c.t_visita, s: 1.0, y: 0, e: ease.inOut },
        { t: c.p_espalhado, s: 1.0, e: ease.inOut },
        { t: c.p_foto, s: 1.02, e: ease.inOut },
        { t: c.v_perder, s: 1.0, e: ease.inOut },
        { t: c.v_sabia, s: 1.05, e: ease.inOut },
        { t: c.a_teste, s: 1.0, e: ease.inOut },
        { t: c.a_passo, s: 1.03, e: ease.inOut },
        { t: c.a_guarde, s: 1.0, e: ease.inOut },
        { t: c.d_some, s: 1.04, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · cai na água; as perguntas sobem como bolhas */}
          {e1 > 0.01 ? (
            <g opacity={e1}><Halo x={fx} y={fy} r={330} p={0.7 * (1 - 0.75 * afunda)} />
              <Agua t={t} y={880} bate={bate} x={fx} />
              <g opacity={1 - 0.45 * afunda}><Fone x={fx + 26 * Math.sin(t * 1.3) * afunda} y={fy} s={0.8 - 0.12 * afunda} rot={-22 + 130 * cai + 26 * afunda} aceso={(1 - afunda) * (t > c.h_agua + 0.4 ? 0.5 + 0.5 * Math.sin(t * 21) : 1)} /></g>
              {bate > 0.02 ? [-2, -1, 0, 1, 2].map((i) => { const k = prog(t, c.h_agua - 0.1, 0.8, ease.linear); return <circle key={i} cx={fx + i * (30 + 90 * k)} cy={870 - (220 - 50 * Math.abs(i)) * 4 * k * (1 - k)} r={11 - Math.abs(i)} fill={NOIR.branco} opacity={1 - k} />; }) : null}
              {afunda > 0.05 ? [0, 1, 2, 3].map((i) => { const k = (t * 0.45 + i / 4) % 1; return <circle key={i} cx={fx - 60 + i * 40} cy={fy - 120 - 160 * k} r={9 + 3 * (i % 2)} fill="none" stroke={NOIR.branco} strokeWidth={4} opacity={0.6 * (1 - k) * (fy - 120 - 160 * k > 900 ? 1 : 0)} />; }) : null}
              {cais > 0.01 ? <g opacity={cais}><path d="M-60 868 H330 M60 868 V1190 M270 868 V1190" stroke={NOIR.branco} strokeWidth={9} strokeLinecap="round" /><Figura t={t} x={190} y={860} s={1.05} pose={t > c.t_responder - 0.8 ? "bracosAbertos" : t > c.t_visita - 1.2 ? "cabisbaixo" : "pe"} tom="luz" /></g> : null}
              {([["calendario", c.t_visita, 500, 660], ["pessoa", c.t_cliente + 0.3, 800, 640]] as [Nome, number, number, number][]).map(([n, at, x, y]) => { const p = sobe(at); return p > 0.01 ? <Ico key={n} n={n} x={fx + (x - fx) * p} y={fy - 60 + (y - fy + 60) * p + 8 * Math.sin(t * 2 + x)} s={1.2 + 2.3 * p} o={Math.min(1, p * 2) * (1 - 0.6 * prog(t, at + 1.4, 0.6))} bolha /> : null; })}</g>
          ) : null}
          {/* 3 · tudo espalhado dentro dele */}
          {e3 > 0.01 ? (
            <g opacity={e3}><Halo x={540} y={840} r={380} p={0.6} /><g transform="translate(540 850)"><rect x={-215} y={-320} width={430} height={640} rx={56} fill={FUNDO} stroke={NOIR.branco} strokeWidth={10} /><path d="M-40 -288 H40" stroke={L} strokeWidth={9} strokeLinecap="round" />
              {DENTRO.map(([n, x, y, g], i) => { const at = [c.p_conversa, c.p_audio, c.p_foto, c.p_espalhado][g]; const p = prog(t, c.p_espalhado - 0.4 + i * 0.05, 0.25); const q = prog(t, at - 0.2, 0.2) * (g === 3 ? 0 : 1); return <g key={i} transform={`rotate(${(i % 2 ? 1 : -1) * (10 + 8 * Math.sin(t * 1.4 + i))} ${x} ${y * 1.06})`}><Ico n={n} x={x + 7 * Math.sin(t * 1.7 + i)} y={y * 1.06 + 7 * Math.cos(t * 1.3 + i)} s={2.1 + 0.35 * q} o={p * (0.35 + 0.65 * q)} /></g>; })}</g></g>
          ) : null}
          {/* 4 · só ele sabia */}
          {e4 > 0.01 ? (
            <g opacity={e4}><Holofote x={700} chao={CHAO} w={420} p={0.6} /><Halo x={700} y={840} r={300} p={0.8 * prog(t, c.v_sabia - 0.5, 0.4)} cor={NOIR.vermelho} />
              <Fone x={700} y={850} s={1.35} aceso={0.25 + 0.3 * prog(t, c.v_sabia - 0.5, 0.3)}><g opacity={prog(t, c.v_descobrir - 0.2, 0.3)}><g transform="scale(3.4)"><IconeTraco nome="cadeado" cor={t > c.v_sabia - 0.3 ? NOIR.vermelho : NOIR.branco} w={2.8} /></g></g></Fone>
              <Figura t={t} x={290} y={CHAO} s={1.25} pose="cabisbaixo" tom={t > c.v_sabia - 0.4 ? "cinza" : "luz"} /></g>
          ) : null}
          {/* 5 · o teste: tela para baixo, lista de memória, outro aparelho */}
          {e5 > 0.01 ? (
            <g opacity={e5}><Halo x={540} y={830} r={380} p={0.45} cor={lado > 0.5 ? A.hex : "#FFFFFF"} />
              <g transform={`translate(${540 - 330 * lado} ${840 + 130 * lado}) scale(${sx * (1.25 - 0.5 * lado)} ${1.25 - 0.5 * lado})`}><Fone x={0} y={0} costas={vira > 0.5 && desvira < 0.5} aceso={0.7} cor={desvira > 0.5 && guarda < 0.5 ? A.hex : NOIR.branco} /></g>
              {desvira > 0.5 && guarda < 0.5 ? <path d="M320 900 C370 860 380 850 420 846" fill="none" stroke={A.hex} strokeWidth={9} strokeLinecap="round" strokeDasharray="4 22" strokeDashoffset={-t * 60} /> : null}
              {lado > 0.01 ? <g opacity={lado}><rect x={430 - 0 * guarda} y={530} width={530} height={600} rx={26} fill={FUNDO} stroke={guarda > 0.5 ? A.hex : NOIR.branco} strokeWidth={9} />
                <text x={695} y={612} textAnchor="middle" fill={NOIR.branco} {...F0} fontSize={48}>{t > c.a_decidir - 0.4 ? "Perto de decidir" : "De memória"}</text><path d="M470 640 H920" stroke={L} strokeWidth={5} />
                {campos.map(([k, at], i) => { const p = prog(t, at - 0.25, 0.25); const falta = i === 2 && desvira < 0.95 && p > 0.9 && t > c.a_passo + 0.55; return <g key={k} opacity={0.25 + 0.75 * p}><circle cx={500} cy={722 + i * 140} r={26} fill={p > 0.5 && !falta ? A.hex : "none"} stroke={falta ? NOIR.vermelho : p > 0.5 ? A.hex : L} strokeWidth={6} />{p > 0.5 && !falta ? <path d={`M488 ${722 + i * 140} l9 10 l17 -20`} fill="none" stroke="#01290B" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /> : null}<text x={548} y={738 + i * 140} fill={falta ? NOIR.vermelho : NOIR.branco} {...F0} fontSize={48}>{k}</text><path d={`M548 ${772 + i * 140} h${340 * prog(t, at, 0.5)}`} stroke={falta ? NOIR.vermelho : L} strokeWidth={9} strokeLinecap="round" /></g>; })}</g> : null}
              {outro > 0.01 ? <g opacity={outro} transform={`translate(210 ${970}) scale(${0.75})`}><g transform="translate(0 -412)"><rect x={-165} y={-130} width={330} height={250} rx={18} fill={FUNDO} stroke={A.hex} strokeWidth={11} /><path d="M-205 142 H205" stroke={A.hex} strokeWidth={16} strokeLinecap="round" />{[-70, -10, 50].map((y) => <path key={y} d={`M-115 ${y} h${y === -10 ? 170 : 225}`} stroke={A.hex} strokeWidth={14} strokeLinecap="round" />)}</g>{[-90, -20, 50].map((y) => <path key={y} d={`M-64 ${y} h${y === -20 ? 90 : 128}`} stroke="#07080A" strokeWidth={14} strokeLinecap="round" />)}</g> : null}</g>
          ) : null}
          {/* 6 · o cliente some no meio da conversa */}
          {e6 > 0.01 ? (
            <g opacity={e6}><defs><clipPath id="cv"><rect x={280} y={530} width={520} height={640} rx={44} /></clipPath></defs><Halo x={540} y={850} r={360} p={0.5} />
              <rect x={270} y={520} width={540} height={660} rx={54} fill={FUNDO} stroke={NOIR.branco} strokeWidth={9} />
              <g clipPath="url(#cv)"><g transform={`translate(0 ${-620 * rola})`}>{Array.from({ length: 14 }, (_, i) => { const e = i % 3 === 0 || i % 5 === 2; const w = [230, 300, 190, 270][i % 4]; const eu = i === 3; const y = 570 + i * 104; return eu ? <g key={i} opacity={1 - some}><rect x={310} y={y} width={360} height={82} rx={24} fill={A.hex} /><g transform={`translate(356 ${y + 41}) scale(1.5)`}><IconeTraco nome="pessoa" cor="#01290B" w={3} /></g><text x={402} y={y + 56} fill="#01290B" {...F0} fontSize={40}>Quero ver!</text></g> : <rect key={i} x={e ? 770 - w : 310} y={y} width={w} height={74} rx={24} fill="none" stroke={L} strokeWidth={5} opacity={1 - 0.7 * some} />; })}</g></g></g>
          ) : null}
        </svg>
        <Pilula t={t} at={c.t_visita - 0.1} ate={c.t_visita + 1.35} x={500} y={800} texto="15h ONDE?" tom="branco" size={38} />
        <Pilula t={t} at={c.t_responder - 0.35} ate={c.p_espalhado - 0.8} x={800} y={785} texto="HOJE" tom="vermelho" size={40} />
        <Pilula t={t} at={c.p_conversa - 0.15} ate={c.v_perder - 0.45} x={180} y={700} texto="CONVERSA" tom="branco" size={32} />
        <Pilula t={t} at={c.p_audio - 0.15} ate={c.v_perder - 0.45} x={900} y={840} texto="ÁUDIO" tom="branco" size={38} />
        <Pilula t={t} at={c.p_foto - 0.15} ate={c.v_perder - 0.45} x={180} y={980} texto="FOTO" tom="branco" size={38} />
        <Pilula t={t} at={c.d_some - 0.2} ate={c.cta_quer - 0.3} x={540} y={860} texto="CADÊ O CLIENTE?" tom="vermelho" size={44} />
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_aparelho - 0.95} linhas={[{ texto: "E SE CAÍSSE", size: 84 }, { texto: "NA ÁGUA?", cor: "verde", size: 104 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_aparelho - 0.45} ate={c.t_visita - 1.6} linhas={[{ texto: "O APARELHO?", size: 80 }, { texto: "COMPRA OUTRO", cor: "verde", size: 84 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_visita - 1.15} ate={c.t_cliente - 0.95} linhas={[{ texto: "E A VISITA", size: 80 }, { texto: "DAS TRÊS?", cor: "vermelho", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_cliente - 0.45} ate={c.p_espalhado - 1.0} linhas={[{ texto: "QUEM IA", size: 80 }, { texto: "RESPONDER?", cor: "vermelho", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_espalhado - 0.45} ate={c.v_perder - 0.7} linhas={[{ texto: "TUDO ESPALHADO", size: 76 }, { texto: "ALI DENTRO", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_perder - 0.2} ate={c.v_descobrir - 0.85} linhas={[{ texto: "PERDER É RUIM", size: 84 }]} top={300} respiro={20} />
      <TituloNoir t={t} at={c.v_descobrir - 0.35} ate={c.a_teste - 0.75} linhas={[{ texto: "PIOR:", size: 80 }, { texto: "SÓ ELE SABIA", cor: "vermelho", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_teste - 0.3} ate={c.a_memoria - 1.0} linhas={[{ texto: "FAÇA O TESTE", size: 80 }, { texto: "TELA PARA BAIXO", cor: "verde", size: 76 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_memoria - 0.5} ate={c.a_esqueceu - 0.95} linhas={[{ texto: "ESCREVA", size: 80 }, { texto: "DE MEMÓRIA", cor: "verde", size: 96 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_esqueceu - 0.45} ate={c.a_guarde - 0.75} linhas={[{ texto: "ESQUECEU?", size: 80 }, { texto: "COPIE DE LÁ", cor: "verde", size: 92 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_guarde - 0.25} ate={c.d_cliente - 0.8} linhas={[{ texto: "ABRA EM", size: 80 }, { texto: "OUTRO APARELHO", cor: "verde", size: 78 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_cliente - 0.3} ate={c.cta_quer - 0.2} linhas={[{ texto: "O CLIENTE SOME", size: 76 }, { texto: "COM A CONVERSA", cor: "vermelho", size: 80 }]} top={270} respiro={20} />
    </div>
  );
};
