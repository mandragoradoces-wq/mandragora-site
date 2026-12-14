// =====================================================================
//  MANDRÁGORA · CONFIGURAÇÃO DA LOJA
//  Este é o lugar oficial dos preços, frete e horários. O servidor sempre
//  recalcula o pedido com os valores daqui (o site só mostra), então
//  ninguém consegue pagar um preço diferente mexendo no navegador.
//  Depois de editar, é só salvar no GitHub: tudo atualiza sozinho.
// =====================================================================

// Produtos: id → nome fantasia, descrição curta (vai no e-mail), preço em reais e foto (pasta img/)
export const PRODUTOS = {
  f1: { nome: 'O Original', tipo: 'Fatia de brownie tradicional', preco: 13.9, img: 'original' },
  f2: { nome: 'Feitiço de Cacau', tipo: 'Fatia de brownie com brigadeiro', preco: 15.9, img: 'feitico-cacau' },
  f3: { nome: 'Feitiço de Ninho', tipo: 'Fatia de brownie com brigadeiro de Ninho', preco: 15.9, img: 'feitico-ninho' },
  f4: { nome: 'Feitiço do Amor', tipo: 'Fatia de brownie red velvet', preco: 15.9, img: 'feitico-amor' },
  p1: { nome: 'Poção de Brigadeiro', tipo: 'Brownie de pote de brigadeiro', preco: 21.9, img: 'pocao-brigadeiro' },
  p2: { nome: 'Poção Branca', tipo: 'Brownie de pote de Ninho', preco: 21.9, img: 'pocao-branca' },
  p3: { nome: 'Poção Dupla', tipo: 'Brownie de pote Ninho com brigadeiro', preco: 21.9, img: 'pocao-dupla' },
  g1: { nome: 'Monstrinhos de Cacau', tipo: 'Caixa com 4 brigadeiros tradicionais', preco: 14.9, img: 'monstrinhos-cacau' },
  g2: { nome: 'Fantasminhas', tipo: 'Caixa com 4 brigadeiros de Ninho', preco: 12.9, img: 'fantasminhas' },
  g3: { nome: 'Assombração Mista', tipo: 'Caixa com 2 tradicionais + 2 de Ninho', preco: 12.9, img: 'assombracao-mista' },
  s1: { nome: 'Pavêhomora', tipo: 'Pavê de nata no pote', preco: 24.9, img: 'pavehomora' },
  m1: { nome: 'M-Shake Morango com Chocolate', tipo: 'Shake de morango com chocolate', preco: 19.9, img: 'mshake-morango' },
  m2: { nome: 'M-Shake Maracujá com Chocolate', tipo: 'Shake de maracujá com chocolate', preco: 19.9, img: 'mshake-maracuja' },
};

// Esgotados: saem da venda online e aparecem como "sob encomenda" (pedido mínimo, pelo WhatsApp).
// Para voltar a vender, é só apagar a linha do produto.
export const ESGOTADOS = {
  f4: { min: 5, unidade: 'fatias' },  // Feitiço do Amor (red velvet)
  g1: { min: 5, unidade: 'caixas' },  // Monstrinhos de Cacau
  g2: { min: 5, unidade: 'caixas' },  // Fantasminhas (branquinhos)
  g3: { min: 5, unidade: 'caixas' },  // Assombração Mista
};

// M-Shake: promoção própria "2 por R$ 34,90" (pode misturar os sabores).
// Os shakes ficam fora do desconto "leve mais" e não contam para ele.
export const SHAKE = { ids: ['m1', 'm2'], par: 34.9 };

// Combo Monstrinho: o cliente escolhe 4 ou 6 fatias de brownie.
// O preço é a soma das fatias escolhidas, com o desconto abaixo (em %).
export const COMBO = {
  tamanhos: [4, 6],
  sabores: ['f1', 'f2', 'f3', 'f4'],
  desconto: 0, // ex.: 10 = 10% de desconto no combo
};

