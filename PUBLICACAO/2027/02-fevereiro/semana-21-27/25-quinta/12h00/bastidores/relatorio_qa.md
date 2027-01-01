# QA — ATIVO-D0225-12 · "E se o seu próximo cliente fosse surdo?" (Esteira Editorial Diária · grade 25/02/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-25/ATIVO-D0225-12_e_se_o_seu_proximo_cliente_fosse_surdo.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (hipótese e exercício autorais). · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Hipótese autoral; guia de boas práticas da UENF com a pessoa com deficiência auditiva, publicado pela UFSCar, para falar de frente, pausado e sem gritar; TRE-RJ e outros guias de atendimento para dirigir a fala à pessoa e não ao intérprete.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0225-12/narration_source.wav`.
- Narração 47.1 s · 176 palavras/min · ASR 0.993 (137/138). Vídeo 49.4 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.15 LUFS, TP -3.00 dBTP, LRA 3.20; narração -17.21 · trilha -36.28 · efeitos -40.16 LUFS; 18 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 49.41 s (timeline 49.40 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.16 LUFS
OK   True peak ≤ -1 dBTP → -2.96 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 18.3, "duration": 49.41, "video_bitrate_kbps": 2701, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 52.3% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.4.

## Cenas
1. Gancho — E se o seu próximo cliente fosse surdo? O seu áudio não serve para nada.
2. Take 01 — falar de costas.
3. Take 02 — a conversa vira para o irmão.
4. Virada — quem compra é ele.
5. Take 03 — três formas, de frente e resumo escrito.
6. Desfecho — olhar para quem vai morar.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0225-12 --source episodes/ATIVO-D0225-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0225-12 && bash tools/render_episode.sh ATIVO-D0225-12
```
