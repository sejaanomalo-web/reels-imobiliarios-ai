import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0115-15 — "Três segundos para a sua placa" (grade 15/01/2027 · 15h · FORA DA BOLHA · Planta técnica v2).
 * Folha 1: placa de estrada quase vazia. Folha 2: o carro e a cota de 11 m por segundo. Folha 3: a placa de vende-se lotada e 3 s.
 * Folha 4: calçada × rua (mergulho no para-brisa). Folha 5: o teste, a placa limpa, o registro, o giro. Folha 6: dá para ler.
 * Fonte: Wikipedia, Highway Gothic. 40 km/h ÷ 3,6 = 11,1 m/s (conta própria). Placa, telefone e registro ilustrativos.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 34, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.03em" opacity={fade(p)}>{texto}</text>
);
/** Traço que se desenha com `p`. */
const Tr: React.FC<{ d: string; p: number; cor?: string; w?: number; fill?: string }> = ({ d, p, cor = LINHA, w = TRACO + 2, fill = "none" }) => p < 0.01 ? null : <path d={d} pathLength={1} strokeDasharray={p > 0.99 ? undefined : `${p} 1.01`} stroke={cor} strokeWidth={w} fill={p > 0.6 ? fill : "none"} strokeLinecap="round" strokeLinejoin="round" />;
const Ok: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => p < 0.01 ? null : <g transform={`translate(${x} ${y}) scale(${p})`}><circle r={30} fill={A.hex} /><path d="M-13 1 l9 10 l18 -22" fill="none" stroke="#01290B" strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" /></g>;

const Tt: React.FC<{ x: number; y: number; s: number; cor?: string; o?: number; children: React.ReactNode }> = ({ x, y, s, cor = C.text, o = 1, children }) => o < 0.01 ? null : <text x={x} y={y} textAnchor="middle" fill={cor} fontFamily={F.sans} fontWeight={800} fontSize={s} opacity={o}>{children}</text>;
const ESC = "rgba(7,8,10,0.92)";
/** Carro em vista superior, frente para +x, centrado. */
const Carro: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <g transform={`translate(${x} ${y}) scale(${s})`} fill={ESC} stroke={cor} strokeWidth={8 / s} strokeLinejoin="round"><rect x={-120} y={-56} width={240} height={112} rx={36} /><path d="M34 -42 Q60 0 34 42 L6 34 V-34 Z M-62 -40 Q-80 0 -62 40 L-40 32 V-32 Z" /></g>;
/** Placa sobre dois postes. Origem no centro da chapa. */
export const Placa: React.FC<{ w: number; h: number; cor: string; cheia?: boolean; poste?: number; children?: React.ReactNode }> = ({ w, h, cor, cheia = false, poste = 170, children }) => <g>{poste > 0 ? <path d={`M${-w * 0.3} ${h / 2} v${poste} M${w * 0.3} ${h / 2} v${poste}`} stroke={C.muted} strokeWidth={10} /> : null}<rect x={-w / 2} y={-h / 2} width={w} height={h} rx={20} fill={cheia ? aa(0.2) : ESC} stroke={cor} strokeWidth={10} />{children}</g>;
const Casinha: React.FC<{ x: number; y: number; s?: number; cor?: string }> = ({ x, y, s = 1, cor = C.text }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M-50 0 L0 -46 L50 0 M-36 -8 V44 H36 V-8 M-10 44 V16 H12 V44" fill="none" stroke={cor} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" />;
const CARD = { x: 560, y: 400, w: 300, h: 200 }, TELA = { x: 60, y: 60, w: 960, h: 760 };

/* ------------------------------------------------ 1 · tão pouca palavra ------------------------------------------------ */
export const Estrada: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const fim = c.t_movimento - 1.1;
  if (t > fim + 0.4) return null;
  const q = prog(t, c.h_pouca - 0.3, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: 1 - prog(t, fim, 0.35) }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.02 }, { t: c.h_pouca, s: 1.05, y: -6, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform="translate(540 330)"><Placa w={760} h={300} cor={A.hex} cheia poste={250}><Tt x={-85} y={40} s={112}>CENTRO</Tt><path d="M250 74 V-60 M196 -8 L250 -66 L304 -8" fill="none" stroke={C.text} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" /></Placa></g>
          <Rot x={540} y={810} texto="UMA PALAVRA. UMA SETA." p={q} cor={A.hex} size={50} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, fim, 0.2))} size={58}>POR QUE TÃO <G>POUCO</G>?</TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 2 · onze metros ------------------------------------------------ */
