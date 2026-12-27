# python3 scripts/instagram/grandes-dias.py: junta as festas da Igreja e as do RN (grandes-dias-rn.json) e escreve grandes-dias-2027.json e GRANDES-DIAS-2027.md
# peso 1 = dia cheio (bom dia, história, frase, vídeo e oração); 2 = vídeo especial e post; 3 = entra no santo do dia e no Reels das 17:40
import datetime, json, os

AQUI = os.path.dirname(os.path.abspath(__file__))
SAIDA = os.path.join(AQUI, "../../docs/marca/instagram/grandes-dias-2027.json")
RN = os.path.join(AQUI, "../../docs/marca/instagram/grandes-dias-rn.json")

IGREJA = """
01-01 1 senhora Santa Maria, Mãe de Deus, e Ano Novo
01-03 1 senhor Epifania do Senhor
01-10 2 senhor Batismo do Senhor
01-20 2 santo São Sebastião
01-25 3 santo Conversão de São Paulo
01-28 3 santo São Tomás de Aquino
01-31 3 santo São João Bosco
02-02 2 senhora Apresentação do Senhor, Nossa Senhora das Candeias e dos Navegantes
02-03 2 santo São Brás
02-10 1 senhor Quarta-feira de Cinzas
02-11 2 senhora Nossa Senhora de Lourdes, Dia Mundial do Doente
02-22 3 igreja Cátedra de São Pedro
03-19 1 santo São José
03-21 1 senhor Domingo de Ramos
03-22 1 senhor Segunda-feira Santa
03-23 1 senhor Terça-feira Santa
03-24 1 senhor Quarta-feira Santa
03-25 1 senhor Quinta-feira Santa
03-26 1 senhor Sexta-feira da Paixão
03-27 1 senhor Sábado Santo
03-28 1 senhor Páscoa da Ressurreição
04-04 1 senhor Domingo da Divina Misericórdia
04-05 2 senhora Anunciação do Senhor
04-23 2 santo São Jorge
04-26 3 senhora Nossa Senhora do Bom Conselho
04-29 3 santo Santa Catarina de Sena
05-01 2 santo São José Operário
05-08 3 senhora Nossa Senhora de Luján e do Rosário de Pompeia
05-09 2 senhor Ascensão do Senhor e Dia das Mães
05-13 1 senhora Nossa Senhora de Fátima
05-16 1 senhor Pentecostes
05-17 3 senhora Maria, Mãe da Igreja
05-22 1 santo Santa Rita de Cássia
05-23 2 senhor Santíssima Trindade
05-24 2 senhora Nossa Senhora Auxiliadora
05-26 3 senhora Nossa Senhora de Caravaggio
05-27 1 senhor Corpus Christi
05-31 2 senhora Visitação de Nossa Senhora
06-04 1 senhor Sagrado Coração de Jesus
06-05 2 senhora Imaculado Coração de Maria
06-09 3 santo São José de Anchieta
06-13 1 santo Santo Antônio
06-24 1 santo São João Batista
06-27 2 senhora Nossa Senhora do Perpétuo Socorro
06-29 3 santo Dia de São Pedro (a missa passa para 4/7 no Brasil)
07-04 2 santo São Pedro e São Paulo
07-09 3 santo Santa Paulina
07-11 2 santo São Bento
07-16 1 senhora Nossa Senhora do Carmo
07-22 3 santo Santa Maria Madalena
07-25 3 santo São Cristóvão e São Tiago
07-26 1 santo Sant'Ana e São Joaquim
07-29 3 santo Santos Marta, Maria e Lázaro
07-31 3 santo Santo Inácio de Loyola
08-04 2 santo São João Maria Vianney, dia do padre
08-05 3 senhora Nossa Senhora das Neves
08-06 2 senhor Transfiguração do Senhor
08-08 2 igreja Dia dos Pais
08-10 3 santo São Lourenço
08-11 2 santo Santa Clara
08-13 2 santo Santa Dulce dos Pobres
08-15 1 senhora Assunção de Nossa Senhora
08-16 3 santo São Roque
08-22 2 senhora Nossa Senhora Rainha
08-27 2 santo Santa Mônica
08-28 2 santo Santo Agostinho
09-08 2 senhora Natividade de Nossa Senhora
09-14 2 senhor Exaltação da Santa Cruz
09-15 1 senhora Nossa Senhora das Dores
09-19 3 senhora Nossa Senhora da Salete
09-23 2 santo São Pio de Pietrelcina
09-24 3 senhora Nossa Senhora das Mercês
09-26 3 santo São Cosme e São Damião
09-27 3 santo São Vicente de Paulo
09-29 1 santo São Miguel, São Gabriel e São Rafael
09-30 3 santo São Jerônimo, dia da Bíblia
10-01 1 santo Santa Teresinha
10-02 2 santo Santos Anjos da Guarda
10-04 1 santo São Francisco de Assis
10-05 3 santo São Benedito e Santa Faustina
10-07 1 senhora Nossa Senhora do Rosário
10-10 2 senhora Círio de Nazaré
10-12 1 senhora Nossa Senhora Aparecida
10-15 2 santo Santa Teresa de Ávila
10-16 3 santo Santa Edwiges
10-18 3 senhora São Lucas e Mãe Rainha de Schoenstatt
10-22 2 santo São João Paulo II
10-25 2 santo Frei Galvão
10-28 2 santo São Judas Tadeu
11-02 1 igreja Fiéis Defuntos
11-07 2 igreja Todos os Santos
11-14 3 igreja Dia Mundial dos Pobres
11-15 3 senhora Nossa Senhora do Rocio
11-21 1 senhor Cristo Rei
11-22 3 santo Santa Cecília
11-27 1 senhora Nossa Senhora das Graças
11-28 1 senhor Primeiro domingo do Advento
12-04 3 santo Santa Bárbara
12-06 3 santo São Nicolau
12-08 1 senhora Imaculada Conceição
12-09 3 santo São Juan Diego
12-10 3 senhora Nossa Senhora de Loreto
12-12 1 senhora Nossa Senhora de Guadalupe
12-13 1 santo Santa Luzia
12-18 3 senhora Nossa Senhora do Ó
12-24 1 senhor Véspera de Natal
12-25 1 senhor Natal do Senhor
12-26 2 senhor Sagrada Família
12-28 3 santo Santos Inocentes
12-31 1 igreja Ação de graças pelo ano
"""

