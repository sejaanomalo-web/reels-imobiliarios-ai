"""Lote D1221 — grade PRODUCAO/grade/2026-12-21.json (6 slots). Roteiros aprovados por delegação (24/11/2026) em
ROTEIROS/ESTEIRA/2026-12-21/, CTA curta vigente. Uso (a partir de PRODUCAO/): python3 lotes/D1221/mk_D1221.py [08|10|12|15|18|21 ...]"""
import json, os, re, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "tools"))
from novo_episodio import build, fx  # noqa: E402

GRADE = "2026-12-21"
ROT = "ROTEIROS/ESTEIRA/2026-12-21/"


def ajusta(ep_id, pron=None):
    p = os.path.join("episodes", ep_id, "episode.json"); e = json.load(open(p))
    if pron:
        e["pronunciation"].update(pron)
    json.dump(e, open(p, "w"), ensure_ascii=False, indent=1)


def prog(a, b, c):
    return [{"at": 0, "notes": [26, 38, 45, 50, 54], "root": 38, "dens": 1, "bright": 0.5, "label": "abertura"},
            {"at": f"cue:{a}", "notes": [31, 43, 50, 55, 59], "root": 43, "dens": 2, "bright": 0.55, "label": "desenvolvimento"},
            {"at": f"cue:{b}", "notes": [33, 45, 52, 57, 60], "root": 45, "dens": 1, "bright": 0.45, "label": "virada"},
            {"at": f"cue:{c}", "notes": [29, 41, 48, 53, 57], "root": 41, "dens": 2, "bright": 0.6, "label": "desfecho"}]


def L_auto(S, marcas):
    """marcas: [(cue, seg_idx(1-based), palavra)]."""
    return [(c, f"s{i}", w) for c, i, w in marcas]


