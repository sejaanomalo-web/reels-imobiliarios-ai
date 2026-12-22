# QA — ATIVO-D1227-15 · "Dois mil dólares sem pedir licença" (Esteira Editorial Diária · grade 27/12/2026 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-27/ATIVO-D1227-15_dois_mil_sem_pedir_licenca.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (Ritz-Carlton: até US$ 2 mil por hóspede sem pedir autorização, segundo relatos) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Política de empoderamento do Ritz-Carlton (US$ 2.000 por hóspede/incidente) amplamente relatada: Hospitality Net ('An Empowerment Lesson From the Ritz-Carlton'), One Mile at a Time, Seth Godin (2014); vigência atual não confirmada, por isso a fala diz 'por muitos anos' e 'segundo relatos'. Sem uso de logotipo; hotel desenhado genérico.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1227-15/narration_source.wav`.
- Narração 44.1 s · 174 palavras/min · ASR 0.980 (125/128). Vídeo 46.4 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): ar, condicionado.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.02 LUFS, TP -2.98 dBTP, LRA 3.30; narração -18.49 · trilha -38.58 · efeitos -40.43 LUFS; 25 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 46.40 s (timeline 46.40 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.03 LUFS
OK   True peak ≤ -1 dBTP → -2.72 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 23.93, "duration": 46.4, "video_bitrate_kbps": 3863, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada 2×; ar-condicionado tirado de trás da legenda karaokê e relógio rebaixado.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_042.png: luminância média 48 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 14.7% de quadros parados, maior trecho parado 1.0 s, movimento médio 3.32.

## Cenas
1. Gancho — HOTEL DE LUXO, ATÉ US$ 2 MIL SEM PEDIR LICENÇA.
2. SEGUNDO RELATOS, POR MUITOS ANOS: resolvido na hora, sem esperar o gerente.
3. A VIRADA: VOU VER COM O DONO.
4. O CUSTO: o ar-condicionado fica? resposta em 2 dias.
5. O MÉTODO: COMBINADO COM O DONO (o que fica, entrega, pagamento).
6. RESPOSTA NA HORA + fecho SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1227-15 --source episodes/ATIVO-D1227-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D1227-15 && bash tools/render_episode.sh ATIVO-D1227-15
```
