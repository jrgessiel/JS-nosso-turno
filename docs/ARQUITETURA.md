# Arquitetura

Aplicação estática em módulos ES nativos. O que está no repositório é o que o navegador executa:
não há etapa de compilação para publicar.

## Princípios

- **Sem dependências em produção.** As ferramentas do `package.json` servem só para desenvolver.
- **Arte e som por código.** Nenhum arquivo de imagem ou áudio é carregado para jogar (os PNG de
  `assets/` são exportações, usadas apenas pelos ícones do aplicativo).
- **Um módulo, uma responsabilidade.** Cada arquivo começa com um comentário que diz o que ele faz.
- **Domínio em português.** Nomes de pastas, funções e variáveis seguem o vocabulário do jogo.

## Camadas

```
script.js
  └─ menus/  historia/  depois/          fluxos: o que acontece e em que ordem
       └─ minijogos/  cena/  cenarios/   o que se joga e o que se vê
            └─ ui/  arte/  audio/        componentes
                 └─ sistemas/  nucleo/   estado, persistência, laço e desenho
```

Há referências circulares entre fluxos (o título leva à história, que volta ao título). Elas são
seguras porque nenhum módulo chama função importada durante o carregamento.

## Laço e tela (`nucleo/`)

| Arquivo      | Responsabilidade                                                     |
| ------------ | -------------------------------------------------------------------- |
| `laco.js`    | Simulação em passo fixo (30 por segundo) e desenho por quadro        |
| `tela.js`    | Canvas lógico de 180 px; altura adaptada ao aparelho; escala inteira |
| `entrada.js` | Pointer Events, coordenadas lógicas, botões e repasse ao minijogo    |
| `estado.js`  | Estado da sessão (`jogo`), troca de cenário, esperas e cancelamento  |
| `desenho.js` | Primitivas de pixel e canvas fora da tela                            |
| `relogio.js` | Contador de quadros usado por animações                              |

## Fluxo da história

Cada cena é uma função `async`. Falas, escolhas, tarefas e esperas devolvem promessas, então o
roteiro se lê de cima para baixo:

```js
await falar('larissa', 'Meu nego... vem cá um minutinho?');
await anda(lu, 62);
await passar('larissa');
await testeGravidez();
```

Sair no meio de uma cena (voltar ao início, rever um capítulo) chama `aborta()`, que incrementa
`jogo.ficha` e descarta botões, esperas e efeitos. As promessas antigas nunca se resolvem, e os
fluxos com várias etapas conferem a ficha antes de continuar:

```js
const ficha = jogo.ficha;
await algumaCena();
if (ficha !== jogo.ficha) return;
```

## Tarefas jogáveis (`minijogos/`)

Toda tarefa passa por `tarefa(monta)` (`minijogos/base.js`). `monta` recebe `fim()` e devolve os
ganchos que precisar:

| Gancho           | Quando é chamado          |
| ---------------- | ------------------------- |
| `toque(x, y, e)` | Dedo encostou             |
| `move(x, y, e)`  | Dedo arrastou             |
| `solta(x, y, e)` | Dedo saiu                 |
| `passo()`        | A cada passo de simulação |
| `desenha()`      | Sobre a cena              |
| `painel()`       | No painel inferior        |

O resultado é `{ erros, pulou }`, usado pelas conquistas de habilidade. O menu de pausa sempre
permite pular.

## Personagens e sprites (`arte/`)

`sprite(chave, w, h, fn)` desenha uma vez em um canvas fora da tela, aplica o contorno colorido e
guarda em cache (limpo ao passar de 700 entradas). Um adulto é montado em camadas: cabelo de trás,
pernas, corpo e roupa, cabeça e rosto, cabelo da frente (`arte/personagens/`).

## Persistência (`sistemas/`)

| Chave no `localStorage`  | Conteúdo                                        |
| ------------------------ | ----------------------------------------------- |
| `nosso-turno:progresso`  | Capítulo, cena, escolhas, dinheiro, casa, fotos |
| `nosso-turno:conquistas` | Conquistas obtidas e contadores                 |
| `nosso-turno:ajustes`    | Música, efeitos, texto rápido, vibração         |

- Tudo o que é lido passa por `normalizar`: só campos conhecidos, com o tipo certo. Um valor
  estragado volta ao padrão em vez de quebrar o jogo.
- Conquistas ficam separadas para que rever um capítulo, que restaura o progresso, não as apague.
- Se o armazenamento estiver indisponível, o jogo segue sem salvar.
- Mudou o formato do save? Aumente `VERSAO_SAVE` e trate a migração em `save.js`.

## Segurança

- Política de conteúdo (CSP) restrita à própria origem, sem scripts ou estilos embutidos.
- Nenhum HTML é montado com texto: tudo é desenhado no canvas.
- Sem chamadas a terceiros, sem cookies, sem coleta.
- O service worker só responde a requisições `GET` da própria origem.
- O servidor de desenvolvimento escuta apenas em `127.0.0.1` e não serve nada fora do projeto.

## Desempenho

- Sprites, contornos, fotos e amostras de corda são calculados uma vez e reaproveitados.
- Escala inteira do canvas, sem suavização.
- Passo fixo com limite de acúmulo: voltar de segundo plano não dispara uma rajada de quadros.
- Em segundo plano o jogo pausa e o áudio é suspenso.

## Modo offline

`sw.js` busca na rede primeiro e usa o cache só quando não há conexão, então uma publicação nova
aparece na próxima abertura. A lista de arquivos e a versão do cache são geradas por `npm run sw`;
`npm run verificar` falha se estiverem desatualizadas.

## Testes

Os testes usam o Playwright. `tools/testes/porta.js` expõe o jogo à página de teste (o jogo
publicado não o carrega) e `robo.js` joga com toques nas coordenadas reais.

| Teste          | O que cobre                                                       |
| -------------- | ----------------------------------------------------------------- |
| `historia.mjs` | Do primeiro toque até a casa do pós-jogo. Aceita largura e altura |
| `posjogo.mjs`  | Vários dias (`DIAS=15`), marcos, fralda, pagamento, conquistas    |
| `telas.mjs`    | Capturas de menus, diário, loja, passeios, sonhos e platina       |

Falham se houver erro no console ou se o robô ficar sem ter o que fazer. As capturas ficam em
`tools/testes/capturas/` para conferência visual.

## Como estender

- **Nova cena:** crie a função no capítulo e acrescente em `CAPS[n].cenas` (`historia/indice.js`).
- **Nova conquista:** adicione em `sistemas/lista-conquistas.js` e chame `conquistar`, `contar`,
  `atingir` ou `semErros` no ponto certo.
- **Novo item de loja:** adicione em `depois/catalogo.js`; se aparece na sala, desenhe em
  `cenarios/casa.js`.
- **Nova roupa:** cores em `arte/personagens/paleta.js`, detalhes em `corpo.js`, venda no catálogo.
- **Nova foto:** adicione em `menus/fotos.js` e chame `lembrar(id)`.

## Padrões de código

Prettier (aspas simples, 100 colunas), ESLint com as regras recomendadas, `.editorconfig` e finais
de linha LF. O arquivo
`tools/ci/verificar.yml` roda a verificação a cada envio, se ativado
([como ativar](PUBLICAR.md#verificação-automática-opcional)).
