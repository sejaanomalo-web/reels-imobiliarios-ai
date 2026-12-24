# QA — ATIVO-D0111-10 · "O celular tocou na visita" (Esteira Editorial Diária · grade 11/01/2027 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-11/ATIVO-D0111-10_o_celular_tocou_na_visita.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (cena ilustrativa, sem dado estatístico) · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina, ilustrativa; sem dados. A fala não afirma percentual nem estudo.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0111-10/narration_source.wav`.
- Narração 38.0 s · 186 palavras/min · ASR 0.983 (116/118). Vídeo 40.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): ponha.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.95 LUFS, TP -2.98 dBTP, LRA 3.10; narração -18.87 · trilha -38.58 · efeitos -40.35 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 40.34 s (timeline 40.33 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.97 LUFS
OK   True peak ≤ -1 dBTP → -2.83 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 19.98, "duration": 40.34, "video_bitrate_kbps": 3700, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; mãe e celular descidos (encostavam no selo); toque do celular afastado da borda.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_036.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 11.4% de quadros parados, maior trecho parado 0.9 s, movimento médio 4.76.

## Cenas
1. Gancho — o celular toca entre os dois.
2. A cliente ia contar da mãe.
3. Ele atende e ela guarda a frase.
4. Nada, pode seguir.
5. Virada — ela para de contar.
6. Silencioso antes da porta.
7. Vinte minutos só dela.
8. Ligação urgente combinada antes.
9. Desfecho — a frase volta.
10. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0111-10 --source episodes/ATIVO-D0111-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D0111-10 && bash tools/render_episode.sh ATIVO-D0111-10
```
