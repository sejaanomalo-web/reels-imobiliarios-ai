# QA — ATIVO-D1219-10 · "A luz cortada" (Esteira Editorial Diária · grade 19/12/2026 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-19/ATIVO-D1219-10_a_luz_cortada.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (pesquisa da Skill Mestre) · PUSH. Modelo: **Primeiro modelo — Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina, ilustrativa: imóvel vazio com energia desligada na hora da visita. Sem estatística, sem promessa; a orientação é confirmar luz e água na véspera e chegar antes.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1219-10/narration_source.wav`.
- Narração 39,2 s · 156 palavras/min · ASR 0,990 (101/102). Vídeo 41,5 s.
- **Pontos para ouvir:**
  - 'interruptores' e 'véspera'.

## Som
- Trilha **T05** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção b em 17.568 s (alvo 19.32 s); insight → seção c em 22.565 s (alvo 21.88 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.98 × mixagem 0.98 (queda 0.0 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.14 LUFS, TP -1.90 dBTP, LRA 3.60; narração -19.59 · trilha -28.15 · efeitos -39.90 LUFS; 22 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 41.52 s (timeline 41.50 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.16 LUFS · True peak ≤ -1 dBTP: -1.75 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 20.0 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia 1: lâmpada pequena demais nas cenas do motivo e da virada → escala 1,6 e descida para y 1420; interruptor e janela encostavam no karaokê → y 1330; o balão ME VEJO AQUI! cobria a lâmpada → lâmpada em x 300.
- sistema_visual_check --quadros: 1 aviso de luminância (46, limite 45) num quadro da cena verde NA PRÁTICA, aceito.
- motion_check 21,3% parados, maior trecho 0,8 s.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — VISITA ÀS 19H: o corretor abre a porta, aperta o interruptor (CLIC… CLIC…), tudo escurece: NADA.
2. O MOTIVO — a lâmpada grande com X: VAZIO HÁ MESES, LUZ DESLIGADA.
3. NO ESCURO — a lanterna do celular acompanha o corretor: SALA?, BANHEIRO?; o cliente sai: FOI EMBORA.
4. A VIRADA — IMÓVEL VAZIO: NÃO AVISA.
5. NA PRÁTICA — NA VÉSPERA, PERGUNTE: LUZ ✓ ÁGUA ✓, CHEGUE ANTES; o interruptor acende a lâmpada e a janela abre.
6. O RESULTADO — O CLIENTE ENXERGA: o cliente sob a luz, balão ME VEJO AQUI!
7. Fecho — campo SISTEMA, módulos, SEGUIR e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1219-10 --source episodes/ATIVO-D1219-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D1219-10 && bash tools/render_episode.sh ATIVO-D1219-10
```
