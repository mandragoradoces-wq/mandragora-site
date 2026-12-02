// Guarda o rascunho da sacola (carrinho abandonado) para aparecer no /painel.
// O site manda um resumo quando a sacola muda ou quando a pessoa avança no formulário.
const ETAPAS = ['sacola', 'formulario', 'contato', 'whatsapp', 'entrega', 'endereco', 'pagar', 'pagamento'];
const txt = (v, max) => String(v ?? '').replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max);
const num = v => (Number.isFinite(+v) ? Math.round(+v * 100) / 100 : 0);

export async function onRequestPost({ request, env }) {
  if (!env.PEDIDOS) return new Response(null, { status: 204 });
  const bruto = await request.text().catch(() => '');
  if (!bruto || bruto.length > 8000) return new Response(null, { status: 400 });
  let b; try { b = JSON.parse(bruto); } catch { return new Response(null, { status: 400 }); }
  const sid = String(b.sid || '');
  if (!/^[a-z0-9]{8,32}$/i.test(sid)) return new Response(null, { status: 400 });

  const chave = `carrinho:${sid}`;
  const antigo = JSON.parse((await env.PEDIDOS.get(chave)) || 'null');
  const agora = new Date().toISOString();
  const etapa = ETAPAS.includes(b.etapa) ? b.etapa : 'sacola';
  const maior = antigo && ETAPAS.indexOf(antigo.etapa) > ETAPAS.indexOf(etapa) ? antigo.etapa : etapa;

  const novo = {
    sid, etapa: maior,
    campo: txt(b.campo, 40), erro: txt(b.erro, 160), pedido: txt(b.pedido, 40) || antigo?.pedido || '',
    itens: (Array.isArray(b.itens) ? b.itens.slice(0, 30) : []).map(i => ({ n: txt(i.n, 80), q: Math.max(0, Math.min(99, parseInt(i.q) || 0)), p: num(i.p) })),
    total: num(b.total),
    nome: txt(b.nome, 80), whatsapp: txt(b.whatsapp, 15).replace(/\D/g, ''), email: txt(b.email, 120),
    recebimento: txt(b.recebimento, 12), bairro: txt(b.bairro, 40), frete: b.frete == null ? null : num(b.frete), data: txt(b.data, 10),
    contatado: antigo?.contatado || false,
    criado: antigo?.criado || agora, atualizado: agora,
  };
  // não regrava se nada mudou (economiza escritas do Cloudflare)
  const { atualizado: _a, ...semData } = novo;
  if (antigo) { const { atualizado: _b, ...semDataAnt } = antigo; if (JSON.stringify(semData) === JSON.stringify(semDataAnt)) return new Response(null, { status: 204 }); }
  await env.PEDIDOS.put(chave, JSON.stringify(novo), { expirationTtl: 60 * 60 * 24 * 30, metadata: { a: agora } });
  return new Response(null, { status: 204 });
}
