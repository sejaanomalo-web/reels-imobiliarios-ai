# QA — ATIVO-D0101-15 · "Cada farol pisca de um jeito" (Esteira Editorial Diária · grade 01/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-01/ATIVO-D0101-15_cada_farol_pisca.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (Wikipedia, 'Light characteristic' e 'Lighthouse'; ritmos de exemplo) · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia ('Light characteristic' e 'Lighthouse'), lidas em 23/12/2026: luzes de navegação usam cores, frequências e padrões diferentes para que o navegante identifique qual está vendo, e o padrão aparece nas cartas náuticas e listas de faróis. Os ritmos do vídeo são exemplos, sem farol real.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0101-15/narration_source.wav`.
- Narração 42.5 s · 151 palavras/min · ASR 1.000 (107/107). Vídeo 44.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.91 LUFS, TP -2.96 dBTP, LRA 2.90; narração -18.41 · trilha -37.55 · efeitos -38.95 LUFS; 22 eventos de efeito.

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
OK   Loudness entre -16 e -14 LUFS → -14.92 LUFS
OK   True peak ≤ -1 dBTP → -2.84 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 15.68, "duration": 44.8, "video_bitrate_kbps": 2538, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; pílulas afastadas do navegante; desfecho trocado: o anúncio vira farol verde.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 37.1% de quadros parados, maior trecho parado 1.0 s, movimento médio 1.29.

## Cenas
1. Gancho — três faróis, três ritmos.
2. O navegante no escuro.
3. 1 longo, 2 curtos, 3 curtos.
4. Iguais, seriam só luzes.
5. Virada — anúncios iguais.
6. Método — bairro, dia e informação; toda quinta.
7. Desfecho — reconhecido de longe.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0101-15 --source episodes/ATIVO-D0101-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0101-15 && bash tools/render_episode.sh ATIVO-D0101-15
```
