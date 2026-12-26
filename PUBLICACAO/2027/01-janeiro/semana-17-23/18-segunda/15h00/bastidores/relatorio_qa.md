# QA — ATIVO-D0118-15 · "Dizer, mostrar, fazer" (Esteira Editorial Diária · grade 18/01/2027 15h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-18/ATIVO-D0118-15_o_dentista_de_crianca.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (fontes: revisões em odontopediatria, PMC e PubMed, e Dental Fear Central). · PUSH. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Artigos de revisão em odontopediatria (PMC4999635 e PubMed 20840826) e Dental Fear Central, consultados por busca em 26/12/2026: técnica dizer-mostrar-fazer, atribuída a Addelston (1959), explicação, demonstração e só então o procedimento.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0118-15/narration_source.wav`.
- Narração 38.4 s · 163 palavras/min · ASR 1.000 (104/104). Vídeo 40.7 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.19 LUFS, TP -2.98 dBTP, LRA 3.40; narração -18.15 · trilha -37.41 · efeitos -39.05 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 40.70 s (timeline 40.70 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.21 LUFS
OK   True peak ≤ -1 dBTP → -2.78 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 13.26, "duration": 40.7, "video_bitrate_kbps": 2345, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 53.0% de quadros parados, maior trecho parado 1.0 s, movimento médio 1.17.

## Cenas
1. Gancho — por que o dentista de criança mostra o aparelho antes?
2. A técnica: dizer, mostrar e fazer.
3. O barulho que chega sem aviso assusta mais.
4. Virada — a mesma cadeira, agora com o proprietário.
5. No dia do anúncio: dizer, mostrar um exemplo e combinar a resposta.
6. Desfecho — proposta baixa não assusta quem já foi avisado.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0118-15 --source episodes/ATIVO-D0118-15/narration_source.wav && python3 tools/build_audio.py ATIVO-D0118-15 && bash tools/render_episode.sh ATIVO-D0118-15
```
