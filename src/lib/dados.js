// dados.js - fatos, fontes e validade do Licença Pai API.
// Cada regra carrega fonte e data. O campo validoAte e a marca de
// frescor: o teste de frescor FALHA quando a data passa, obrigando
// reconferir as fontes. Número que a fonte não pública não e
// inventado: entra como não publicado ou como premissa declarada.

export const APP = 'licenca-pai-api';
export const NOME = "Licença Pai API";
export const FRESCOR = {
  atualizadoEm: '2026-12-31',
  validoAte: '2027-03-31',
};
export const CAMPOS = [
  {
    "nome": "dataEvento",
    "rotulo": "Data do nascimento, adoção ou guarda",
    "tipo": "data"
  },
  {
    "nome": "tipoEvento",
    "rotulo": "Tipo do evento",
    "tipo": "select",
    "opcoes": [
      {
        "valor": "nascimento",
        "rotulo": "Nascimento"
      },
      {
        "valor": "adocao",
        "rotulo": "Adoção"
      },
      {
        "valor": "guarda",
        "rotulo": "Guarda judicial para adoção"
      }
    ]
  },
  {
    "nome": "vinculo",
    "rotulo": "Vínculo de trabalho",
    "tipo": "select",
    "opcoes": [
      {
        "valor": "empregado",
        "rotulo": "Empregado"
      },
      {
        "valor": "autonomo",
        "rotulo": "Autônomo"
      },
      {
        "valor": "mei",
        "rotulo": "MEI"
      },
      {
        "valor": "domestico",
        "rotulo": "Doméstico"
      },
      {
        "valor": "avulso",
        "rotulo": "Trabalhador avulso"
      }
    ]
  },
  {
    "nome": "dataAviso",
    "rotulo": "Data do aviso à empresa, se já avisou",
    "tipo": "data"
  },
  {
    "nome": "empresaCidada",
    "rotulo": "Empresa do Programa Empresa Cidadã",
    "tipo": "checkbox"
  },
  {
    "nome": "deficiencia",
    "rotulo": "Criança ou adolescente com deficiência",
    "tipo": "checkbox"
  }
];
export const EXEMPLO = {
  "dataEvento": "2027-01-04",
  "tipoEvento": "nascimento",
  "vinculo": "empregado",
  "dataAviso": "2026-12-01",
  "empresaCidada": false,
  "deficiencia": false
};
export const REGRAS = {
  "lei": {
    "fonte": "Lei 15.371/2026, arts. 2º, 11 e 14: 10 dias a partir de 01/01/2027, 15 em 2028 e 20 em 2029 se a meta fiscal for cumprida; Decreto 13.213/2026 regulamenta o salário-paternidade",
    "dataFonte": "2026-12-23"
  },
  "cidada": {
    "fonte": "Programa Empresa Cidadã: prorrogação de 15 dias além do período obrigatório, total de 25 dias em 2027, conforme a Lei 15.371/2026 e fontes de dezembro de 2026",
    "dataFonte": "2026-12-23"
  },
  "aviso": {
    "fonte": "Lei 15.371/2026, art. 3º: comunicação com pelo menos 30 dias de antecedência, com atestado da data provável do parto ou certidão da Vara da Infância",
    "dataFonte": "2026-12-23"
  },
  "estabilidade": {
    "fonte": "Lei 15.371/2026, art. 4º: sem dispensa arbitrária ou sem justa causa do início da licença até um mês depois do fim; férias podem ser emendadas logo depois",
    "dataFonte": "2026-12-23"
  },
  "reembolso": {
    "fonte": "Decreto 13.213/2026: empresa paga o empregado e o reembolso segue termos da Receita Federal, sem prazo nem passo a passo fechado na fonte consultada em dezembro de 2026",
    "dataFonte": "2026-12-23"
  }
};
