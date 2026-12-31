# QA — ATIVO-D0222-15 · "O semáforo de quem confunde as cores" (Esteira Editorial Diária · grade 22/02/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-22/ATIVO-D0222-15_o_semaforo_de_quem_confunde_as_cores.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (fontes na Parte A do roteiro). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Conselho Federal de Medicina e All About Vision para a proporção de homens com daltonismo; Portal do Trânsito para a leitura do semáforo pela posição das luzes.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0222-15/narration_source.wav`.
- Narração 51.0 s · 168 palavras/min · ASR 0.975 (139/143). Vídeo 53.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): olhe, tira.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.07 LUFS, TP -3.00 dBTP, LRA 2.90; narração -16.98 · trilha -36.17 · efeitos -38.91 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 53.31 s (timeline 53.30 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.08 LUFS
OK   True peak ≤ -1 dBTP → -2.99 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 17.88, "duration": 53.31, "video_bitrate_kbps": 2421, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 44.0% de quadros parados, maior trecho parado 1.4 s, movimento médio 1.61.

## Cenas
1. Gancho — Para um em cada doze homens, o vermelho e o verde do semáforo podem ser quase iguais.
2. Take 01 — daltonismo e a posição das luzes.
3. Take 02 — duas pistas para um aviso.
4. Virada — a tabela sem nada escrito.
5. Take 03 — a palavra no quadrado e o teste em cinza.
6. Desfecho — palavra tira a dúvida.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0222-15 --source episodes/ATIVO-D0222-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0222-15 && bash tools/render_episode.sh ATIVO-D0222-15
```
