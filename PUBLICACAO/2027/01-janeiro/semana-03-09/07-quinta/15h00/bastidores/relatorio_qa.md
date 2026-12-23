# QA — ATIVO-D0107-15 · "O confeito marrom" (Esteira Editorial Diária · grade 07/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-07/ATIVO-D0107-15_o_confeito_marrom.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (Wikipedia, Contract rider; explicação atribuída ao vocalista) · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia, Van Halen (seção Contract riders) e Snopes, Brown Out (rider da turnê de 1982), consultados em 23/12/2026. Ressalva: a explicação do teste vem do vocalista e do empresário da banda, e há quem conteste.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0107-15/narration_source.wav`.
- Narração 42.5 s · 182 palavras/min · ASR 1.000 (129/129). Vídeo 44.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.01 LUFS, TP -2.98 dBTP, LRA 2.20; narração -19.98 · trilha -37.50 · efeitos -38.98 LUFS; 21 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.84 s (timeline 44.83 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.03 LUFS
OK   True peak ≤ -1 dBTP → -2.70 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 14.34, "duration": 44.84, "video_bitrate_kbps": 2297, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; título encostando no contrato e no celular; confeito vermelho e folha lida com pouco tempo de tela.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 38.5% de quadros parados, maior trecho parado 0.6 s, movimento médio 1.47.

## Cenas
1. Gancho — a exigência da banda: NENHUM MARROM.
2. FRESCURA? A linha no meio do contrato.
3. O vocalista explica.
4. TINHA MARROM? Confira o palco inteiro.
5. Virada — não era o doce; ERA SABER QUEM LEU.
6. A mensagem da visita termina com um pedido pequeno.
7. RESPONDEU? LEU. Não respondeu? LIGUE.
8. Desfecho — entregue não é lida.
9. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0107-15 --source episodes/ATIVO-D0107-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0107-15 && bash tools/render_episode.sh ATIVO-D0107-15
```
