# QA — ATIVO-D0102-10 · "O vizinho no elevador" (Esteira Editorial Diária · grade 02/01/2027 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-02/ATIVO-D0102-10_o_vizinho_no_elevador.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (situação ilustrativa) · PULL. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina, ilustrativa; sem dados.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0102-10/narration_source.wav`.
- Narração 41.4 s · 171 palavras/min · ASR 1.000 (118/118). Vídeo 43.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T05**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.99 LUFS, TP -2.98 dBTP, LRA 4.50; narração -18.48 · trilha -38.74 · efeitos -40.43 LUFS; 23 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 43.78 s (timeline 43.77 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.01 LUFS
OK   True peak ≤ -1 dBTP → -2.88 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 24.0, "duration": 43.78, "video_bitrate_kbps": 4124, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; painel do andar afastado do selo; capa reenquadrada para o logo não cobrir o personagem.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_040.png: luminância média 46 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 8.7% de quadros parados, maior trecho parado 0.9 s, movimento médio 4.29.

## Cenas
1. Gancho — vizinho, cliente e corretor na cabine: NÃO COMPRA AQUI.
2. Quatro andares, três queixas: barulho, bomba, taxa.
3. O cliente olha para o corretor: E AGORA?
4. Erro 1, rebater; erro 2, rir e mudar de assunto.
5. Virada — as três queixas viram AS DÚVIDAS DO CLIENTE.
6. Método — agradeça, anote, confira; atas e boleto com o proprietário.
7. Respostas por escrito, uma por uma.
8. Desfecho — reclamação CONFERIDA.
9. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0102-10 --source episodes/ATIVO-D0102-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D0102-10 && bash tools/render_episode.sh ATIVO-D0102-10
```
