
// core.js - regras puras e testaveis do produto. Sem DOM, sem rede,
// sem relogio escondido: a data de referência entra por parametro.
import { REGRAS } from './dados.js';

export function sinal(nivel, titulo, detalhe, regra) {
  const r = REGRAS[regra] || { fonte: 'Fonte não declarada', dataFonte: '2026-12-31' };
  return { nivel, titulo, detalhe, fonte: r.fonte, dataFonte: r.dataFonte };
}
export function parseData(v) {
  if (typeof v !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v.trim());
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
  return d;
}
export function isoData(d) { return d.toISOString().slice(0, 10); }
export function somarDias(iso, dias) {
  const d = parseData(iso); if (!d) return '';
  d.setUTCDate(d.getUTCDate() + dias); return isoData(d);
}
export function somarMeses(iso, meses) {
  const d = parseData(iso); if (!d) return '';
  const dia = d.getUTCDate();
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + meses);
  const ultimo = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(dia, ultimo)); return isoData(d);
}
export function diffDias(a, b) {
  const da = parseData(a); const db = parseData(b);
  if (!da || !db) return null;
  return Math.round((db.getTime() - da.getTime()) / 86400000);
}
export function formatarData(iso) {
  const d = parseData(iso); if (!d) return 'data não informada';
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`;
}
export function moeda(v) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
export function numero(v, casas = 0) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
}
export function pct(v, casas = 1) { return `${numero(v, casas)}%`; }
export function limitar(v, min, max) { return Math.min(max, Math.max(min, v)); }
export function arredondar(v, casas = 2) {
  const f = 10 ** casas; return Math.round((Number.isFinite(v) ? v : 0) * f) / f;
}
export function resultadoBase(veredito, rotulo, titulo, resumo) {
  return { ok: true, veredito, rotulo, titulo, resumo, sinais: [], acoes: [],
    listaConferencia: [], roteiro: [], alertas: [], metricas: [], textoPronto: '' };
}
export function fechar(r) {
  r.contadores = {
    graves: r.sinais.filter((s) => s.nivel === 'grave').length,
    impeditivos: r.sinais.filter((s) => s.nivel === 'impeditivo').length,
    atencoes: r.sinais.filter((s) => s.nivel === 'atencao').length,
    ok: r.sinais.filter((s) => s.nivel === 'ok').length,
  };
  return r;
}


export function validarEntrada(e) {
  const erros = [];
  if (!e || typeof e !== 'object') return ['Entrada ausente.'];
  if (!parseData(e.dataEvento)) erros.push('Informe a data do nascimento, adoção ou guarda.');
  if (!['nascimento', 'adocao', 'guarda'].includes(e.tipoEvento)) erros.push('Informe o tipo do evento.');
  if (!['empregado', 'autonomo', 'mei', 'domestico', 'avulso'].includes(e.vinculo)) erros.push('Informe o vinculo de trabalho.');
  if (e.dataAviso && !parseData(e.dataAviso)) erros.push('A data do aviso a empresa esta invalida.');
  return erros;
}
export function diasBase(dataEvento) {
  const ano = Number(dataEvento.slice(0, 4));
  if (ano <= 2026) return { dias: 5, regra: 'antiga', condicional: false };
  if (ano === 2027) return { dias: 10, regra: '2027', condicional: false };
  if (ano === 2028) return { dias: 15, regra: '2028', condicional: false };
  return { dias: 20, regra: '2029', condicional: true };
}
export function avaliar(e, hoje) {
  const erros = validarEntrada(e);
  if (erros.length) return { ok: false, erros };
  const base = diasBase(e.dataEvento);
  const extraDeficiencia = e.deficiencia ? Math.ceil(base.dias / 3) : 0;
  const extraCidada = e.empresaCidada && e.vinculo === 'empregado' ? 15 : 0;
  const total = base.dias + extraDeficiencia + extraCidada;
  const fim = somarDias(e.dataEvento, total - 1);
  const retorno = somarDias(e.dataEvento, total);
  const estabilidade = somarMeses(fim, 1);
  const avisoLimite = somarDias(e.dataEvento, -30);
  const avisoOk = e.dataAviso ? diffDias(e.dataAviso, e.dataEvento) >= 30 : null;
  const quemPaga = e.vinculo === 'empregado'
    ? 'A empresa paga o salário-paternidade e pede reembolso nos termos da Receita Federal.'
    : 'O salário-paternidade e beneficio da Previdência Social para este vinculo, nos termos do decreto regulamentador.';
  const r = resultadoBase(base.dias === 5 ? 'atencao' : 'ok',
    `${total} dias de licença`,
    base.dias === 5 ? 'REGRA ANTIGA: 5 DIAS' : `LICENÇA DE ${total} DIAS`,
    `Evento em ${formatarData(e.dataEvento)} (${e.tipoEvento}). A base e de ${base.dias} dias${extraDeficiencia ? `, mais ${extraDeficiencia} pelo acrescimo de um terco` : ''}${extraCidada ? ', mais 15 dias do Programa Empresa Cidada' : ''}. Contando o dia do evento como primeiro dia, a licença vai até ${formatarData(fim)} e o retorno e ${formatarData(retorno)}. ${quemPaga}`);
  r.metricas = [
    { rotulo: 'Dias de licença', valor: `${total} dias`, contexto: `base de ${base.dias} dias pela regra de ${base.regra}` },
    { rotulo: 'Último dia', valor: formatarData(fim), contexto: `retorno em ${formatarData(retorno)}` },
    { rotulo: 'Estabilidade', valor: `até ${formatarData(estabilidade)}`, contexto: 'sem dispensa arbitraria ou sem justa causa' },
    { rotulo: 'Aviso a empresa', valor: e.dataAviso ? formatarData(e.dataAviso) : 'não informado', contexto: `limite de 30 dias antes: ${formatarData(avisoLimite)}` },
    { rotulo: 'Quem paga', valor: e.vinculo === 'empregado' ? 'Empresa, com reembolso' : 'Previdência Social', contexto: `vinculo: ${e.vinculo}` },
  ];
  r.sinais.push(sinal(base.dias === 5 ? 'atencao' : 'ok', `Base de ${base.dias} dias`,
    base.dias === 5
      ? 'Evento até 31/12/2026 segue a regra antiga de 5 dias. A lei nova entra em vigor em 01/01/2027 e não traz regra de transição para licença já comecada.'
      : `A partir de 01/01/2027 a licença e de 10 dias, sobe para 15 em 2028 e para 20 em 2029${base.condicional ? ', esta última etapa condicionada ao cumprimento da meta fiscal' : ''}.`, 'lei'));
  if (base.condicional) r.sinais.push(sinal('atencao', 'Etapa de 2029 e condicional', 'Os 20 dias so se efetivam se a meta fiscal do Anexo de Metas Fiscais da LDO tiver sido cumprida. Confirme perto da data antes de prometer o prazo a alguem.', 'lei'));
  if (extraDeficiencia) r.sinais.push(sinal('ok', 'Acrescimo de um terco', `Criança ou adolescente com deficiência aumenta o período em um terco: mais ${extraDeficiencia} dias sobre a base de ${base.dias}.`, 'lei'));
  if (e.empresaCidada && e.vinculo !== 'empregado') r.sinais.push(sinal('atencao', 'Empresa Cidada não se aplica aqui', 'A prorrogação de 15 dias e do vinculo empregado em empresa do Programa Empresa Cidada. Neste vinculo ela não foi somada.', 'cidada'));
  if (extraCidada) r.sinais.push(sinal('ok', 'Prorrogacao Empresa Cidada', 'Mais 15 dias além do período obrigatorio. Em 2027 o total chega a 25 dias.', 'cidada'));
  if (avisoOk === false) r.sinais.push(sinal('impeditivo', 'Aviso com menos de 30 dias', `O aviso de ${formatarData(e.dataAviso)} ficou a ${diffDias(e.dataAviso, e.dataEvento)} dias do evento. A lei pede comunicação com pelo menos 30 dias de antecedência, com atestado da data provável ou certidao da Vara da Infancia.`, 'aviso'));
  else if (avisoOk === true) r.sinais.push(sinal('ok', 'Aviso no prazo', `Aviso dado ${diffDias(e.dataAviso, e.dataEvento)} dias antes do evento, acima do mínimo de 30.`, 'aviso'));
  else r.sinais.push(sinal('atencao', 'Aviso não informado', `Para cumprir os 30 dias, o aviso precisa sair até ${formatarData(avisoLimite)}. Não informado aqui não significa descumprido: significa conferir.`, 'aviso'));
  r.sinais.push(sinal('ok', 'Estabilidade e férias', `Sem dispensa arbitraria ou sem justa causa do início da licença até um mês depois do fim, ou seja, até ${formatarData(estabilidade)}. O empregado também pode emendar as férias logo depois da licenca.`, 'estabilidade'));
  r.sinais.push(sinal('atencao', 'Reembolso ainda sem passo a passo', 'A lei fala em reembolso em prazo razoável e o decreto remete os termos a Receita Federal, sem prazo nem roteiro fechado na fonte consultada. Não prometa data de reembolso a folha.', 'reembolso'));
  r.listaConferencia = [
    'Confirmar a data do evento no documento: certidao de nascimento, termo de adoção ou guarda.',
    'Avisar a empresa com 30 dias ou mais, guardando o comprovante do aviso.',
    'Informar o afastamento no eSocial a partir de 01/01/2027.',
    'Combinar por escrito se as férias serao emendadas logo depois da licenca.',
    'Não usar a regra antiga de 5 dias para evento de 2027 em diante.',
  ];
  r.roteiro = [
    `Avisar até ${formatarData(avisoLimite)} para cumprir os 30 dias.`,
    `Licença de ${formatarData(e.dataEvento)} a ${formatarData(fim)}, total de ${total} dias.`,
    `Retorno em ${formatarData(retorno)}, com estabilidade até ${formatarData(estabilidade)}.`,
    'Guardar certidao, aviso e registro do eSocial no mesmo dossiê.',
  ];
  r.alertas = ['Ferramenta educativa de calculo de prazo. Não substitui a folha, o contador nem a orientação jurídica do caso concreto.'];
  r.textoPronto = `Licença-paternidade calculada: evento em ${formatarData(e.dataEvento)}, ${total} dias de licença até ${formatarData(fim)}, retorno em ${formatarData(retorno)} e estabilidade até ${formatarData(estabilidade)}. Base legal: Lei 15.371/2026 e Decreto 13.213/2026.`;
  r.detalhe = { base: base.dias, extraDeficiencia, extraCidada, total, fim, retorno, estabilidade, avisoLimite, avisoOk };
  return fechar(r);
}
export function responderApi(consulta) {
  const e = {
    dataEvento: consulta.dataEvento || '', tipoEvento: consulta.tipoEvento || 'nascimento',
    vinculo: consulta.vinculo || 'empregado', dataAviso: consulta.dataAviso || '',
    empresaCidada: consulta.empresaCidada === 'true' || consulta.empresaCidada === true,
    deficiencia: consulta.deficiencia === 'true' || consulta.deficiencia === true,
  };
  const r = avaliar(e, '2026-12-31');
  if (!r.ok) return { status: 422, corpo: { erro: 'entrada_invalida', detalhes: r.erros } };
  return { status: 200, corpo: { dias: r.detalhe.total, base: r.detalhe.base,
    ultimoDia: r.detalhe.fim, retorno: r.detalhe.retorno,
    estabilidadeAte: r.detalhe.estabilidade, avisoAte: r.detalhe.avisoLimite,
    fonte: 'Lei 15.371/2026 e Decreto 13.213/2026' } };
}
