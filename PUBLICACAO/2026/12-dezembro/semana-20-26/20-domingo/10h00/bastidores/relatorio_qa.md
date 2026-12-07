# QA — ATIVO-D1220-10 · "O prédio que ninguém achou" (Esteira Editorial Diária · grade 20/12/2026 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-20/ATIVO-D1220-10_o_predio_que_ninguem_achou.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (pesquisa da Skill Mestre) · PULL. Modelo: **Primeiro modelo — Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina; sem estatística; personagens ilustrativos. Endereço exato só para visita confirmada (dito no roteiro como cuidado, não na fala).

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1220-10/narration_source.wav`.
- Narração 35,7 s · 173 palavras/min · ASR 0,956 (98/103). Vídeo 38,0 s.
- **Pontos para ouvir:**
  - 'quarteirão' e 'véspera'.

## Som
- Trilha **T05** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção b em 17.568 s (alvo 18.2 s); insight → seção c em 22.565 s (alvo 20.68 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.961 × mixagem 0.951 (queda 1.0 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.16 LUFS, TP -1.95 dBTP, LRA 2.40; narração -19.60 · trilha -28.08 · efeitos -40.01 LUFS; 23 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 38.04 s (timeline 38.03 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.21 LUFS · True peak ≤ -1 dBTP: -1.73 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 19.58 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia revisada; checklist descido para y 1350 (escala 0,9) para não encostar na legenda.
- sistema_visual_check: 1 aviso de luminância no flash de 'outros olhos' (intencional, 1 quadro da folha).
- motion_check 12,4% parados, maior trecho 0,7 s.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — VISITA 15:00 → 15:10, o cliente liga: NÃO ACHO O PRÉDIO!
2. O PROBLEMA — anúncio só com o bairro; o pino leva o cliente para os fundos do quarteirão.
3. ANTES DA VISITA — duas voltas no quarteirão, sem vaga (Proibido), IRRITADO, e nem viu a sala.
4. A VIRADA — a visita começa no caminho, não na porta.
5. NA PRÁTICA — checklist MENSAGEM DA VÉSPERA: localização exata, ponto de referência, onde estacionar → 1 MENSAGEM RESOLVE.
6. O RESULTADO — cliente tranquilo, OUTROS OLHOS (flash intencional).
7. Fecho — CtaCartoon: campo SISTEMA, módulos e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1220-10 --source episodes/ATIVO-D1220-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D1220-10 && bash tools/render_episode.sh ATIVO-D1220-10
```
