# Volta atrás segura do Licença Pai API

Produto do tipo APIs, lote de 31/12/2026, row 4003 do Painel de Publicações, aprovado por Manoel em 31/12/2026 na retomada integral dos lotes nomeados.

## Dor e recorte

Licença-paternidade sobe para 10 dias em 01/01/2027 (Lei 15.371/2026 e Decreto 13.213/2026) e empresa, folha e autônomo calculam prazo e aviso com a regra antiga de 5 dias.

API e calculadora da licença-paternidade de 10 dias a partir de 01/01/2027 (Lei 15.371/2026 e Decreto 13.213/2026), com aviso de 30 dias, estabilidade, Empresa Cidadã e acréscimo de um terço.

## Fatos deste documento

- Campos de entrada: dataEvento, tipoEvento, vinculo, dataAviso, empresaCidada, deficiencia.
- Fontes com data: lei (2026-12-23); cidada (2026-12-23); aviso (2026-12-23); estabilidade (2026-12-23); reembolso (2026-12-23).
- Dados conferidos em 31/12/2026, válidos até 31/03/2027, com mecanismo que falha ao vencer.
- Número que a fonte não pública entra como não publicado ou como premissa declarada, nunca como zero inventado.
- Tudo roda localmente, sem conta, sem telemetria e sem pedir senha, CPF ou cartão.

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.

## Procedimento de rollback exercitado
Passo 1: identificar o commit ou recorte que mudou o prazo.
Passo 2: reverter com `git revert` para a versão anterior conhecida
boa, sem reescrever a `main`. Passo 3: rodar `npm test` e conferir o
caso dourado de 04/01/2027 até 13/01/2027 com retorno em 14/01/2027.
Passo 4: republicar pelo Pages e repetir o caso ao vivo.
Passo 5: registrar causa e commit revertido no `CHANGELOG.md`.
Comando de conferência: `npm test` inteiro antes de liberar de novo.
Exercitado em 31/12/2026 contra a suíte local.
