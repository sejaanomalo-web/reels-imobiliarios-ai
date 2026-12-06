# QA — ATIVO-D1218-18 · "A lei do construtor" (Esteira Editorial Diária · grade 18/12/2026 18h00)

**Fonte:** `ROTEIROS/ESTEIRA/2026-12-18/ATIVO-D1218-18_a_lei_do_construtor.md` (aprovado por delegação do cliente — ordem no chat de 24/11/2026: produzir e programar sem aprovação, revisão posterior). Território HISTÓRIA QUE ENSINA (pesquisa da Skill Mestre) · PULL. Modelo: **Quarto modelo — Maquete 3D**. Reel orgânico, verde `#02FB3F`, logo oficial no fecho. CTA curta vigente: "Se você é corretor, comente SISTEMA e conheça nosso sistema personalizado."

## Apuração
- Código de Hamurabi, lei 229 (Babilônia, c. 1754 a.C.; tradução de L. W. King): se a casa cair e matar o dono, o construtor é morto. 'Quase quatro mil anos' arredonda c. 3.780 anos.
- Código Civil, art. 618: nos contratos de empreitada de edifícios, o empreiteiro responde por cinco anos pela solidez e segurança do trabalho. Fala sem 'garantia' (termo bloqueado na legenda) e sem orientação jurídica.
- Manual do proprietário entregue na venda de imóvel novo: prática da incorporação (prazos por sistema); prédio, bonecos e manual ilustrativos.

## Voz
- Gemini `gemini-3.8-flash-tts`, voz Puck, 1,0× sem time-stretch, `shapePauses` (0,22/0,6/0,6). Voz congelada em `PRODUCAO/episodes/ATIVO-D1218-18/narration_source.wav`.
- Narração 35,1 s · 173 palavras/min · ASR 0,970 (98/101). Vídeo 37,4 s.
- **Pontos para ouvir:**
  - 'Hamurabi' e 'Babilônia' (pronúncia) e 'solidez e segurança'.

## Som
- Trilha **T03** do catálogo (licença `autorizada`: autorização do autor informada pelo cliente em 24/11/2026, `TRILHAS/licencas/autorizacao_autor_2026-11-24.md`), adaptada à história por `adaptar_trilha.py` (SHORTEN, velocidade 0.0%): virada → seção b em 19.04 s (alvo 18.36 s); insight → seção drop em 23.04 s (alvo 24.04 s). Mixagem v2 com ducking em 2 bandas; trilha nas pausas a -4.0 LU da voz (24/11/2026: +6 dB, ordem do cliente); portão de inteligibilidade: narração 0.96 × mixagem 0.95 (queda 1.0 pontos, aprovado).
- Efeitos 100% sintetizados por código. Mixagem (pré-master): final -15.12 LUFS, TP -1.95 dBTP, LRA 1.70; narração -16.58 · trilha -23.39 · efeitos -40.96 LUFS; 18 eventos de efeito.
- Risco residual da trilha: reconhecimento automático de áudio das plataformas (acompanhar após a publicação).

## Validação
- `validate.py`: 11/11 checagens OK — Dimensões 1080x1920: 1080x1920 · Codec de vídeo H.264: h264 · Pixel format yuv420p: yuv420p · 30 fps: 30/1 · Áudio AAC presente: aac · Duração = timeline (±0,1 s): 37.44 s (timeline 37.43 s) · Decodificação sem erros: ok · Loudness entre -16 e -14 LUFS: -15.14 LUFS · True peak ≤ -1 dBTP: -1.68 dBTP · Sem trechos pretos ≥ 0,2 s: nenhum · Sem silêncio total ≥ 0,4 s: nenhum · 26.85 MB.
- `editorial_check` 0 erro (avisos revisados) (inclui `sistema_visual_check` do episódio). Folha de quadros (1 quadro/s) revisada antes do render final; correções feitas: ver `## Revisão visual`.
- Legenda do Instagram: `legenda_instagram.txt` (CTA fixa na 1ª linha, sem Markdown, 5 hashtags minúsculas).

## Revisão visual
- Prévia: a tábua e o construtor cortados na borda e placas batendo no título → objetos reposicionados e câmera recuada.
- motion_check: 35,7% de quadros parados (plano-sequência com pausas de leitura nas placas); maior trecho parado 2,0 s. Aviso de luminância no quadro 30 (fecho verde, padrão do modelo).
- `sistema_visual_check --quadros` (1 quadro/s do MP4 final): 0 erro.

## Cenas
1. Gancho — HÁ QUASE 4.000 ANOS: a tábua de pedra, a casa que cai em tijolos (SE A CASA CAIR…) e o construtor em vermelho (O CONSTRUTOR PAGA).
2. BABILÔNIA — CÓDIGO DE HAMURABI → PROTEGER QUEM COMPRA (o comprador acende em verde).
3. HOJE, NO BRASIL — o prédio novo brota do chão; 5 ANOS · SOLIDEZ E SEGURANÇA.
4. A VIRADA — DIREITO QUE NINGUÉM CONHECE: o comprador no escuro.
5. NA VENDA DO NOVO — o corretor entrega o MANUAL DO PROPRIETÁRIO; arcos de pontos levam os PRAZOS DE CADA PARTE ao prédio.
6. O RESULTADO — SABE O QUE COBRAR.
7. CTA — módulos do sistema, campo SISTEMA e logo.

## Licenças e créditos
- Imagem: tudo desenhado em código (Remotion/React, kit do modelo); nenhum asset de terceiros; logo oficial ATIVO (`MARCA/logo/`). Fonte Manrope / JetBrains Mono (OFL).
- Áudio: voz sintética Gemini (preset aprovado); efeitos sintetizados por `tools/build_audio.py`; trilha do catálogo `TRILHAS/` com autorização do autor (status `autorizada`, 24/11/2026). O áudio da trilha não entra no Git.

## Regerar
```
cd PRODUCAO && python3 tools/build_narration.py ATIVO-D1218-18 --source episodes/ATIVO-D1218-18/narration_source.wav && python3 tools/build_audio.py ATIVO-D1218-18 && bash tools/render_episode.sh ATIVO-D1218-18
```
