# QA — ATIVO-D1228-21 · "Salva meu número" (Esteira Editorial Diária · grade 28/12/2026 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-28/ATIVO-D1228-21_salva_meu_numero.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (lista de transmissão só entrega a quem salvou o número) · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Regra da lista de transmissão do WhatsApp (só recebe quem tem o número do remetente salvo; até 256 contatos por lista), descrita em TecMundo, Tecnoblog e guias de WhatsApp Business; a fala trata só da lista clássica, não das mensagens de marketing pagas.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1228-21/narration_source.wav`.
- Narração 41.4 s · 167 palavras/min · ASR 0.991 (114/115). Vídeo 43.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): duzentos.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.99 LUFS, TP -2.98 dBTP, LRA 2.70; narração -19.57 · trilha -38.58 · efeitos -40.68 LUFS; 28 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 43.71 s (timeline 43.70 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.01 LUFS
OK   True peak ≤ -1 dBTP → -2.86 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 21.76, "duration": 43.71, "video_bitrate_kbps": 3720, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 1×; sem ajustes (celulares genéricos, sem marca).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_039.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 17.9% de quadros parados, maior trecho parado 0.9 s, movimento médio 3.19.

## Cenas
1. Gancho — envelopes voam; metade bate no vidro: UMA PARTE NUNCA RECEBE.
2. A REGRA: salvou recebe, não salvou nada.
3. O EFEITO: SEM AVISO NENHUM.
4. A VIRADA: É O CONTATO SALVO.
5. O MÉTODO: salva meu número, nome + corretor, mensagem de teste.
6. Fecho: todos os celulares acendem; CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1228-21 --source episodes/ATIVO-D1228-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D1228-21 && bash tools/render_episode.sh ATIVO-D1228-21
```
