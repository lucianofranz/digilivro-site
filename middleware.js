// Senha de acesso ao site. Usuario e senha ficam na Vercel: SITE_USER e SITE_PASS.
export const config = { matcher: '/:path*' };
const passa = () => new Response(null, { headers: { 'x-middleware-next': '1' } });
export default function middleware(request) {
  const user = process.env.SITE_USER;
  const pass = process.env.SITE_PASS;
  if (!user || !pass) return passa();
  const auth = request.headers.get('authorization') || '';
  if (auth.startsWith('Basic ')) {
    const partes = atob(auth.slice(6)).split(':');
    if (partes[0] === user && partes.slice(1).join(':') === pass) return passa();
  }
  return new Response('Acesso restrito', { status: 401, headers: { 'WWW-Authenticate': 'Basic realm="Digilivro", charset="UTF-8"' } });
}
