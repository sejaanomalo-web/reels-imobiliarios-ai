# QA — ATIVO-D1218-10 · "A vaga presa" (Esteira Editorial Diária · grade 18/12/2026 10h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-18/ATIVO-D1218-10_a_vaga_presa.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território CORRETOR NA VIDA REAL (pesquisa da Skill Mestre) · PUSH. Modelo: **Quarto modelo — Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Situação ilustrativa (sem caso real): vaga 'presa' (um carro bloqueia o outro) e vaga coberta ou descoberta são características que mudam o uso do imóvel; o vídeo orienta só a conferir e descrever no anúncio.
- Sem número de lei, valor ou estatística na fala.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1218-10/narration_source.wav`.
- Narração 28,3 s · 170 palavras/min · ASR 0,988 (79/80). Vídeo 30,6 s.
- **Pontos para ouvir:**
  - 'manobrar' e a ênfase em 'presa'.

## Som
- Trilha **T03** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção b em 10.54 s (alvo 11.24 s); insight → seção drop em 14.54 s (alvo 14.36 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.975 × mixagem 0.963 (queda 1.2 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.13 LUFS, TP -1.98 dBTP, LRA 2.90; narração -18.19 · trilha -24.61 · efeitos -40.88 LUFS; 18 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 30.64 s (timeline 30.63 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.16 LUFS · True peak ≤ -1 dBTP: -1.73 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 21.49 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia 1: o prédio invadia o título (6 andares → 3), plano vazio aos 13,5 s (câmera passou a segurar até v_saem) e carrinhos cortados na borda → reposicionados.
- Trilha T02 recusada pelo adaptador para 30,6 s → T03 (grade, episode.json e justificativa atualizados).
- Folha final: 1 aviso de luminância no quadro 14 (painel claro do anúncio), aceito.
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — VAGA PARA DOIS CARROS: de frente, dois carros parecem lado a lado (2 VAGAS? → TEM.).
2. A MUDANÇA — a câmera gira para o lado: um carro atrás do outro, o de trás em vermelho (UM PRENDE O OUTRO).
3. TODA MANHÃ — o morador desce, o carro da frente sai e volta (TODA MANHÃ: MANOBRAR).
4. A VIRADA — NÃO É SÓ NÚMERO → COMO ENTRA E SAI: arcos de entrada e saída de cada carro.
5. ANTES DE ANUNCIAR — a câmera anda até o painel do anúncio: LIVRE (verde) × PRESA (vermelho), COBERTA? e as linhas que se escrevem NO ANÚNCIO.
6. O RESULTADO — o cliente chega e acende: DECIDE SABENDO.
7. CTA — módulos do sistema, campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1218-10 --source episodes/ATIVO-D1218-10/narration_source.wav && python3 tools/build_audio.py ATIVO-D1218-10 && bash tools/render_episode.sh ATIVO-D1218-10
```
