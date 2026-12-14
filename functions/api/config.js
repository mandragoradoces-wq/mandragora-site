// GET /api/config  ·  o site busca aqui preços, frete e horários atualizados
import { ESGOTADOS, SHAKE, LEVE_MAIS, PRODUTOS, COMBO, ENTREGA, RETIRADA, HORARIOS, LOJA, hoje } from '../../lib/loja.js';

export const onRequestGet = ({ env }) =>
  Response.json(
    {
      pixel: String(env.META_PIXEL_ID || '').replace(/\D/g, '') || null,
    pagamentos: Boolean((env.INFINITEPAY_HANDLE || env.MP_ACCESS_TOKEN) && env.PEDIDOS),
      provedor: env.INFINITEPAY_HANDLE ? 'infinitepay' : 'mercadopago',
      produtos: PRODUTOS,
      combo: COMBO,
      leveMais: LEVE_MAIS,
      shake: SHAKE,
      esgotados: ESGOTADOS,
      // cidade/uf/bairros no topo: compatibilidade com páginas antigas ainda abertas no celular (só Itapema)
      entrega: { ...ENTREGA, cidade: 'Itapema', uf: 'SC', bairros: ENTREGA.cidades.Itapema.bairros },
      retirada: RETIRADA,
      horarios: HORARIOS,
      hoje: hoje(),
      diasMaxAgendamento: LOJA.diasMaxAgendamento,
    },
    { headers: { 'cache-control': 'no-store' } }
  );
