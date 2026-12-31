/** Cores de pele, cabelo e roupas de cada personagem. */
export const PELE = {
  lucas: ['#a8684a', '#854739', '#c2825a'],
  larissa: ['#efc2a0', '#d29180', '#fcdcbc'],
  flavia: ['#b2714f', '#8d4d3d', '#cc8c62'],
  neneco: ['#cc8664', '#a85f52', '#e4a37a'],
  alessandra: ['#e9b794', '#c78875', '#f8d3b0'],
  assis: ['#dca683', '#b8776a', '#efc09a'],
  marina: ['#c28a66', '#9c6050', '#dca880'],
  cliente: ['#d59c78', '#ae6f5f', '#e9b894'],
  joel: ['#c98d68', '#a5654f', '#dfa87e'],
  ellie: ['#e2ae8a', '#be7d6c', '#f4caa4'],
};

export const CABELO = {
  lucas: ['#3a2522', '#5d3c30', '#2a1a1c'],
  larissa: ['#2c1c28', '#54333f', '#80505a'],
  flavia: ['#24171c', '#43292f', '#6e474a'],
  neneco: ['#eceaf0', '#bdb7cb', '#ffffff'],
  alessandra: ['#3b2229', '#66404a', '#96686a'],
  assis: ['#34252b', '#5c4a52', '#a49ca8'],
  marina: ['#3b2420', '#5e3a30', '#86594a'],
  cliente: ['#4a2f22', '#6e4a34', '#946a4c'],
};

// quem é quem
export const GENTE = {
  lucas: { brow: '#33201f', lab: '#93474a' },
  larissa: { brow: '#38222a', lab: '#b81f40', cilio: true },
  flavia: { brow: '#2c1b1d', lab: '#a3354a', cilio: true },
  neneco: { brow: '#e4e1ea', lab: '#96504c' },
  alessandra: { brow: '#452a2c', lab: '#a8404e', cilio: true },
  assis: { brow: '#40302f', lab: '#9a524c' },
  marina: { brow: '#3b2420', lab: '#a04a50', cilio: true },
  cliente: { brow: '#4a2f22', lab: '#96504c' },
};

export const ROUPA = {
  // [tronco, sombra, luz, calça, sombra calça, sapato, manga]
  lucas: {
    casa: ['#f3f0ee', '#cbc4d4', '#ffffff', '#44648f', '#31487a', '#e8e4ec', 'curta'],
    pijama: ['#7690c2', '#586da0', '#98aed8', '#546a99', '#41537f', '#a8684a', 'longa'],
    trabalho: ['#ee8a37', '#c35f34', '#ffac52', '#45607e', '#334866', '#6b4328', 'curta'],
    festa: ['#2f7a62', '#245b50', '#449a78', '#3a3a52', '#2b2b40', '#4a2f24', 'longa'],
    passeio: ['#76798c', '#585a70', '#959aab', '#44648f', '#31487a', '#e8e4ec', 'longa'],
    // guarda-roupa comprado no pós-jogo
    time: ['#2f8f5a', '#23704a', '#52b07a', '#e8e4ec', '#c8c0d4', '#2a2a3a', 'curta'],
    florida: ['#e8664c', '#bd4a3a', '#f89070', '#d8c498', '#b8a478', '#8a5a32', 'curta'],
    chef: ['#4a4a5c', '#38384a', '#66667a', '#44648f', '#31487a', '#e8e4ec', 'curta'],
    moletom: ['#c9b3ee', '#a48cd0', '#e0d0fa', '#4a4a62', '#38384a', '#f1edf5', 'longa'],
    dourado: ['#ffc83c', '#c88a20', '#fff0a0', '#3a3a52', '#2b2b40', '#4a2f24', 'longa'],
  },
  larissa: {
    casa: ['#38a893', '#277f78', '#5cc6a8', '#506f9e', '#3b5282', '#f1edf5', 'curta'],
    pijama: ['#b695d8', '#8f70b6', '#d0b4ea', '#a284c6', '#8568a8', '#efc2a0', 'curta'],
    trabalho: ['#f8f8fc', '#c8c9e0', '#ffffff', '#4d4570', '#3a3458', '#f1edf5', 'longa'],
    festa: ['#cc2b46', '#981d3e', '#e85062', '#cc2b46', '#981d3e', '#cc2b46', 'alca'],
    passeio: ['#e89a4c', '#bd7040', '#fab868', '#506f9e', '#3b5282', '#f1edf5', 'curta'],
    gestante: ['#e87890', '#bd5578', '#fa98a8', '#506f9e', '#3b5282', '#f1edf5', 'curta'],
    hospital: ['#bfe0e8', '#94bccf', '#dcf2f6', '#efc2a0', '#d29180', '#efc2a0', 'curta'],
    florido: ['#5aa8d8', '#3c80b0', '#84c8ec', '#efc2a0', '#d29180', '#f4f0fa', 'curta'],
    jeans: ['#4a6a9a', '#36507a', '#6a8aba', '#3a3a52', '#2b2b40', '#f1edf5', 'longa'],
    listrada: ['#f4f0fa', '#cbc4d4', '#ffffff', '#506f9e', '#3b5282', '#cc2b46', 'curta'],
    moletom: ['#c9b3ee', '#a48cd0', '#e0d0fa', '#506f9e', '#3b5282', '#f1edf5', 'longa'],
    dourado: ['#ffc83c', '#c88a20', '#fff0a0', '#efc2a0', '#d29180', '#ffc83c', 'alca'],
  },
  flavia: {
    casa: ['#3b8d96', '#2a6a7c', '#56aaae', '#514a68', '#3d3854', '#6b4328', 'curta'],
    festa: ['#d9a03c', '#ae7430', '#f0bc58', '#d9a03c', '#ae7430', '#8a4a30', 'curta'],
  },
  neneco: {
    casa: ['#618a52', '#486a48', '#7da668', '#72654e', '#584d40', '#5a3a26', 'curta'],
    festa: ['#c8c2b0', '#9e968e', '#e2ddcc', '#4a4a5c', '#38384a', '#4a2f24', 'longa'],
  },
  alessandra: {
    casa: ['#96528a', '#713c70', '#b16ea2', '#575078', '#423d60', '#6b4328', 'curta'],
    festa: ['#4668b8', '#344c90', '#5f86d2', '#4668b8', '#344c90', '#3a2a48', 'curta'],
  },
  assis: {
    casa: ['#5a7a9c', '#425c80', '#7696b4', '#55525e', '#3f3d4a', '#40281e', 'curta'],
    festa: ['#8a4a52', '#683640', '#a86468', '#3c3c4a', '#2c2c38', '#40281e', 'longa'],
  },
  marina: { casa: ['#f8f8fc', '#c8c9e0', '#ffffff', '#5878a0', '#445e84', '#f1edf5', 'longa'] },
  cliente: { casa: ['#c86a48', '#9e4c40', '#e2865c', '#4a4a60', '#37374a', '#40281e', 'curta'] },
};
