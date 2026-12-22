# QA — ATIVO-D1229-10 · "A chave que não abriu" (Esteira Editorial Diária · grade 29/12/2026 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-29/ATIVO-D1229-10_a_chave_que_nao_abriu.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (situação ilustrativa) · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina de corretores, ilustrativa; sem dados.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1229-10/narration_source.wav`.
- Narração 43.7 s · 169 palavras/min · ASR 0.959 (118/123). Vídeo 46.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Quinze, certa, doze.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.14 LUFS, TP -2.98 dBTP, LRA 2.70; narração -19.32 · trilha -36.37 · efeitos -40.73 LUFS; 27 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 46.08 s (timeline 46.07 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.15 LUFS
OK   True peak ≤ -1 dBTP → -2.77 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 24.04, "duration": 46.08, "video_bitrate_kbps": 3912, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 2×; molho de chaves rebaixado para não cobrir a legenda.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_042.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 22.8% de quadros parados, maior trecho parado 0.9 s, movimento médio 2.84.

## Cenas
1. Gancho — a chave não gira na porta, com o cliente atrás.
2. O molho de doze chaves parecidas, o casal no celular.
3. 15 minutos, a porta abre, o cliente cansado: se nem a chave funciona…
4. Virada — a visita começa na porta.
5. Método — checklist na véspera: testar a chave, etiqueta colorida, portaria (portão, garagem, elevador).
6. Desfecho — abre de primeira.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1229-10 --source episodes/ATIVO-D1229-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D1229-10 && bash tools/render_episode.sh ATIVO-D1229-10
```
