# QA — ATIVO-D0121-15 · "A costura feita para desmanchar" (Esteira Editorial Diária · grade 21/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-21/ATIVO-D0121-15_o_terno_que_se_desmancha.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (alfaiataria; fontes: King & Allen, Permanent Style e Wikipedia). · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Prova alinhavada (baste fitting) descrita por King & Allen, He Spoke Style e Permanent Style, e verbete Tack (sewing) da Wikipedia, consultados por busca em 26/12/2026: costura temporária, removida depois da prova. Nem toda alfaiataria faz a prova alinhavada.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0121-15/narration_source.wav`.
- Narração 39.4 s · 181 palavras/min · ASR 1.000 (119/119). Vídeo 41.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.08 LUFS, TP -3.00 dBTP, LRA 3.20; narração -17.54 · trilha -37.39 · efeitos -40.05 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 41.75 s (timeline 41.73 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.10 LUFS
OK   True peak ≤ -1 dBTP → -2.97 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 22.0, "duration": 41.75, "video_bitrate_kbps": 3955, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 16.6% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.35.

## Cenas
1. Gancho — a costura que já nasce para ser desmanchada.
2. O alinhavo: ponto largo e linha fraca, só para segurar.
3. A prova: o ombro aperta e a manga sobra.
4. Virada — errar na prova sai barato, depois sai caro.
5. O rascunho de quatro linhas para os dois lados.
6. Desfecho — o contrato que já chega provado.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0121-15 --source episodes/ATIVO-D0121-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0121-15 && bash tools/render_episode.sh ATIVO-D0121-15
```
