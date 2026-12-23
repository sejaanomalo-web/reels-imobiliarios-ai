# QA — ATIVO-D0101-10 · "O caminhão na portaria" (Esteira Editorial Diária · grade 01/01/2027 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-01/ATIVO-D0101-10_o_caminhao_na_portaria.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (situação ilustrativa; regras variam por condomínio) · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina, ilustrativa; sem dados. As regras de mudança variam por condomínio (convenção e regimento interno); a fala diz 'naquele prédio'.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0101-10/narration_source.wav`.
- Narração 41.2 s · 178 palavras/min · ASR 0.988 (120/122). Vídeo 43.6 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): dias.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.06 LUFS, TP -2.94 dBTP, LRA 4.10; narração -19.27 · trilha -38.26 · efeitos -40.49 LUFS; 24 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 43.58 s (timeline 43.57 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.08 LUFS
OK   True peak ≤ -1 dBTP → -2.74 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 24.11, "duration": 43.58, "video_bitrate_kbps": 4164, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; celular da cena da ligação redesenhado (parecia semáforo).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_040.png: luminância média 46 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 13.3% de quadros parados, maior trecho parado 0.9 s, movimento médio 3.9.

## Cenas
1. Gancho — o caminhão chega e o porteiro barra: NÃO SOBE.
2. Sábado à tarde, sofá na calçada.
3. A placa: segunda a sexta, com horário marcado.
4. Outra viagem cobrada; o cliente liga.
5. Virada — venda pronta, chegada sem combinado.
6. Método — ANTES DA CHAVE em três linhas.
7. Desfecho — no dia marcado, o caminhão entra.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0101-10 --source episodes/ATIVO-D0101-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D0101-10 && bash tools/render_episode.sh ATIVO-D0101-10
```
