# Auditoria especializada do Licença Pai API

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

## Vereditos AUD-01 a AUD-09 (correção 31/12/2026, auditoria das 22:40)

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA | Identidade de carimbo de folha de pagamento com linha do tempo da licença, tokens em `docs/DESIGN.md`, folha de contato sem arquétipo repetido dos irmãos |
| AUD-02 Layout visual | PASSA | Screenshot desktop 1440, tablet 768 e mobile 390 olhados em `tests/visual/`: cartões de 10 dias, último dia e estabilidade sem sobreposição, corte ou overflow |
| AUD-03 UX/navegação | PASSA | Percurso do formulário ao retorno em 14/01/2027 exercitado nos 3 viewports, foco visível, estados vazio e erro com próxima ação |
| AUD-04 Acessibilidade/performance | PASSA | Axe sem critical/serious, contraste AA, budget de performance medido, forced-colors adicionado nesta correção |
| AUD-05 Front-end/código | PASSA | Console zero, zero innerHTML, lint e typecheck, alerta CodeQL de regex corrigido na causa com teste de regressão |
| AUD-06 Back-end/segurança | PASSA | API em `api/servidor.mjs` só em 127.0.0.1, validação no servidor, 405, 404 e 422 legíveis, suite adversária de datas e vínculos |
| AUD-07 Full-stack/contratos | PASSA | Contrato OpenAPI em `api/openapi.json`, E2E do cálculo e do erro, mesmo núcleo na tela e na API |
| AUD-08 Arsenal/referências | PASSA | Cadeia referência, decisão e evidência em `docs/ARSENAL-APLICADO.md`, com API pequena rota a rota aplicada |
| AUD-09 Cético independente | PASSA | Refutação tentada: evento em 04/01/2027 refeito à mão (10 dias até 13/01, retorno 14/01, aviso até 05/12/2026) e canário ausente encontrado e plantado |
