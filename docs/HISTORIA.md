# História

> Contém todas as surpresas. Quem vai jogar não deve ler.

## Capítulos

A lista vive em `js/historia/indice.js`. Cada capítulo é um arquivo `js/historia/capituloN.js` com
uma função assíncrona por cena.

### 1. O teste (semana 4)

| Cena           | O que acontece                            | Jogo                        |
| -------------- | ----------------------------------------- | --------------------------- |
| `c1_teste`     | Larissa chama o Lucas. Dois risquinhos    | Teste, respiração guiada    |
| `c1_ultrassom` | Semana 12, no hospital: são gêmeos        | Lucas conduz o ultrassom    |
| `c1_nomes`     | Semana 20: o envelope revela Joel e Ellie | Um dedo de cada no envelope |

### 2. O ninho (semana 28)

| Cena            | O que acontece                      | Jogo                             |
| --------------- | ----------------------------------- | -------------------------------- |
| `c2_vos`        | Neneco traz tinta, Flávia traz café | Conversa                         |
| `c2_prateleira` | A prateleira do quarto              | Larissa nivela, Lucas martela    |
| `c2_parede`     | Pintura e estrelas                  | Rolo (Lucas), estrelas (Larissa) |
| `c2_trabalho`   | Semana 30: turnos dos dois          | Muro (Lucas), farmácia (Larissa) |
| `c2_bercos`     | Fazer ou comprar os berços          | Escolha e marcenaria             |

### 3. O grande dia (semana 36)

| Cena       | O que acontece                         | Jogo                   |
| ---------- | -------------------------------------- | ---------------------- |
| `c3_bolsa` | A bolsa estoura de madrugada           | Conversa               |
| `c3_mala`  | A mala da maternidade                  | Separar o que vai      |
| `c3_carro` | No sinal vermelho                      | Respirar juntos        |
| `c3_parto` | Joel nasce; três minutos depois, Ellie | Segurar firme, os dois |
| `c3_colo`  | Pele com pele                          | Um bebê para cada colo |
| `c3_avos`  | A primeira visita dos quatro avós      | Conversa               |

### 4. Três da manhã (primeira semana)

| Cena       | O que acontece                | Jogo                           |
| ---------- | ----------------------------- | ------------------------------ |
| `c4_joel`  | Choro: descobrir o motivo     | Mamada, arroto, levar ao berço |
| `c4_berco` | Devolver ao berço sem acordar | Arrastar devagar               |
| `c4_ellie` | Agora é a fralda da Ellie     | Troca de fralda                |
| `c4_cama`  | Lucas admite que tem medo     | Conversa                       |

### 5. Contas e palpites (segundo mês)

| Cena          | O que acontece                   | Jogo                              |
| ------------- | -------------------------------- | --------------------------------- |
| `c5_bico`     | Pegar um bico ou passar o sábado | Escolha e, se for o caso, muro    |
| `c5_contas`   | Boletos do mês                   | Arrastar até o pote               |
| `c5_mercado`  | Lista falada uma vez só          | Larissa lê, Lucas lembra          |
| `c5_palpites` | Três palpites dos avós           | Decidir juntos; a médica confirma |
| `c5_folga`    | Uma hora livre                   | Dormir, pizza fria ou conversar   |

### 6. A noite da cólica (terceiro mês)

| Cena          | O que acontece                               | Jogo                                |
| ------------- | -------------------------------------------- | ----------------------------------- |
| `c6_choro`    | A Ellie não para                             | Massagem em círculos                |
| `c6_ninar`    | Voltou o choro                               | Ninar no ritmo                      |
| `c6_briga`    | Os dois se desentendem                       | Conversa                            |
| `c6_segredo`  | Cada um diz, escondido, o que sente          | Escolha secreta, depois lida juntos |
| `c6_paz`      | A resposta de cada um ao sentimento do outro | Mensagem da médica                  |
| `c6_amanhece` | Amanhece e ela dorme                         | Respirar juntos                     |

### 7. De volta ao balcão (quarto mês)

| Cena        | O que acontece                               | Jogo                   |
| ----------- | -------------------------------------------- | ---------------------- |
| `c7_quadro` | Dividir o dia na geladeira                   | Ímãs de tarefa         |
| `c7_cafe`   | Café e um recado                             | Passar o café          |
| `c7_casa`   | Lucas segura a casa                          | Varal e banho          |
| `c7_balcao` | Um pai de primeira viagem pergunta sobre chá | Farmácia e resposta    |
| `c7_volta`  | Larissa volta e vê o primeiro sorriso        | Jantar e toque no Joel |

### 8. Um ano

| Cena       | O que acontece                        | Jogo                            |
| ---------- | ------------------------------------- | ------------------------------- |
| `c8_festa` | Festa com a família, primeiros passos | Acender e soprar a vela, chamar |
| `c8_album` | Álbum do ano e carta                  | Folhear                         |

## Escolhas que mudam o que se vê

| Escolha                 | Efeito                                           |
| ----------------------- | ------------------------------------------------ |
| Berço feito ou comprado | Cenário, custo, fala e coração extra             |
| Bico ou sábado em casa  | Dinheiro ou coração, e a cena do muro            |
| Hora de folga           | Cena do sofá diferente                           |
| Sentimento secreto      | Falas de reconciliação específicas para cada par |
| Divisão das tarefas     | Quem aparece em cada tarefa e o tom da noite     |
| Bilhete ou lista        | Comentário do Lucas no fim do dia                |

## Segundo ano: marcos

Um por dia vivido, nesta ordem (`js/depois/marcos.js`): primeiro dente, primeira palavra, guerra de
mangueira, domingo com a família toda, noite de apagão com sombras na parede, dança na sala e o
primeiro desenho na parede.

## Visitas

Cinco visitas se alternam entre os dias (`VISITAS` em `js/depois/dia.js`): Flávia, Neneco, os pais
da Larissa, os pais do Lucas que "não combinaram" de vir juntos, e os quatro avós de uma vez.

## Passeios e sonhos

- **Passeios:** pracinha, feira, sítio do vô, jantar só os dois e a primeira praia.
- **Sonhos:** a varanda, a viagem e a chave da casa própria.

## Textos personalizáveis

`js/config/mensagens.js` guarda a abertura do presente, a carta final e a carta da platina.
