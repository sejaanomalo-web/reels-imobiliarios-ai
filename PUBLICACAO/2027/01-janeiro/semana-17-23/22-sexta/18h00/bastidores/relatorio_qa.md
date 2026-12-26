# QA — ATIVO-D0122-18 · "A mala que ninguém quis vender" (Esteira Editorial Diária · grade 22/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-22/ATIVO-D0122-18_a_mala_que_ninguem_quis_vender.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes: Wikipedia, Suitcase, e Hagley Museum; sem marca de loja). · PULL. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia (Suitcase), Hagley Museum and Library e texto de Beth Collier, lidos em 26/12/2026: ideia num aeroporto em 1970 (Porto Rico segundo duas fontes, Aruba segundo outra), recusa das lojas por acharem que homem não aceitaria, venda pela Macy's em outubro de 1970 e patente em 1972. Houve malas com rodas e patentes antes dele, por isso o roteiro não diz que ele foi o primeiro.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0122-18/narration_source.wav`.
- Narração 44.0 s · 185 palavras/min · ASR 0.989 (134/136). Vídeo 46.4 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): Sadow.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.19 LUFS, TP -2.94 dBTP, LRA 3.10; narração -19.86 · trilha -36.42 · efeitos -40.13 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 46.38 s (timeline 46.37 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.20 LUFS
OK   True peak ≤ -1 dBTP → -2.69 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 15.74, "duration": 46.38, "video_bitrate_kbps": 2453, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_024.png: luminância média 52 (≤ 45) / rodapé 2 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 48.6% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.75.

## Cenas
1. Gancho — as lojas recusaram a mala de rodinhas.
2. 1970: o aeroporto, a máquina sobre rodas e a ideia em casa.
3. De loja em loja, não; homem carrega no braço.
4. Virada — quem disse não foi quem achava que sabia pelo viajante; uma loja topou.
5. Hoje: o imóvel escondido atrás das costas vai para a mesa, com a vaga que falta dita.
6. Desfecho — deixe o cliente dizer o não dele.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0122-18 --source episodes/ATIVO-D0122-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0122-18 && bash tools/render_episode.sh ATIVO-D0122-18
```
