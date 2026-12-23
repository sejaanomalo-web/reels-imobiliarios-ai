# QA — ATIVO-D0102-12 · "Dez reais por mensagem" (Esteira Editorial Diária · grade 02/01/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-02/ATIVO-D0102-12_dez_reais_por_mensagem.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (premissa hipotética; valores ilustrativos) · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Premissa hipotética (território E SE…?); sem dados. Valores ilustrativos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0102-12/narration_source.wav`.
- Narração 39.1 s · 169 palavras/min · ASR 0.986 (108/110). Vídeo 41.4 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.10 LUFS, TP -2.98 dBTP, LRA 3.40; narração -19.58 · trilha -37.05 · efeitos -40.65 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 41.45 s (timeline 41.43 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.13 LUFS
OK   True peak ≤ -1 dBTP → -2.71 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 24.24, "duration": 41.45, "video_bitrate_kbps": 4417, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; portas passaram a abrir para baixo (cobriam os rótulos).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 14.0% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.6.

## Cenas
1. Gancho — a mensagem com etiqueta de R$ 10.
2. Extrato linha por linha: 10, 20, 30.
3. O mês corre até R$ 640: NADA DE NOVO.
4. Virada — o olho: a atenção do cliente.
5. Três portas: imóvel que combina, resposta pedida, próximo passo com data.
6. A mensagem vazia não passa: ESPERE.
7. Desfecho — poucas e úteis.
8. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0102-12 --source episodes/ATIVO-D0102-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0102-12 && bash tools/render_episode.sh ATIVO-D0102-12
```
