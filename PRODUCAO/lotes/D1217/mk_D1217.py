"""Lote D1217 — grade PRODUCAO/grade/2026-12-17.json (6 slots). Roteiros aprovados por delegação (24/11/2026) em
ROTEIROS/ESTEIRA/2026-12-17/, CTA curta vigente. Uso (a partir de PRODUCAO/): python3 lotes/D1217/mk_D1217.py [08|10|12|15|18|21 ...]"""
import json, os, re, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "tools"))
from novo_episodio import build, fx  # noqa: E402

GRADE = "2026-12-17"
ROT = "ROTEIROS/ESTEIRA/2026-12-17/"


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
 "08": dict(ep="ATIVO-D1217-08", out="ATIVO_D1217_08", fn="ATIVO-D1217-08_a_divida_que_vem_junto.md", tit="A dívida que vem junto", formato="maquete-3d", slot="08:00", trilha="T04",
   S=[("hook", "E se, junto com a chave, o comprador recebesse a dívida do condomínio?", "E se, | junto com a *chave,* | o comprador | recebesse a *dívida* | do condomínio?"),
      ("lei", "Pela lei, quem compra o apartamento responde pelas dívidas de condomínio do vendedor, com multa e juros.", "Pela *lei,* | quem compra | o apartamento | *responde* | pelas dívidas de condomínio | do *vendedor,* | com *multa* e juros."),
      ("imovel", "A dívida não fica com a pessoa. Fica com o imóvel.", "A dívida | não fica | com a *pessoa.* | Fica com o *imóvel.*"),
      ("virada", "Quem confere antes não descobre depois.", "Quem *confere* antes | não *descobre* depois."),
      ("acao", "Antes da escritura, peça ao vendedor a declaração de quitação do condomínio, assinada pelo síndico ou pela administradora.", "Antes da *escritura,* | peça ao vendedor | a declaração | de *quitação* | do condomínio, | assinada pelo *síndico* | ou pela administradora."),
      ("desfecho", "Seu cliente recebe a chave, e só a chave.", "Seu cliente | recebe a *chave,* | e *só* a chave.")],
   M=[("h_chave", 1, "chave"), ("h_divida", 1, "dívida"), ("l_lei", 2, "lei"), ("l_responde", 2, "responde"), ("l_vendedor", 2, "vendedor"), ("l_multa", 2, "multa"), ("i_pessoa", 3, "pessoa"), ("i_imovel", 3, "imóvel"),
      ("v_confere", 4, "confere"), ("v_descobre", 4, "descobre"), ("a_escritura", 5, "escritura"), ("a_quitacao", 5, "quitação"), ("a_sindico", 5, "síndico"), ("d_chave", 6, "chave"), ("d_so", 6, "só")],
   anc={"virada": "cue:v_confere", "insight": "cue:a_escritura", "resolucao": "cue:d_so"}, pron={}),
 "10": dict(ep="ATIVO-D1217-10", out="ATIVO_D1217_10", fn="ATIVO-D1217-10_o_cachorro_na_visita.md", tit="O cachorro na visita", formato="cartoon-explicativo", slot="10:00", trilha="T01",
   S=[("hook", "A porta abriu, e o cachorro chegou antes do proprietário.", "A porta *abriu,* | e o *cachorro* | chegou antes | do *proprietário.*"),
      ("medo", "A cliente tinha medo, o filho se escondeu, e ninguém olhou mais nada.", "A cliente | tinha *medo,* | o filho | se *escondeu,* | e ninguém | olhou mais *nada.*"),
      ("cinco", "A visita durou cinco minutos, e o assunto foi o cachorro.", "A visita durou | *cinco minutos,* | e o assunto | foi o *cachorro.*"),
      ("virada", "Na visita, o protagonista é o imóvel.", "Na visita, | o *protagonista* | é o *imóvel.*"),
      ("acao", "Na véspera, combine com o proprietário onde o animal vai ficar durante a visita.", "Na *véspera,* | *combine* com o proprietário | onde o *animal* | vai ficar | durante a visita."),
      ("desfecho", "O cliente precisa lembrar da sala, não do susto.", "O cliente | precisa lembrar | da *sala,* | não do *susto.*")],
   M=[("h_abriu", 1, "abriu"), ("h_cachorro", 1, "cachorro"), ("h_proprietario", 1, "proprietário"), ("m_medo", 2, "medo"), ("m_escondeu", 2, "escondeu"), ("m_nada", 2, "nada"), ("c_cinco", 3, "cinco"), ("c_cachorro", 3, "cachorro"),
      ("v_protagonista", 4, "protagonista"), ("v_imovel", 4, "imóvel"), ("a_vespera", 5, "véspera"), ("a_combine", 5, "combine"), ("a_animal", 5, "animal"), ("d_sala", 6, "sala"), ("d_susto", 6, "susto")],
   anc={"virada": "cue:v_protagonista", "insight": "cue:a_vespera", "resolucao": "cue:d_susto"}, pron={}),
 "12": dict(ep="ATIVO-D1217-12", out="ATIVO_D1217_12", fn="ATIVO-D1217-12_o_lead_que_todos_viram.md", tit="O lead que todos viram", formato="pictograma-cinematografico", slot="12:00", trilha="T04",
   S=[("hook", "Num experimento de 1968, quem achava que estava sozinho ajudou quase sempre.", "Num experimento | de *1968,* | quem achava | que estava *sozinho* | *ajudou* | quase sempre."),
      ("numeros", "Oitenta e cinco por cento foram ajudar em menos de um minuto. Quando achavam que havia mais quatro pessoas ouvindo, só trinta e um por cento.", "*Oitenta e cinco por cento* | foram ajudar | em menos de *um minuto.* | Quando achavam | que havia mais | *quatro pessoas* ouvindo, | só *trinta e um por cento.*"),
      ("espera", "Quando todos veem, cada um espera o outro.", "Quando *todos* veem, | cada um | *espera* o outro."),
      ("virada", "Lead jogado no grupo da equipe é igual: todo mundo vê, ninguém responde.", "Lead jogado | no *grupo* da equipe | é igual: | todo mundo *vê,* | *ninguém* responde."),
      ("acao", "Todo lead que chega ao grupo precisa sair com um nome: quem responde.", "Todo lead | que chega ao grupo | precisa sair | com um *nome:* | *quem responde.*"),
      ("desfecho", "Responsabilidade dividida por todos fica com ninguém.", "Responsabilidade | dividida por *todos* | fica com *ninguém.*")],
   M=[("h_1968", 1, "1968"), ("h_sozinho", 1, "sozinho"), ("h_ajudou", 1, "ajudou"), ("n_oitenta", 2, "Oitenta"), ("n_minuto", 2, "minuto"), ("n_quatro", 2, "quatro"), ("n_trinta", 2, "trinta"), ("e_todos", 3, "todos"), ("e_espera", 3, "espera"),
      ("v_grupo", 4, "grupo"), ("v_ve", 4, "vê"), ("v_ninguem", 4, "ninguém"), ("a_lead", 5, "lead"), ("a_nome", 5, "nome"), ("a_quem", 5, "quem"), ("d_todos", 6, "todos"), ("d_ninguem", 6, "ninguém")],
   anc={"virada": "cue:v_grupo", "insight": "cue:a_nome", "resolucao": "cue:d_ninguem"}, pron={"1968": "mil novecentos e sessenta e oito"}),
 "15": dict(ep="ATIVO-D1217-15", out="ATIVO_D1217_15", fn="ATIVO-D1217-15_o_sofa_cabe.md", tit="O sofá cabe?", formato="planta-tecnica", slot="15:00", trilha="T02",
   S=[("hook", "O cliente gostou da sala, e perguntou: o meu sofá cabe aqui?", "O cliente | *gostou* da sala, | e perguntou: | o meu *sofá* | *cabe* aqui?"),
      ("duvida", "Ninguém sabia. E a dúvida foi embora com ele.", "Ninguém *sabia.* | E a *dúvida* | foi embora com ele."),
      ("compra", "O cliente não compra a sala vazia. Compra a sala com as coisas dele.", "O cliente não compra | a sala *vazia.* | Compra a sala | com as *coisas dele.*"),
      ("virada", "Uma medida responde mais que um elogio.", "Uma *medida* | responde mais | que um *elogio.*"),
      ("acao", "Antes da visita, peça as medidas dos móveis principais e leve uma trena.", "Antes da visita, | peça as *medidas* | dos *móveis* principais | e leve uma *trena.*"),
      ("desfecho", "Quando o sofá cabe, o cliente já se vê morando ali.", "Quando o sofá *cabe,* | o cliente | já se vê | *morando* ali.")],
   M=[("h_gostou", 1, "gostou"), ("h_sofa", 1, "sofá"), ("h_cabe", 1, "cabe"), ("u_sabia", 2, "sabia"), ("u_duvida", 2, "dúvida"), ("c_vazia", 3, "vazia"), ("c_coisas", 3, "coisas"),
      ("v_medida", 4, "medida"), ("v_elogio", 4, "elogio"), ("a_medidas", 5, "medidas"), ("a_moveis", 5, "móveis"), ("a_trena", 5, "trena"), ("d_cabe", 6, "cabe"), ("d_morando", 6, "morando")],
   anc={"virada": "cue:v_medida", "insight": "cue:a_medidas", "resolucao": "cue:d_morando"}, pron={}),
 "18": dict(ep="ATIVO-D1217-18", out="ATIVO_D1217_18", fn="ATIVO-D1217-18_o_mapa_da_bomba.md", tit="O mapa da bomba", formato="maquete-3d", slot="18:00", trilha="T03",
   S=[("hook", "Em 1854, um médico parou uma epidemia em Londres com um mapa.", "Em *1854,* | um *médico* | parou uma *epidemia* | em Londres | com um *mapa.*"),
      ("marcou", "John Snow marcou cada morte de cólera na casa onde aconteceu.", "John Snow | *marcou* | cada morte de *cólera* | na *casa* | onde aconteceu."),
      ("bomba", "No mapa, os pontos se juntavam em volta de uma bomba d'água. Na lista, ninguém tinha visto.", "No mapa, | os pontos se *juntavam* | em volta de uma *bomba d'água.* | Na *lista,* | ninguém tinha visto."),
      ("virada", "Lista mostra quantos. Mapa mostra onde.", "*Lista* mostra *quantos.* | *Mapa* mostra *onde.*"),
      ("acao", "Marque num mapa o bairro de cada lead e de cada venda dos últimos meses.", "*Marque* num mapa | o *bairro* | de cada *lead* | e de cada *venda* | dos últimos meses."),
      ("desfecho", "Você descobre onde vale a pena estar.", "Você *descobre* | onde vale a pena | *estar.*")],
   M=[("h_1854", 1, "1854"), ("h_medico", 1, "médico"), ("h_epidemia", 1, "epidemia"), ("h_mapa", 1, "mapa"), ("m_marcou", 2, "marcou"), ("m_colera", 2, "cólera"), ("m_casa", 2, "casa"), ("b_juntavam", 3, "juntavam"), ("b_bomba", 3, "bomba"), ("b_lista", 3, "lista"),
      ("v_lista", 4, "Lista"), ("v_mapa", 4, "Mapa"), ("v_onde", 4, "onde"), ("a_marque", 5, "Marque"), ("a_bairro", 5, "bairro"), ("a_lead", 5, "lead"), ("a_venda", 5, "venda"), ("d_descobre", 6, "descobre"), ("d_estar", 6, "estar")],
   anc={"virada": "cue:v_lista", "insight": "cue:a_marque", "resolucao": "cue:d_estar"}, pron={"1854": "mil oitocentos e cinquenta e quatro"}),
 "21": dict(ep="ATIVO-D1217-21", out="ATIVO_D1217_21", fn="ATIVO-D1217-21_segura_pra_mim.md", tit="Segura pra mim", formato="cartoon-explicativo", slot="21:00", trilha="T05",
   S=[("hook", "Segura pra mim até segunda?", "*Segura* pra mim | até *segunda?*"),
      ("sabado", "O corretor disse que sim. No sábado, chegou outra proposta, e o proprietário aceitou.", "O corretor | disse que *sim.* | No *sábado,* | chegou outra *proposta,* | e o proprietário | *aceitou.*"),
      ("papel", "Ninguém segura imóvel com promessa. Quem decide é o proprietário, com o que está no papel.", "Ninguém segura imóvel | com *promessa.* | Quem *decide* | é o proprietário, | com o que está | no *papel.*"),
      ("virada", "O que segura é a proposta.", "O que *segura* | é a *proposta.*"),
      ("acao", "Quando o cliente pedir para segurar, oriente uma proposta por escrito, com valor, prazo e condições, e leve ao proprietário.", "Quando o cliente | pedir para segurar, | oriente uma proposta | por *escrito,* | com *valor,* | *prazo* | e *condições,* | e leve ao proprietário."),
      ("desfecho", "Quem promete o que não controla perde o cliente e a venda.", "Quem *promete* | o que não *controla* | perde o cliente | e a *venda.*")],
   M=[("h_segura", 1, "Segura"), ("h_segunda", 1, "segunda"), ("s_sim", 2, "sim"), ("s_sabado", 2, "sábado"), ("s_proposta", 2, "proposta"), ("s_aceitou", 2, "aceitou"), ("p_promessa", 3, "promessa"), ("p_decide", 3, "decide"), ("p_papel", 3, "papel"),
      ("v_segura", 4, "segura"), ("v_proposta", 4, "proposta"), ("a_escrito", 5, "escrito"), ("a_valor", 5, "valor"), ("a_prazo", 5, "prazo"), ("a_condicoes", 5, "condições"), ("d_promete", 6, "promete"), ("d_controla", 6, "controla"), ("d_venda", 6, "venda")],
   anc={"virada": "cue:v_segura", "insight": "cue:a_escrito", "resolucao": "cue:d_venda"}, pron={}),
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
    build(d["ep"], d["out"], "D1217", ROT + d["fn"], d["tit"], d["S"], L, sfx, prog(d["M"][1][0], viradas[0], d["M"][-1][0]), {}, diag, apur, lead,
          formato=d["formato"], grade=GRADE, slot=d["slot"], cta_curta=True, trilha=d["trilha"], ancoras=d["anc"])
    ajusta(d["ep"], pron=d["pron"])


if __name__ == "__main__":
    for a in sys.argv[1:] or list(EPS):
        faz(a)