export const Movimento: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.t_movimento - 0.85, fim = c.p_slogan - 1.7;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const v = prog(t, c.t_onze - 0.6, 1.0, ease.linear), l = prog(t, c.t_longe - 0.6, 0.5);
  const x = 210 + 60 * prog(t, ini, c.t_onze - 0.6 - ini, ease.linear) + 420 * v;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.t_onze, s: 1.04, e: ease.inOut }, { t: c.t_longe, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <path d="M70 330 H1010 M70 570 H1010" stroke={C.text} strokeWidth={8} /><path d="M70 450 H1010" stroke={C.muted} strokeWidth={7} strokeDasharray="46 34" strokeDashoffset={-t * 40} />
          <Carro x={x} y={510} s={0.8} cor={A.hex} />
          <g opacity={prog(t, c.t_quarenta - 0.3, 0.25)}><rect x={90} y={150} width={330} height={120} rx={18} fill={ESC} stroke={C.text} strokeWidth={8} /><Tt x={255} y={232} s={68}>40 KM/H</Tt></g>
          <Tr d="M270 640 V690 M690 640 V690 M270 665 H690" p={prog(t, c.t_onze - 0.4, 0.6)} w={8} cor={A.hex} /><Rot x={480} y={768} texto="11 METROS EM 1 SEGUNDO" p={prog(t, c.t_onze - 0.1, 0.3)} cor={A.hex} size={54} />
          <g opacity={l}><g transform="translate(900 210)"><Placa w={150} h={110} cor={A.hex} cheia poste={60}><path d="M0 32 V-26 M-24 -4 L0 -30 L24 -4" fill="none" stroke={C.text} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" /></Placa></g></g><Tr d={`M${x + 60} 480 L850 270`} p={l} w={8} cor={A.hex} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>QUEM LÊ ESTÁ <G>ANDANDO</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 3 · a placa lotada ------------------------------------------------ */
export const Lotada: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.p_slogan - 1.4, fim = c.p_nada + 0.45;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const tres = c.p_nada - 2.15, n = Math.max(0, Math.min(3, 3 - Math.floor((t - tres) / 0.55))), x = prog(t, c.p_nada - 0.5, 0.25);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.p_casinha, s: 1.04, e: ease.inOut }, { t: c.p_nada, s: 1.02, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform="translate(540 370)"><Placa w={840} h={510} cor={x > 0.5 ? C.warn : C.text} poste={60}>
            <Tt x={0} y={-160} s={78}>VENDE-SE</Tt>
            <Tt x={0} y={-92} s={44} o={prog(t, c.p_slogan - 0.2, 0.2)}>O lar dos seus sonhos</Tt>
            {[0, 1, 2].map((i) => <Tt key={i} x={-160} y={-20 + i * 62} s={46} o={prog(t, c.p_telefones - 0.1 + i * 0.12, 0.15)}>(00) 0000-0000</Tt>)}
            <Tt x={-160} y={210} s={44} o={prog(t, c.p_rede - 0.1, 0.2)}>@perfil.imoveis</Tt>
            <g opacity={prog(t, c.p_casinha - 0.25, 0.2)}><Casinha x={250} y={60} s={2.3} /></g></Placa></g>
          {t > tres ? <g><rect x={400} y={700} width={280} height={120} rx={18} fill={ESC} stroke={n === 0 ? C.warn : A.hex} strokeWidth={9} opacity={1 - x} /><Tt x={540} y={786} s={78} o={1 - x}>{n} S</Tt></g> : null}
          <Rot x={540} y={786} texto="NINGUÉM GUARDA NADA" p={x} cor={C.warn} size={56} />
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>A PLACA <G>LOTADA</G></TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 4 · parado × dirigindo ------------------------------------------------ */
export const Rua: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = Math.max(c.v_parado - 1.35, c.p_nada + 0.65);
  const mg = prog(t, c.a_teste - 0.95, 0.7, ease.linear);
  if (t < ini - 0.05 || mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA); const d = prog(t, c.v_dirigindo - 0.35, 0.3), pr = prog(t, c.v_parado - 0.3, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: prog(t, ini, 0.25) }}>
      <Camera drift={5} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.v_dirigindo, s: 1.03, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform={m.transform} opacity={m.opacity}>
          <path d="M600 420 H820 L850 580 H570 Z" fill={ESC} stroke={d > 0.5 ? A.hex : C.muted} strokeWidth={9} strokeLinejoin="round" /><circle cx={650} cy={530} r={34} fill="none" stroke={d > 0.5 ? A.hex : C.muted} strokeWidth={9} /><path d="M700 580 V480 q0 -34 34 -34 t34 34 V580" fill="none" stroke={d > 0.5 ? A.hex : C.muted} strokeWidth={8} />
          <g opacity={m.outros}><path d="M480 130 V640" stroke={C.muted} strokeWidth={9} strokeDasharray="30 22" /><path d="M560 590 H860 V650 H560 Z" fill={ESC} stroke={d > 0.5 ? A.hex : C.muted} strokeWidth={9} strokeLinejoin="round" />
            <g opacity={pr} stroke={C.warn} strokeWidth={9} fill="none" strokeDasharray="20 16" strokeLinecap="round"><circle cx={280} cy={330} r={52} /><path d="M190 610 V500 q0 -90 90 -90 t90 90 V610" /></g>
            <Rot x={280} y={230} texto="CALÇADA" p={prog(t, ini + 0.2, 0.3)} cor={C.text} size={46} /><Rot x={710} y={230} texto="RUA" p={prog(t, ini + 0.2, 0.3)} cor={C.text} size={46} />
            <Rot x={280} y={730} texto="NINGUÉM" p={pr} cor={C.warn} size={50} /><Rot x={710} y={730} texto="QUEM LÊ" p={d} cor={A.hex} size={50} /></g></g></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_teste - 0.95, 0.2))} size={58}>PARA QUEM <G>É A PLACA</G>?</TituloFolha>
    </div>
  );
};

