import React from "react";
import { C, F } from "../../../theme";
import { Camera } from "../../../components/Camera";
import type { SceneProps } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { Contorno, LINHA, Prancha, SeloPlanta, TRACO, TituloFolha, clamp01, ease, mergulho, prog } from "../../../estilos/planta";

/**
 * ATIVO-D0104-12 — "Só três clientes" (grade 04/01/2027 · 12h · E SE…? · Planta técnica v2).
 * Folha 1: a sala do mês com três cadeiras e trinta nomes na fila → os critérios errados → quem chama mais × quem está perto da porta (alvo do
 * mergulho). Folha 2: corredor com três portas (MOTIVO, PRAZO, PAGAMENTO), três chegam ao melhor horário, os outros ficam em RETORNO MARCADO.
 * Premissa hipotética; quantidades ilustrativas.
 */
const M = "JetBrains Mono";
const TOP = 380;
const fade = (p: number) => clamp01(p * 1.5);
const TELA = { x: 90, y: 60, w: 900, h: 744 };
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const Rot: React.FC<{ x: number; y: number; texto: string; p: number; cor?: string; size?: number; anchor?: "middle" | "end" | "start" }> = ({ x, y, texto, p, cor = C.muted, size = 24, anchor = "middle" }) => (
  <text x={x} y={y} textAnchor={anchor} fill={cor} fontFamily={M} fontWeight={700} fontSize={size} letterSpacing="0.06em" opacity={fade(p)}>{texto}</text>
);

/** Pessoa em símbolo de planta: cabeça e ombros. */
export const Gente: React.FC<{ x: number; y: number; s?: number; cor?: string; cheio?: boolean; o?: number }> = ({ x, y, s = 1, cor = C.text, cheio = false, o = 1 }) => o < 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><path d="M-25 28 C-25 -3 25 -3 25 28 Z" fill={cheio ? cor : "#07080A"} stroke={cor} strokeWidth={5} strokeLinejoin="round" /><circle cy={-16} r={13} fill={cheio ? cor : "#07080A"} stroke={cor} strokeWidth={5} /></g>
);
/** Cadeira em planta. */
export const Cadeira: React.FC<{ x: number; y: number; s?: number; p?: number; on?: number }> = ({ x, y, s = 1, p = 1, on = 0 }) => p < 0.01 ? null : (
  <g transform={`translate(${x} ${y}) scale(${s * (0.7 + 0.3 * p)})`} opacity={fade(p)} stroke={on > 0.5 ? A.hex : C.text} strokeWidth={7} strokeLinejoin="round"><rect x={-42} y={-38} width={84} height={78} rx={12} fill={on > 0.5 ? aa(0.2) : "rgba(7,8,10,0.9)"} /><path d="M-48 -46 H48" strokeWidth={15} strokeLinecap="round" /></g>
);
/* fila 5×6 */
const FILA = Array.from({ length: 30 }, (_, i) => ({ x: 158 + (i % 5) * 78, y: 178 + Math.floor(i / 5) * 98 }));
const FALA = 7, ULT = 25, SIMP = 16, PERTO = 24;
const PORTA = { x: 560, y1: 580, y2: 700 };

