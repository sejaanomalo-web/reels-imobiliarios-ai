# QA — ATIVO-D0112-15 · "A fila do pronto-socorro" (Esteira Editorial Diária · grade 12/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-12/ATIVO-D0112-15_a_fila_do_pronto_socorro.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (Protocolo de Manchester: Revista Latino-Americana de Enfermagem/USP, Sanar; critério clínico: Secretaria da Saúde da Bahia) · PUSH. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Protocolo de Manchester, tempos-alvo 0, 10, 60, 120 e 240 minutos (Revista Latino-Americana de Enfermagem, USP; Sanar, lidos em 23/12/2026); protocolo de classificação de risco da Secretaria da Saúde da Bahia (atendimento por critério clínico, não por ordem de chegada). A fala diz 'pode esperar até quatro horas'.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0112-15/narration_source.wav`.
- Narração 43.5 s · 170 palavras/min · ASR 0.988 (121/123). Vídeo 45.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): pronto, socorro.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.08 LUFS, TP -2.96 dBTP, LRA 2.30; narração -18.87 · trilha -37.21 · efeitos -40.33 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 45.84 s (timeline 45.83 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.10 LUFS
OK   True peak ≤ -1 dBTP → -1.53 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 23.06, "duration": 45.84, "video_bitrate_kbps": 3762, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; gráfico recolhido para afastar o selo; porta e rota deslocadas da sexta cadeira.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 23.0% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.97.

## Cenas
1. Gancho — a última pessoa entra primeiro.
2. Avaliação e tempos-alvo.
3. Quem grita e quem não pode esperar.
4. Virada — suas mensagens por ordem de chegada.
5. A triagem pelo prazo, todos com resposta.
6. Desfecho — pergunte o prazo.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0112-15 --source episodes/ATIVO-D0112-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0112-15 && bash tools/render_episode.sh ATIVO-D0112-15
```
