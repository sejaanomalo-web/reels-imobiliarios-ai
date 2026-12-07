# QA — ATIVO-D1220-21 · "Esse bairro é seguro?" (Esteira Editorial Diária · grade 20/12/2026 21h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-20/ATIVO-D1220-21_esse_bairro_e_seguro.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (pesquisa da Skill Mestre) · PUSH. Modelo: **Segundo modelo — Pictograma cinematográfico**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Vários estados publicam estatísticas criminais por área (ex.: SSP-SP por delegacia, ISP-RJ por região); a fala diz 'dados públicos de segurança do estado' sem prometer o nível de detalhe.
- Situação ilustrativa; sem estatística na fala; nenhum bairro real citado nem estigmatizado.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1220-21/narration_source.wav`.
- Narração 37,0 s · 170 palavras/min · ASR 0,981 (103/105). Vídeo 39,4 s.
- **Pontos para ouvir:**
  - 'tranquilo' e 'porteiro'.

## Som
- Trilha **T04** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção b em 17.455 s (alvo 18.36 s); insight → seção a2 em 21.818 s (alvo 20.52 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.971 × mixagem 0.952 (queda 1.9 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.12 LUFS, TP -1.95 dBTP, LRA 2.90; narração -18.63 · trilha -27.96 · efeitos -39.48 LUFS; 23 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 39.40 s (timeline 39.40 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.14 LUFS · True peak ≤ -1 dBTP: -1.66 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 14.78 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia revisada; selos tirados de cima da legenda (subidos para y 680–945) e textos levados ao mínimo de 24 px.
- sistema_visual_check --quadros: 0 erro, 0 aviso.
- motion_check 43,3% parados, maior trecho 0,9 s (ritmo noir).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — ESSE BAIRRO É SEGURO?: rua à noite em linha fina; o cliente pergunta, o corretor responde 'É tranquilo.'
2. UMA FRASE QUE VIRA PROMESSA — 1ª SEMANA; o balão racha em vermelho: A PALAVRA DO CORRETOR × A EXPERIÊNCIA DO CLIENTE.
3. SEGURANÇA MUDA — a câmera anda pela rua: postes acendem e apagam, RUA A RUA, HORA A HORA (relógio), PROMESSA ✕.
4. EM VEZ DE OPINIÃO, MOSTRE COMO CONFERIR — a lupa verde: O JEITO DE CONFERIR.
5. SUGIRA CONFERIR — À NOITE, PORTEIRO, VIZINHOS, DADOS PÚBLICOS acendem um a um.
6. QUEM MOSTRA O CAMINHO — DECIDE PELO QUE VIU, CONFIA EM QUEM MOSTROU; a rota verde no chão.
7. Fecho — CtaNoir: campo SISTEMA, módulos e logo por partículas.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1220-21 --source episodes/ATIVO-D1220-21/narration_source.wav && python3 tools/build_audio.py ATIVO-D1220-21 && bash tools/render_episode.sh ATIVO-D1220-21
```
