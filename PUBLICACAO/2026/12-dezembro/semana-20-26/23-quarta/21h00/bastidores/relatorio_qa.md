# QA — ATIVO-D1223-21 · "Quem vem na visita?" (Esteira Editorial Diária · grade 23/12/2026 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-23/ATIVO-D1223-21_quem_vem_na_visita.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (pesquisa da Skill Mestre) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação ilustrativa de rotina, sem dado externo.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1223-21/narration_source.wav`.
- Narração 41.8 s · 158 palavras/min · ASR 0.991 (109/110). Vídeo 44.1 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): oitenta.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.92 LUFS, TP -1.98 dBTP, LRA 4.00; narração -18.41 · trilha -38.42 · efeitos -40.37 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 44.12 s (timeline 44.10 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.94 LUFS
OK   True peak ≤ -1 dBTP → -1.67 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 23.57, "duration": 44.12, "video_bitrate_kbps": 4013, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; sem correção necessária.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_040.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 9.3% de quadros parados, maior trecho parado 0.7 s, movimento médio 3.52.

## Cenas
1. Gancho — A VISITA: o corretor, o cliente e a mãe dele; A MÃE · 80 ANOS; 3º ANDAR; SEM ELEVADOR.
2. A SUBIDA: DEVAGAR, PARANDO EM CADA LANCE; E A SALA? NINGUÉM MAIS PENSA NELA.
3. O RESULTADO: SE ELA VAI MORAR JUNTO, SAIU DA LISTA ANTES DE A PORTA ABRIR.
4. A VIRADA: DAVA PARA SABER ANTES.
5. A PERGUNTA: NA MENSAGEM DE CONFIRMAÇÃO, PERGUNTE; checklist QUEM VEM COM VOCÊ?, DIFICULDADE COM ESCADA?, DEGRAUS E ELEVADOR, CAMINHO ATÉ A PORTARIA.
6. O RESULTADO: UMA PERGUNTA NA VÉSPERA; EVITA A VISITA PERDIDA; os três sorrindo.
7. Fecho — CtaCartoon: COMENTE SISTEMA, módulos e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1223-21 --source episodes/ATIVO-D1223-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D1223-21 && bash tools/render_episode.sh ATIVO-D1223-21
```
