"""Lote D1220 — grade PRODUCAO/grade/2026-12-20.json (6 slots). Roteiros aprovados por delegação (24/11/2026) em
ROTEIROS/ESTEIRA/2026-12-20/, CTA curta vigente. Uso (a partir de PRODUCAO/): python3 lotes/D1220/mk_D1220.py [08|10|12|15|18|21 ...]"""
import json, os, re, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "tools"))
from novo_episodio import build, fx  # noqa: E402

GRADE = "2026-12-20"
ROT = "ROTEIROS/ESTEIRA/2026-12-20/"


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
 "08": dict(ep="ATIVO-D1220-08", out="ATIVO_D1220_08", fn="ATIVO-D1220-08_a_parede_da_sala.md", tit="A parede da sala", formato="planta-tecnica", slot="08:00", trilha="T01",
   S=[("hook", "E se o cliente comprar o apartamento já sonhando em derrubar aquela parede da sala?", "E se o cliente | comprar o *apartamento* | já sonhando | em *derrubar* | aquela *parede* | da sala?"),
      ("plano", "Em condomínio, reforma não começa com a marreta. Começa com um plano.", "Em *condomínio,* | reforma não começa | com a *marreta.* | Começa | com um *plano.*"),
      ("norma", "A norma de reformas pede um plano assinado por engenheiro ou arquiteto, entregue ao síndico antes da obra.", "A *norma* de reformas | pede um plano | *assinado* | por *engenheiro* | ou *arquiteto,* | entregue ao *síndico* | antes da *obra.*"),
      ("virada", "E aquela parede pode estar segurando o prédio inteiro.", "E aquela *parede* | pode estar *segurando* | o prédio *inteiro.*"),
      ("acao", "Se o cliente fala em reforma, avise antes da proposta: ele vai precisar de um profissional e do aval do condomínio. E pergunte ao síndico o que o prédio exige.", "Se o cliente | fala em *reforma,* | avise antes | da *proposta:* | ele vai precisar | de um *profissional* | e do *aval* | do condomínio. | E pergunte ao *síndico* | o que o prédio *exige.*"),
      ("desfecho", "Reforma combinada antes da compra não vira surpresa depois da mudança.", "Reforma *combinada* | antes da compra | não vira *surpresa* | depois da *mudança.*")],
   M=[("h_apartamento", 1, "apartamento"), ("h_derrubar", 1, "derrubar"), ("h_parede", 1, "parede"), ("p_condominio", 2, "condomínio"), ("p_marreta", 2, "marreta"), ("p_plano", 2, "plano"),
      ("n_norma", 3, "norma"), ("n_assinado", 3, "assinado"), ("n_engenheiro", 3, "engenheiro"), ("n_arquiteto", 3, "arquiteto"), ("n_sindico", 3, "síndico"), ("n_obra", 3, "obra"),
      ("v_parede", 4, "parede"), ("v_segurando", 4, "segurando"), ("v_inteiro", 4, "inteiro"), ("a_reforma", 5, "reforma"), ("a_proposta", 5, "proposta"), ("a_profissional", 5, "profissional"), ("a_aval", 5, "aval"), ("a_sindico", 5, "síndico"), ("a_exige", 5, "exige"),
      ("d_combinada", 6, "combinada"), ("d_surpresa", 6, "surpresa"), ("d_mudanca", 6, "mudança")],
   anc={"virada": "cue:v_parede", "insight": "cue:a_reforma", "resolucao": "cue:d_mudanca"}, pron={}),
 "10": dict(ep="ATIVO-D1220-10", out="ATIVO_D1220_10", fn="ATIVO-D1220-10_o_predio_que_ninguem_achou.md", tit="O prédio que ninguém achou", formato="cartoon-explicativo", slot="10:00", trilha="T05",
   S=[("hook", "Visita marcada às três. Às três e dez, o cliente liga: estou aqui na rua, mas não acho o prédio.", "Visita marcada | às *três.* | Às três e *dez,* | o cliente *liga:* | estou aqui na *rua,* | mas não acho | o *prédio.*"),
      ("anuncio", "O anúncio tinha só o bairro. O mapa levou o cliente para a entrada dos fundos, do outro lado do quarteirão.", "O *anúncio* | tinha só o *bairro.* | O *mapa* | levou o cliente | para a entrada | dos *fundos,* | do outro lado | do *quarteirão.*"),
      ("voltas", "Ele deu duas voltas, não achou vaga, e chegou irritado antes de ver a primeira sala.", "Ele deu *duas voltas,* | não achou *vaga,* | e chegou *irritado* | antes de ver | a primeira *sala.*"),
      ("virada", "A visita começa no caminho, e não na porta.", "A visita *começa* | no *caminho,* | e não na *porta.*"),
      ("acao", "Na véspera, mande a localização exata, um ponto de referência e onde estacionar. Uma mensagem resolve.", "Na *véspera,* | mande a *localização* exata, | um *ponto* de referência | e onde *estacionar.* | Uma *mensagem* | resolve."),
      ("desfecho", "Cliente que chega tranquilo olha o imóvel com outros olhos.", "Cliente que chega *tranquilo* | olha o imóvel | com *outros olhos.*")],
   M=[("h_tres", 1, "três"), ("h_dez", 1, "dez"), ("h_liga", 1, "liga"), ("h_rua", 1, "rua"), ("h_predio", 1, "prédio"), ("n_anuncio", 2, "anúncio"), ("n_bairro", 2, "bairro"), ("n_mapa", 2, "mapa"), ("n_fundos", 2, "fundos"), ("n_quarteirao", 2, "quarteirão"),
      ("o_voltas", 3, "voltas"), ("o_vaga", 3, "vaga"), ("o_irritado", 3, "irritado"), ("o_sala", 3, "sala"), ("v_comeca", 4, "começa"), ("v_caminho", 4, "caminho"), ("v_porta", 4, "porta"),
      ("a_vespera", 5, "véspera"), ("a_localizacao", 5, "localização"), ("a_ponto", 5, "ponto"), ("a_estacionar", 5, "estacionar"), ("a_mensagem", 5, "mensagem"), ("d_tranquilo", 6, "tranquilo"), ("d_olhos", 6, "olhos")],
   anc={"virada": "cue:v_comeca", "insight": "cue:a_vespera", "resolucao": "cue:d_olhos"}, pron={}),
 "12": dict(ep="ATIVO-D1220-12", out="ATIVO_D1220_12", fn="ATIVO-D1220-12_a_resposta_na_primeira_linha.md", tit="A resposta na primeira linha", formato="pictograma-cinematografico", slot="12:00", trilha="T03",
   S=[("hook", "No Exército americano, a regra de escrita manda colocar a conclusão na primeira linha.", "No *Exército* americano, | a regra de *escrita* | manda colocar | a *conclusão* | na *primeira linha.*"),
      ("bluf", "Eles chamam de BLUF: a conclusão vem primeiro. Quem lê já sabe o que fazer, sem precisar chegar ao fim.", "Eles chamam de *BLUF:* | a conclusão | vem *primeiro.* | Quem lê | já *sabe* | o que fazer, | sem precisar | chegar ao *fim.*"),
      ("mensagem", "Agora pense na mensagem que o cliente recebe: bom dia, tudo bem, então, conversei com o proprietário… e a resposta só no último parágrafo.", "Agora pense | na *mensagem* | que o cliente recebe: | bom dia, | tudo bem, | *então,* | conversei com o proprietário… | e a *resposta* | só no *último* parágrafo."),
      ("virada", "Quem está esperando uma resposta lê procurando por ela.", "Quem está *esperando* | uma resposta | lê *procurando* | por ela."),
      ("acao", "Comece pela resposta: o proprietário aceitou a visita no sábado, às dez. Depois, se precisar, explique.", "*Comece* | pela *resposta:* | o proprietário *aceitou* | a visita | no *sábado,* | às dez. | *Depois,* | se precisar, | *explique.*"),
      ("desfecho", "A resposta na primeira linha poupa o tempo de quem decide.", "A resposta | na *primeira linha* | *poupa* o tempo | de quem *decide.*")],
   M=[("h_exercito", 1, "Exército"), ("h_escrita", 1, "escrita"), ("h_conclusao", 1, "conclusão"), ("h_primeira", 1, "primeira"), ("b_bluf", 2, "BLUF"), ("b_primeiro", 2, "primeiro"), ("b_sabe", 2, "sabe"), ("b_fim", 2, "fim"),
      ("m_mensagem", 3, "mensagem"), ("m_entao", 3, "então"), ("m_resposta", 3, "resposta"), ("m_ultimo", 3, "último"), ("v_esperando", 4, "esperando"), ("v_procurando", 4, "procurando"),
      ("a_comece", 5, "Comece"), ("a_resposta", 5, "resposta"), ("a_aceitou", 5, "aceitou"), ("a_sabado", 5, "sábado"), ("a_depois", 5, "Depois"), ("a_explique", 5, "explique"), ("d_primeira", 6, "primeira"), ("d_poupa", 6, "poupa"), ("d_decide", 6, "decide")],
   anc={"virada": "cue:v_esperando", "insight": "cue:a_comece", "resolucao": "cue:d_decide"}, pron={"BLUF": "blâf"}),
 "15": dict(ep="ATIVO-D1220-15", out="ATIVO_D1220_15", fn="ATIVO-D1220-15_quem_voce_conhece.md", tit="Quem você conhece?", formato="cartoon-explicativo", slot="15:00", trilha="T02",
   S=[("hook", "Se souber de alguém, me indica. O cliente sorri, diz que claro, e nunca indica ninguém.", "Se souber | de *alguém,* | me *indica.* | O cliente *sorri,* | diz que *claro,* | e *nunca* indica | *ninguém.*"),
      ("grande", "Não é má vontade. A pergunta é grande demais: alguém pode ser qualquer pessoa.", "Não é *má vontade.* | A pergunta | é *grande demais:* | *alguém* | pode ser | *qualquer pessoa.*"),
      ("memoria", "Quando a memória precisa procurar em todo mundo, ela não acha ninguém.", "Quando a *memória* | precisa procurar | em *todo mundo,* | ela não acha | *ninguém.*"),
      ("virada", "Uma pergunta com recorte traz um rosto na hora.", "Uma pergunta | com *recorte* | traz um *rosto* | na *hora.*"),
      ("acao", "Troque por: quem você conhece que paga aluguel e já pensou em comprar? Ou: alguém do seu trabalho está procurando casa?", "*Troque* por: | quem você *conhece* | que paga *aluguel* | e já pensou | em *comprar?* | Ou: | alguém do seu *trabalho* | está procurando *casa?*"),
      ("desfecho", "Quando a pergunta tem um recorte, a resposta tem um nome.", "Quando a pergunta | tem um *recorte,* | a resposta | tem um *nome.*")],
   M=[("h_alguem", 1, "alguém"), ("h_indica", 1, "indica"), ("h_sorri", 1, "sorri"), ("h_claro", 1, "claro"), ("h_nunca", 1, "nunca"), ("h_ninguem", 1, "ninguém"), ("g_vontade", 2, "vontade"), ("g_grande", 2, "grande"), ("g_alguem", 2, "alguém"), ("g_qualquer", 2, "qualquer"),
      ("m_memoria", 3, "memória"), ("m_todo", 3, "todo"), ("m_ninguem", 3, "ninguém"), ("v_recorte", 4, "recorte"), ("v_rosto", 4, "rosto"), ("v_hora", 4, "hora"),
      ("a_troque", 5, "Troque"), ("a_conhece", 5, "conhece"), ("a_aluguel", 5, "aluguel"), ("a_comprar", 5, "comprar"), ("a_trabalho", 5, "trabalho"), ("a_casa", 5, "casa"), ("d_recorte", 6, "recorte"), ("d_nome", 6, "nome")],
   anc={"virada": "cue:v_recorte", "insight": "cue:a_troque", "resolucao": "cue:d_nome"}, pron={}),
 "18": dict(ep="ATIVO-D1220-18", out="ATIVO_D1220_18", fn="ATIVO-D1220-18_a_vila_de_1917.md", tit="A vila de 1917", formato="maquete-3d", slot="18:00", trilha="T01",
   S=[("hook", "Em 1917, uma fábrica de São Paulo construiu uma vila inteira para os operários, com escola, armazém e farmácia na porta de casa.", "Em *1917,* | uma *fábrica* | de São Paulo | construiu uma *vila inteira* | para os *operários,* | com *escola,* | *armazém* | e *farmácia* | na porta de casa."),
      ("nome", "Era a Vila Maria Zélia. Tinha capela, escola para as crianças e armazém para as compras do mês, tudo a poucos passos.", "Era a *Vila Maria Zélia.* | Tinha *capela,* | *escola* | para as crianças | e *armazém* | para as compras do mês, | tudo a *poucos passos.*"),
      ("pe", "Mais de cem anos depois, a capela e muitas casas continuam de pé, no mesmo lugar.", "Mais de *cem anos* depois, | a *capela* | e muitas *casas* | continuam de *pé,* | no mesmo *lugar.*"),
      ("virada", "O cliente não compra só a casa. Compra os dez minutos em volta dela.", "O cliente | não compra | só a *casa.* | Compra os *dez minutos* | em *volta* dela."),
      ("acao", "Na visita, mostre o que fica a pé: padaria, farmácia, escola, ponto de ônibus. Se der, faça o caminho junto com ele.", "Na visita, | *mostre* | o que fica *a pé:* | *padaria,* | *farmácia,* | *escola,* | *ponto de ônibus.* | Se der, | faça o *caminho* | *junto* com ele."),
      ("desfecho", "O que fica perto de casa entra na rotina todos os dias.", "O que fica *perto* de casa | entra na *rotina* | *todos os dias.*")],
   M=[("h_1917", 1, "1917"), ("h_fabrica", 1, "fábrica"), ("h_vila", 1, "vila"), ("h_operarios", 1, "operários"), ("h_escola", 1, "escola"), ("h_armazem", 1, "armazém"), ("h_farmacia", 1, "farmácia"),
      ("n_zelia", 2, "Zélia"), ("n_capela", 2, "capela"), ("n_escola", 2, "escola"), ("n_armazem", 2, "armazém"), ("n_passos", 2, "passos"), ("p_cem", 3, "cem"), ("p_capela", 3, "capela"), ("p_casas", 3, "casas"), ("p_pe", 3, "pé"), ("p_lugar", 3, "lugar"),
      ("v_casa", 4, "casa"), ("v_dez", 4, "dez"), ("v_volta", 4, "volta"), ("a_mostre", 5, "mostre"), ("a_padaria", 5, "padaria"), ("a_farmacia", 5, "farmácia"), ("a_escola", 5, "escola"), ("a_ponto", 5, "ponto"), ("a_caminho", 5, "caminho"), ("a_junto", 5, "junto"),
      ("d_perto", 6, "perto"), ("d_rotina", 6, "rotina"), ("d_dias", 6, "dias")],
   anc={"virada": "cue:v_casa", "insight": "cue:a_mostre", "resolucao": "cue:d_dias"}, pron={"1917": "mil novecentos e dezessete"}),
 "21": dict(ep="ATIVO-D1220-21", out="ATIVO_D1220_21", fn="ATIVO-D1220-21_esse_bairro_e_seguro.md", tit="Esse bairro é seguro?", formato="pictograma-cinematografico", slot="21:00", trilha="T04",
   S=[("hook", "O cliente pergunta: esse bairro é seguro? E o corretor responde rápido: é tranquilo.", "O cliente pergunta: | esse *bairro* | é *seguro?* | E o corretor | responde *rápido:* | é *tranquilo.*"),
      ("semana", "Se acontecer alguma coisa na primeira semana, essa frase vira a palavra do corretor contra a experiência do cliente.", "Se *acontecer* | alguma coisa | na *primeira semana,* | essa *frase* vira | a palavra do *corretor* | *contra* | a *experiência* | do cliente."),
      ("rua", "Segurança muda de rua para rua, e de um horário para outro. Ninguém consegue prometer.", "Segurança *muda* | de *rua* para rua, | e de um *horário* | para outro. | *Ninguém* | consegue *prometer.*"),
      ("virada", "Em vez de dar opinião, entregue o jeito de conferir.", "Em vez de dar *opinião,* | entregue o *jeito* | de *conferir.*"),
      ("acao", "Sugira passar na rua à noite, conversar com o porteiro e com os vizinhos, e consultar os dados públicos de segurança do estado.", "*Sugira* | passar na rua | à *noite,* | conversar com o *porteiro* | e com os *vizinhos,* | e consultar | os *dados públicos* | de segurança | do estado."),
      ("desfecho", "O cliente decide pelo que viu, e confia em quem mostrou o caminho.", "O cliente *decide* | pelo que *viu,* | e *confia* | em quem mostrou | o *caminho.*")],
   M=[("h_bairro", 1, "bairro"), ("h_seguro", 1, "seguro"), ("h_rapido", 1, "rápido"), ("h_tranquilo", 1, "tranquilo"), ("s_acontecer", 2, "acontecer"), ("s_semana", 2, "semana"), ("s_frase", 2, "frase"), ("s_corretor", 2, "corretor"), ("s_contra", 2, "contra"), ("s_experiencia", 2, "experiência"),
      ("r_muda", 3, "muda"), ("r_rua", 3, "rua"), ("r_horario", 3, "horário"), ("r_ninguem", 3, "Ninguém"), ("r_prometer", 3, "prometer"), ("v_opiniao", 4, "opinião"), ("v_jeito", 4, "jeito"), ("v_conferir", 4, "conferir"),
      ("a_sugira", 5, "Sugira"), ("a_noite", 5, "noite"), ("a_porteiro", 5, "porteiro"), ("a_vizinhos", 5, "vizinhos"), ("a_dados", 5, "dados"), ("d_decide", 6, "decide"), ("d_viu", 6, "viu"), ("d_confia", 6, "confia"), ("d_caminho", 6, "caminho")],
   anc={"virada": "cue:v_opiniao", "insight": "cue:a_sugira", "resolucao": "cue:d_caminho"}, pron={}),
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
    build(d["ep"], d["out"], "D1220", ROT + d["fn"], d["tit"], d["S"], L, sfx, prog(d["M"][1][0], viradas[0], d["M"][-1][0]), {}, diag, apur, lead,
          formato=d["formato"], grade=GRADE, slot=d["slot"], cta_curta=True, trilha=d["trilha"], ancoras=d["anc"])
    ajusta(d["ep"], pron=d["pron"])


if __name__ == "__main__":
    for a in sys.argv[1:] or list(EPS):
        faz(a)
