# QA — ATIVO-D1224-21 · "A mensagem de Natal" (Esteira Editorial Diária · grade 24/12/2026 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-24/ATIVO-D1224-21_a_mensagem_de_natal.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (pesquisa da Skill Mestre) · PUSH. Modelo: **Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação ilustrativa; sem números de pesquisa. Exemplos de mensagens criados para o roteiro.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1224-21/narration_source.wav`.
- Narração 38.4 s · 181 palavras/min · ASR 1.000 (116/116). Vídeo 40.8 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T03**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.57 LUFS, TP -3.93 dBTP, LRA 3.10; narração -19.41 · trilha -38.07 · efeitos -40.78 LUFS; 28 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 40.77 s (timeline 40.77 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.58 LUFS
OK   True peak ≤ -1 dBTP → -2.75 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 21.5, "duration": 40.77, "video_bitrate_kbps": 3956, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folha revisada sem ajustes.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_037.png: luminância média 47 (≤ 45) / rodapé 4 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 10.1% de quadros parados, maior trecho parado 0.9 s, movimento médio 3.87.

## Cenas
1. Gancho — A SUA MENSAGEM DE NATAL / LIDA ATÉ O FIM?
2. O celular enche de BOAS FESTAS! iguais: A MESMA IMAGEM, O MESMO TEXTO, ENCAMINHADO PARA A LISTA INTEIRA.
3. Os cartões apagam: SEM O NOME DELE, SEM A VIDA DELE.
4. No meio da pilha, OI, PAULO! acende: UMA LINHA SÓ DELE.
5. Três mensagens: quem comprou (1º Natal na casa nova), quem procura (janeiro, perto da escola), proprietário (obrigado pela confiança).
6. CARTÃO IGUAL SE PERDE / COM O NOME DELE, FICA.
7. Fecho — CtaCartoon SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1224-21 --source episodes/ATIVO-D1224-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D1224-21 && bash tools/render_episode.sh ATIVO-D1224-21
```