EPS = {
 "08": dict(ep="ATIVO-D1221-08", out="ATIVO_D1221_08", fn="ATIVO-D1221-08_a_entrada_guardada.md", tit="A entrada guardada", formato="maquete-3d", slot="08:00", trilha="T04",
   S=[("hook", "E se o seu cliente tivesse parte da entrada guardada há anos, e nem soubesse?", "E se o seu *cliente* | tivesse parte | da *entrada* | *guardada* | há *anos,* | e nem *soubesse?*"),
      ("fgts", "Quem trabalha de carteira assinada tem conta no FGTS. E esse saldo pode ir para a entrada do imóvel.", "Quem trabalha | de *carteira assinada* | tem conta | no *FGTS.* | E esse *saldo* | pode ir | para a *entrada* | do imóvel."),
      ("regras", "As condições básicas: três anos de trabalho com FGTS, somando os empregos, nenhum financiamento habitacional ativo, e nenhum imóvel residencial na cidade onde ele mora ou trabalha.", "As condições *básicas:* | *três anos* | de trabalho com FGTS, | somando os *empregos,* | nenhum *financiamento* | habitacional ativo, | e nenhum *imóvel* | residencial | na *cidade* | onde ele mora | ou trabalha."),
      ("virada", "Tem cliente que desiste da compra sem nunca ter olhado esse saldo.", "Tem cliente | que *desiste* | da compra | sem nunca ter *olhado* | esse *saldo.*"),
      ("acao", "Na primeira conversa, pergunte: você tem saldo de FGTS? Há quanto tempo trabalha de carteira assinada? O saldo aparece no aplicativo do FGTS.", "Na *primeira* conversa, | *pergunte:* | você tem *saldo* | de FGTS? | Há quanto *tempo* | trabalha | de carteira assinada? | O saldo aparece | no *aplicativo* | do FGTS."),
      ("desfecho", "Às vezes a entrada não está faltando. Está esperando alguém perguntar.", "Às vezes | a entrada | não está *faltando.* | Está *esperando* | alguém *perguntar.*")],
   M=[("h_cliente", 1, "cliente"), ("h_entrada", 1, "entrada"), ("h_guardada", 1, "guardada"), ("h_anos", 1, "anos"), ("h_soubesse", 1, "soubesse"), ("f_carteira", 2, "carteira"), ("f_fgts", 2, "FGTS"), ("f_saldo", 2, "saldo"), ("f_entrada", 2, "entrada"),
      ("r_basicas", 3, "básicas"), ("r_tres", 3, "três"), ("r_empregos", 3, "empregos"), ("r_financiamento", 3, "financiamento"), ("r_imovel", 3, "imóvel"), ("r_cidade", 3, "cidade"), ("r_trabalha", 3, "trabalha"),
      ("v_desiste", 4, "desiste"), ("v_olhado", 4, "olhado"), ("v_saldo", 4, "saldo"), ("a_primeira", 5, "primeira"), ("a_pergunte", 5, "pergunte"), ("a_saldo", 5, "saldo"), ("a_tempo", 5, "tempo"), ("a_aplicativo", 5, "aplicativo"),
      ("d_faltando", 6, "faltando"), ("d_esperando", 6, "esperando"), ("d_perguntar", 6, "perguntar")],
   anc={"virada": "cue:v_desiste", "insight": "cue:a_pergunte", "resolucao": "cue:d_perguntar"}, pron={}),
 "10": dict(ep="ATIVO-D1221-10", out="ATIVO_D1221_10", fn="ATIVO-D1221-10_duas_visitas_na_porta.md", tit="Duas visitas na porta", formato="cartoon-explicativo", slot="10:00", trilha="T05",
   S=[("hook", "Dez e meia. O primeiro cliente ainda está na sala, e o segundo já está tocando o interfone.", "*Dez e meia.* | O *primeiro* cliente | ainda está na *sala,* | e o *segundo* | já está tocando | o *interfone.*"),
      ("agenda", "Você marcou duas visitas no mesmo imóvel, com meia hora de intervalo. O primeiro chegou vinte minutos atrasado.", "Você marcou | *duas visitas* | no mesmo *imóvel,* | com *meia hora* | de intervalo. | O primeiro chegou | *vinte minutos* | *atrasado.*"),
      ("juntos", "Agora um ouve as perguntas do outro, ninguém fica à vontade, e os dois saem com pressa.", "Agora um *ouve* | as perguntas | do *outro,* | ninguém fica | à *vontade,* | e os dois saem | com *pressa.*"),
      ("virada", "Visita no mesmo imóvel precisa de folga, e não só de horário.", "Visita | no mesmo imóvel | precisa de *folga,* | e não só | de *horário.*"),
      ("acao", "Deixe pelo menos uma hora entre uma visita e outra. E mantenha a agenda de cada imóvel num lugar só, com os horários já marcados.", "Deixe | pelo menos | *uma hora* | entre uma visita | e outra. | E mantenha a *agenda* | de cada *imóvel* | num *lugar só,* | com os horários | já *marcados.*"),
      ("desfecho", "Cliente que visita com calma enxerga o imóvel inteiro.", "Cliente que visita | com *calma* | *enxerga* | o imóvel *inteiro.*")],
   M=[("h_meia", 1, "meia"), ("h_primeiro", 1, "primeiro"), ("h_sala", 1, "sala"), ("h_segundo", 1, "segundo"), ("h_interfone", 1, "interfone"), ("g_duas", 2, "duas"), ("g_imovel", 2, "imóvel"), ("g_meia", 2, "meia"), ("g_vinte", 2, "vinte"), ("g_atrasado", 2, "atrasado"),
      ("j_ouve", 3, "ouve"), ("j_outro", 3, "outro"), ("j_vontade", 3, "vontade"), ("j_pressa", 3, "pressa"), ("v_folga", 4, "folga"), ("v_horario", 4, "horário"),
      ("a_hora", 5, "hora"), ("a_agenda", 5, "agenda"), ("a_imovel", 5, "imóvel"), ("a_lugar", 5, "lugar"), ("a_marcados", 5, "marcados"), ("d_calma", 6, "calma"), ("d_enxerga", 6, "enxerga"), ("d_inteiro", 6, "inteiro")],
   anc={"virada": "cue:v_folga", "insight": "cue:a_hora", "resolucao": "cue:d_inteiro"}, pron={}),
 "12": dict(ep="ATIVO-D1221-12", out="ATIVO_D1221_12", fn="ATIVO-D1221-12_o_imovel_diferente.md", tit="O imóvel diferente", formato="pictograma-cinematografico", slot="12:00", trilha="T03",
   S=[("hook", "Em 1933, uma pesquisadora alemã mostrou por que a gente lembra do item diferente de uma lista.", "Em *1933,* | uma *pesquisadora* alemã | mostrou *por que* | a gente *lembra* | do item *diferente* | de uma *lista.*"),
      ("lista", "Hedwig von Restorff dava listas para as pessoas decorarem. Quando um item era diferente dos outros, era ele que ficava na memória.", "*Hedwig von Restorff* | dava *listas* | para as pessoas *decorarem.* | Quando um item | era *diferente* | dos outros, | era *ele* | que ficava | na *memória.*"),
      ("nome", "Hoje isso leva o nome dela: efeito Von Restorff.", "Hoje isso | leva o *nome* dela: | *efeito* | *Von Restorff.*"),
      ("virada", "Agora pense no cliente que visitou cinco apartamentos no sábado. À noite, os cinco viraram um só.", "Agora pense | no cliente | que visitou | *cinco* apartamentos | no *sábado.* | À *noite,* | os cinco viraram | *um só.*"),
      ("acao", "No resumo da visita, dê a cada imóvel uma marca própria: o da varanda com sol da tarde, o do lado do parque. Uma por imóvel, e não uma lista de dez itens.", "No *resumo* | da visita, | dê a cada imóvel | uma *marca* própria: | o da *varanda* | com sol da tarde, | o do lado | do *parque.* | *Uma* por imóvel, | e não uma lista | de *dez* itens."),
      ("desfecho", "O cliente escolhe entre os imóveis que consegue lembrar.", "O cliente *escolhe* | entre os imóveis | que consegue *lembrar.*")],
   M=[("h_1933", 1, "1933"), ("h_pesquisadora", 1, "pesquisadora"), ("h_lembra", 1, "lembra"), ("h_diferente", 1, "diferente"), ("h_lista", 1, "lista"), ("l_hedwig", 2, "Hedwig"), ("l_listas", 2, "listas"), ("l_decorarem", 2, "decorarem"), ("l_diferente", 2, "diferente"), ("l_memoria", 2, "memória"),
      ("n_nome", 3, "nome"), ("n_efeito", 3, "efeito"), ("v_cinco", 4, "cinco"), ("v_sabado", 4, "sábado"), ("v_noite", 4, "noite"), ("v_so", 4, "só"),
      ("a_resumo", 5, "resumo"), ("a_marca", 5, "marca"), ("a_varanda", 5, "varanda"), ("a_parque", 5, "parque"), ("a_uma", 5, "Uma"), ("a_dez", 5, "dez"), ("d_escolhe", 6, "escolhe"), ("d_lembrar", 6, "lembrar")],
   anc={"virada": "cue:v_cinco", "insight": "cue:a_resumo", "resolucao": "cue:d_lembrar"}, pron={"1933": "mil novecentos e trinta e três", "Hedwig": "Rédvig", "Restorff": "Réstorf"}),
 "15": dict(ep="ATIVO-D1221-15", out="ATIVO_D1221_15", fn="ATIVO-D1221-15_o_custo_do_mes.md", tit="O custo do mês", formato="maquete-3d", slot="15:00", trilha="T01",
   S=[("hook", "A parcela cabe no bolso do cliente. O mês, talvez não.", "A *parcela* | cabe no *bolso* | do cliente. | O *mês,* | talvez *não.*"),
      ("conta", "Ele fez a conta pela parcela do financiamento e esqueceu o resto: o condomínio, e o IPTU dividido pelos meses.", "Ele fez a *conta* | pela parcela | do *financiamento* | e *esqueceu* o resto: | o *condomínio,* | e o *IPTU* | dividido pelos meses."),
      ("contas", "No primeiro mês no apartamento novo, chegam três contas, e não uma.", "No *primeiro mês* | no apartamento novo, | chegam *três contas,* | e não *uma.*"),
      ("virada", "O cliente não paga uma parcela. Paga um mês.", "O cliente | não paga | uma *parcela.* | Paga um *mês.*"),
      ("acao", "Quando mandar uma opção, mande o custo do mês: a parcela, mais o condomínio, mais o IPTU dividido por doze. Um número só, já somado.", "Quando mandar | uma *opção,* | mande o *custo do mês:* | a *parcela,* | mais o *condomínio,* | mais o *IPTU* | dividido por *doze.* | Um *número só,* | já *somado.*"),
      ("desfecho", "Quem conhece o custo do mês compra sem susto.", "Quem *conhece* | o custo do mês | compra | sem *susto.*")],
   M=[("h_parcela", 1, "parcela"), ("h_bolso", 1, "bolso"), ("h_mes", 1, "mês"), ("h_nao", 1, "não"), ("c_conta", 2, "conta"), ("c_financiamento", 2, "financiamento"), ("c_esqueceu", 2, "esqueceu"), ("c_condominio", 2, "condomínio"), ("c_iptu", 2, "IPTU"),
      ("t_primeiro", 3, "primeiro"), ("t_tres", 3, "três"), ("t_uma", 3, "uma"), ("v_parcela", 4, "parcela"), ("v_mes", 4, "mês"),
      ("a_opcao", 5, "opção"), ("a_custo", 5, "custo"), ("a_parcela", 5, "parcela"), ("a_condominio", 5, "condomínio"), ("a_iptu", 5, "IPTU"), ("a_doze", 5, "doze"), ("a_numero", 5, "número"), ("a_somado", 5, "somado"),
      ("d_conhece", 6, "conhece"), ("d_susto", 6, "susto")],
   anc={"virada": "cue:v_parcela", "insight": "cue:a_custo", "resolucao": "cue:d_susto"}, pron={"IPTU": "i pê tê u"}),
 "18": dict(ep="ATIVO-D1221-18", out="ATIVO_D1221_18", fn="ATIVO-D1221-18_o_andar_nobre.md", tit="O andar nobre", formato="planta-tecnica", slot="18:00", trilha="T02",
   S=[("hook", "Na Paris do século dezenove, o melhor apartamento do prédio ficava no segundo andar.", "Na *Paris* | do século *dezenove,* | o *melhor* apartamento | do prédio | ficava no *segundo andar.*"),
      ("nobre", "Não havia elevador. O segundo andar tinha a varanda, o pé-direito mais alto e os enfeites da fachada. Chamavam de andar nobre.", "Não havia *elevador.* | O segundo andar | tinha a *varanda,* | o *pé-direito* | mais alto | e os *enfeites* | da fachada. | Chamavam de | *andar nobre.*"),
      ("sotao", "Lá em cima, debaixo do telhado, ficavam os quartinhos dos empregados.", "Lá em *cima,* | debaixo do *telhado,* | ficavam os *quartinhos* | dos *empregados.*"),
      ("virada", "Aí o elevador chegou, e o último andar, com luz e vista, virou o mais desejado.", "Aí o *elevador* chegou, | e o *último* andar, | com *luz* e *vista,* | virou o mais *desejado.*"),
      ("acao", "O andar nunca valeu pelo número. Valeu pelo que entrega. Na visita, mostre a luz, a vista e o silêncio daquele andar.", "O andar | nunca valeu | pelo *número.* | Valeu pelo que *entrega.* | Na visita, | *mostre* a *luz,* | a *vista* | e o *silêncio* | daquele andar."),
      ("desfecho", "O cliente não compra o número do andar. Compra o que vê da janela.", "O cliente | não compra | o *número* do andar. | Compra o que *vê* | da *janela.*")],
   M=[("h_paris", 1, "Paris"), ("h_dezenove", 1, "dezenove"), ("h_melhor", 1, "melhor"), ("h_segundo", 1, "segundo"), ("n_elevador", 2, "elevador"), ("n_varanda", 2, "varanda"), ("n_pe", 2, "pé"), ("n_enfeites", 2, "enfeites"), ("n_nobre", 2, "nobre"),
      ("s_cima", 3, "cima"), ("s_telhado", 3, "telhado"), ("s_quartinhos", 3, "quartinhos"), ("s_empregados", 3, "empregados"), ("v_elevador", 4, "elevador"), ("v_ultimo", 4, "último"), ("v_luz", 4, "luz"), ("v_vista", 4, "vista"), ("v_desejado", 4, "desejado"),
      ("a_numero", 5, "número"), ("a_entrega", 5, "entrega"), ("a_mostre", 5, "mostre"), ("a_luz", 5, "luz"), ("a_vista", 5, "vista"), ("a_silencio", 5, "silêncio"), ("d_numero", 6, "número"), ("d_ve", 6, "vê"), ("d_janela", 6, "janela")],
   anc={"virada": "cue:v_elevador", "insight": "cue:a_numero", "resolucao": "cue:d_janela"}, pron={}),
 "21": dict(ep="ATIVO-D1221-21", out="ATIVO_D1221_21", fn="ATIVO-D1221-21_a_palavra_que_ninguem_pergunta.md", tit="A palavra que ninguém pergunta", formato="cartoon-explicativo", slot="21:00", trilha="T05",
   S=[("hook", "Você explica: depois do ITBI, a gente faz o registro na matrícula. O cliente balança a cabeça, e não entendeu nada.", "Você *explica:* | depois do *ITBI,* | a gente faz o *registro* | na *matrícula.* | O cliente *balança* | a cabeça, | e não entendeu *nada.*"),
      ("vergonha", "Ele não pergunta. Tem vergonha de parecer que não sabe, e vai procurar na internet depois, sozinho.", "Ele não *pergunta.* | Tem *vergonha* | de parecer | que não *sabe,* | e vai procurar | na *internet* depois, | *sozinho.*"),
      ("duvida", "Cada palavra que ele não entende vira uma dúvida que fica sem resposta.", "Cada *palavra* | que ele não entende | vira uma *dúvida* | que fica | sem *resposta.*"),
      ("virada", "O cliente não confia no que não entende.", "O cliente | não *confia* | no que | não *entende.*"),
      ("acao", "Traduza na hora, na mesma frase: o ITBI é o imposto da prefeitura sobre a compra. A matrícula é a certidão de nascimento do imóvel.", "*Traduza* na hora, | na *mesma frase:* | o ITBI | é o *imposto* | da *prefeitura* | sobre a compra. | A matrícula | é a *certidão* | de *nascimento* | do imóvel."),
      ("desfecho", "Quando o cliente entende cada passo, ele segue com você até o fim.", "Quando o cliente | *entende* | cada *passo,* | ele *segue* | com você | até o *fim.*")],
   M=[("h_explica", 1, "explica"), ("h_itbi", 1, "ITBI"), ("h_registro", 1, "registro"), ("h_matricula", 1, "matrícula"), ("h_balanca", 1, "balança"), ("h_nada", 1, "nada"), ("g_pergunta", 2, "pergunta"), ("g_vergonha", 2, "vergonha"), ("g_sabe", 2, "sabe"), ("g_internet", 2, "internet"), ("g_sozinho", 2, "sozinho"),
      ("u_palavra", 3, "palavra"), ("u_duvida", 3, "dúvida"), ("u_resposta", 3, "resposta"), ("v_confia", 4, "confia"), ("v_entende", 4, "entende"),
      ("a_traduza", 5, "Traduza"), ("a_frase", 5, "frase"), ("a_imposto", 5, "imposto"), ("a_prefeitura", 5, "prefeitura"), ("a_certidao", 5, "certidão"), ("a_nascimento", 5, "nascimento"), ("d_entende", 6, "entende"), ("d_passo", 6, "passo"), ("d_segue", 6, "segue"), ("d_fim", 6, "fim")],
   anc={"virada": "cue:v_confia", "insight": "cue:a_traduza", "resolucao": "cue:d_fim"}, pron={"ITBI": "i tê bê i"}),
}

