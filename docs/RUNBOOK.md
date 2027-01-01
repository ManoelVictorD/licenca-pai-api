# Runbook de operação: Licença Pai API

Calculadora e API da licença-paternidade de 10 dias a partir de
01/01/2027. Operar é proteger o prazo: um dia errado aqui vira retorno
errado, aviso fora do prazo e estabilidade calculada torta.

## Subida e publicação
Página pelo workflow de Pages após CI verde; API local com
`node api/servidor.mjs` ouvindo só em 127.0.0.1. Antes de publicar
mudança de regra, rode `npm test` e confira o caso dourado: evento em
04/01/2027, licença até 13/01/2027, retorno em 14/01/2027, aviso até
05/12/2026. Depois do deploy, repita o caso na página ao vivo e na rota
`GET /v1/licenca` local, comparando os dois resultados.

## Saúde e sinais
Saúde da página: uptime com issue se cair. Saúde da API: rota de saúde
respondendo e 422 legível para campo inválido. Saúde do conteúdo:
frescor até 31/03/2027, fontes da Lei 15.371/2026 e do Decreto
13.213/2026 com data. Sinal de doença: base voltando a 5 dias para
evento de 2027, aviso sem os 30 dias ou estabilidade sumindo.

## Diagnóstico de incidente
Prazo errado: reproduza em `tests/golden.test.js` e `tests/produto.test.js`
com data, vínculo e aviso do caso. API recusando certo: confira o
OpenAPI em `api/openapi.json` antes de mexer no servidor. Alerta de
segurança novo: leia o alerta, corrija a causa no código e trave com
teste, como no regex de controle de 31/12/2026. Canário A49 alertando é
cópia indevida: nunca acesse a URL, siga `INCIDENT-RESPONSE.md`.

## Rollback
Rollback de regra vem primeiro: `git revert` do commit da regra,
`npm test` verde no caso dourado, deploy e conferência ao vivo dos
10 dias. Nunca corrija prazo editando o golden para combinar com a
saída errada. Se a fonte mudar (nova lei ou decreto), o caminho é
recorte novo com fonte e data, não rollback. Exercitado em 31/12/2026
invertendo a base para 5 dias em cópia local: a suíte reprova.

## Escalação e contatos
Mantenedor: Manoel Victor Duarte. Dúvida de regra vira issue com data,
vínculo e fonte; segurança pelo canal privado de `SECURITY.md`.
Escalação: prazo errado publicado é contenção com rollback imediato;
fonte vencida bloqueia publicação até reconferir. Ciência em até
7 dias, com dono e prazo nomeados.
