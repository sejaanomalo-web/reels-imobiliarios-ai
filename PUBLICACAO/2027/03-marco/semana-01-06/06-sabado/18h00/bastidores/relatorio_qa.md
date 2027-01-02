# QA — ATIVO-D0306-18 · "As casas que são só a frente" (Esteira Editorial Diária · grade 06/03/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-03-06/ATIVO-D0306-18_as_casas_que_sao_so_a_frente.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes na Parte A do roteiro). · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Atlas Obscura e urban75, sobre as fachadas falsas de Leinster Gardens, 23 e 24; Lei 4.591, de 1964, sobre o memorial descritivo da incorporação.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0306-18/narration_source.wav`.
- Narração 58.1 s · 176 palavras/min · ASR 0.994 (170/171). Vídeo 60.5 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): dezenove.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.04 LUFS, TP -2.98 dBTP, LRA 3.50; narração -18.01 · trilha -37.22 · efeitos -40.07 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 60.50 s (timeline 60.50 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.05 LUFS
OK   True peak ≤ -1 dBTP → -2.96 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 30.54, "duration": 60.5, "video_bitrate_kbps": 3776, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 10.9% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.44.

## Cenas
1. Gancho — Estas duas casas têm porta, têm janela, e não têm casa.
2. Take 01 — o trem precisava soltar fumaça.
3. Take 02 — só a parede da frente.
4. Virada — a frente bonita da planta.
5. Take 03 — memorial, verde, vermelho e soma.
6. Desfecho — o que vem com a chave.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0306-18 --source episodes/ATIVO-D0306-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0306-18 && bash tools/render_episode.sh ATIVO-D0306-18
```
