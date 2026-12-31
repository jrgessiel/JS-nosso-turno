# Publicar no GitHub Pages

## Antes de começar: a surpresa

- O site do GitHub Pages é **público**, mesmo quando o repositório é privado.
- Publicar Pages a partir de repositório privado exige GitHub Pro, Team ou Enterprise. No plano
  gratuito, o repositório precisa ser público
  ([documentação](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)).
- Um repositório público mostra o código, os nomes e os documentos, inclusive a surpresa dos
  gêmeos. No plano gratuito, **publique só no dia da entrega**.

## Primeiro envio

Crie no GitHub um repositório vazio chamado `JS-nosso-turno`, sem README. Depois, na pasta do projeto:

```bash
npm ci
npm run verificar
git init -b main
git add .
git commit -m "Nosso Turno 1.0.0"
git remote add origin https://github.com/SEU-USUARIO/JS-nosso-turno.git
git push -u origin main
```

`node_modules/`, `dist/` e as capturas de teste já estão no `.gitignore`.

## Ligar o Pages

1. No repositório: **Settings → Pages**.
2. Em **Source**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`.
3. Aguarde alguns minutos. O endereço será `https://SEU-USUARIO.github.io/JS-nosso-turno/`.

O arquivo `.nojekyll` faz o GitHub servir os arquivos como estão. Todos os caminhos do projeto são
relativos, então ele funciona dentro de `/JS-nosso-turno/`.

## Verificação automática (opcional)

Para o GitHub conferir formatação, lint e build a cada envio, mova o arquivo pronto antes do
primeiro commit:

```bash
mkdir -p .github/workflows
mv tools/ci/verificar.yml .github/workflows/
```

No PowerShell, troque a primeira linha por `mkdir .github\workflows`.

## Checklist do dia da entrega

- [ ] Ler e ajustar os textos em `js/config/mensagens.js`.
- [ ] `npm run sw` e `npm run verificar` sem erros.
- [ ] Abrir o endereço no celular, em uma aba anônima, e jogar o capítulo 1.
- [ ] Conferir o som e a vibração.
- [ ] "Adicionar à tela inicial" e abrir pelo ícone.
- [ ] Ativar o modo avião e abrir de novo.
- [ ] Mandar o link sem falar em quantos bebês são.

## Atualizar depois

```bash
npm run sw
npm run verificar
git add .
git commit -m "Descreva a mudança"
git push
```

O progresso de quem já está jogando é mantido: ele fica no aparelho, não no site.

## Sem hospedagem

`npm run build` gera `dist/nosso-turno.html`, um arquivo que abre direto no navegador do
computador. Em celulares, abrir arquivo local varia de aparelho para aparelho; prefira o link.
