# QA — ATIVO-D0104-10 · "A geladeira no corredor" (Esteira Editorial Diária · grade 04/01/2027 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-04/ATIVO-D0104-10_a_geladeira_no_corredor.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (situação e medidas ilustrativas) · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina, ilustrativa; sem dados.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0104-10/narration_source.wav`.
- Narração 40.4 s · 165 palavras/min · ASR 0.996 (111/111). Vídeo 42.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.06 LUFS, TP -2.93 dBTP, LRA 3.40; narração -19.71 · trilha -38.06 · efeitos -40.43 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 42.77 s (timeline 42.77 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.06 LUFS
OK   True peak ≤ -1 dBTP → -2.74 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 22.43, "duration": 42.77, "video_bitrate_kbps": 3933, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; carimbo e letras Z cobriam a legenda; foto encostava no selo.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_039.png: luminância média 48 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 11.9% de quadros parados, maior trecho parado 0.9 s, movimento médio 4.25.

## Cenas
1. Gancho — a geladeira NÃO PASSA na porta.
2. De lado, sem a porta, com o vizinho.
3. Exemplo: porta 68 cm, geladeira 70 cm; FALTARAM 2 CM.
4. A geladeira dorme no corredor.
5. A foto chega ao corretor: E AGORA?
6. Virada — olharam a vista, NINGUÉM MEDIU.
7. A trena e as 4 medidas: entrada, cozinha, elevador, geladeira.
8. Na ficha, com as fotos.
9. Desfecho — TRENA NO BOLSO.
10. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0104-10 --source episodes/ATIVO-D0104-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D0104-10 && bash tools/render_episode.sh ATIVO-D0104-10
```
