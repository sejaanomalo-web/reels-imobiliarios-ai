# QA — ATIVO-D1222-10 · "O mínimo do dono" (Esteira Editorial Diária · grade 22/12/2026 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-22/ATIVO-D1222-10_o_minimo_do_dono.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (pesquisa da Skill Mestre) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina e conduta de negociação; sem estatística; personagens ilustrativos. A fala não cita lei nem código de ética.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1222-10/narration_source.wav`.
- Narração 33.9 s · 166 palavras/min · ASR 0.984 (93/94). Vídeo 36.3 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): conheça.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.93 LUFS, TP -1.98 dBTP, LRA 3.00; narração -17.76 · trilha -38.25 · efeitos -40.31 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 36.27 s (timeline 36.27 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.95 LUFS
OK   True peak ≤ -1 dBTP → -1.69 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 20.38, "duration": 36.27, "video_bitrate_kbps": 4233, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; balões QUAL O MÍNIMO?, NEM UM REAL A MAIS e SÓ ENTRE NÓS deslocados para dentro da tela (o segundo cortava na borda direita e entrava na coluna de botões).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_032.png: luminância média 48 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 9.9% de quadros parados, maior trecho parado 1.0 s, movimento médio 4.19.

## Cenas
1. Gancho — NA VISITA: o cliente cochicha QUAL O MÍNIMO?; TODO CORRETOR JÁ OUVIU.
2. SE VOCÊ RESPONDE — o número R$ 480 MIL escapa e cai: VIROU O PREÇO; NINGUÉM OFERECE ACIMA; NEM UM REAL A MAIS.
3. O DONO CONFIOU EM VOCÊ — SÓ ENTRE NÓS; CONTAR SEM AUTORIZAÇÃO QUEBRA A CONFIANÇA.
4. A VIRADA — SEM DIZER O MÍNIMO: NEGOCIAÇÃO VIVA.
5. RESPONDA ASSIM — PROPOSTA POR ESCRITO: a folha vai do cliente ao dono; EU LEVO AGORA AO PROPRIETÁRIO.
6. O RESULTADO — os três juntos: GANHA CONFIANÇA DOS DOIS LADOS.
7. Fecho — CtaCartoon: COMENTE SISTEMA, módulos e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1222-10 --source episodes/ATIVO-D1222-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D1222-10 && bash tools/render_episode.sh ATIVO-D1222-10
```
