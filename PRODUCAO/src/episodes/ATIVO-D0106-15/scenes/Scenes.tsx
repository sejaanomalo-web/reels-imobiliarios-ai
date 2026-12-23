import React from "react";
import type { Timeline } from "../../types";
import { A, CamNoir, Figura, Halo, Holofote, IconeTraco, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D0106-15 — "Quem se afoga não grita" (grade 06/01/2027 · 15h · FORA DA BOLHA · Pictograma cinematográfico).
 * A cabeça na linha da água, o grito que não sai → braços empurram a água → a filmagem; de longe parece brincadeira → a conversa que encolhe
 * até o ok → a lista: acende quem encurtou, telefone → quem reclama × quem ficou quieto. Fonte: Wikipedia, Instinctive drowning response
 * (Frank Pia, 1971 e 1974). Desenho próprio; sem representar morte.
 */
const CHAO = 1190;
type P = { t: number; tl: Timeline };
const FUNDO = "rgba(9,9,9,0.97)";
const L = "rgba(244,244,242,0.6)";
/** Linha de água com ondas; preenche para baixo até `h`. */
export const Agua: React.FC<{ t: number; y: number; h: number; x0?: number; x1?: number; amp?: number; o?: number }> = ({ t, y, h, x0 = 60, x1 = 1020, amp = 12, o = 1 }) => { const n = 48; const pt = (k: number) => { const x = x0 + ((x1 - x0) * k) / n; return `${x.toFixed(1)} ${(y + amp * Math.sin(x * 0.021 + t * 1.9) + amp * 0.5 * Math.sin(x * 0.047 - t * 1.3)).toFixed(1)}`; }; const lin = Array.from({ length: n + 1 }, (_, k) => pt(k)).join(" L"); return (
  <g opacity={o}><path d={`M${lin} L${x1} ${y + h} L${x0} ${y + h} Z`} fill="rgba(12,14,16,0.5)" /><path d={`M${lin}`} fill="none" stroke={NOIR.branco} strokeWidth={7} strokeLinecap="round" />{[1, 2, 3].map((i) => <path key={i} d={`M${x0 + 90 * i} ${y + 62 * i} H${x1 - 110 * i}`} stroke={L} strokeWidth={4} strokeDasharray={`${60 - i * 8} ${70 + i * 14}`} strokeDashoffset={-t * 26 * (i % 2 ? 1 : -1)} opacity={0.6 - i * 0.12} />)}</g>
); };
/** Quem está na água: cabeça inclinada, ombros e braços que empurram para baixo. `y` = linha da água. */
export const NaAgua: React.FC<{ x: number; y: number; s?: number; k: number; cor?: string; o?: number }> = ({ x, y, s = 1, k, cor = NOIR.branco, o = 1 }) => { const m = 34 * k; return (
  <g transform={`translate(${x} ${y - 14 * k * s}) scale(${s})`} opacity={o} stroke={cor} strokeLinecap="round" strokeLinejoin="round" fill="none"><circle cx={0} cy={-46} r={66} fill={cor} stroke="none" /><path d="M-58 62 Q0 26 58 62 V150 H-58 Z" fill={cor} stroke="none" /><path d={`M-50 74 L-168 ${28 + m} L-262 ${20 + m * 1.7} M50 74 L168 ${28 + m} L262 ${20 + m * 1.7}`} strokeWidth={42} /></g>
); };
const Bolha: React.FC<{ x: number; y: number; w: number; h: number; lado: 1 | -1; cor?: string; p: number; children?: React.ReactNode }> = ({ x, y, w, h, lado, cor = NOIR.branco, p, children }) => p < 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${0.8 + 0.2 * p})`} opacity={p}><path d={`M${-w / 2 + 28} ${-h / 2} H${w / 2 - 28} q28 0 28 28 V${h / 2 - 28} q0 28 -28 28 H${lado > 0 ? w / 2 - 20 : -w / 2 + 60} L${lado * (w / 2 + 6)} ${h / 2 + 34} L${lado > 0 ? w / 2 - 64 : -w / 2 + 20} ${h / 2} H${-w / 2 + 28} q-28 0 -28 -28 V${-h / 2 + 28} q0 -28 28 -28 Z`} fill={FUNDO} stroke={cor} strokeWidth={6} strokeLinejoin="round" />{children}</g>
);
/** Conversa da lista: avatar e três respostas; `w` = larguras. */
const Linha: React.FC<{ y: number; w: number[]; p: number; on: number; o: number }> = ({ y, w, p, on, o }) => p < 0.01 ? null : (
  <g transform={`translate(0 ${y})`} opacity={p * o} stroke={on > 0.5 ? A.hex : NOIR.branco} fill="none" strokeLinecap="round"><rect x={170} y={-62} width={740} height={124} rx={24} fill={on > 0.5 ? A.hex : FUNDO} fillOpacity={on > 0.5 ? 0.1 : 1} strokeWidth={on > 0.5 ? 8 : 5} /><circle cx={238} cy={-14} r={17} fill={on > 0.5 ? A.hex : NOIR.branco} stroke="none" /><path d="M208 36 Q208 10 238 10 Q268 10 268 36 Z" fill={on > 0.5 ? A.hex : NOIR.branco} stroke="none" />
    {w.map((k, i) => <path key={i} d={`M312 ${-30 + i * 30} h${k}`} strokeWidth={14} opacity={0.85} />)}</g>
);

export const Exposicao: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = luz(t, -0.4, c.cta_quer - 0.2, 0.4, 0.45);
  if (on <= 0.001) return null;
  const e1 = 1 - prog(t, c.p_pesquisador - 1.35, 0.35);
  const film = prog(t, c.p_pesquisador - 1.2, 0.35) * (1 - prog(t, c.p_longe - 0.55, 0.3));
  const longe = prog(t, c.p_longe - 0.4, 0.35) * (1 - prog(t, c.v_cliente - 0.35, 0.3));
  const vir = prog(t, c.v_cliente - 0.2, 0.35) * (1 - prog(t, c.a_conversas - 0.95, 0.3));
  const lst = prog(t, c.a_conversas - 0.8, 0.35) * (1 - prog(t, c.a_ligue - 0.55, 0.3));
  const lig = prog(t, c.a_ligue - 0.4, 0.35) * (1 - prog(t, c.d_reclama - 0.5, 0.3));
  const des = prog(t, c.d_reclama - 0.35, 0.35);
  const emp = t > c.t_bracos - 0.4 ? 0.5 + 0.5 * Math.sin((t - c.t_bracos) * 5.2) : 0.3 + 0.2 * Math.sin(t * 2.4);
  const enc = prog(t, c.a_encurtou - 0.25, 0.35), anu = prog(t, c.a_anuncio - 0.4, 0.3), qt = prog(t, c.d_quieto - 0.85, 0.5);
  const ok = prog(t, c.v_ok - 0.2, 0.25), agua = prog(t, c.v_ok - 0.5, 0.9, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.0015} keys={[
        { t: 0, s: 1.08, y: 6 },
        { t: c.h_grita, s: 1.0, y: 0, e: ease.inOut },
        { t: c.t_bracos, s: 1.05, e: ease.inOut },
        { t: c.t_ar, s: 1.08, y: 10, e: ease.inOut },
        { t: c.p_pesquisador, s: 1.0, y: 0, e: ease.inOut },
        { t: c.p_brincando, s: 1.04, e: ease.inOut },
        { t: c.v_cliente, s: 1.0, e: ease.inOut },
        { t: c.v_ok, s: 1.05, e: ease.inOut },
        { t: c.a_conversas, s: 1.0, e: ease.inOut },
        { t: c.a_encurtou, s: 1.03, e: ease.inOut },
        { t: c.a_mudou, s: 1.0, e: ease.inOut },
        { t: c.d_quieto, s: 1.04, e: ease.inOut },
      ]}>
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>
          {/* 1 · a cabeça na linha da água */}
          {e1 > 0.01 ? (
            <g opacity={e1}>
              <Halo x={540} y={830} r={360} p={0.55} />
              <circle cx={230} cy={610} r={46} fill={NOIR.branco} opacity={0.8} />
              <NaAgua x={540} y={900} k={emp} s={1.0} />
              {/* o aceno que não acontece */}
              {t > c.t_acena - 0.35 ? <g opacity={prog(t, c.t_acena - 0.35, 0.2) * (1 - prog(t, c.t_bracos - 0.35, 0.25))}><path d={`M600 960 L690 800 L${720 + 30 * Math.sin(t * 7)} 660`} fill="none" stroke={NOIR.branco} strokeWidth={7} strokeDasharray="16 13" strokeLinecap="round" /><path d="M650 690 L790 830 M790 690 L650 830" stroke={NOIR.vermelho} strokeWidth={13} strokeLinecap="round" /></g> : null}
              <Agua t={t} y={900} h={290} />
              {/* o grito que não sai */}
              {t < c.t_acena - 0.4 ? <Bolha x={760} y={690} w={250} h={150} lado={-1} p={prog(t, c.h_afogando - 0.1, 0.3) * (1 - prog(t, c.t_acena - 0.6, 0.2))}><path d="M-60 0 H60" stroke={L} strokeWidth={10} strokeDasharray="2 28" strokeLinecap="round" />{t > c.h_grita - 0.15 ? <path d="M-84 -48 L84 48" stroke={NOIR.vermelho} strokeWidth={13} strokeLinecap="round" /> : null}</Bolha> : null}
              {/* empurra a água para baixo */}
              {t > c.t_bracos - 0.3 ? [-250, 250].map((dx) => <g key={dx} opacity={prog(t, c.t_bracos - 0.3, 0.3)} transform={`translate(${540 + dx} ${1010 + 22 * emp})`} stroke={A.hex} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M0 -40 V46 M-30 18 L0 50 L30 18" /></g>) : null}
              {t > c.t_boca - 0.3 ? <path d="M448 910 H632" stroke={A.hex} strokeWidth={9} strokeDasharray="4 18" strokeLinecap="round" opacity={prog(t, c.t_boca - 0.3, 0.3)} /> : null}
            </g>
          ) : null}
          {/* 2 · a filmagem */}
          {film > 0.01 ? (
            <g opacity={film}>
              <Holofote x={540} chao={CHAO} w={820} p={0.4} />
              <rect x={300} y={575} width={640} height={400} rx={14} fill={FUNDO} stroke={NOIR.branco} strokeWidth={6} />
              {Array.from({ length: 9 }, (_, i) => { const x = 330 + ((i * 70 + t * 60) % 590); return <g key={i} fill={L}><rect x={x} y={588} width={26} height={18} rx={4} /><rect x={x} y={944} width={26} height={18} rx={4} /></g>; })}
              <defs><clipPath id="filme"><rect x={306} y={616} width={628} height={318} /></clipPath></defs>
              <g clipPath="url(#filme)"><NaAgua x={620} y={800} k={0.5 + 0.5 * Math.sin(t * 5)} s={0.62} /><Agua t={t} y={800} h={160} x0={300} x1={940} amp={8} />{t > c.p_filmagens - 0.1 ? <circle cx={620} cy={775} r={118 + 5 * Math.sin(t * 5)} fill="none" stroke={A.hex} strokeWidth={7} strokeDasharray="18 13" opacity={prog(t, c.p_filmagens - 0.1, 0.3)} /> : null}</g>
              <Figura t={t} x={190} y={CHAO} s={1.12} pose="apontando" tom="luz" />
            </g>
          ) : null}
          {/* 3 · de longe */}
          {longe > 0.01 ? (
            <g opacity={longe}>
              <circle cx={820} cy={590} r={50} fill={NOIR.branco} opacity={0.8} />
              <NaAgua x={330} y={810} k={0.5 + 0.5 * Math.sin(t * 5)} s={0.3} />
              <Agua t={t} y={810} h={150} amp={7} />
              <path d={`M60 980 Q400 930 1020 990 V${CHAO + 30} H60 Z`} fill={FUNDO} stroke={L} strokeWidth={5} />
              <g stroke={NOIR.branco} strokeWidth={7} fill="none" strokeLinecap="round"><path d="M600 1130 V870 M430 930 Q600 780 770 930 Z" fill={FUNDO} /></g>
              <Figura t={t} x={745} y={CHAO - 10} s={0.92} pose="sentado" tom="luz" flip /><Figura t={t} x={905} y={CHAO - 10} s={0.92} pose="sentado" tom="luz" flip fase={0.4} />
              {t > c.p_brincando - 0.5 ? <circle cx={330} cy={795} r={78 + 6 * Math.sin(t * 5)} fill="none" stroke={NOIR.vermelho} strokeWidth={8} opacity={prog(t, c.p_brincando - 0.5, 0.3)} /> : null}
            </g>
          ) : null}
          {/* 4 · a conversa encolhe */}
          {vir > 0.01 ? (
            <g opacity={vir}>
              <Holofote x={800} chao={CHAO} w={420} p={0.45 * (1 - 0.6 * ok)} />
              <Bolha x={400} y={655} w={520} h={130} lado={1} p={prog(t, c.v_audio - 0.3, 0.25) * (1 - 0.65 * ok)}><g stroke={NOIR.branco} strokeWidth={10} strokeLinecap="round">{Array.from({ length: 17 }, (_, i) => { const a = 10 + 30 * Math.abs(Math.sin(i * 1.7 + t * 6)); return <path key={i} d={`M${-130 + i * 21} ${-a} V${a}`} />; })}</g><path d="M-214 -26 L-172 0 L-214 26 Z" fill={NOIR.branco} /></Bolha>
              <Bolha x={440} y={845} w={440} h={120} lado={1} p={prog(t, c.v_pergunta - 0.3, 0.25) * (1 - 0.65 * ok)}><text y={20} textAnchor="middle" fill={NOIR.branco} fontFamily="Manrope" fontWeight={800} fontSize={56}>Tem vaga?</text></Bolha>
              <Bolha x={570} y={1020} w={170} h={106} lado={1} p={ok} cor={NOIR.vermelho}><text y={18} textAnchor="middle" fill={NOIR.branco} fontFamily="Manrope" fontWeight={800} fontSize={58}>ok</text></Bolha>
              <Figura t={t} x={820} y={CHAO + 60 * agua} s={1.2} pose={ok > 0.5 ? "cabisbaixo" : "celular"} tom={ok > 0.5 ? "cinza" : "luz"} />
              {agua > 0.01 ? <Agua t={t} y={CHAO - 20 - 60 * agua} h={90} x0={660} x1={1000} amp={7} o={agua} /> : null}
            </g>
          ) : null}
          {/* 5 · a lista de conversas */}
          {lst > 0.01 ? (
            <g opacity={lst}>
              {[[420, 500, 460], [380, 460, 520], [470, 250, 70], [500, 430, 480]].map((w, i) => { const q = i === 2; const w2 = q ? [w[0], w[0] + (w[1] - w[0]) * enc, w[0] + (w[2] - w[0]) * enc] : w; return <Linha key={i} y={650 + i * 148} w={w2} p={prog(t, c.a_conversas - 0.7 + i * 0.1, 0.25)} on={q ? enc : 0} o={enc > 0.5 && !q ? 0.32 : 1} />; })}
              {anu > 0.01 ? <g opacity={anu} transform="translate(780 870)"><circle r={104} fill={FUNDO} stroke={NOIR.vermelho} strokeWidth={9} /><g transform="scale(3.6)"><IconeTraco nome="casa" cor={NOIR.branco} w={2.4} /></g><path d="M-74 -74 L74 74" stroke={NOIR.vermelho} strokeWidth={13} strokeLinecap="round" /></g> : null}
            </g>
          ) : null}
          {/* 6 · ligue */}
          {lig > 0.01 ? (
            <g opacity={lig}>
              <Halo x={540} y={800} r={280} p={0.6} cor={A.hex} /><Holofote x={540} chao={CHAO} w={900} p={0.4} />
              <Figura t={t} x={240} y={CHAO} s={1.2} pose="celular" tom="luz" /><Figura t={t} x={840} y={CHAO} s={1.2} pose="celular" tom={t > c.a_mudou - 0.1 ? "luz" : "cinza"} flip />
              {[0, 1, 2].map((i) => { const k = ((t * 0.9 + i / 3) % 1); return <circle key={i} cx={540} cy={960} r={70 + 90 * k} fill="none" stroke={A.hex} strokeWidth={6} opacity={(1 - k) * 0.7} />; })}
              <circle cx={540} cy={960} r={74} fill={A.hex} /><g transform="translate(540 960) scale(3)"><IconeTraco nome="telefone" cor="#01290B" w={2.8} /></g>
            </g>
          ) : null}
          {/* 7 · quem reclama × quem ficou quieto */}
          {des > 0.01 ? (
            <g opacity={des}>
              <Halo x={780} y={1000} r={280} p={0.75 * qt} cor={A.hex} /><Holofote x={qt > 0.5 ? 780 : 300} chao={CHAO} w={420} p={0.5} cor={qt > 0.5 ? A.hex : "#FFFFFF"} />
              <g opacity={1 - 0.62 * qt}><Figura t={t} x={300} y={CHAO} s={1.25} pose={t < c.d_quieto - 0.9 ? "bracosAbertos" : "pe"} tom="luz" /><Bolha x={330} y={720} w={330} h={150} lado={-1} p={prog(t, c.d_reclama - 0.2, 0.25)}><g fill={NOIR.branco}>{[-80, 0, 80].map((x, i) => <rect key={x} x={x - 9} y={-48 + 4 * Math.sin(t * 9 + i)} width={18} height={58} rx={9} />)}{[-80, 0, 80].map((x) => <circle key={x} cx={x} cy={36} r={12} />)}</g></Bolha></g>
              <Figura t={t} x={780} y={CHAO} s={1.25} pose="cabisbaixo" tom={qt > 0.5 ? "verde" : "cinza"} />
            </g>
          ) : null}
        </svg>
        <Pilula t={t} at={c.t_boca - 0.2} ate={c.p_pesquisador - 1.6} x={540} y={1130} texto="A BOCA FORA DA ÁGUA" tom="verde" size={40} />
        <Pilula t={t} at={c.p_pesquisador - 0.3} ate={c.p_longe - 0.8} x={620} y={1040} texto="FRANK PIA, 1971" tom="branco" size={38} />
        <Pilula t={t} at={c.p_brincando - 0.35} ate={c.v_cliente - 0.6} x={330} y={690} texto="“ESTÁ BRINCANDO”" tom="vermelho" size={36} />
        <Pilula t={t} at={c.a_encurtou - 0.1} ate={c.a_anuncio - 0.6} x={700} y={1016} texto="RESPOSTAS CURTAS" tom="verde" size={34} cheia />
        <Pilula t={t} at={c.a_mudou - 0.75} ate={c.d_reclama - 0.75} x={540} y={690} texto="“ALGUMA COISA MUDOU?”" tom="verde" size={42} cheia />
        <Pilula t={t} at={c.d_quieto - 0.2} ate={c.cta_quer - 0.3} x={780} y={760} texto="QUIETO" tom="verde" size={42} />
      </CamNoir>
      <TituloNoir t={t} at={0.02} ate={c.t_acena - 0.6} linhas={[{ texto: "QUEM SE AFOGA", size: 80 }, { texto: "NÃO GRITA", cor: "vermelho", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_acena - 0.35} ate={c.t_bracos - 0.45} linhas={[{ texto: "NEM ACENA", cor: "vermelho", size: 100 }]} top={300} respiro={20} />
      <TituloNoir t={t} at={c.t_bracos - 0.3} ate={c.t_ar - 0.75} linhas={[{ texto: "OS BRAÇOS", size: 80 }, { texto: "EMPURRAM A ÁGUA", cor: "verde", size: 74 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.t_ar - 0.5} ate={c.p_pesquisador - 1.45} linhas={[{ texto: "NÃO SOBRA AR", cor: "vermelho", size: 92 }]} top={300} respiro={20} />
      <TituloNoir t={t} at={c.p_pesquisador - 1.1} ate={c.p_longe - 0.7} linhas={[{ texto: "ESTÁ NAS", size: 80 }, { texto: "FILMAGENS", cor: "verde", size: 100 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.p_longe - 0.3} ate={c.v_cliente - 0.5} linhas={[{ texto: "DE LONGE,", size: 80 }, { texto: "NINGUÉM NOTA", cor: "vermelho", size: 84 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.v_cliente - 0.1} ate={c.a_conversas - 1.05} linhas={[{ texto: "O CLIENTE TAMBÉM", size: 70 }, { texto: "NÃO AVISA", cor: "vermelho", size: 98 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_conversas - 0.6} ate={c.a_anuncio - 0.95} linhas={[{ texto: "PROCURE", size: 80 }, { texto: "QUEM ENCURTOU", cor: "verde", size: 82 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.a_anuncio - 0.4} ate={c.a_ligue - 0.5} linhas={[{ texto: "OUTRO ANÚNCIO, NÃO", cor: "vermelho", size: 68 }]} top={300} respiro={20} />
      <TituloNoir t={t} at={c.a_ligue - 0.25} ate={c.d_reclama - 0.6} linhas={[{ texto: "LIGUE", cor: "verde", size: 110 }]} top={300} respiro={20} />
      <TituloNoir t={t} at={c.d_reclama - 0.2} ate={c.d_quieto - 1.15} linhas={[{ texto: "QUEM RECLAMA", size: 80 }, { texto: "AINDA ESTÁ AQUI", size: 70 }]} top={270} respiro={20} />
      <TituloNoir t={t} at={c.d_quieto - 0.95} ate={c.cta_quer - 0.2} linhas={[{ texto: "CUIDE DE QUEM", size: 78 }, { texto: "FICOU QUIETO", cor: "verde", size: 88 }]} top={270} respiro={20} />
    </div>
  );
};
