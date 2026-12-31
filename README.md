# Nosso Turno

Um jogo cooperativo em pixel art para duas pessoas e um único celular, feito de presente. Toda a arte
e o som são gerados pelo próprio código.

## Funcionalidades

- **Cooperação em um aparelho:** a cor da tela diz de quem é a vez.
- **Gestos:** toque, arraste, segure ou gire o dedo, com uma mãozinha que mostra como.
- **História e vida depois dela:** capítulos, diário de fotos, conquistas, loja e passeios.
- **Instalação e modo offline:** "Adicionar à tela inicial" abre em tela cheia e sem internet.
- **Privacidade:** sem coleta de dados, cookies ou anúncios. O progresso fica no próprio aparelho.

## Tecnologias

- **HTML5:** canvas e instalação como aplicativo.
- **CSS3:** moldura responsiva.
- **JavaScript (ES6+):** módulos nativos, sem framework e sem dependências em produção.

## Desenvolver

Requer Node.js 20.19 ou mais novo.

```bash
npm ci                 # ferramentas de desenvolvimento
npm run dev            # http://localhost:8080
npm run verificar      # formatação, lint e cache offline em dia
npm run build          # dist/nosso-turno.html, um arquivo que abre com dois cliques
```

Os testes jogam o jogo de ponta a ponta em um navegador de verdade:

```bash
npx playwright install chromium   # uma vez
npm run teste                     # história completa e vários dias de pós-jogo
npm run teste:telas               # fotografa menus, loja, passeios e sonhos
```

Depois de mudar qualquer arquivo publicado, rode `npm run sw` para atualizar o cache offline. Depois
de mudar um desenho, rode `npm run artes` para exportar a pasta `assets/` de novo.

## Estrutura

```
index.html              página única
css/                    estilo da moldura do canvas
js/
  script.js             ponto de entrada
  config/               textos personalizáveis (dedicatórias e cartas)
  nucleo/               laço, tela, entrada, desenho e estado
  sistemas/             save, conquistas e integrações com o aparelho
  ui/                   diálogo, botões, cartões, avisos e barra superior
  audio/                música e efeitos sintetizados
  arte/                 fonte, ícones, logo e personagens
  cenarios/             ambientes e móveis
  cena/                 atores e montagem de cena
  minijogos/            gestos e tarefas jogáveis
  historia/             capítulos
  depois/               vida depois da história: dias, loja, passeios e sonhos
  menus/                título, pausa, diário e capítulos
assets/                 artes exportadas em PNG (geradas, não editar à mão)
tools/                  servidor local, exportador, empacotador e testes
docs/                   documentação
sw.js                   modo offline
manifest.webmanifest    instalação como aplicativo
```

## Documentação

> **Aviso:** os documentos abaixo, o código e a pasta `assets/` contam surpresas da história.
> Quem vai ganhar o jogo não deve abri-los.

| Documento                                      | Conteúdo                                        |
| ---------------------------------------------- | ----------------------------------------------- |
| [Documento de jogo](docs/DOCUMENTO-DE-JOGO.md) | Visão, público, pilares, mecânicas, UI e áudio  |
| [História](docs/HISTORIA.md)                   | Roteiro cena a cena, personagens e marcos       |
| [Arquitetura](docs/ARQUITETURA.md)             | Organização do código, fluxo e convenções       |
| [Conquistas](docs/CONQUISTAS.md)               | As 35 conquistas e como platinar                |
| [Economia](docs/ECONOMIA.md)                   | Rendas, preços e ritmo do pós-jogo              |
| [Arte e porte para GMS2](docs/PORTE-GMS2.md)   | Artes exportadas e plano de migração para GML   |
| [Publicar](docs/PUBLICAR.md)                   | GitHub Pages e checklist do dia da entrega      |
| [Saúde](docs/SAUDE.md)                         | Orientações sobre bebês usadas no jogo e fontes |
| [Mudanças](CHANGELOG.md)                       | Histórico de versões                            |

## Privacidade

O jogo não coleta dados, não usa cookies, não faz requisições a terceiros e não tem anúncios. Tudo
o que ele guarda fica no `localStorage` do aparelho.

## 📄 Licença

Projeto licenciado: [MIT License](LICENSE).
