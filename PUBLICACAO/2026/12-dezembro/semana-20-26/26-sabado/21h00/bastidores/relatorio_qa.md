# QA — ATIVO-D1226-21 · "Ligação, áudio ou texto?" (Esteira Editorial Diária · grade 26/12/2026 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-26/ATIVO-D1226-21_ligacao_audio_ou_texto.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (perguntar o canal preferido do cliente) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Prática de atendimento; sem estatística; personagens ilustrativos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1226-21/narration_source.wav`.
- Narração 37.0 s · 175 palavras/min · ASR 1.000 (108/108). Vídeo 39.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.22 LUFS, TP -2.98 dBTP, LRA 3.20; narração -18.92 · trilha -38.21 · efeitos -40.47 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 39.34 s (timeline 39.33 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.23 LUFS
OK   True peak ≤ -1 dBTP → -2.08 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 20.3, "duration": 39.34, "video_bitrate_kbps": 3866, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 2×; ajuste: ícones de canal descidos para não cobrir a legenda.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_035.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 11.0% de quadros parados, maior trecho parado 0.9 s, movimento médio 3.6.

## Cenas
1. Gancho — ÁUDIO DE TRÊS MINUTOS / NÃO ATENDE.
2. TRÊS CLIENTES: SÓ LÊ À NOITE, LIGAÇÃO NO ALMOÇO, NUNCA OUVE ÁUDIO.
3. O EFEITO: CANAL ERRADO = SEM RESPOSTA, PARECE QUE SUMIU.
4. A VIRADA: O CLIENTE NÃO SUMIU, VOCÊ BATEU NA PORTA ERRADA.
5. O MÉTODO: NO PRIMEIRO CONTATO (canal, horário, cadastro).
6. O RESULTADO: NO CANAL DELE, A RESPOSTA VOLTA + fecho SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1226-21 --source episodes/ATIVO-D1226-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D1226-21 && bash tools/render_episode.sh ATIVO-D1226-21
```
