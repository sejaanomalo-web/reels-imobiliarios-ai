# QA — ATIVO-D0104-12 · "Só três clientes" (Esteira Editorial Diária · grade 04/01/2027 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-04/ATIVO-D0104-12_so_tres_clientes.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (premissa hipotética; quantidades ilustrativas) · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Premissa hipotética (território E SE…?); sem dados. Números ilustrativos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0104-12/narration_source.wav`.
- Narração 43.1 s · 154 palavras/min · ASR 1.000 (111/111). Vídeo 45.5 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.03 LUFS, TP -2.98 dBTP, LRA 3.10; narração -18.72 · trilha -37.16 · efeitos -40.35 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 45.48 s (timeline 45.47 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.04 LUFS
OK   True peak ≤ -1 dBTP → -2.83 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 28.58, "duration": 45.48, "video_bitrate_kbps": 4765, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; clientes vistos de cima pareciam olhos (viraram símbolo de pessoa); vazio na metade de baixo da folha 2; fila amontoada nas portas.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 12.6% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.87.

## Cenas
1. Gancho — três cadeiras no mês.
2. A lista: 30 nomes, todos urgentes.
3. Quem mais escreve, o último, o mais simpático?
4. Virada — barulho não é pressa; quem está mais perto.
5. As portas: motivo, prazo, pagamento.
6. Três no melhor horário; os outros com RETORNO MARCADO.
7. Desfecho — comece pela pessoa certa.
8. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0104-12 --source episodes/ATIVO-D0104-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D0104-12 && bash tools/render_episode.sh ATIVO-D0104-12
```
