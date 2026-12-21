# QA — ATIVO-D1223-10 · "E aí, alguma novidade?" (Esteira Editorial Diária · grade 23/12/2026 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-23/ATIVO-D1223-10_e_ai_alguma_novidade.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (pesquisa da Skill Mestre) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação ilustrativa de rotina, sem dado externo. Números do exemplo (4 contatos, 2 visitas) são ilustrativos e ditos como exemplo.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1223-10/narration_source.wav`.
- Narração 40.3 s · 167 palavras/min · ASR 0.987 (110/112). Vídeo 42.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Sexta, feira.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.98 LUFS, TP -1.98 dBTP, LRA 2.80; narração -18.98 · trilha -38.32 · efeitos -40.58 LUFS; 25 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 42.60 s (timeline 42.60 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.99 LUFS
OK   True peak ≤ -1 dBTP → -1.47 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 22.62, "duration": 42.6, "video_bitrate_kbps": 3986, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada: contador 4 CONTATOS cortado na borda esquerda foi centralizado e empilhado com 2 VISITAS.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_038.png: luminância média 48 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 11.8% de quadros parados, maior trecho parado 0.9 s, movimento médio 3.47.

## Cenas
1. Gancho — SEXTA-FEIRA: o telefone toca; O PROPRIETÁRIO pergunta: E AÍ, ALGUMA NOVIDADE?
2. A SENSAÇÃO DELE: o relógio corre de um lado (NADA ACONTECE?), a SEMANA CHEIA do outro.
3. A SEMANA: 4 CONTATOS, 2 VISITAS, “COZINHA PEQUENA”; ELE NÃO FICOU SABENDO.
4. A VIRADA: CHEGUE ANTES DA PERGUNTA.
5. O RESUMO: TODA SEMANA, NO MESMO DIA; 3 LINHAS no checklist.
6. O RESULTADO: A CONVERSA DE PREÇO; a balança se equilibra; DEIXA DE SER OPINIÃO.
7. Fecho — CtaCartoon: COMENTE SISTEMA, módulos e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1223-10 --source episodes/ATIVO-D1223-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D1223-10 && bash tools/render_episode.sh ATIVO-D1223-10
```