/* ------------------------------------------------ 5 · o teste ------------------------------------------------ */
export const Teste: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_teste - 0.45, fim = c.d_numero - 1.6;
  if (t < ini - 0.05 || t > fim + 0.4) return null;
  const limpa = prog(t, c.a_grande - 0.2, 0.35), vi = prog(t, c.a_vire - 0.75, 0.35), gira = prog(t, c.a_vire - 0.2, 0.7, ease.inOut), chega = prog(t, ini, c.a_ler - ini, ease.linear);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - prog(t, fim, 0.35)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_ler, s: 1.05, e: ease.inOut }, { t: c.a_registro, s: 1.02, e: ease.inOut }, { t: c.a_vire, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          {vi < 0.99 ? <g opacity={1 - vi}>
            {limpa < 0.99 ? <g opacity={1 - limpa}><path d="M100 720 L190 150 H890 L980 720 Z" fill="none" stroke={C.text} strokeWidth={11} strokeLinejoin="round" /><path d="M400 720 L510 330 M680 720 L570 330" stroke={C.muted} strokeWidth={7} strokeDasharray="34 26" strokeDashoffset={t * 160} /><g transform={`translate(${650 + 60 * chega} ${360 - 20 * chega}) scale(${0.32 + 0.3 * chega})`}><Placa w={520} h={320} cor={C.warn} poste={160}>{[-100, -46, 8, 62, 114].map((y, i) => <path key={y} d={`M-200 ${y} q26 -22 50 0 t50 0 t50 0 t50 0 t50 0 ${i % 2 ? "" : "t50 0 t50 0"}`} fill="none" stroke={C.muted} strokeWidth={i ? 10 : 20} />)}</Placa></g><circle cx={320} cy={740} r={90} fill={ESC} stroke={C.text} strokeWidth={11} /></g> : null}
            {limpa > 0.01 ? <g opacity={limpa} transform="translate(540 370)"><Placa w={860} h={480} cor={A.hex} cheia poste={130}><Tt x={0} y={-66} s={150}>VENDE-SE</Tt><Tt x={0} y={74} s={98}>90000-0000</Tt><Tt x={0} y={176} s={48} o={prog(t, c.a_registro - 0.25, 0.25)}>CRECI 00000</Tt></Placa></g> : null}
          </g> : null}
          {vi > 0.01 ? <g opacity={vi}><path d="M70 420 H1010 M70 640 H1010" stroke={C.text} strokeWidth={8} /><path d="M70 530 H1010" stroke={C.muted} strokeWidth={7} strokeDasharray="46 34" /><Carro x={250} y={588} s={0.72} cor={A.hex} /><g transform={`translate(800 270) rotate(${-90 * gira})`}><rect x={-120} y={-14} width={240} height={28} rx={10} fill={gira > 0.8 ? A.hex : ESC} stroke={gira > 0.8 ? A.hex : C.warn} strokeWidth={9} /></g><Tr d="M340 556 L772 300" p={prog(t, c.a_vire + 0.45, 0.4)} w={9} cor={A.hex} /><Rot x={540} y={760} texto="VIRADA PARA QUEM VEM" p={prog(t, c.a_vire + 0.3, 0.3)} cor={A.hex} size={52} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3) * (1 - prog(t, c.a_grande - 0.4, 0.2))} size={58}>PASSE <G>DE CARRO</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_grande - 0.15, 0.3) * (1 - prog(t, c.a_vire - 0.95, 0.2))} size={58}>SÓ <G>DUAS COISAS</G> GRANDES</TituloFolha>
      <TituloFolha p={prog(t, c.a_vire - 0.7, 0.3) * (1 - prog(t, fim, 0.2))} size={58}>GIRE <G>A PLACA</G></TituloFolha>
      <SeloPlanta texto="PLACA ILUSTRATIVA" p={prog(t, c.a_grande + 0.2, 0.4) * (1 - prog(t, c.a_vire - 0.95, 0.2))} />
    </div>
  );
};

/* ------------------------------------------------ 6 · dá para ler ------------------------------------------------ */
export const Ler: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.d_numero - 1.35;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const f = prog(t, c.d_numero - 0.3, 0.3), l = prog(t, c.d_ligar - 0.3, 0.3);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.3), 1 - prog(t, c.cta_quer - 0.2, 0.4)) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.d_ligar, s: 1.05, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}><g transform="translate(540 330)"><Placa w={860} h={400} cor={A.hex} cheia poste={110}><Tt x={0} y={-34} s={150}>VENDE-SE</Tt><Tt x={0} y={116} s={l > 0.5 ? 116 : 98} cor={f > 0.5 ? A.hex : C.text}>90000-0000</Tt></Placa></g>
          <Rot x={540} y={790} texto="DEU PARA LER? DÁ PARA LIGAR" p={l} cor={A.hex} size={48} /><Ok x={540} y={690} p={1.4 * l} /></Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.3)} size={58}>VOCÊ LEU <G>O SEU NÚMERO</G>?</TituloFolha>
    </div>
  );
};
