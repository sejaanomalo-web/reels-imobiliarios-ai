# QA — ATIVO-D0206-18 · "A rede debaixo da ponte" (Esteira Editorial Diária · grade 06/02/2027 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2027-02-06/ATIVO-D0206-18_a_rede_debaixo_da_ponte.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (fontes na Parte A do roteiro). · PULL. Modelo: **Planta técnica**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- History.com, Smithsonian e Wikipedia (Half Way to Hell Club), consultados em 27/12/2026: rede de segurança de cerca de 130 mil dólares instalada sob a ponte Golden Gate; dezenove operários salvos entre 1936 e 1937; onze mortes na obra, dez delas quando um andaime rompeu a rede em fevereiro de 1937.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). **Direção enviada como tag inline** `[warm, friendly and confident, smiling]` (21/12/2026: o modelo passou a ler em voz alta a direção em prosa; mesmo modelo e voz). Voz congelada em `PRODUCAO/episodes/ATIVO-D0206-18/narration_source.wav`.
- Narração 52.5 s · 137 palavras/min · ASR 0.963 (118/120). Vídeo 54.9 s.
- Palavras não reconhecidas pelo ASR (conferidas: grafia de número/variação, sem erro de fala): 1936.

## Som
- **Trilha SINTETIZADA por código** (`build_audio.py`, sem samples de terceiros). Trilha planejada na grade: **T04**; os masters T01–T05 não estão neste container e o cliente aprovou o fallback no chat em 21/12/2026.
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -14.98 LUFS, TP -2.99 dBTP, LRA 4.10; narração -17.81 · trilha -36.61 · efeitos -40.04 LUFS; 20 eventos de efeito.

## Validação
- `validate.py`:
```
OK   Dimensões 1080x1920 → 1080x1920
OK   Codec de vídeo H.264 → h264
OK   Pixel format yuv420p → yuv420p
OK   30 fps → 30/1
OK   Áudio AAC presente → aac
OK   Duração = timeline (±0,1 s) → 54.91 s (timeline 54.90 s)
OK   Decodificação sem erros → ok
OK   Loudness entre -16 e -14 LUFS → -15.00 LUFS
OK   True peak ≤ -1 dBTP → -2.94 dBTP
OK   Sem trechos pretos ≥ 0,2 s → nenhum
OK   Sem silêncio total ≥ 0,4 s → nenhum
OK   Sem chiado de metadados na fala → nenhum
{"size_mb": 28.34, "duration": 54.91, "video_bitrate_kbps": 3867, "color_space": "bt709", "audio_sample_rate": "48000", "audio_channels": 2}
```
- `editorial_check` 0 erro (avisos revisados; inclui `sistema_visual_check` do episódio). Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Folha de 12 quadros revisada antes do render; folhas conferidas quadro a quadro.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): Sistema Visual ATIVO v1.0.0 — 0 erro(s), 0 aviso(s)
- `motion_check`: 17.2% de quadros parados, maior trecho parado 1.6 s, movimento médio 1.8.

## Cenas
1. Gancho — Dezenove homens caíram desta ponte. E foram para casa.
2. Take 01 — a rede debaixo de tudo.
3. Take 02 — dezenove vezes.
4. Virada — medo de cair, não da casa.
5. Take 03 — três e se no contrato.
6. Desfecho — quem vê a rede, atravessa.
7. CTA SISTEMA.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fontes Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); trilha e efeitos sintetizados por `tools/build_audio.py`. Nenhum áudio de terceiros.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D0206-18 --source episodes/ATIVO-D0206-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D0206-18 && bash tools/render_episode.sh ATIVO-D0206-18
```
