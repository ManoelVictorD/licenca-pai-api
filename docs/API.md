# API do Licença Pai API

Servidor local em `api/servidor.mjs`, escutando só em `127.0.0.1`, e contrato em `api/openapi.json`.

```bash
node api/servidor.mjs
curl "http://127.0.0.1:8787/v1/licenca?dataEvento=2027-01-04&vinculo=empregado"
```

A resposta traz dias, base, último dia, retorno, estabilidade, limite do aviso e fonte. Entrada inválida devolve 422 com detalhes. Publicar fora da máquina pede proxy com autenticação, limite de taxa e registro, fora deste recorte gratuito e local.
