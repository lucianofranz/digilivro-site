// Função da Vercel: repassa o feed do JornalZ pelo seu próprio domínio
// (endereço: https://seudominio/api/rss), para o navegador não esbarrar no
// bloqueio de CORS. Só busca este endereço fixo (não é um proxy aberto).
// A Vercel guarda a resposta por 5 minutos, para não sobrecarregar a API.

const FEED = 'https://api.jornalz.com.br/v2/rss';

module.exports = async function handler(req, res) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 10000);
    const r = await fetch(FEED, {
      headers: { 'User-Agent': 'DigilivroProvedor/1.0' },
      signal: controller.signal
    });
    clearTimeout(timer);
    const xml = await r.text();
    if (!r.ok || !/<rss/i.test(xml)) throw new Error('Feed inválido: HTTP ' + r.status);

    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    // 5 min em cache; se o feed cair, a Vercel entrega a última cópia boa por até 1 dia.
    res.setHeader('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=86400');
    res.status(200).send(xml);
  } catch (e) {
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).send('<?xml version="1.0" encoding="UTF-8"?><error>Feed indisponível</error>');
  }
};
