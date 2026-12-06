# QA — ATIVO-D1219-08 · "O dono que não mora" (Esteira Editorial Diária · grade 19/12/2026 08h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-19/ATIVO-D1219-08_o_dono_que_nao_mora.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território E SE…? (pesquisa da Skill Mestre) · PUSH. Modelo: **Segundo modelo — Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Código Civil, art. 1.391: o usufruto de imóvel se constitui pelo registro no Cartório de Registro de Imóveis (aparece na matrícula).
- Art. 1.394: o usufrutuário tem posse, uso, administração e frutos (mora, aluga, decide o uso). Art. 1.410, I: extingue-se pela renúncia ou morte do usufrutuário.
- Doação com reserva de usufruto (pais → filhos) citada como situação comum, sem estatística. Não é orientação jurídica.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1219-08/narration_source.wav`.
- Narração 41,5 s · 161 palavras/min · ASR 0,960 (108/111). Vídeo 43,8 s.
- **Pontos para ouvir:**
  - 'usufruto' e 'usufrutuário'.

## Som
- Trilha **T01** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção cama2 em 21.0 s (alvo 21.0 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.919 × mixagem 0.919 (queda 0.0 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.10 LUFS, TP -1.96 dBTP, LRA 2.90; narração -17.71 · trilha -25.13 · efeitos -39.39 LUFS; 21 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 43.82 s (timeline 43.80 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.12 LUFS · True peak ≤ -1 dBTP: -1.74 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 14.28 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia revisada sem correções de layout; cores corrigidas antes da prévia (literal verde → aa(); luz quente → branco frio da paleta).
- motion_check 59,7% parados (noir lento), maior trecho 1,5 s.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — COMPROU E NÃO MORA?: o comprador com a chave, PAGOU TUDO, a porta tranca em vermelho: NÃO ENTRA.
2. NA MATRÍCULA: USUFRUTO — a matrícula com a marca USUFRUTO; ícone de família: PAIS DOAM AOS FILHOS.
3. O DONO FICA DE FORA — o filho (DONO) do lado de fora; dentro, quem MORA · ALUGA · DECIDE, ATÉ MORRER OU RENUNCIAR.
4. DONO NÃO É MORADOR — SER DONO ≠ PODER MORAR.
5. NA CAPTAÇÃO, LEIA A MATRÍCULA — lupa em USUFRUTO?, linhas de RENÚNCIA e VENDA assinadas.
6. A CASA INTEIRA, NÃO SÓ O PAPEL — a casa acende em verde, a porta abre, CASA INTEIRA.
7. Fecho — CtaNoir: campo SISTEMA, módulos e logo por partículas.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1219-08 --source episodes/ATIVO-D1219-08/narration_source.wav && python3 tools/build_audio.py ATIVO-D1219-08 && bash tools/render_episode.sh ATIVO-D1219-08
```
