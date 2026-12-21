# QA — ATIVO-D1222-12 · "Os dezoito segundos" (Esteira Editorial Diária · grade 22/12/2026 12h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-22/ATIVO-D1222-12_os_dezoito_segundos.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território FORA DA BOLHA (pesquisa da Skill Mestre) · PULL. Modelo: **Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Beckman & Frankel, 'The effect of physician behavior on the collection of data', Annals of Internal Medicine, 1984 (média de 18 s até a interrupção; a maioria dos pacientes não terminou a fala inicial — 69% a 77% conforme a fonte secundária). Frankel e Beckman, comentário de 2017 (Fierce Healthcare): interrupção precoce pode fazer o paciente omitir detalhes. Não li o artigo original; números vêm de fontes secundárias concordantes (PMC, JGIM 2018). A fala não cita percentual.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D1222-12/narration_source.wav`.
- Narração 41.5 s · 159 palavras/min · ASR 0.982 (108/110). Vídeo 43.9 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): 1984, dezoito.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T01**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.94 LUFS, TP -1.98 dBTP, LRA 2.80; narração -18.84 · trilha -37.90 · efeitos -39.05 LUFS; 22 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 43.88 s (timeline 43.87 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -14.96 LUFS
OK   True peak ≤ -1 dBTP → -1.71 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
{"size_mb": 14.67, "duration": 43.88, "video_bitrate_kbps": 2413, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; sem correção necessária.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 55.0% de quadros parados, maior trecho parado 1.7 s, movimento médio 0.94.

## Cenas
1. Gancho — 1984, DOIS PESQUISADORES: no consultório, o cronômetro em linha corre de 0 a 18 S enquanto a fala do paciente sai como traços.
2. INTERROMPIDO AOS 18 SEGUNDOS — a fala é cortada (X vermelho); o paciente baixa a cabeça.
3. A MAIORIA NÃO TERMINOU A FALA — o que ficou dentro dele brilha fraco; O QUE IMPORTAVA FICOU SEM SER DITO.
4. COM O CLIENTE, A MESMA COISA — travelling: médico vira corretor, paciente vira cliente.
5. ELE CONTA O QUE PROCURA E A GENTE PULA — o corretor aponta para uma casa e corta a fala.
6. DEIXE TERMINAR — a linha vai até o fim; balão TEM MAIS ALGUMA COISA?; um último traço verde traz o detalhe (lâmpada).
7. O DETALHE QUE DECIDE VEM NO FIM — tudo em verde.
8. Fecho — CtaNoir: campo SISTEMA, módulos e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1222-12 --source episodes/ATIVO-D1222-12/narration_source.wav && python3 tools/build_audio.py ATIVO-D1222-12 && bash tools/render_episode.sh ATIVO-D1222-12
```
