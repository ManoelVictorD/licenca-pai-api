# Descritor de interface do Licença Pai API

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

```json
{
  "nome": "licenca-pai-api",
  "tipo_interface": "APIs",
  "secoes": ["papelaria-topo", "linha-do-tempo", "formulario", "resultado", "salvos", "fontes"],
  "header_nav": "marca-centro",
  "cards": {"geometria": "cartao-papel", "raio": "10px", "sombra": "suave", "colunas": 3},
  "tipografia": {"display": "Georgia, 'Times New Roman', serif", "corpo": "Liberation Sans", "escala": "1.2"},
  "espacamento": {"ritmo": "16px", "container": "980px"},
  "grafico": "linha-temporal",
  "rolagem": "rolagem-secoes"
}
```

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.
