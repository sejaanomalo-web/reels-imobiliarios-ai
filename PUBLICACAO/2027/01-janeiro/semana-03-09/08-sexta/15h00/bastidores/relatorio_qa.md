# QA — ATIVO-D0108-15 · "Me conta a sua terça-feira" (Esteira Editorial Diária · grade 08/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-08/ATIVO-D0108-15_me_conta_a_sua_terca.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (entrevista cognitiva; Köhnken et al., 1999) · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Entrevista cognitiva: Geiselman, Fisher e colegas (1985); meta-análise de Köhnken, Milne, Memon e Bull (1999, Psychology, Crime & Law), lida em resumo e na Wikipedia em 23/12/2026. Ressalva: o método também traz um pequeno aumento de detalhes errados.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0108-15/narration_source.wav`.
- Narração 52.4 s · 168 palavras/min · ASR 0.969 (141/147). Vídeo 54.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): feira, terça, volte.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.18 LUFS, TP -2.98 dBTP, LRA 3.50; narração -19.49 · trilha -37.15 · efeitos -40.41 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 54.74 s (timeline 54.73 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.20 LUFS
OK   True peak ≤ -1 dBTP → -2.86 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 28.02, "duration": 54.74, "video_bitrate_kbps": 3833, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; rota atravessando paredes; quadro sumindo com a pessoa no ar; rótulo da cozinha coberto.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 17.4% de quadros parados, maior trecho parado 1.6 s, movimento médio 2.18.

## Cenas
1. Gancho — lembrar mais detalhes; serve para o cliente.
2. Entrevista cognitiva: perguntas soltas riscadas, conte do começo.
3. A nossa pergunta: 3 quartos, fim da conversa.
4. Virada — quem mora é a rotina.
5. Me conta a sua terça-feira: a rota passa pela cozinha, pelo quarto da criança e pela vaga coberta.
6. Anote e procure por isso.
7. Desfecho — três quartos, muitas; a terça dele, poucas.
8. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0108-15 --source episodes/ATIVO-D0108-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0108-15 && bash tools/render_episode.sh ATIVO-D0108-15
```