SFX = {"cartoon-explicativo": ["pop", "pop", "block", "impact", "pop", "click", "pop", "pop"], "planta-tecnica": ["pin", "tick", "click", "whoosh_fold", "pin", "tick", "shimmer"],
       "maquete-3d": ["pop", "pin", "tick", "whoosh_fold", "pin", "click", "shimmer"], "pictograma-cinematografico": ["swish", "pin", "hollow", "whoosh_fold", "pin", "impact", "shimmer"]}


def faz(k):
    d = EPS[k]
    L = L_auto(d["S"], d["M"])
    sons = SFX[d["formato"]]
    sfx = [fx(c, -0.05 if i % 3 == 0 else 0.0, sons[i % len(sons)], -28 + (i % 2), pitch=(i % 4) * 2 - 2) for i, (c, _, _) in enumerate(d["M"]) if i % 2 == 0]
    viradas = [c for c, _, _ in d["M"] if c.startswith("v_")]
    diag = dict(publico_situacao="corretor de imóveis", territorio="ver grade", funcao="C2 + C3", crenca_questionada="ver roteiro", hipotese="ver roteiro")
    apur = dict(fato="ver Parte A do roteiro", verificado_em="2026-11-26", fontes=[], ressalvas="ver roteiro")
    lead = {s[0]: 0.35 for s in d["S"][1:]}
    lead["cta"] = 0.3
    build(d["ep"], d["out"], "D1221", ROT + d["fn"], d["tit"], d["S"], L, sfx, prog(d["M"][1][0], viradas[0], d["M"][-1][0]), {}, diag, apur, lead,
          formato=d["formato"], grade=GRADE, slot=d["slot"], cta_curta=True, trilha=d["trilha"], ancoras=d["anc"])
    ajusta(d["ep"], pron=d["pron"])


if __name__ == "__main__":
    for a in sys.argv[1:] or list(EPS):
        faz(a)
