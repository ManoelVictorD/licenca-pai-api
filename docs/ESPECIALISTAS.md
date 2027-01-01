# Especialistas e vereditos do Licença Pai API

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

## Arsenal aplicado: referencia, decisão e evidência

Arsenal e para aplicar, não para colecionar. Cada referência abaixo foi
estudada no arsenal de referências GitHub, incluindo a varredura de
31/12/2026 com 35 referências novas e a fila A108, e sustentou uma
decisão visível neste produto. Referência pertinente sem aplicação
reprova e corrige na mesma passada; superfície inexistente entra como
não aplicável nomeado, nunca por improbabilidade.

| Referencia estudada | Decisao que ela sustentou | Evidencia no produto |
|---|---|---|
| go-chi/chi (A108, 2026-12-31) | API pequena e explicita, rota a rota, sem framework pesado: /health e /v1/licenca com erro legível | api/servidor.mjs somente em 127.0.0.1, 405/404/422; api/openapi.json; docs/API.md |
| apache/apisix (A108, 2026-12-31) | Contrato antes do codigo: OpenAPI descreve entrada, saída e erro antes de qualquer integração | api/openapi.json versionado e conferido nos testes estaticos |
| microsoft/playwright (Testes) | Teste no navegador real além do unitario: console silencioso, axe e regressao visual no CI | scripts/console-check.mjs e job de gate visual em .github/workflows/ci.yml |
| GoogleChrome/workbox (PWA) | Offline depois da primeira visita, sem conta e sem enviar dado da família para servidor | service worker do shell e registros somente locais em src/lib/store.js |

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.

## Vereditos ESP-01 a ESP-21 (correção 31/12/2026)

| ID | Departamento | Veredito | Evidência |
|---|---|---|---|
| ESP-01 | Produto/requisitos | PASSA | Lei 15.371/2026 e Decreto 13.213/2026: 10 dias a partir de 01/01/2027, aviso de 30 dias e estabilidade em `docs/PRODUTO.md` |
| ESP-02 | Arquitetura de software | PASSA | Núcleo puro de datas em `src/lib/core.js` compartilhado por tela e API |
| ESP-03 | UX/UI/design system | PASSA | Linha do tempo da licença, cartões de prazo, tokens próprios |
| ESP-04 | Front-end | PASSA | Typecheck, console zero, textContent, forced-colors |
| ESP-05 | Back-end/API | PASSA | OpenAPI, loopback, erros 404, 405 e 422, validação no servidor |
| ESP-06 | Dados/BI | PASSA | Fonte e data por regra, validade 31/03/2027 com gate de frescor |
| ESP-07 | Mobile | PASSA | Captura mobile 390 olhada, alvos tocáveis, PWA |
| ESP-08 | Desktop | N/A | Sem app desktop empacotado: superfície inexistente |
| ESP-09 | IoT/embarcado | N/A | Sem firmware nem hardware: superfície inexistente |
| ESP-10 | Cloud/DevOps/SRE | PASSA | Pages, CI, uptime, SLO com alvo e rollback exercitado |
| ESP-11 | Segurança ofensiva | PASSA | Fuzz de datas e vínculos, entrada hostil recusada, regex de controle corrigida |
| ESP-12 | Segurança defensiva/AppSec | PASSA | Canário A49 plantado nesta correção, CodeQL, Semgrep, Gitleaks, ZAP |
| ESP-13 | Privacidade/LGPD | PASSA | Sem conta nem coleta; cálculo só no aparelho ou loopback |
| ESP-14 | QA/testes todas camadas | PASSA | Golden, coverage com threshold, mutação, axe, visual 3 viewports |
| ESP-15 | Performance | PASSA | Budget medido, fontes com subset |
| ESP-16 | Acessibilidade | PASSA | Axe 0 critical/serious, foco visível, forced-colors |
| ESP-17 | Código limpo/higiene | PASSA | Lint e typecheck reais, módulos curtos |
| ESP-18 | Documentação/DX | PASSA | API, produto, design, matriz, runbook, SLO e especialistas |
| ESP-19 | Release/supply chain | PASSA | Lockfile, SBOM, Actions por SHA com actions.lock |
| ESP-20 | Observabilidade/registro | PASSA | Uptime, runbook específico, health da API local |
| ESP-21 | Dados/ML/IA | N/A | Sem modelo de ML: superfície inexistente |
