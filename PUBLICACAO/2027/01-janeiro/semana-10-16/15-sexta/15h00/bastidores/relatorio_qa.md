# QA — ATIVO-D0115-15 · "Três segundos para a sua placa" (Esteira Editorial Diária · grade 15/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-15/ATIVO-D0115-15_tres_segundos_para_a_sua_placa.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA — fonte: Wikipedia, Highway Gothic; 40 km/h = 11,1 m/s (conta própria). Placa, telefone e registro ilustrativos. · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia, Highway Gothic (letras de placas criadas para leitura à distância e em velocidade de estrada), lida em 23/12/2026. Conta própria: 40 km/h ÷ 3,6 = 11,1 m/s. Os três segundos são ilustrativos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0115-15/narration_source.wav`.
- Narração 40.0 s · 185 palavras/min · ASR 0.967 (118/123). Vídeo 42.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): leu, olhe.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.95 LUFS, TP -2.98 dBTP, LRA 2.90; narração -17.70 · trilha -37.42 · efeitos -40.27 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 42.35 s (timeline 42.33 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.97 LUFS
OK   True peak ≤ -1 dBTP → -2.64 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 21.54, "duration": 42.35, "video_bitrate_kbps": 3808, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; seta separada da palavra; postes encurtados.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 16.6% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.06.

## Cenas
1. Gancho — placa de trânsito com uma palavra.
2. Quem lê está andando: 11 metros por segundo.
3. A placa de vende-se lotada em três segundos.
4. Virada — calçada vazia × quem dirige.
5. Teste de carro, só duas coisas grandes, registro menor, placa girada.
6. Desfecho — você leu o seu número?
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0115-15 --source episodes/ATIVO-D0115-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0115-15 && bash tools/render_episode.sh ATIVO-D0115-15
```
