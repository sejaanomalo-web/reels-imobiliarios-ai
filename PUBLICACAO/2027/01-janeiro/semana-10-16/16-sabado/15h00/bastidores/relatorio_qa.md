# QA — ATIVO-D0116-15 · "O furinho da janela do avião" (Esteira Editorial Diária · grade 16/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-16/ATIVO-D0116-15_o_furinho_da_janela_do_aviao.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA — fontes: Time/Travel + Leisure e Mental Floss. Janela e planta ilustrativas. · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Time/Travel + Leisure (tiny hole airplane windows) e Mental Floss (why airplane windows have tiny holes), lidas em 26/12/2026: o furo regula a pressão entre os painéis e evita embaçamento.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0116-15/narration_source.wav`.
- Narração 35.7 s · 183 palavras/min · ASR 1.000 (109/109). Vídeo 38.0 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.02 LUFS, TP -2.94 dBTP, LRA 3.70; narração -18.75 · trilha -36.39 · efeitos -40.57 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 38.04 s (timeline 38.03 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.04 LUFS
OK   True peak ≤ -1 dBTP → -2.77 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 19.76, "duration": 38.04, "video_bitrate_kbps": 3893, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; perfil do passageiro simplificado.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 18.5% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.08.

## Cenas
1. Gancho — o furinho da janela do avião.
2. O corte em camadas: pressão e embaçado.
3. Quem não sabe disso acha que é defeito.
4. Virada — detalhe sem explicação vira defeito.
5. Viga, degrau e tampa: pergunte e explique na visita.
6. Desfecho — antes é projeto, depois é desculpa.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0116-15 --source episodes/ATIVO-D0116-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0116-15 && bash tools/render_episode.sh ATIVO-D0116-15
```
