# Documento de jogo

> Contém surpresas da história.

## Resumo

| Campo      | Definição                                                        |
| ---------- | ---------------------------------------------------------------- |
| Nome       | Nosso Turno. Vira **Turno em Dobro** quando a surpresa acontece  |
| Gênero     | Narrativa cooperativa com tarefas curtas e gestão leve da rotina |
| Plataforma | Navegador de celular, em retrato (instalável)                    |
| Jogadores  | 2, no mesmo aparelho                                             |
| Público    | Um casal esperando o primeiro filho                              |
| Duração    | História: estimativa de 25 a 40 min. Platina: várias sessões     |
| Idioma     | Português do Brasil                                              |

## Visão

Um presente para Lucas e Larissa, que serão pais pela primeira vez. O jogo acompanha o casal do
teste de farmácia ao primeiro aniversário e continua como uma casa que eles podem mobiliar e viver.
Os dois bebês são uma invenção do jogo: o casal só descobre no ultrassom do capítulo 1.

## Pilares

1. **Juntos, num celular só.** Todo momento deixa claro de quem é a vez, ou pede os dois ao mesmo
   tempo.
2. **Carinho antes de desafio.** Não se perde. Errar gera uma cena, não uma punição.
3. **Rotina como história.** As tarefas são o enredo: divisão justa, cansaço, conversa e
   reconciliação.
4. **Informação que protege.** O que o jogo ensina sobre bebês segue orientações da pediatria
   ([fontes](SAUDE.md)).
5. **Surpresa preservada.** Nada antes do ultrassom mostra ou sugere que são dois: título, menus,
   cartões, conquistas e diário se revelam junto com a história.

## Personagens

| Nome        | Papel          | Visual                                              |
| ----------- | -------------- | --------------------------------------------------- |
| Lucas       | Pai, pedreiro  | Moreno, careca, barba. Capacete no trabalho         |
| Larissa     | Mãe, atendente | Branca, cabelo escuro cacheado. Jaleco na farmácia  |
| Joel        | Bebê           | Azul                                                |
| Ellie       | Bebê           | Rosa, laço, cílios e brinquinhos                    |
| Neneco      | Pai do Lucas   | Mestre de obras, cabelo branco curto, pele queimada |
| Flávia      | Mãe do Lucas   | Morena, cabelo liso curto na altura do ombro        |
| Alessandra  | Mãe da Larissa | Parecida com a filha                                |
| Assis       | Pai da Larissa | Bigode, jeito brincalhão                            |
| Dra. Marina | Pediatra       | Aparece no hospital e em mensagens no celular       |

Os avós paternos são separados entre si, assim como os maternos. Eles aparecem juntos nas visitas,
festas e domingos, sem formar casais.

Apelidos do casal: "meu nego" e "minha nega".

## Ciclo de jogo

**História:** cartão de capítulo → cenas com diálogo → tarefa de um ou dos dois → consequência →
foto no diário.

**Depois da história:** dividir o dia na geladeira → cuidar da manhã → trabalho ou visita (e um
marco novo) → ninar → conversa no sofá → pagamento a cada 5 dias → casa (loja, passeios, sonhos,
diário).

## Controles e gestos

| Gesto                  | Onde aparece                                          |
| ---------------------- | ----------------------------------------------------- |
| Tocar                  | Diálogos, escolhas, martelar, tijolos, tapinhas       |
| Arrastar               | Nivelar, pintar, mala, contas, berço, roupas no varal |
| Segurar e soltar       | Teste, respiração, café, mamada                       |
| Girar                  | Massagem de cólica, mexer a panela                    |
| Seguir o ritmo         | Ninar                                                 |
| Dois dedos, um de cada | Envelope, parto, vela de um ano, brindes e dança      |
| Passar o celular       | Cartão em tela cheia com o nome e a cor de quem joga  |

Os gestos individuais usam um dedo só, para caber em uma mão. Trabalho pesado fica com o Lucas e a
Larissa participa de tarefas leves durante a gestação.

## Interface

- **Canvas lógico** de 180 px de largura e altura entre 320 e 392 px, ampliado sem suavização.
- **Três zonas:** barra superior (corações, dinheiro, tempo, pausa), cena e painel.
- **Painel:** etiqueta colorida só com o nome de quem age, seguida do texto. Sem retratos ou
  emojis nas instruções.
- **Cor como linguagem:** laranja Lucas, verde-água Larissa, roxo os dois.
- **Fonte própria** em pixel, com todos os acentos do português.
- **Menus:** título que muda com o progresso, pausa (continuar, pular tarefa, ajustes, início),
  ajustes (música, efeitos, texto rápido, vibração, apagar progresso com confirmação), diário,
  capítulos, loja.

## Arte

Pixel art desenhada por código, com luz vinda de cima à esquerda, contorno colorido (tom escuro da
cor vizinha, não preto) e sombras com desvio de matiz. Personagens têm respiração, passos,
expressões e roupas por contexto: casa, pijama, trabalho, passeio, festa, hospital.

## Áudio

Tudo sintetizado em tempo real com a Web Audio API.

- **Música original** em quatro climas (casa, título, festa, hospital) com violão dedilhado
  (Karplus-Strong), e caixinha de música à noite. Volume baixo para não competir com a conversa.
- **Efeitos:** toques, acertos, ferramentas, choro, arroto, moedas e uma "voz" por personagem.

Nenhuma música de terceiros é usada ou imitada.

## Retenção depois da história

- 27 fotos no diário, todas com o Lucas e a Larissa.
- [35 conquistas](CONQUISTAS.md), com platina que libera roupas e uma carta.
- Sete marcos do segundo ano, um por dia.
- Loja, passeios e três grandes sonhos ([economia](ECONOMIA.md)).
- Três finais de noite, conforme a divisão das tarefas do dia.

## Fora do escopo desta versão

- Jogo em dois aparelhos ao mesmo tempo.
- Outros idiomas.
- Sincronização de progresso entre aparelhos.