// Leve mais, pague menos: conforme o número de doces na sacola (cada fatia do combo conta),
// todos os doces ganham o desconto da faixa. O frete não entra. Para desligar: faixas: []
export const LEVE_MAIS = {
  faixas: [
    { min: 2, pct: 10 }, // 2 doces = 10% OFF
    { min: 3, pct: 15 }, // 3 ou mais = 15% OFF
  ],
};
export const pctLeveMais = unidades =>
  LEVE_MAIS.faixas.reduce((p, f) => (unidades >= f.min && f.pct > p ? f.pct : p), 0);
export const comDesconto = (preco, pct) => Math.round(preco * (100 - pct)) / 100;

// Entrega: cidades atendidas, cada uma com o CEP geral e a taxa por bairro
// (o cliente escolhe a cidade num botão e o bairro numa lista).
export const ENTREGA = {
  gratisAcima: 100,  // frete grátis a partir deste valor em produtos, em todas as cidades (0 = desliga)
  cidades: {
    'Itapema': {
      uf: 'SC', cep: '88220000',
      bairros: {
        'Morretes': 5,
        'Jardim Praia Mar': 6,
        'Tabuleiro': 6,
        'Meia Praia': 8,
        'Centro': 8,
        'Várzea': 8,
        'Casa Branca': 8,
        'Sertão do Trombudo': 8,
        'Alto São Bento': 10,
        'Sertãozinho': 10,
        'Canto da Praia': 10,
        'Ilhota': 12,
      },
    },
    // Porto Belo: média calculada pela distância a partir do Morretes (confira com o motoboy)
    'Porto Belo': {
      uf: 'SC', cep: '88210000',
      bairros: {
        'Perequê': 13,
        'Vivapark': 13,
        'Alto Perequê': 15,
        'Jardim Dourado': 15,
        'Vila Nova': 17,
        'Centro': 17,
        'Araçá': 19,
        'Enseada Encantada': 19,
        'Sertão de Santa Luzia': 19,
        'Valongo': 21,
      },
    },
  },
};

// Endereço de retirada (aparece para o cliente quando ele escolhe "Retirada").
// Enquanto estiver vazio, o site avisa que o endereço é enviado pelo WhatsApp.
export const RETIRADA = 'Rua 406B, 665 · Morretes · Itapema/SC';

// Horários de delivery: dia da semana (0 = domingo … 6 = sábado) → [abre, fecha]
// Dia que não aparece aqui = sem entrega. Fora do horário, o pedido vira encomenda.
export const HORARIOS = {
  1: [12, 19], 2: [12, 19], 3: [12, 19], 4: [12, 19], 5: [12, 19],
  6: [12, 19],
};

export const LOJA = {
  nome: 'Mandrágora Doces',
  fuso: 'America/Sao_Paulo',
  parcelasMax: 3,          // parcelas máximas no cartão
  diasMaxAgendamento: 30,  // até quantos dias à frente dá para agendar
};

// ---------- funções de apoio (não precisa mexer) ----------
export const hoje = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: LOJA.fuso }).format(new Date());

// Hora atual no fuso da loja, em horas decimais (ex.: 14.5 = 14h30)
export const horaAgora = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: LOJA.fuso, hour12: false, hour: '2-digit', minute: '2-digit' })
    .formatToParts(new Date()).map(x => [x.type, x.value]));
  return (Number(p.hour) % 24) + Number(p.minute) / 60;
};

const diaSemana = d => new Date(`${d}T12:00:00Z`).getUTCDay();

// A data aceita pedido? (dia com delivery e, se for hoje, antes de fechar)
export function dataValida(d) {
  const h = HORARIOS[diaSemana(d)];
  if (!h) return false;
  if (d === hoje() && horaAgora() >= h[1]) return false;
  return true;
}

export const precoCombo = sabores =>
  Math.round(sabores.reduce((s, id) => s + PRODUTOS[id].preco, 0) * (100 - COMBO.desconto)) / 100;

// Taxa do bairro (null = bairro fora da lista). Grátis acima do valor mínimo.
export const freteDe = (subtotal, bairro, cidade = 'Itapema') => {
  const taxa = ENTREGA.cidades[cidade]?.bairros[bairro];
  if (taxa === undefined) return null;
  return ENTREGA.gratisAcima && subtotal >= ENTREGA.gratisAcima ? 0 : taxa;
};
