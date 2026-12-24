# QA — ATIVO-D0110-15 · "O risco do cirurgião" (Esteira Editorial Diária · grade 10/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-10/ATIVO-D0110-15_o_risco_do_cirurgiao.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (The Joint Commission, Universal Protocol) · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- The Joint Commission, Universal Protocol (verificação, marcação do local e pausa antes do procedimento) e cartaz oficial, que pede envolver o paciente na marcação sempre que possível; lidos em 23/12/2026.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0110-15/narration_source.wav`.
- Narração 43.8 s · 174 palavras/min · ASR 0.977 (125/127). Vídeo 46.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): 12, 74.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.05 LUFS, TP -2.90 dBTP, LRA 3.30; narração -18.79 · trilha -37.37 · efeitos -40.22 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 46.10 s (timeline 46.10 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.07 LUFS
OK   True peak ≤ -1 dBTP → -2.61 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 24.76, "duration": 46.1, "video_bitrate_kbps": 4035, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; fichas de leitura afastadas da coluna de botões; sem imagem médica explícita; planta e números ilustrativos.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 13.3% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.28.

## Cenas
1. Gancho — a caneta marca o joelho; o paciente confirma.
2. A pausa: pessoa, lugar, procedimento.
3. Virada — com o exame na mão, conferem em voz alta.
4. Antes da proposta — apartamento e vaga circulados; leitura dos dados.
5. Desfecho — o erro corrigido no papel.
6. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0110-15 --source episodes/ATIVO-D0110-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0110-15 && bash tools/render_episode.sh ATIVO-D0110-15
```