/* ------------------------------------------------ 1 · a sala do mês ------------------------------------------------ */
const CARD = { x: 560, y: 566, w: 180, h: 149 };
export const Sala: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const mg = prog(t, c.a_portas - 1.35, 0.85, ease.linear);
  if (mg >= 1) return null;
  const m = mergulho(mg, CARD, TELA);
  const urg = (i: number) => prog(t, c.t_urgentes - 0.35 + (i % 7) * 0.05, 0.15) * (1 - prog(t, c.p_mensagem - 0.8, 0.3));
  const foco = prog(t, c.p_mensagem - 0.5, 0.35);
  const qual = t > c.p_simpatico - 0.2 ? SIMP : t > c.p_ultimo - 0.2 ? ULT : FALA;
  const vir = prog(t, c.v_chama - 0.6, 0.3), perto = prog(t, c.v_perto - 0.3, 0.35);
  const anda = prog(t, c.v_perto - 0.1, 0.8, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans }}>
      <Camera drift={6} t={t} keys={[{ t: 0, s: 1.08, x: -20, y: 6 }, { t: c.h_quais, s: 1.03, x: 0, y: 0, e: ease.inOut }, { t: c.t_trinta, s: 1.0, e: ease.inOut }, { t: c.t_urgentes, s: 1.05, e: ease.inOut }, { t: c.p_mensagem, s: 1.0, e: ease.inOut }, { t: c.p_simpatico, s: 1.04, e: ease.inOut }, { t: c.v_perto, s: 1.0, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <g transform={m.transform} opacity={m.opacity}>
            <g opacity={m.outros}>
              <Contorno {...TELA} p={prog(t, -0.5, 0.8, ease.out)} />
              {/* parede da sala, com porta */}
              <path d={`M${PORTA.x} 60 V${PORTA.y1} M${PORTA.x} ${PORTA.y2} V804`} stroke={LINHA} strokeWidth={TRACO + 5} fill="none" pathLength={1} strokeDasharray={`${prog(t, -0.4, 0.7)} 1.01`} />
              <path d={`M${PORTA.x} ${PORTA.y1} h112 a112 112 0 0 1 -112 112`} stroke={perto > 0.4 ? A.hex : LINHA} strokeWidth={5} strokeDasharray="13 9" fill="none" opacity={fade(prog(t, 0, 0.5))} />
              <Rot x={775} y={150} texto="SEU MÊS" p={prog(t, -0.2, 0.3)} cor={C.text} size={46} />
              {[0, 1, 2].map((i) => <Cadeira key={i} x={665 + i * 112} y={300} s={1.04} p={prog(t, -0.3 + i * 0.12, 0.25)} on={prog(t, c.h_tres - 0.15 + i * 0.12, 0.15) * (1 - prog(t, c.t_lista - 0.8, 0.3))} />)}
              <Rot x={775} y={430} texto="SÓ 3 LUGARES" p={prog(t, c.h_tres, 0.3)} cor={A.hex} size={38} />
              {/* a fila */}
              {FILA.map((q, i) => {
                const p = i < 5 ? prog(t, -0.3 + i * 0.07, 0.2) : i < 10 ? prog(t, 0.5 + i * 0.06, 0.2) : prog(t, c.t_lista - 0.3 + (i - 10) * 0.05, 0.18); if (p < 0.01) return null;
                const eu = foco > 0.4 && vir < 0.5 && i === qual, fala = vir > 0.4 && i === FALA, pt = i === PERTO && perto > 0.3; const u = urg(i);
                const apaga = (foco > 0.4 && vir < 0.5 && !eu) || (vir > 0.4 && !fala && !pt) ? 0.3 : 1;
                const x = i === PERTO ? q.x + 62 * anda : q.x, y = i === PERTO ? q.y + 68 * anda : q.y;
                return <g key={i}><Gente x={x} y={y} s={(0.6 + 0.4 * p) * (eu || fala || pt ? 1.3 : 1)} cor={u > 0.5 || fala ? C.warn : pt ? A.hex : C.text} cheio={pt} o={fade(p) * apaga} />{u > 0.5 ? <text x={x + 29} y={y - 15} fill={C.warn} fontFamily={F.sans} fontWeight={800} fontSize={44}>!</text> : null}</g>;
              })}
              {/* quem chama mais: ondas */}
              {vir > 0.4 && perto < 0.99 ? [0, 1, 2].map((i) => { const k = ((t - c.v_chama) * 1.1 + 3 + i / 3) % 1; return <circle key={i} cx={FILA[FALA].x} cy={FILA[FALA].y} r={42 + 90 * k} fill="none" stroke={C.warn} strokeWidth={6} opacity={(1 - k) * (1 - 0.7 * perto)} />; }) : null}
              {foco > 0.01 && vir < 0.5 ? <circle cx={FILA[qual].x} cy={FILA[qual].y} r={52} fill="none" stroke={C.text} strokeWidth={5} strokeDasharray="14 10" opacity={foco} /> : null}
              {perto > 0.01 ? <g opacity={fade(perto)}><path d="M575 638 H735" stroke={A.hex} strokeWidth={7} strokeDasharray="16 11" fill="none" /><path d="M716 618 l22 20 l-22 20" stroke={A.hex} strokeWidth={7} fill="none" /></g> : null}
              {([["QUEM MAIS ESCREVE?", c.p_mensagem, c.p_ultimo - 0.25], ["O ÚLTIMO A CHEGAR?", c.p_ultimo, c.p_simpatico - 0.25], ["O MAIS SIMPÁTICO?", c.p_simpatico, c.v_chama - 0.6]] as [string, number, number][]).map(([k, a0, a1]) => <Rot key={k} x={775} y={515} texto={k} p={prog(t, a0 - 0.2, 0.25) * (1 - prog(t, a1, 0.2))} cor={C.text} size={31} />)}
              <Rot x={775} y={515} texto="CHAMA MAIS" p={prog(t, c.v_chama - 0.15, 0.25) * (1 - perto)} cor={C.warn} size={42} />
              <Rot x={775} y={515} texto="MAIS PERTO" p={perto} cor={A.hex} size={42} />
            </g>
          </g>
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, -0.4, 0.4) * (1 - prog(t, c.t_lista - 1.2, 0.2))} size={58}>SÓ <G>3 CLIENTES</G> NO MÊS</TituloFolha>
      <TituloFolha p={prog(t, c.t_lista - 0.9, 0.35) * (1 - prog(t, c.t_urgentes - 0.6, 0.2))} size={58}>A LISTA: <R>30 NOMES</R></TituloFolha>
      <TituloFolha p={prog(t, c.t_urgentes - 0.35, 0.35) * (1 - prog(t, c.p_mensagem - 1.0, 0.2))} size={58}>TODOS <R>URGENTES</R></TituloFolha>
      <TituloFolha p={prog(t, c.p_mensagem - 0.75, 0.35) * (1 - prog(t, c.v_chama - 0.75, 0.2))} size={58}>QUEM VEM <R>PRIMEIRO?</R></TituloFolha>
      <TituloFolha p={prog(t, c.v_chama - 0.5, 0.35) * (1 - prog(t, c.a_portas - 1.1, 0.2))} size={58}>BARULHO <R>NÃO É</R> PRESSA</TituloFolha>
      <SeloPlanta texto="SITUAÇÃO HIPOTÉTICA" p={prog(t, 0.4, 0.4) * (1 - prog(t, c.a_portas - 1.35, 0.3))} />
    </div>
  );
};

