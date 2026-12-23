# QA — ATIVO-D0101-21 · "O dado e o mês ruim" (Esteira Editorial Diária · grade 01/01/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-01/ATIVO-D0101-21_o_dado_e_o_mes_ruim.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (probabilidade de um dado; números do quadro são exemplo) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Probabilidade elementar: num dado comum, depois de sair 1, cinco das seis faces são maiores. Fenômeno conhecido como regressão à média. Vendas não são um dado: a fala diz 'acontece parecido' e 'um mês mistura trabalho e sorte'.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0101-21/narration_source.wav`.
- Narração 42.6 s · 169 palavras/min · ASR 0.992 (119/120). Vídeo 45.0 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.16 LUFS, TP -2.89 dBTP, LRA 3.50; narração -18.34 · trilha -36.12 · efeitos -40.50 LUFS; 25 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.97 s (timeline 44.97 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.17 LUFS
OK   True peak ≤ -1 dBTP → -2.73 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 24.26, "duration": 44.97, "video_bitrate_kbps": 4053, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; entrada da conta adiantada para a palavra.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_040.png: luminância média 48 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 9.8% de quadros parados, maior trecho parado 1.0 s, movimento médio 4.15.

## Cenas
1. Gancho — saiu 1; a próxima melhora sozinha.
2. Cinco de seis faces são maiores.
3. Mês péssimo, três trocas.
4. O crédito vai para a foto.
5. Virada — trabalho e sorte.
6. Método — três meses, uma mudança por vez.
7. Desfecho — o que funciona e o que foi só o dado.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0101-21 --source episodes/ATIVO-D0101-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0101-21 && bash tools/render_episode.sh ATIVO-D0101-21
```
