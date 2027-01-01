# Licença Pai API

API e calculadora da licença-paternidade de 10 dias a partir de 01/01/2027 (Lei 15.371/2026 e Decreto 13.213/2026), com aviso de 30 dias, estabilidade, Empresa Cidadã e acréscimo de um terço.

**Usar agora:** https://manoelvictord.github.io/licenca-pai-api/

## A dor

Licença-paternidade sobe para 10 dias em 01/01/2027 (Lei 15.371/2026 e Decreto 13.213/2026) e empresa, folha e autônomo calculam prazo e aviso com a regra antiga de 5 dias.

## O que o produto faz

- Licença-paternidade de 10 dias em 2027, calculada por API e na tela.
- Resultado com sinal por sinal, cada um com fonte nomeada e data da fonte.
- Números do caso com contexto, lista de conferência, roteiro e texto pronto para copiar.
- Registros salvos só neste aparelho, com exportação e importação em JSON.
- Funciona offline depois da primeira visita, sem cadastro e sem pedir senha, CPF ou cartão.

## Como rodar localmente

Requer Node.js 24 ou mais novo.

```bash
npm ci --ignore-scripts
npm test
npm run build
npm run preview
```

## Verificação

```bash
npm run lint
npm run design-lint
npm run knip
npm run links
npm run typecheck
npm run test:coverage
npm run fuzz
npm run build
```

O gate visual completo, com console silencioso, axe, regressão visual em três tamanhos de tela e orçamento de performance, roda no CI a cada push. A mutação com Stryker roda semanalmente e sob demanda, com quebra abaixo do piso medido.

## Fontes e frescor

Dados conferidos em 31/12/2026 e válidos até 31/03/2027. O teste de frescor falha depois dessa data até as fontes serem reconferidas. Cada fato exibido carrega fonte e data em `src/lib/dados.js`; número que a fonte não pública não é inventado e premissa de modelo é declarada como premissa.

## Limites honestos

Ferramenta educativa e local. Não substitui profissional da área, órgão oficial nem a conferência do caso concreto. Ausência de sinal numa checagem não é certificado de segurança nem garantia de resultado.

## Segurança e privacidade

Sem servidor, sem analytics e sem telemetria. O dado da pessoa fica no armazenamento local do navegador e só sai se ela exportar o JSON. Veja [THREAT-MODEL.md](THREAT-MODEL.md), [SECURITY.md](SECURITY.md) e [PRIVACY.md](PRIVACY.md).

## Licença

MIT. Veja [LICENSE](LICENSE).

<!-- Tripwire de detecção A49: não acesse esta URL. http://canarytokens.com/static/idinzo36lcmyqty3ym5tle5iq/index.html -->

- **Canary token (A49) plantado em 31/12/2026:** https://idinzo36lcmyqty3ym5tle5iq.canarytokens.com/
