# QA — ATIVO-D1222-15 · "A nota na calçada" (Esteira Editorial Diária · grade 22/12/2026 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-22/ATIVO-D1222-15_a_nota_na_calcada.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (pesquisa da Skill Mestre) · PUSH. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Prática de atendimento; sem estatística; casas e notas ilustrativas.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1222-15/narration_source.wav`.
- Narração 31.1 s · 189 palavras/min · ASR 0.949 (93/98). Vídeo 33.4 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Nove, Sete, crie, dez, zero.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.99 LUFS, TP -1.95 dBTP, LRA 2.90; narração -19.53 · trilha -37.52 · efeitos -40.49 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 33.39 s (timeline 33.37 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.00 LUFS
OK   True peak ≤ -1 dBTP → -1.54 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 12.41, "duration": 33.39, "video_bitrate_kbps": 2712, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; sem correção necessária.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_023.png: luminância média 49 (≤ 45) / rodapé 9 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 45.3% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.49.

## Cenas
1. Gancho — a rua de quatro casas de maquete; o carro do corretor passa; 4ª VISITA DO DIA; QUAL TINHA A COZINHA GRANDE?
2. À NOITE — as casas ficam cinza e se embaralham: LEMBRANÇAS BORRADAS.
3. O RITUAL — as casas voltam ao lugar; na calçada da 1ª, uma haste brota: NOTA DE 0 A 10.
4. A VIRADA — a placa fica só '7'; E O MOTIVO?
5. ALI MESMO — 7 · SALA ESCURA; na 2ª casa, 9 · QUINTAL; ANOTE ALI MESMO.
6. FIM DO DIA — a câmera recua, as outras notas aparecem e a casa do 9 acende.
7. Fecho — CtaMaquete: módulos do sistema e campo SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1222-15 --source episodes/ATIVO-D1222-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D1222-15 && bash tools/render_episode.sh ATIVO-D1222-15
```
