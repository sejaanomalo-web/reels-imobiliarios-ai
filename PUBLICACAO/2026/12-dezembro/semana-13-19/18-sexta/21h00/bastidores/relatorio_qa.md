# QA — ATIVO-D1218-21 · "O condomínio chutado" (Esteira Editorial Diária · grade 18/12/2026 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-18/ATIVO-D1218-21_o_condominio_chutado.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (pesquisa da Skill Mestre) · PUSH. Modelo: **Primeiro modelo — Cartoon explicativo**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação de rotina; sem estatística. Valores 600 e 900 ilustrativos; corretor e cliente ilustrativos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1218-21/narration_source.wav`.
- Narração 31,6 s · 154 palavras/min · ASR 0,951 (77/81). Vídeo 34,0 s.
- **Pontos para ouvir:**
  - 'Uns seiscentos' (tom de chute) e 'te respondo até as seis da tarde'.

## Som
- Trilha **T05** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção b em 15.07 s (alvo 14.6 s); insight → seção c em 20.066 s (alvo 19.56 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.864 × mixagem 0.852 (queda 1.2 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.38 LUFS, TP -1.93 dBTP, LRA 3.30; narração -18.76 · trilha -27.05 · efeitos -39.45 LUFS; 19 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 34.01 s (timeline 34.00 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.40 LUFS · True peak ≤ -1 dBTP: -1.70 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 18.58 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia: 'NÃO SEI' ficava vermelho pela regra de negativas do kit → nova prop `semNegativa` na LegendaKaraoke (retrocompatível); rótulo da pasta truncado → BOLETO; sinais da balança invertidos → corrigidos.
- Aviso de luminância no quadro 29 (fecho verde, padrão do modelo).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — NA VISITA: QUANTO É O CONDOMÍNIO? → balão UNS 600.
2. O BOLETO — na proposta, o boleto mostra 900 (+300 POR MÊS); o cliente refaz a conta e DESISTIU.
3. A CONFIANÇA — NÃO FORAM OS 300: 600? 900? O PREÇO? A ENTRADA?
4. A VIRADA — a balança: UM CHUTE ERRADO pesa mais que um NÃO SEI.
5. NA PRÁTICA — NÃO SEI. / TE RESPONDO ATÉ AS 18H (relógio 13h→18h) / PEÇA AO PROPRIETÁRIO o último boleto.
6. O RESULTADO — mensagem às 17:50 com o boleto; PRAZO CUMPRIDO e RESPONDIDO.
7. CTA — campo SISTEMA, módulos e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1218-21 --source episodes/ATIVO-D1218-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D1218-21 && bash tools/render_episode.sh ATIVO-D1218-21
```
