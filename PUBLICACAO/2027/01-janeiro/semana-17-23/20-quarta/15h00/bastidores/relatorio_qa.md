# QA — ATIVO-D0120-15 · "O corredor pago para não chegar" (Esteira Editorial Diária · grade 20/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-20/ATIVO-D0120-15_o_coelho_da_maratona.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (função do marcador de ritmo; fontes: Wikipedia, Citizen Digital e Running Magazine). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Função do pacemaker (coelho) descrita pela Wikipedia, Citizen Digital e Running Magazine, consultados por busca em 26/12/2026: contratado para liderar em velocidade combinada até certa distância e normalmente sair antes da chegada.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0120-15/narration_source.wav`.
- Narração 42.5 s · 181 palavras/min · ASR 1.000 (128/128). Vídeo 44.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.06 LUFS, TP -2.94 dBTP, LRA 4.40; narração -18.34 · trilha -37.95 · efeitos -38.65 LUFS; 19 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.80 s (timeline 44.80 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.08 LUFS
OK   True peak ≤ -1 dBTP → -2.79 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 16.59, "duration": 44.8, "video_bitrate_kbps": 2700, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 22.4% de quadros parados, maior trecho parado 0.9 s, movimento médio 2.48.

## Cenas
1. Gancho — um corredor pago para não chegar.
2. O coelho na frente, no ritmo combinado.
3. Ele sai e a prova continua.
4. Virada — ele tira do atleta o peso de decidir a velocidade.
5. Visitas por semana, dia de conversa e data para decidir.
6. Desfecho — quem cruza a linha é o cliente.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0120-15 --source episodes/ATIVO-D0120-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0120-15 && bash tools/render_episode.sh ATIVO-D0120-15
```