dias = []
for linha in IGREJA.strip().splitlines():
    data, peso, tipo, nome = linha.split(" ", 3)
    dias.append({"data": "2027-" + data, "peso": int(peso), "tipo": tipo, "nome": nome})
if os.path.exists(RN):
    dias += json.load(open(RN, encoding="utf-8"))
dias.sort(key=lambda d: (d["data"], d["peso"]))
with open(SAIDA, "w", encoding="utf-8") as f:
    f.write("[\n" + ",\n".join("  " + json.dumps(d, ensure_ascii=False) for d in dias) + "\n]\n")
print(len(dias), "grandes dias;", sum(d["peso"] == 1 for d in dias), "de peso 1")

MESES = "Janeiro Fevereiro Março Abril Maio Junho Julho Agosto Setembro Outubro Novembro Dezembro".split()
SEMANA = "seg ter qua qui sex sáb dom".split()
TRATO = {1: "Dia cheio", 2: "Dia importante", 3: "Lembrança"}
md = ["# Os grandes dias de 2027", "", "Pedido do dono (27/12/2026): nenhuma festa da Igreja, de Nossa Senhora, dos santos importantes, do Rio Grande do Norte ou de Natal pode passar em branco. Este arquivo é gerado por `scripts/instagram/grandes-dias.py`; o que falta em cada dia sai em `node scripts/instagram/conferir-agenda.mjs`.", "",
      "- **Dia cheio:** bom dia (07:10), oração nos stories (11:10), frase (13:40) e vídeo em desenho (19:20), além da grade normal.", "- **Dia importante:** bom dia (07:10) e vídeo em desenho (19:20).", "- **Lembrança:** o santo do dia (08:40 e 12:40), que o robô faz sozinho, ou uma menção na legenda.", "", "Data móvel ou calculada, feriado e fonte de cada festa do RN estão em `grandes-dias-rn.json`. Festa com `duvida` ali é conferida de novo antes de publicar.", ""]
for m, nome in enumerate(MESES, 1):
    md += ["## " + nome, "", "| Dia | Festa | Como tratamos |", "|---|---|---|"]
    for d in dias:
        q = datetime.date.fromisoformat(d["data"])
        if q.month == m:
            f = d["nome"] + (f", {d['lugar']}" if d.get("lugar") else "")
            md.append(f"| {SEMANA[q.weekday()]} {q.day}/{q.month} | {'**' + f + '**' if d['peso'] == 1 else f} | {TRATO[d['peso']]} |")
    md.append("")
open(os.path.join(os.path.dirname(SAIDA), "GRANDES-DIAS-2027.md"), "w", encoding="utf-8").write("\n".join(md))
