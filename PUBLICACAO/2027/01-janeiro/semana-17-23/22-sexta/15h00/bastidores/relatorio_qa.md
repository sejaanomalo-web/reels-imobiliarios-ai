# QA — ATIVO-D0122-15 · "Antes de acender o fogo" (Esteira Editorial Diária · grade 22/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-22/ATIVO-D0122-15_antes_de_acender_o_fogo.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (cozinha profissional; fontes: Guia Michelin, Escoffier School e Merriam-Webster). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Guia Michelin, Auguste Escoffier School of Culinary Arts e Merriam-Webster, consultados por busca em 26/12/2026: mise en place é a preparação e a organização dos ingredientes antes de cozinhar, e a equipe pode passar horas nisso antes do serviço. A origem do hábito é atribuída ao sistema de brigada, sem prova única.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0122-15/narration_source.wav`.
- Narração 40.1 s · 181 palavras/min · ASR 0.975 (118/121). Vídeo 42.4 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): isso, sai, tem.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.08 LUFS, TP -2.94 dBTP, LRA 3.50; narração -20.53 · trilha -37.28 · efeitos -38.83 LUFS; 20 eventos de efeito.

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
OK   Loudness entre -16 e -14 LUFS → -15.09 LUFS
OK   True peak ≤ -1 dBTP → -2.69 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 14.41, "duration": 42.45, "video_bitrate_kbps": 2455, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 47.3% de quadros parados, maior trecho parado 1.1 s, movimento médio 1.2.

## Cenas
1. Gancho — o prato sai em minutos porque alguém trabalhou horas antes.
2. Cada coisa no lugar, com o nome francês na tela.
3. Cebola, molho, faca; o pedido chega e é só acender o fogo.
4. Virada — o cliente diz eu quero e a gaveta está vazia.
5. Quatro potes por imóvel: matrícula, condomínio e IPTU, o que o dono aceita, lista do comprador.
6. Desfecho — melhor já ter a mesa posta.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0122-15 --source episodes/ATIVO-D0122-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0122-15 && bash tools/render_episode.sh ATIVO-D0122-15
```
