# QA — ATIVO-D0109-12 · "E se mais uma pessoa fosse morar aqui?" (Esteira Editorial Diária · grade 09/01/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-09/ATIVO-D0109-12_mais_uma_pessoa.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (hipótese criativa, sem dado estatístico) · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Hipótese criativa, sem dado estatístico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0109-12/narration_source.wav`.
- Narração 40.1 s · 187 palavras/min · ASR 0.996 (125/125). Vídeo 42.4 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.96 LUFS, TP -2.95 dBTP, LRA 2.00; narração -18.62 · trilha -37.27 · efeitos -40.19 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 42.45 s (timeline 42.43 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.98 LUFS
OK   True peak ≤ -1 dBTP → -2.65 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 23.32, "duration": 42.45, "video_bitrate_kbps": 4134, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; rótulos BEBÊ, MÃE e FILHO cobertos pelas figuras; pergunta estourando o balão.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 13.0% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.64.

## Cenas
1. Gancho — a planta da família e mais uma pessoa na porta.
2. Quem pode chegar: bebê, mãe, filho.
3. O escritório vira quarto; fila no banheiro; mesa na sala.
4. Virada — família da visita × família da mudança.
5. O teste do menor cômodo: quem dorme aqui?
6. A rota até o banheiro e o canto da mesa.
7. Desfecho — a casa continua servindo.
8. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0109-12 --source episodes/ATIVO-D0109-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0109-12 && bash tools/render_episode.sh ATIVO-D0109-12
```
