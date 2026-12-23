# QA — ATIVO-D0102-21 · "A meta batida" (Esteira Editorial Diária · grade 02/01/2027 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-02/ATIVO-D0102-21_a_meta_batida.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território IDEIA QUE MUDA O JOGO (lei de Goodhart, 1975; números de exemplo) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Lei de Goodhart (Charles Goodhart, 1975; formulação popular de Marilyn Strathern: quando uma medida se torna uma meta, deixa de ser uma boa medida). Wikipedia ('Goodhart's law'), consultada em 23/12/2026. Números do quadro são exemplo.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0102-21/narration_source.wav`.
- Narração 37.9 s · 179 palavras/min · ASR 0.987 (111/113). Vídeo 40.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): lei.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.04 LUFS, TP -2.98 dBTP, LRA 3.30; narração -18.34 · trilha -38.50 · efeitos -40.53 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 40.28 s (timeline 40.27 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.05 LUFS
OK   True peak ≤ -1 dBTP → -2.74 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 21.42, "duration": 40.28, "video_bitrate_kbps": 3992, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; sem correções relevantes.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_036.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 7.7% de quadros parados, maior trecho parado 0.9 s, movimento médio 4.7.

## Cenas
1. Gancho — 20/20 visitas e zero vendas.
2. O curioso, o sem perfil e o mesmo cliente três vezes.
3. O quadro fica verde.
4. Lei de Goodhart: a medida vira meta.
5. Virada — ele abraça o número e esquece o cliente.
6. Método — placar de duas colunas, esforço e resultado.
7. Desfecho — só o esforço cresce: mude a conversa.
8. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0102-21 --source episodes/ATIVO-D0102-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D0102-21 && bash tools/render_episode.sh ATIVO-D0102-21
```
