# QA — ATIVO-D1219-12 · "A pedra do aviso" (Esteira Editorial Diária · grade 19/12/2026 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-19/ATIVO-D1219-12_a_pedra_do_aviso.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (pesquisa da Skill Mestre) · PULL. Modelo: **Quarto modelo — Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Pedra de tsunami de Aneyoshi (Miyako, Iwate, Japão): inscrição 'não construa casas abaixo deste ponto' (traduções variam); a vila foi devastada em 1896 e 1933 ('mais de uma vez').
- 11/03/2011: a onda parou abaixo da pedra (cerca de 90 m, número fora da fala) e as casas acima ficaram de pé (Smithsonian, NBC/AP; verbete 'Tsunami stone').
- Mapas de risco dependem de cada prefeitura: a fala diz 'veja se a prefeitura tem'. Sem estatística.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1219-12/narration_source.wav`.
- Narração 38,2 s · 166 palavras/min · ASR 0,981 (104/106). Vídeo 40,5 s.
- **Pontos para ouvir:**
  - 'Aneyoshi' (pronúncia guiada 'Anêiôxi').

## Som
- Trilha **T02** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção frase3 em None s (alvo 21.0 s); insight → seção climax em 23.89 s (alvo 24.28 s); resolucao → seção resolucao em None s (alvo 32.68 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.943 × mixagem 0.943 (queda 0.0 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.08 LUFS, TP -1.95 dBTP, LRA 3.50; narração -18.93 · trilha -30.06 · efeitos -40.77 LUFS; 20 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 40.53 s (timeline 40.53 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.10 LUFS · True peak ≤ -1 dBTP: -1.69 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 28.83 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia 1: o plano aberto do desfecho cortava a pedra e deixava a rua pequena no canto → desfecho fica na rua (OUÇA O AVISO no corretor, ANTES DA ÁGUA no mapa).
- Água em vermelho de alerta (paleta), nunca azul fora da paleta.
- sistema_visual_check --quadros: 1 aviso de luminância (46, limite 45) num quadro da encosta clara, aceito.
- motion_check 34,2% parados, maior trecho 2,0 s.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — UMA PEDRA QUE AVISA: a encosta em degraus, a pedra brota (NÃO CONSTRUA ABAIXO) e a linha vermelha DESTE PONTO.
2. QUEM AVISOU — a vila de baixo brota (VILA DE ANEYOSHI) e afunda em vermelho: MAIS DE UMA VEZ.
3. 2011 — a água sobe a encosta e para abaixo da linha (PAROU AQUI); as casas de cima brotam e acendem: DE PÉ.
4. A VIRADA — O TERRENO TEM MEMÓRIA; o morador aparece: QUEM MORA PERTO SABE.
5. ANTES DE ANUNCIAR — a câmera anda até uma rua: o corretor e o vizinho (ALAGA NA CHUVA?), a prefeitura e o MAPA DE RISCO.
6. O RESULTADO — o corretor e o vizinho acendem: OUÇA O AVISO, ANTES DA ÁGUA.
7. Fecho — módulos que acendem, campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1219-12 --source episodes/ATIVO-D1219-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D1219-12 && bash tools/render_episode.sh ATIVO-D1219-12
```
