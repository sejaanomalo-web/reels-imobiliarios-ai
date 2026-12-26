# QA — ATIVO-D0119-15 · "O mágico deixa você conferir" (Esteira Editorial Diária · grade 19/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-19/ATIVO-D0119-15_o_magico_deixa_conferir.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (prática conhecida de mágica; comparação autoral, sem citar estudo). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Prática conhecida em mágica de palco e de perto: dar o objeto para a plateia examinar. Comparação autoral; não cita estudo, porque a busca de 26/12/2026 não encontrou pesquisa específica sobre isso.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0119-15/narration_source.wav`.
- Narração 34.8 s · 174 palavras/min · ASR 0.990 (100/101). Vídeo 37.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.21 LUFS, TP -2.92 dBTP, LRA 3.10; narração -18.91 · trilha -36.62 · efeitos -38.51 LUFS; 16 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 37.14 s (timeline 37.13 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.23 LUFS
OK   True peak ≤ -1 dBTP → -2.58 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 14.05, "duration": 37.14, "video_bitrate_kbps": 2765, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 39.5% de quadros parados, maior trecho parado 0.7 s, movimento médio 1.82.

## Cenas
1. Gancho — por que o mágico deixa conferir o baralho?
2. Ele sabe da desconfiança e põe as cartas na mão da pessoa.
3. Ela embaralha, procura o truque e relaxa.
4. Virada — ele tem truque e mostra; o corretor não tem e esquece.
5. Trena, conta do condomínio e matrícula na mão do cliente.
6. Desfecho — quem pode conferir não precisa desconfiar.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0119-15 --source episodes/ATIVO-D0119-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0119-15 && bash tools/render_episode.sh ATIVO-D0119-15
```
