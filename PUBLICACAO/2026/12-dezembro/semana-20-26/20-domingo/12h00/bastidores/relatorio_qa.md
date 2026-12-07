# QA — ATIVO-D1220-12 · "A resposta na primeira linha" (Esteira Editorial Diária · grade 20/12/2026 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-20/ATIVO-D1220-12_a_resposta_na_primeira_linha.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (pesquisa da Skill Mestre) · PULL. Modelo: **Segundo modelo — Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Army Regulation 25-50 (Preparing and Managing Correspondence, 10/10/2020): 'bottom line up front' — propósito e ponto principal no início. Conferido também em plainlanguage.gov.
- Crítica conhecida (Bryan Garner, ABA Journal: contexto antes em textos jurídicos) — por isso a fala restringe o uso a mensagem curta. Exemplo de mensagem ilustrativo.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1220-12/narration_source.wav`.
- Narração 40,1 s · 157 palavras/min · ASR 0,981 (103/105). Vídeo 42,5 s.
- **Pontos para ouvir:**
  - 'BLUF' (pronúncia 'blâf') e 'parágrafo'.

## Som
- Trilha **T03** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção b em 20.54 s (alvo 21.64 s); insight → seção drop em 24.54 s (alvo 24.44 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.952 × mixagem 0.952 (queda 0.0 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.08 LUFS, TP -1.95 dBTP, LRA 3.40; narração -17.86 · trilha -24.61 · efeitos -39.42 LUFS; 21 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 42.48 s (timeline 42.47 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.08 LUFS · True peak ≤ -1 dBTP: -1.68 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 13.04 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia revisada; texto das bolhas subido para 32/36/30 px e a barra de leitura retemporizada.
- sistema_visual_check --quadros: 0 erro, 0 aviso.
- motion_check 51% de quadros parados (maior trecho 1,1 s) — dentro do padrão noir de leitura de tela; nenhum trecho parado > 1,2 s.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — EXÉRCITO AMERICANO: o documento com a 1ª linha acesa = A CONCLUSÃO.
2. BLUF — a conclusão primeiro; o que fazer sem precisar ir até o fim.
3. E A SUA MENSAGEM? — bolhas 'Bom dia! Tudo bem?', 'Então…', 'Conversei com o proprietário…' → a resposta só no fim (vermelho).
4. COMECE PELA RESPOSTA — 'Aceitou a visita: sábado, às 10h.' na primeira bolha; detalhes depois.
5. PRIMEIRA LINHA, QUEM DECIDE AGRADECE — TEMPO POUPADO.
6. Fecho — CtaNoir: campo SISTEMA, módulos e logo por partículas.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1220-12 --source episodes/ATIVO-D1220-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D1220-12 && bash tools/render_episode.sh ATIVO-D1220-12
```