/* ------------------------------------------------ 2 · as três portas ------------------------------------------------ */
const PX = [310, 510, 710];
const TOPO = 210, BASE = 470;
/** para em qual porta (0,1,2) ou 3 = passa em todas; `l` = fileira */
const NOMES: { para: number; l: number; col: number }[] = [{ para: 3, l: 0, col: 2 }, { para: 0, l: 1, col: 0 }, { para: 1, l: 2, col: 0 }, { para: 3, l: 2, col: 2 }, { para: 2, l: 1, col: 1 }, { para: 0, l: 0, col: 0 }, { para: 3, l: 1, col: 2 }, { para: 1, l: 0, col: 1 }, { para: 2, l: 2, col: 1 }, { para: 0, l: 2, col: 3 }];
export const Portas: React.FC<SceneProps> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.a_portas - 0.75;
  if (t < ini - 0.05 || t > c.cta_quer + 0.4) return null;
  const sai = prog(t, c.cta_quer - 0.2, 0.5);
  const base = prog(t, ini - 0.2, 0.45, ease.out);
  const at = [c.a_motivo, c.a_prazo, c.a_pagar];
  const abre = at.map((a0) => prog(t, a0 - 0.2, 0.35));
  const passo = at.map((a0, i) => prog(t, a0 + 0.1 + i * 0.05, 0.9, ease.inOut));
  const hor = prog(t, c.a_horario - 0.35, 0.35), desce = prog(t, c.a_outros - 0.35, 0.8, ease.inOut), ret = prog(t, c.a_retorno - 0.25, 0.35);
  const certa = prog(t, c.d_certa - 0.45, 0.35);
  let ok = -1;
  return (
    <div style={{ position: "absolute", inset: 0, fontFamily: F.sans, opacity: Math.min(prog(t, ini, 0.25), 1 - sai) }}>
      <Camera drift={6} t={t} keys={[{ t: ini, s: 1.0 }, { t: c.a_motivo, s: 1.05, x: 20, e: ease.inOut }, { t: c.a_pagar, s: 1.04, x: -14, e: ease.inOut }, { t: c.a_outros, s: 1.0, x: 0, e: ease.inOut }, { t: c.d_certa, s: 1.04, x: -12, y: 8, e: ease.inOut }]}>
        <Prancha top={TOP} h={900}>
          <Contorno {...TELA} p={base} />
          <path d={`M90 ${BASE} H990`} stroke={LINHA} strokeWidth={TRACO + 4} fill="none" pathLength={1} strokeDasharray={`${base} 1.01`} />
          {hor > 0.01 ? <rect x={PX[2] + 5} y={65} width={270} height={BASE - 70} fill={aa(0.14 * hor)} stroke={A.hex} strokeWidth={6} opacity={hor} /> : null}
          {ret > 0.01 ? <rect x={95} y={BASE + 5} width={890} height={328} fill="rgba(244,244,242,0.05)" opacity={ret} /> : null}
          {PX.map((x, i) => (
            <g key={x} opacity={fade(prog(t, c.a_portas - 0.35 + i * 0.14, 0.25))}>
              <path d={`M${x} 60 V${TOPO - 22} M${x} ${BASE - 40} V${BASE}`} stroke={LINHA} strokeWidth={TRACO + 5} />
              <g transform={`translate(${x} ${TOPO - 22}) rotate(${-78 * abre[i]})`}><path d={`M0 0 V${BASE - 18 - TOPO}`} stroke={abre[i] > 0.4 ? A.hex : C.text} strokeWidth={13} strokeLinecap="round" /></g>
            </g>
          ))}
          <Rot x={PX[0] - 105} y={140} texto="MOTIVO?" p={abre[0]} cor={A.hex} size={36} />
          <Rot x={PX[1] - 100} y={140} texto="PRAZO?" p={abre[1]} cor={A.hex} size={36} />
          <Rot x={PX[2] - 100} y={140} texto="PAGAR?" p={abre[2]} cor={A.hex} size={36} />
          <Rot x={853} y={125} texto="MELHOR" p={hor} cor={A.hex} size={42} /><Rot x={853} y={173} texto="HORÁRIO" p={hor} cor={A.hex} size={42} />
          {([["POR QUE ELE QUER MUDAR?", 0], ["ATÉ QUANDO?", 1], ["COMO VAI PAGAR?", 2]] as [string, number][]).map(([k, i]) => <Rot key={k} x={540} y={BASE + 185} texto={k} p={abre[i] * (1 - prog(t, (i < 2 ? at[i + 1] : c.a_horario) - 0.45, 0.2))} cor={C.text} size={46} />)}
          <Rot x={540} y={BASE + 74} texto="CONTINUAM NA LISTA" p={desce * (1 - prog(t, c.a_retorno - 0.45, 0.2))} cor={C.text} size={42} />
          <Rot x={540} y={BASE + 74} texto="RETORNO MARCADO" p={ret} cor={C.text} size={46} />
          {NOMES.map((n, i) => {
            const pn = prog(t, ini + 0.15 + i * 0.05, 0.2); const y0 = 250 + n.l * 74;
            const cx = [122 + n.col * 52, PX[0] + 40 + n.col * 58, PX[1] + 40 + n.col * 58];
            let x = cx[0]; for (let d = 0; d < 3; d++) if (n.para > d) { const alvo = d === 2 ? 0 : cx[d + 1]; if (d < 2) x += (alvo - x) * passo[d]; }
            let y = y0; const passa = n.para === 3; if (passa) { ok++; x += (775 + ok * 78 - x) * passo[2]; y += (320 - y) * passo[2]; }
            const fora = NOMES.slice(0, i).filter((q) => q.para < 3).length;
            if (!passa) { x += (180 + fora * 118 - x) * desce; y += (BASE + 200 - y) * desce; }
            const parou = !passa && t > at[n.para] + 0.5 && desce < 0.3; const verde = passa && passo[2] > 0.7; const um = passa && ok === 0 && certa > 0.4;
            return <g key={i}>{um ? <circle cx={x} cy={y} r={50 + 7 * Math.sin(t * 6)} fill={aa(0.2)} stroke={A.hex} strokeWidth={6} /> : null}<Gente x={x} y={y} s={0.6 + 0.45 * pn + (verde ? 0.12 : 0)} cor={verde ? A.hex : C.text} cheio={verde} o={fade(pn) * (parou ? 0.45 : 1)} />
              {ret > 0.01 && !passa ? <g transform={`translate(${x} ${y + 72})`} opacity={ret} stroke={C.text} strokeWidth={5} fill="none"><rect x={-25} y={-19} width={50} height={43} rx={6} /><path d="M-25 -4 H25 M-12 -29 V-13 M12 -29 V-13 M-9 11 l7 7 l13 -13" /></g> : null}</g>;
          })}
          {certa > 0.01 ? <g opacity={fade(certa)}><path d="M775 384 V428" stroke={A.hex} strokeWidth={6} /><Rot x={853} y={450} texto="COMECE AQUI" p={certa} cor={A.hex} size={30} /></g> : null}
        </Prancha>
      </Camera>
      <TituloFolha p={prog(t, ini, 0.35) * (1 - prog(t, c.a_horario - 0.6, 0.2))} size={58}>PASSE POR <G>3 PORTAS</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_horario - 0.35, 0.35) * (1 - prog(t, c.a_outros - 0.5, 0.2))} size={58}>PASSOU NAS <G>TRÊS</G></TituloFolha>
      <TituloFolha p={prog(t, c.a_outros - 0.25, 0.35) * (1 - prog(t, c.d_certa - 0.6, 0.2))} size={58}><G>NINGUÉM</G> É DISPENSADO</TituloFolha>
      <TituloFolha p={prog(t, c.d_certa - 0.35, 0.35)} size={58}>COMECE PELA <G>CERTA</G></TituloFolha>
      <SeloPlanta texto="QUANTIDADES ILUSTRATIVAS" p={prog(t, c.a_motivo, 0.4) * (1 - prog(t, c.cta_quer - 0.4, 0.3))} />
    </div>
  );
};
