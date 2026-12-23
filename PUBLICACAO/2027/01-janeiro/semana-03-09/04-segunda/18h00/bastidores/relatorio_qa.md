# QA — ATIVO-D0104-18 · "O carrinho que ninguém queria" (Esteira Editorial Diária · grade 04/01/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-01-04/ATIVO-D0104-18_o_carrinho_que_ninguem_queria.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (Wikipedia, Sylvan Goldman; History.com; loja e documento ilustrativos) · PULL. Modelo: **Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Wikipedia ('Sylvan Goldman': 4/6/1937, rede Humpty Dumpty, Oklahoma City; não foi sucesso no início; contratou homens e mulheres para demonstrar o uso) e History.com ('shopping cart inventor'), consultadas em 23/12/2026. Loja e cenas ilustrativas.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0104-18/narration_source.wav`.
- Narração 42.8 s · 164 palavras/min · ASR 1.000 (117/117). Vídeo 45.2 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): nenhuma.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T02**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.09 LUFS, TP -2.98 dBTP, LRA 4.40; narração -19.76 · trilha -36.50 · efeitos -40.21 LUFS; 19 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 45.18 s (timeline 45.17 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.10 LUFS
OK   True peak ≤ -1 dBTP → -2.83 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 26.92, "duration": 45.18, "video_bitrate_kbps": 4505, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; placa encostava no título; tela do celular ficava vazia.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final):   AVISO  f_035.png: luminância média 45 (≤ 45) / rodapé 3 (≤ 16) — o quadro está claro demais para o universo ATIVO?
- `motion_check`: 45.0% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.88.

## Cenas
1. Gancho — o carrinho e o NÃO, OBRIGADO.
2. Oklahoma, 1937: carrinhos parados, todos de cesta.
3. Contratados andam com o carrinho.
4. Virada — os clientes viram e quiseram também.
5. O que ele nunca fez: assinatura, vídeo, documento.
6. Faça na frente dele com DOCUMENTO DE EXEMPLO.
7. Desfecho — agora, ele repete.
8. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0104-18 --source episodes/ATIVO-D0104-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0104-18 && bash tools/render_episode.sh ATIVO-D0104-18
```
