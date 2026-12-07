# QA — ATIVO-D1221-18 · "O andar nobre" (Esteira Editorial Diária · grade 21/12/2026 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-21/ATIVO-D1221-18_o_andar_nobre.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (pesquisa da Skill Mestre) · PULL. Modelo: **Terceiro modelo — Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Prédios haussmannianos (Paris, 1853–1870): o 2º andar ('étage noble') tinha varanda contínua, pé-direito mais alto e mais ornamentos; os 'chambres de bonne' ficavam no sótão, sob o telhado; com a difusão do elevador, os andares altos se valorizaram (Home Select Paris; Paris Property Group).
- A fala não cita datas exatas do elevador nem diz que andar alto é sempre melhor. Prédio e apartamento ilustrativos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1221-18/narration_source.wav`.
- Narração 41,5 s · 161 palavras/min · ASR 0,982 (109/111). Vídeo 43,8 s.
- **Pontos para ouvir:**
  - 'século dezenove' e 'pé-direito'.

## Som
- Trilha **T02** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção frase3 em None s (alvo 19.0 s); insight → seção climax em 22.12 s (alvo 26.12 s); resolucao → seção resolucao em 30.48 s (alvo 35.96 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.946 × mixagem 0.955 (queda -0.9 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.10 LUFS, TP -1.95 dBTP, LRA 3.70; narração -20.02 · trilha -30.49 · efeitos -40.58 LUFS; 23 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 43.82 s (timeline 43.80 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.12 LUFS · True peak ≤ -1 dBTP: -1.65 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 25.66 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia revisada; título da virada estendido até o mergulho (havia 0,7 s sem título) e a janela da folha 2 antecipada para 'valeu pelo que entrega'.
- sistema_visual_check: 0 erro, 0 aviso.
- motion_check 16,0% parados, maior trecho 2,0 s.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — PARIS, SÉCULO XIX: o corte do prédio sobe andar por andar; O MELHOR ERA O SEGUNDO (2º acende).
2. SEM ELEVADOR, SÓ ESCADA — a escada em ziguezague; varanda contínua, PÉ-DIREITO MAIS ALTO cotado, enfeites: ANDAR NOBRE.
3. DEBAIXO DO TELHADO — a câmera sobe ao sótão: QUARTINHOS DOS EMPREGADOS.
4. O ELEVADOR INVERTE A ORDEM — o poço se desenha, a cabine sobe, o 5º andar acende com LUZ e VISTA: O MAIS DESEJADO.
5. NÃO É O NÚMERO — mergulho no último andar: a placa 5º ANDAR é riscada; a janela se desenha.
6. NA VISITA, MOSTRE — LUZ, VISTA, SILÊNCIO.
7. COMPRA O QUE VÊ DA JANELA — a janela acende.
8. Fecho — CtaPlanta: projeto SEU SISTEMA, campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1221-18 --source episodes/ATIVO-D1221-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D1221-18 && bash tools/render_episode.sh ATIVO-D1221-18
```
