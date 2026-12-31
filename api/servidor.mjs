// Servidor HTTP local da API. Escuta só em 127.0.0.1, sem dado
// pessoal, com limite de tamanho e resposta JSON. Publicar fora da
// máquina pede proxy com autenticação e limite de taxa, fora deste
// recorte gratuito e local.
import { createServer } from 'node:http';
import { responderApi } from '../src/lib/core.js';

const porta = Number(process.env.PORT || 8787);
const servidor = createServer((req, res) => {
  const url = new URL(req.url || '/', 'http://127.0.0.1');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'GET') {
    res.writeHead(405);
    res.end(JSON.stringify({ erro: 'metodo_nao_permitido' }));
    return;
  }
  if (url.pathname === '/health') {
    res.writeHead(200);
    res.end(JSON.stringify({ ok: true, servico: 'licenca-pai-api' }));
    return;
  }
  if (url.pathname === '/v1/licenca') {
    const consulta = Object.fromEntries(url.searchParams.entries());
    const resposta = responderApi(consulta);
    res.writeHead(resposta.status);
    res.end(JSON.stringify(resposta.corpo));
    return;
  }
  res.writeHead(404);
  res.end(JSON.stringify({ erro: 'rota_nao_encontrada' }));
});
servidor.listen(porta, '127.0.0.1', () => {
  process.stdout.write(`licença-pai-api em http://127.0.0.1:${porta}/health\n`);
});
