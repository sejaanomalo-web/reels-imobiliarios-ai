# QA — ATIVO-D0101-18 · "A inventora do tabuleiro" (Esteira Editorial Diária · grade 01/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-01/ATIVO-D0101-18_a_inventora_do_tabuleiro.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (Wikipedia, 'Lizzie Magie'; tabuleiro ilustrativo, sem marca) · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia ('Lizzie Magie'), lida em 23/12/2026: patente US 748.626 concedida em 5/1/1904; estudantes faziam as próprias cópias; versão modificada publicada três décadas depois com o crédito de Charles Darrow; ela relatou ter recebido 500 dólares. Também NYT, 13/2/2015 (citado na página). A fala não cita a marca do jogo nem os nomes.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0101-18/narration_source.wav`.
- Narração 47.0 s · 166 palavras/min · ASR 0.996 (130/130). Vídeo 49.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.05 LUFS, TP -2.98 dBTP, LRA 4.00; narração -19.10 · trilha -37.34 · efeitos -40.74 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 49.34 s (timeline 49.33 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.07 LUFS
OK   True peak ≤ -1 dBTP → -2.80 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 27.38, "duration": 49.34, "video_bitrate_kbps": 4178, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; data JAN 1904 no centro enquanto a fala chega à patente; linha da capa corrigida.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 13.4% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.27.

## Cenas
1. Gancho — quem criou este jogo? O nome se apaga.
2. A patente de 5 de janeiro de 1904.
3. Terrenos, aluguel, caminho em volta, cópias.
4. 30 anos depois: crédito para ele, US$ 500 para ela.
5. Virada — faltou o nome dela.
6. Método — mensagem de três linhas e DE ACORDO.
7. Desfecho — escrito evita briga.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0101-18 --source episodes/ATIVO-D0101-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0101-18 && bash tools/render_episode.sh ATIVO-D0101-18
```
