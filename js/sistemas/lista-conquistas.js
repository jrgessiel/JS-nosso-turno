/**
 * Todas as conquistas. `capitulo`: fica oculta até o casal chegar lá (sem spoiler).
 * `secreta`: mostra só uma pista até ser obtida. `meta`: tem barra de progresso.
 * Nenhuma é perdível: capítulos podem ser revistos.
 */
const c = (id, nivel, nome, desc, extra = {}) => ({ id, nivel, nome, desc, ...extra });

export const LISTA = [
  c('cap1', 'bronze', 'Dois risquinhos', 'Termine o capítulo 1.', { capitulo: 0 }),
  c('cap2', 'bronze', 'Ninho pronto', 'Termine o capítulo 2.', { capitulo: 1 }),
  c('cap3', 'bronze', 'O grande dia', 'Termine o capítulo 3.', { capitulo: 2 }),
  c('cap4', 'bronze', 'Turno da madrugada', 'Termine o capítulo 4.', { capitulo: 3 }),
  c('cap5', 'bronze', 'Filtro de palpites', 'Termine o capítulo 5.', { capitulo: 4 }),
  c('cap6', 'bronze', 'Do mesmo lado', 'Termine o capítulo 6.', { capitulo: 5 }),
  c('cap7', 'bronze', 'Balcão e fogão', 'Termine o capítulo 7.', { capitulo: 6 }),
  c('cap8', 'bronze', 'Primeiro aniversário', 'Termine o capítulo 8.', { capitulo: 7 }),

  c('pedreiro', 'prata', 'Prumo perfeito', 'Assente a parede sem errar um tijolo.', {
    capitulo: 1,
  }),
  c('farmacia', 'prata', 'Atendimento nota 10', 'Atenda na farmácia sem errar um pedido.', {
    capitulo: 1,
  }),
  c('mala', 'prata', 'Mala em ordem', 'Monte a mala sem colocar nada errado.', { capitulo: 2 }),
  c('berco', 'prata', 'Passos de algodão', 'Leve ao berço de primeira, sem acordar.', {
    capitulo: 3,
  }),
  c('arroto', 'prata', 'Tapinha de mestre', 'Faça arrotar sem apressar os tapinhas.', {
    capitulo: 3,
  }),
  c('mercado', 'prata', 'Lista na cabeça', 'Faça o mercado sem levar nada errado.', {
    capitulo: 4,
  }),
  c('avos', 'prata', 'De olho na saúde', 'Responda certo aos três palpites.', { capitulo: 4 }),
  c('cafe', 'prata', 'Sem uma gota', 'Passe o café sem derramar.', { capitulo: 6 }),
  c('banho', 'prata', 'Água no ponto', 'Acerte a temperatura do banho de primeira.', {
    capitulo: 6,
  }),
  c('cha', 'prata', 'Nada de chá', 'Oriente certo o pai de primeira viagem.', { capitulo: 6 }),

  c('juntos', 'prata', 'Sintonia', 'Toquem juntos, ao mesmo tempo, 5 vezes.', { meta: 5 }),
  c('ajuda', 'prata', 'Ninguém carrega só', 'Peça ajuda ao seu par 5 vezes.', {
    meta: 5,
    capitulo: 7,
  }),
  c('meio', 'prata', 'Meio a meio', 'Termine um dia com as tarefas divididas.', { capitulo: 7 }),
  c('noites', 'ouro', 'Todas as noites', 'Veja os 3 finais de um dia em casa.', {
    meta: 3,
    capitulo: 7,
  }),

  c('semana', 'prata', 'Primeira semana em casa', 'Viva 5 dias depois da história.', {
    meta: 5,
    capitulo: 7,
  }),
  c('rotina', 'ouro', 'Rotina de ouro', 'Viva 15 dias depois da história.', {
    meta: 15,
    capitulo: 7,
  }),
  c('lar', 'ouro', 'A nossa cara', 'Compre 10 coisas para a casa.', { meta: 10, capitulo: 7 }),
  c('estilo', 'prata', 'Guarda-roupa novo', 'Compre 5 roupas.', { meta: 5, capitulo: 7 }),
  c('passeios', 'ouro', 'Família passeadeira', 'Façam todos os passeios.', {
    meta: 5,
    capitulo: 7,
  }),
  c('sonho', 'ouro', 'Sonho realizado', 'Realizem um grande sonho.', { capitulo: 7 }),
  c('sonhos', 'ouro', 'Vida sonhada', 'Realizem todos os sonhos.', { meta: 3, capitulo: 7 }),
  c('album', 'ouro', 'Álbum completo', 'Juntem todas as fotos do diário.', { capitulo: 7 }),

  c('soneca', 'prata', 'Cinco minutinhos', 'Escolha dormir na hora de folga.', {
    secreta: 'Às vezes o melhor programa é nenhum.',
  }),
  c('samambaia', 'prata', 'Dedo verde', 'Toque na samambaia 7 vezes.', {
    secreta: 'Tem alguém na casa que também quer atenção.',
    meta: 7,
  }),
  c('cocegas', 'prata', 'Fábrica de risadas', 'Façam os pequenos rirem 15 vezes.', {
    secreta: 'O melhor som da casa.',
    meta: 15,
  }),
  c('carinho', 'prata', 'Meu nego, minha nega', 'Parem 10 vezes para se ouvir em casa.', {
    secreta: 'Quem mora junto também precisa conversar.',
    meta: 10,
  }),

  c('platina', 'platina', 'Turno em Dobro', 'Conquiste todas as outras.', { capitulo: 7 }),
];
