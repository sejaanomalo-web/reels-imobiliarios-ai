# QA — ATIVO-D0305-18 · "A casa que mudou de país" (Esteira Editorial Diária · grade 05/03/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-03-05/ATIVO-D0305-18_a_casa_que_mudou_de_pais.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes na Parte A do roteiro). · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Atlas Obscura e Focus on Belgium, sobre a regra da porta da frente em Baarle; Diário das Leis, decisão do TJ de Sergipe sobre IPTU cobrado por Aracaju de imóvel matriculado em São Cristóvão.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0305-18/narration_source.wav`.
- Narração 54.5 s · 187 palavras/min · ASR 0.976 (166/170). Vídeo 56.9 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Baarle, Trocaram.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.15 LUFS, TP -3.00 dBTP, LRA 2.00; narração -18.23 · trilha -36.99 · efeitos -40.31 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 56.88 s (timeline 56.87 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.16 LUFS
OK   True peak ≤ -1 dBTP → -2.96 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 29.05, "duration": 56.88, "video_bitrate_kbps": 3824, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 12.9% de quadros parados, maior trecho parado 1.7 s, movimento médio 1.99.

## Cenas
1. Gancho — Esta casa mudou de país sem sair do lugar.
2. Take 01 — a regra da porta da frente.
3. Take 02 — porta e janela trocadas.
4. Virada — casa na divisa de duas cidades.
5. Take 03 — caso de Sergipe e três papéis para comparar.
6. Desfecho — a linha anda.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0305-18 --source episodes/ATIVO-D0305-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0305-18 && bash tools/render_episode.sh ATIVO-D0305-18
```
