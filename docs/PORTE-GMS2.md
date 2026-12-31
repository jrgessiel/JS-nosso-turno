# Artes exportadas e porte para GameMaker

> Contém surpresas da história.

## A pasta `assets/`

Gerada por `npm run artes` a partir do mesmo código que desenha o jogo. Não edite os PNG à mão:
altere o desenho no código e exporte de novo.

| Pasta            | Conteúdo                                                                |
| ---------------- | ----------------------------------------------------------------------- |
| `personagens/`   | Uma pasta por adulto: cada roupa em movimento, expressões e poses       |
| `bebes/`         | Joel e Ellie: manta, deitado, sentado, engatinhando, andando, fantasias |
| `cenarios/`      | Fundos de 180 × 240                                                     |
| `objetos/`       | Móveis e objetos com fundo transparente                                 |
| `fotos/`         | As 27 fotos do diário (80 × 66)                                         |
| `interface/`     | Logo, ícones e a fonte em pixel                                         |
| `icones/`        | Ícones do aplicativo                                                    |
| `manifesto.json` | Para cada arquivo: quadros, tamanho, origem e nome de cada quadro       |
| `paleta.json`    | Cores de pele, cabelo, roupas e panos dos bebês                         |

Arquivos com vários quadros terminam em `_stripN`, o padrão que o GameMaker reconhece ao importar
e divide em `N` quadros. A ordem dos quadros está em `nomes`, no manifesto.

Os cenários são fotos de um instante. O que se mexe no jogo (céu, chamas, brilhos, partículas)
precisará ser refeito como camada ou objeto.

## Configuração sugerida do projeto

| Item               | Valor                                                  |
| ------------------ | ------------------------------------------------------ |
| Sala e câmera      | 180 × 320, view escalada por múltiplos inteiros        |
| Interpolação       | desligada (`gpu_set_texfilter(false)`)                 |
| Velocidade         | 30 quadros por segundo, como o jogo atual              |
| Orientação         | retrato                                                |
| Origem dos sprites | os valores de `origem` do manifesto (personagens: pés) |

## Fonte

`interface/spr_fonte_strip*.png` tem um quadro por caractere, na ordem de `nomes`:

```gml
/// Create de um objeto de controle
var _mapa = "0123..."; // copie os caracteres de "nomes" no manifesto, na mesma ordem
global.fonte = font_add_sprite_ext(spr_fonte, _mapa, true, 1);
draw_set_font(global.fonte);
```

## Mapa de módulos

| No JavaScript            | No GameMaker                                             |
| ------------------------ | -------------------------------------------------------- |
| `nucleo/laco.js`         | Eventos Step e Draw                                      |
| `nucleo/entrada.js`      | `device_mouse_*` (um índice por dedo)                    |
| `nucleo/estado.js`       | `obj_controle` persistente                               |
| `sistemas/save.js`       | `json_stringify` e `json_parse` com arquivo local        |
| `sistemas/conquistas.js` | Script com struct de contadores                          |
| `ui/`                    | Objetos de interface desenhados no Draw GUI              |
| `audio/`                 | Arquivos de áudio (grave os sons e a música do jogo web) |
| `cenarios/`              | Rooms ou camadas de fundo                                |
| `cena/atores.js`         | `obj_ator` com `sprite_index` por roupa e estado         |
| `minijogos/`             | Um objeto por tarefa, todos filhos de `obj_tarefa`       |
| `historia/`, `depois/`   | Listas de passos (ver abaixo)                            |

## Roteiro sem `async`

GML não tem `await`. Transforme cada cena em uma lista de passos que um controlador executa, um de
cada vez:

```gml
// cena do teste
cena = [
    { tipo: "fala", quem: "larissa", texto: "Meu nego... vem cá um minutinho?" },
    { tipo: "andar", ator: "lucas", x: 62 },
    { tipo: "passar", quem: "larissa" },
    { tipo: "tarefa", objeto: obj_tarefa_teste }
];
passo_atual = 0;
ocupado = false;
```

```gml
/// Step de obj_controle
if (!ocupado && passo_atual < array_length(cena)) {
    ocupado = true;
    executar_passo(cena[passo_atual]); // quem termina chama avancar()
}

/// função em um script
function avancar() {
    with (obj_controle) {
        passo_atual += 1;
        ocupado = false;
    }
}
```

## Ordem recomendada

1. Importar sprites e fonte; montar câmera e escala.
2. Diálogo, escolhas e "passe o celular".
3. Controlador de cenas e o capítulo 1 inteiro, como prova.
4. `obj_tarefa` e os gestos básicos (tocar, arrastar, segurar, girar).
5. Capítulos 2 a 8.
6. Save, conquistas e pós-jogo.
