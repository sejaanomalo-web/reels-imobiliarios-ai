# QA — ATIVO-D1216-18 · "A ópera que atrasou" (Esteira Editorial Diária · grade 16/12/2026 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-16/ATIVO-D1216-18_a_opera_que_atrasou.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (pesquisa da Skill Mestre) · PUSH. Modelo: **Terceiro modelo — Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Ópera de Sydney: em 1957, estimativa de A$7 milhões e conclusão prevista para 1963; inaugurada em 20/10/1973, custo final de cerca de A$102 milhões (≈14 vezes) — National Museum of Australia, Guinness World Records, PMI.
- Valores em dólar australiano da época, sem conversão.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1216-18/narration_source.wav`.
- Narração 33,1 s · 143 palavras/min · ASR 0,910 (71/79). Vídeo 35,5 s.
- **Pontos para ouvir:**
  - 'Sydney' e 'cento e dois milhões' (o Whisper grafa 'Sidney' e 'custo'; a fala está correta).

## Som
- Trilha **T03** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção b em 16.54 s (alvo 17.4 s); insight → seção drop em 20.54 s (alvo 20.36 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.911 × mixagem 0.911 (queda 0.0 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.14 LUFS, TP -1.96 dBTP, LRA 1.90; narração -18.87 · trilha -25.33 · efeitos -40.53 LUFS; 17 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 35.48 s (timeline 35.47 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.17 LUFS · True peak ≤ -1 dBTP: -1.84 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 19.11 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia 1: o selo de fonte quebrava em duas linhas → encurtado.
- Inteligibilidade: queda de 0,0 ponto com T03.
- motion_check 16,7% parados, maior trecho 2,1 s.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — PREVISTO: 1963: as conchas se desenham na prancha; cotas PREVISTO: 1963 e A$ 7 MI; selo VALORES EM DÓLAR AUSTRALIANO (A$).
2. DEZ ANOS DEPOIS — as cotas se esticam: ENTREGUE: 1973 / CUSTO REAL: A$ 102 MI.
3. UM CLÁSSICO DE ATRASO — SÍMBOLO DO PAÍS → E PROMESSA OTIMISTA.
4. SEM FOLGA, COBRANÇA — o cômodo FOLGA acende; mergulho.
5. PROMETA COM FOLGA — DOCUMENTAÇÃO / FINANCIAMENTO + FOLGA; DATA DITA = PRAZO + FOLGA.
6. ENTREGAR ANTES GERA CONFIANÇA — ENTREGA ANTES DO PROMETIDO.
7. Fecho — módulos do sistema na prancha, campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1216-18 --source episodes/ATIVO-D1216-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D1216-18 && bash tools/render_episode.sh ATIVO-D1216-18
```
