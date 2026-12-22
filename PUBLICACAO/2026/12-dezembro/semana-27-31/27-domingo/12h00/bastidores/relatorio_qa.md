# QA — ATIVO-D1227-12 · "E se o cliente lesse a sua ficha?" (Esteira Editorial Diária · grade 27/12/2026 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-27/ATIVO-D1227-12_e_se_o_cliente_lesse.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (e se o cliente lesse a ficha que o corretor escreveu dele) · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Premissa hipotética declarada; sem estatística; prática de registro de atendimento.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1227-12/narration_source.wav`.
- Narração 39.4 s · 163 palavras/min · ASR 0.986 (106/107). Vídeo 41.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Anotação.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.10 LUFS, TP -2.96 dBTP, LRA 2.40; narração -19.63 · trilha -37.85 · efeitos -39.11 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 41.71 s (timeline 41.70 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.11 LUFS
OK   True peak ≤ -1 dBTP → -2.71 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 13.09, "duration": 41.71, "video_bitrate_kbps": 2249, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 1×; removido o fundo vermelho translúcido das linhas (cor fora dos tokens).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 45.2% de quadros parados, maior trecho parado 0.9 s, movimento médio 1.18.

## Cenas
1. Gancho — E SE O CLIENTE LESSE A SUA FICHA? o pictograma abre o celular.
2. A ficha acende os rótulos INDECISO, ENROLADO, SÓ OLHA.
3. NÃO AJUDA NA PRÓXIMA LIGAÇÃO: sobre o quê? por quê?
4. TROQUE O RÓTULO PELA FRASE DELE: as linhas reescritas em verde.
5. ESCREVA COMO SE ELE FOSSE LER + fecho SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1227-12 --source episodes/ATIVO-D1227-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D1227-12 && bash tools/render_episode.sh ATIVO-D1227-12
```
