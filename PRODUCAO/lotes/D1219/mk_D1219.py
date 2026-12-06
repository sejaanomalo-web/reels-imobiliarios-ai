"""Lote D1219 — grade PRODUCAO/grade/2026-12-19.json (6 slots). Roteiros aprovados por delegação (24/11/2026) em
ROTEIROS/ESTEIRA/2026-12-19/, CTA curta vigente. Uso (a partir de PRODUCAO/): python3 lotes/D1219/mk_D1219.py [08|10|12|15|18|21 ...]"""
import json, os, re, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..", "tools"))
from novo_episodio import build, fx  # noqa: E402

GRADE = "2026-12-19"
ROT = "ROTEIROS/ESTEIRA/2026-12-19/"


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
 "08": dict(ep="ATIVO-D1219-08", out="ATIVO_D1219_08", fn="ATIVO-D1219-08_o_dono_que_nao_mora.md", tit="O dono que não mora", formato="pictograma-cinematografico", slot="08:00", trilha="T01",
   S=[("hook", "E se o cliente comprasse a casa, pagasse tudo, e não pudesse morar nela?", "E se o cliente | comprasse a *casa,* | *pagasse* tudo, | e não pudesse | *morar* nela?"),
      ("usufruto", "Isso acontece quando a matrícula tem usufruto. É comum quando os pais doam o imóvel aos filhos e ficam com o direito de usar.", "Isso acontece | quando a *matrícula* | tem *usufruto.* | É comum quando os *pais* | *doam* o imóvel | aos *filhos* | e ficam com o direito | de *usar.*"),
      ("dono", "O filho é o dono. Mas quem mora, aluga e decide o uso é o pai, até morrer ou renunciar.", "O filho | é o *dono.* | Mas quem *mora,* | *aluga* | e decide o uso | é o *pai,* | até morrer | ou *renunciar.*"),
      ("virada", "Ser dono e poder morar são duas coisas diferentes.", "Ser *dono* | e poder *morar* | são duas coisas | *diferentes.*"),
      ("acao", "Na captação, leia a matrícula atualizada e procure a palavra usufruto. Se tiver, o usufrutuário precisa renunciar junto com a venda.", "Na *captação,* | leia a *matrícula* atualizada | e procure a palavra | *usufruto.* | Se tiver, | o usufrutuário | precisa *renunciar* | junto com a *venda.*"),
      ("desfecho", "Quem lê antes vende a casa inteira, e não só o papel.", "Quem *lê antes* | vende a casa *inteira,* | e não só | o *papel.*")],
   M=[("h_casa", 1, "casa"), ("h_pagasse", 1, "pagasse"), ("h_morar", 1, "morar"), ("u_matricula", 2, "matrícula"), ("u_usufruto", 2, "usufruto"), ("u_pais", 2, "pais"), ("u_filhos", 2, "filhos"), ("u_usar", 2, "usar"),
      ("o_dono", 3, "dono"), ("o_mora", 3, "mora"), ("o_pai", 3, "pai"), ("o_renunciar", 3, "renunciar"), ("v_dono", 4, "dono"), ("v_morar", 4, "morar"), ("v_diferentes", 4, "diferentes"),
      ("a_captacao", 5, "captação"), ("a_matricula", 5, "matrícula"), ("a_usufruto", 5, "usufruto"), ("a_renunciar", 5, "renunciar"), ("a_venda", 5, "venda"), ("d_le", 6, "lê"), ("d_inteira", 6, "inteira"), ("d_papel", 6, "papel")],
   anc={"virada": "cue:v_dono", "insight": "cue:a_captacao", "resolucao": "cue:d_papel"}, pron={}),
 "10": dict(ep="ATIVO-D1219-10", out="ATIVO_D1219_10", fn="ATIVO-D1219-10_a_luz_cortada.md", tit="A luz cortada", formato="cartoon-explicativo", slot="10:00", trilha="T05",
   S=[("hook", "Visita às sete da noite. O corretor abre a porta, aperta o interruptor, e nada.", "Visita | às *sete* da noite. | O corretor | abre a *porta,* | aperta o *interruptor,* | e *nada.*"),
      ("vazio", "O imóvel estava vazio há meses. A luz tinha sido desligada.", "O imóvel | estava *vazio* | há meses. | A *luz* | tinha sido *desligada.*"),
      ("lanterna", "A visita foi feita com a lanterna do celular. O cliente não viu a sala, não viu o banheiro, e foi embora.", "A visita foi feita | com a *lanterna* | do celular. | O cliente | não viu a *sala,* | não viu o *banheiro,* | e foi *embora.*"),
      ("virada", "Imóvel vazio não avisa que está no escuro.", "Imóvel *vazio* | não *avisa* | que está no *escuro.*"),
      ("acao", "Na véspera, confirme com o proprietário se a luz e a água estão ligadas. E chegue antes, para testar os interruptores e abrir as janelas.", "Na *véspera,* | confirme com o proprietário | se a *luz* | e a *água* | estão ligadas. | E chegue *antes,* | para *testar* os interruptores | e abrir as *janelas.*"),
      ("desfecho", "Cliente que enxerga o imóvel consegue se imaginar morando nele.", "Cliente que *enxerga* | o imóvel | consegue se *imaginar* | morando nele.")],
   M=[("h_sete", 1, "sete"), ("h_porta", 1, "porta"), ("h_interruptor", 1, "interruptor"), ("h_nada", 1, "nada"), ("z_vazio", 2, "vazio"), ("z_luz", 2, "luz"), ("z_desligada", 2, "desligada"),
      ("l_lanterna", 3, "lanterna"), ("l_sala", 3, "sala"), ("l_banheiro", 3, "banheiro"), ("l_embora", 3, "embora"), ("v_vazio", 4, "vazio"), ("v_avisa", 4, "avisa"), ("v_escuro", 4, "escuro"),
      ("a_vespera", 5, "véspera"), ("a_luz", 5, "luz"), ("a_agua", 5, "água"), ("a_antes", 5, "antes"), ("a_testar", 5, "testar"), ("a_janelas", 5, "janelas"), ("d_enxerga", 6, "enxerga"), ("d_imaginar", 6, "imaginar")],
   anc={"virada": "cue:v_vazio", "insight": "cue:a_vespera", "resolucao": "cue:d_imaginar"}, pron={}),
 "12": dict(ep="ATIVO-D1219-12", out="ATIVO_D1219_12", fn="ATIVO-D1219-12_a_pedra_do_aviso.md", tit="A pedra do aviso", formato="maquete-3d", slot="12:00", trilha="T02",
   S=[("hook", "No Japão, uma pedra numa encosta diz: não construa casas abaixo deste ponto.", "No *Japão,* | uma *pedra* | numa encosta diz: | não construa casas | *abaixo* | deste *ponto.*"),
      ("vila", "Quem deixou o aviso foram os moradores de uma vila chamada Aneyoshi, destruída mais de uma vez por tsunamis.", "Quem deixou o *aviso* | foram os *moradores* | de uma vila | chamada *Aneyoshi,* | *destruída* | mais de uma vez | por *tsunamis.*"),
      ("onda", "Em 2011, a onda subiu a encosta e parou abaixo da pedra. As casas construídas acima ficaram de pé.", "Em *2011,* | a *onda* | subiu a encosta | e *parou* | abaixo da pedra. | As casas | construídas *acima* | ficaram de *pé.*"),
      ("virada", "O terreno tem memória. E quem mora perto costuma saber.", "O terreno | tem *memória.* | E quem mora *perto* | costuma *saber.*"),
      ("acao", "Antes de anunciar, pergunte aos vizinhos se a rua alaga na chuva forte, e veja se a prefeitura tem mapa de áreas de risco.", "Antes de *anunciar,* | pergunte aos *vizinhos* | se a rua *alaga* | na chuva forte, | e veja se a *prefeitura* | tem *mapa* | de áreas de risco."),
      ("desfecho", "Melhor ouvir o aviso antes do que a água depois.", "Melhor ouvir | o *aviso* antes | do que a *água* | depois.")],
   M=[("h_japao", 1, "Japão"), ("h_pedra", 1, "pedra"), ("h_abaixo", 1, "abaixo"), ("h_ponto", 1, "ponto"), ("i_aviso", 2, "aviso"), ("i_moradores", 2, "moradores"), ("i_aneyoshi", 2, "Aneyoshi"), ("i_destruida", 2, "destruída"), ("i_tsunamis", 2, "tsunamis"),
      ("o_onda", 3, "onda"), ("o_parou", 3, "parou"), ("o_acima", 3, "acima"), ("o_pe", 3, "pé"), ("v_memoria", 4, "memória"), ("v_perto", 4, "perto"), ("v_saber", 4, "saber"),
      ("a_anunciar", 5, "anunciar"), ("a_vizinhos", 5, "vizinhos"), ("a_alaga", 5, "alaga"), ("a_prefeitura", 5, "prefeitura"), ("a_mapa", 5, "mapa"), ("d_aviso", 6, "aviso"), ("d_agua", 6, "água")],
   anc={"virada": "cue:v_memoria", "insight": "cue:a_anunciar", "resolucao": "cue:d_agua"}, pron={"Aneyoshi": "Anêiôxi"}),
 "15": dict(ep="ATIVO-D1219-15", out="ATIVO_D1219_15", fn="ATIVO-D1219-15_trinta_dias_depois.md", tit="Trinta dias depois", formato="planta-tecnica", slot="15:00", trilha="T05",
   S=[("hook", "Quando a venda termina para você, a mudança começa para o cliente.", "Quando a *venda* | termina para você, | a *mudança* | começa | para o *cliente.*"),
      ("mes", "No primeiro mês, aparece tudo: o chuveiro que não esquenta, a tomada que não funciona, a chave do portão que ninguém entregou.", "No primeiro *mês,* | aparece *tudo:* | o *chuveiro* | que não esquenta, | a *tomada* | que não funciona, | a *chave* do portão | que ninguém entregou."),
      ("sumiu", "E é aí que muita gente já sumiu.", "E é *aí* | que muita gente | já *sumiu.*"),
      ("virada", "O cliente lembra de quem apareceu depois da assinatura.", "O cliente *lembra* | de quem *apareceu* | depois da *assinatura.*"),
      ("acao", "Trinta dias depois da mudança, mande uma mensagem: o que ficou faltando na casa? E tenha um eletricista e um chaveiro de confiança para indicar.", "*Trinta dias* | depois da mudança, | mande uma *mensagem:* | o que ficou *faltando* | na casa? | E tenha um *eletricista* | e um *chaveiro* | de confiança | para indicar."),
      ("desfecho", "A próxima venda começa no fim da última.", "A *próxima* venda | começa | no *fim* da última.")],
   M=[("h_venda", 1, "venda"), ("h_mudanca", 1, "mudança"), ("h_cliente", 1, "cliente"), ("m_mes", 2, "mês"), ("m_chuveiro", 2, "chuveiro"), ("m_tomada", 2, "tomada"), ("m_chave", 2, "chave"),
      ("s_ai", 3, "aí"), ("s_sumiu", 3, "sumiu"), ("v_lembra", 4, "lembra"), ("v_apareceu", 4, "apareceu"), ("v_assinatura", 4, "assinatura"),
      ("a_trinta", 5, "Trinta"), ("a_mensagem", 5, "mensagem"), ("a_faltando", 5, "faltando"), ("a_eletricista", 5, "eletricista"), ("a_chaveiro", 5, "chaveiro"), ("d_proxima", 6, "próxima"), ("d_fim", 6, "fim")],
   anc={"virada": "cue:v_lembra", "insight": "cue:a_trinta", "resolucao": "cue:d_fim"}, pron={}),
 "18": dict(ep="ATIVO-D1219-18", out="ATIVO_D1219_18", fn="ATIVO-D1219-18_a_placa_na_fachada.md", tit="A placa na fachada", formato="pictograma-cinematografico", slot="18:00", trilha="T04",
   S=[("hook", "Em 1666, Londres pegou fogo por dias, e milhares de casas viraram cinza.", "Em *1666,* | *Londres* | pegou *fogo* por dias, | e *milhares* de casas | viraram *cinza.*"),
      ("seguro", "Poucos anos depois, surgiu ali um dos primeiros seguros contra incêndio para casas.", "Poucos anos depois, | surgiu ali | um dos *primeiros* | *seguros* | contra *incêndio* | para casas."),
      ("placa", "A casa segurada ganhava uma placa de metal na fachada, e a brigada da seguradora sabia onde apagar o fogo.", "A casa *segurada* | ganhava uma *placa* | de metal na fachada, | e a *brigada* | da seguradora | sabia *onde* | apagar o fogo."),
      ("virada", "A placa respondia uma pergunta que ainda existe: quem cobre esta casa?", "A placa respondia | uma *pergunta* | que ainda *existe:* | quem *cobre* | esta casa?"),
      ("acao", "No aluguel, a lei põe o seguro contra fogo com o proprietário, a não ser que o contrato diga outra coisa. Escreva no contrato quem paga.", "No *aluguel,* | a *lei* põe | o seguro contra fogo | com o *proprietário,* | a não ser que o contrato | diga *outra coisa.* | *Escreva* no contrato | quem *paga.*"),
      ("desfecho", "Combinado no papel, o seguro não vira briga depois do problema.", "Combinado | no *papel,* | o seguro | não vira *briga* | depois do problema.")],
   M=[("h_1666", 1, "1666"), ("h_londres", 1, "Londres"), ("h_fogo", 1, "fogo"), ("h_milhares", 1, "milhares"), ("h_cinza", 1, "cinza"), ("s_primeiros", 2, "primeiros"), ("s_seguros", 2, "seguros"), ("s_incendio", 2, "incêndio"),
      ("p_segurada", 3, "segurada"), ("p_placa", 3, "placa"), ("p_brigada", 3, "brigada"), ("p_onde", 3, "onde"), ("v_pergunta", 4, "pergunta"), ("v_existe", 4, "existe"), ("v_cobre", 4, "cobre"),
      ("a_aluguel", 5, "aluguel"), ("a_lei", 5, "lei"), ("a_proprietario", 5, "proprietário"), ("a_outra", 5, "outra"), ("a_escreva", 5, "Escreva"), ("a_paga", 5, "paga"), ("d_papel", 6, "papel"), ("d_briga", 6, "briga")],
   anc={"virada": "cue:v_pergunta", "insight": "cue:a_aluguel", "resolucao": "cue:d_briga"}, pron={"1666": "mil seiscentos e sessenta e seis"}),
 "21": dict(ep="ATIVO-D1219-21", out="ATIVO_D1219_21", fn="ATIVO-D1219-21_como_e_mesmo_o_seu_nome.md", tit="Como é mesmo o seu nome?", formato="cartoon-explicativo", slot="21:00", trilha="T01",
   S=[("hook", "Oi, tudo bem? E o corretor travou. Tinha esquecido o nome do cliente.", "Oi, | tudo *bem?* | E o corretor *travou.* | Tinha *esquecido* | o *nome* do cliente."),
      ("segunda", "Era a segunda conversa. O cliente lembrava de tudo que tinha contado. O corretor, nem do nome.", "Era a *segunda* conversa. | O cliente *lembrava* | de tudo | que tinha contado. | O corretor, | *nem do nome.*"),
      ("estudo", "E o nome pesa. Num estudo clássico, cerca de um terço das pessoas ouviu o próprio nome numa conversa que tinham mandado ignorar.", "E o nome *pesa.* | Num *estudo* clássico, | cerca de *um terço* | das pessoas | ouviu o *próprio nome* | numa conversa | que tinham mandado *ignorar.*"),
      ("virada", "O nome é a palavra que a pessoa mais escuta. E a primeira que percebe quando falta.", "O nome é a palavra | que a pessoa | mais *escuta.* | E a primeira | que *percebe* | quando *falta.*"),
      ("acao", "Logo depois do primeiro contato, anote na ficha o nome e um detalhe: o filho, o cachorro, o trabalho novo.", "Logo depois | do primeiro *contato,* | *anote* na ficha | o *nome* | e um *detalhe:* | o filho, | o cachorro, | o trabalho novo."),
      ("desfecho", "Na próxima mensagem, comece pelo nome. Ele vai notar.", "Na próxima mensagem, | *comece* pelo nome. | Ele vai *notar.*")],
   M=[("h_bem", 1, "bem"), ("h_travou", 1, "travou"), ("h_esquecido", 1, "esquecido"), ("h_nome", 1, "nome"), ("g_segunda", 2, "segunda"), ("g_lembrava", 2, "lembrava"), ("g_nem", 2, "nem"),
      ("e_pesa", 3, "pesa"), ("e_estudo", 3, "estudo"), ("e_terco", 3, "terço"), ("e_proprio", 3, "próprio"), ("e_ignorar", 3, "ignorar"), ("v_escuta", 4, "escuta"), ("v_percebe", 4, "percebe"), ("v_falta", 4, "falta"),
      ("a_contato", 5, "contato"), ("a_anote", 5, "anote"), ("a_nome", 5, "nome"), ("a_detalhe", 5, "detalhe"), ("a_cachorro", 5, "cachorro"), ("d_comece", 6, "comece"), ("d_notar", 6, "notar")],
   anc={"virada": "cue:v_escuta", "insight": "cue:a_contato", "resolucao": "cue:d_notar"}, pron={}),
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
    build(d["ep"], d["out"], "D1219", ROT + d["fn"], d["tit"], d["S"], L, sfx, prog(d["M"][1][0], viradas[0], d["M"][-1][0]), {}, diag, apur, lead,
          formato=d["formato"], grade=GRADE, slot=d["slot"], cta_curta=True, trilha=d["trilha"], ancoras=d["anc"])
    ajusta(d["ep"], pron=d["pron"])


if __name__ == "__main__":
    for a in sys.argv[1:] or list(EPS):
        faz(a)
