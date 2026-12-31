# QA — ATIVO-D0223-18 · "O país que trocou o lado da rua" (Esteira Editorial Diária · grade 23/02/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-23/ATIVO-D0223-18_o_pais_que_trocou_o_lado_da_rua.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes na Parte A do roteiro). · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Enciclopédia Wikipedia em inglês (Dagen H), 99% Invisible e Hagerty para a troca de 3 de setembro de 1967, a parada das 4h50 e as placas cobertas; Gera Contratos para o primeiro vencimento depois do aviso prévio e o aviso ao seguro.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0223-18/narration_source.wav`.
- Narração 52.5 s · 167 palavras/min · ASR 0.993 (145/146). Vídeo 54.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): antiga.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.06 LUFS, TP -3.00 dBTP, LRA 1.90; narração -17.53 · trilha -37.02 · efeitos -40.53 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 54.85 s (timeline 54.83 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.07 LUFS
OK   True peak ≤ -1 dBTP → -2.97 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 27.33, "duration": 54.85, "video_bitrate_kbps": 3724, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 18.1% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.75.

## Cenas
1. Gancho — Numa madrugada de domingo, um país inteiro trocou o lado da rua.
2. Take 01 — Suécia, 1967, cinco da manhã.
3. Take 02 — parada e placas cobertas.
4. Virada — sem período misturado.
5. Take 03 — vencimento, avisos e recado.
6. Desfecho — uma data só.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0223-18 --source episodes/ATIVO-D0223-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0223-18 && bash tools/render_episode.sh ATIVO-D0223-18
```
