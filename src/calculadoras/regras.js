// Motor de cálculo das calculadoras trabalhistas — Pablo Pucci Advocacia
// Todas as funções são puras (sem React) para facilitar testes e manutenção.

// Salário mínimo nacional vigente (Decreto 12.797/2025, a partir de 01/01/2026).
// ATUALIZAR TODO MÊS DE JANEIRO quando sair o decreto do novo ano.
export const SALARIO_MINIMO = 1621;

const DIA = 86400000;

export function parseData(s) {
  if (!s) return null;
  const [y, m, d] = String(s).split("-").map(Number);
  if (!y || !m || !d) return null;
  return new Date(Date.UTC(y, m - 1, d));
}
export function hojeUTC() {
  const n = new Date();
  return new Date(Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()));
}
export function addDias(dt, n) { return new Date(dt.getTime() + n * DIA); }
function diasNoMes(y, m) { return new Date(Date.UTC(y, m + 1, 0)).getUTCDate(); }
export function addMeses(dt, n) {
  const m = dt.getUTCMonth() + n;
  const ny = dt.getUTCFullYear() + Math.floor(m / 12);
  const nm = ((m % 12) + 12) % 12;
  return new Date(Date.UTC(ny, nm, Math.min(dt.getUTCDate(), diasNoMes(ny, nm))));
}
export function difDias(a, b) { return Math.round((b - a) / DIA); }
const maxD = (a, b) => (a > b ? a : b);
const minD = (a, b) => (a < b ? a : b);

export function parseDinheiro(s) {
  if (typeof s === "number") return s;
  if (!s) return 0;
  let t = String(s).replace(/[R$\s]/g, "");
  if (t.includes(",")) t = t.replace(/\./g, "").replace(",", ".");
  const v = parseFloat(t);
  return Number.isFinite(v) && v > 0 ? v : 0;
}
export const brl = (v) => (v || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export const fmtData = (d) => d ? d.toLocaleDateString("pt-BR", { timeZone: "UTC" }) : "";
const r2 = (v) => Math.round(v * 100) / 100;

// Anos completos de serviço (para o aviso prévio proporcional — Lei 12.506/2011)
export function anosCompletos(inicio, fim) {
  let k = 0;
  while (addDias(addMeses(inicio, 12 * (k + 1)), -1) <= fim) k++;
  return k;
}
// Avos contados mês a mês a partir de uma data; fração de 15 dias ou mais vale 1/12 (art. 146, parágrafo único, CLT)
export function avosPeriodo(inicio, fim) {
  if (!inicio || !fim || fim < inicio) return 0;
  let k = 0;
  while (addDias(addMeses(inicio, k + 1), -1) <= fim) k++;
  const resto = difDias(addMeses(inicio, k), fim) + 1;
  if (resto >= 15) k++;
  return k;
}
// Avos de 13º dentro de um ano civil (Lei 4.090/62: mês com 15 dias ou mais de trabalho)
export function avos13(inicio, fim, ano) {
  let avos = 0;
  for (let m = 0; m < 12; m++) {
    const mi = new Date(Date.UTC(ano, m, 1));
    const mf = new Date(Date.UTC(ano, m, diasNoMes(ano, m)));
    const a = maxD(inicio, mi), b = minD(fim, mf);
    if (b >= a && difDias(a, b) + 1 >= 15) avos++;
  }
  return avos;
}
// Avos de férias do período aquisitivo em curso
export function avosFeriasProporcionais(admissao, fim) {
  const k = anosCompletos(admissao, fim);
  const ini = addMeses(admissao, 12 * k);
  return ini > fim ? 0 : avosPeriodo(ini, fim) % 12;
}
export function diasAvisoProporcional(admissao, fim) {
  return Math.min(90, 30 + 3 * anosCompletos(admissao, fim));
}

/* ───────────── RESCISÃO ───────────── */
export const MOTIVOS = {
  sem_justa_causa: "Demissão sem justa causa",
  pedido: "Pedido de demissão",
  justa_causa: "Demissão por justa causa",
  acordo: "Acordo entre as partes (art. 484-A)",
  rescisao_indireta: "Rescisão indireta (falta grave da empresa)",
};

export function calcularRescisao(e) {
  const salario = parseDinheiro(e.salario);
  const rem = salario + parseDinheiro(e.adicionais);
  const adm = parseData(e.admissao), saida = parseData(e.saida);
  if (!salario) return { erro: "Informe o salário." };
  if (!adm || !saida) return { erro: "Informe as datas de admissão e de saída." };
  if (saida < adm) return { erro: "A data de saída não pode ser anterior à admissão." };

  const motivo = e.motivo, aviso = e.aviso;
  const linhas = [];
  const add = (nome, valor, obs) => { if (valor) linhas.push({ nome, valor: r2(valor), obs }); };

  const dias = Math.min(saida.getUTCDate(), 30);
  const saldo = (rem / 30) * dias;
  add("Saldo de salário", saldo, `${dias} dia(s) trabalhados no mês da saída`);

  const diasAviso = diasAvisoProporcional(adm, saida);
  let avisoPago = 0, projecao = saida, descontoAviso = 0, obsAviso = "";
  if (motivo === "rescisao_indireta" || (motivo === "sem_justa_causa" && aviso === "indenizado")) {
    avisoPago = (rem / 30) * diasAviso; projecao = addDias(saida, diasAviso);
    obsAviso = `${diasAviso} dias (30 + 3 por ano completo), indenizado`;
  } else if (motivo === "sem_justa_causa" && aviso === "trabalhado") {
    const extra = diasAviso - 30;
    if (extra > 0) { avisoPago = (rem / 30) * extra; projecao = addDias(saida, extra); obsAviso = `30 dias trabalhados + ${extra} dias proporcionais indenizados`; }
  } else if (motivo === "acordo") {
    if (aviso === "indenizado") { avisoPago = (rem / 30) * diasAviso / 2; projecao = addDias(saida, diasAviso); obsAviso = `metade de ${diasAviso} dias (art. 484-A, I, "a")`; }
    else { const extra = diasAviso - 30; if (extra > 0) { avisoPago = (rem / 30) * extra / 2; projecao = addDias(saida, extra); obsAviso = `metade dos ${extra} dias proporcionais`; } }
  } else if (motivo === "pedido" && aviso === "nao_cumprido") {
    descontoAviso = rem;
  }
  add("Aviso prévio", avisoPago, obsAviso);

  let decimo = 0, avos13Total = 0, avosFer = 0;
  if (motivo !== "justa_causa") {
    const anoS = saida.getUTCFullYear(), anoP = projecao.getUTCFullYear();
    avos13Total = avos13(adm, projecao, anoS) + (anoP > anoS ? avos13(adm, projecao, anoP) : 0);
    decimo = (rem / 12) * avos13Total;
    add("13º salário proporcional", decimo, `${avos13Total}/12 avos${projecao > saida ? " (com projeção do aviso)" : ""}`);

    const periodosNaProjecao = anosCompletos(adm, projecao) - anosCompletos(adm, saida);
    avosFer = avosFeriasProporcionais(adm, projecao);
    const ferProp = rem * periodosNaProjecao + (rem / 12) * avosFer;
    add("Férias proporcionais", ferProp, `${periodosNaProjecao ? periodosNaProjecao + " período(s) completado(s) na projeção + " : ""}${avosFer}/12 avos`);
    add("1/3 constitucional sobre férias proporcionais", ferProp / 3);
  }

  const nv = Number(e.feriasVencidas) || 0;
  if (nv > 0) {
    const base = nv === 2 ? rem * 3 : rem * nv;
    add("Férias vencidas", base, nv === 2 ? "2 períodos, um deles em dobro (art. 137, CLT)" : "1 período não gozado");
    add("1/3 constitucional sobre férias vencidas", base / 3);
  }

  const totalBruto = linhas.reduce((s, l) => s + l.valor, 0);
  if (descontoAviso) linhas.push({ nome: "Desconto do aviso prévio não cumprido", valor: -r2(descontoAviso), obs: "art. 487, § 2º, CLT" });
  const total = r2(totalBruto - descontoAviso);

  let fgts = null;
  if (["sem_justa_causa", "rescisao_indireta", "acordo"].includes(motivo)) {
    const informado = parseDinheiro(e.saldoFgts);
    const meses = difDias(adm, saida) / 30.4375;
    const saldoFgts = informado || 0.08 * rem * meses * (1 + 1 / 12 + 1 / 36);
    const deposito = 0.08 * (saldo + avisoPago + decimo);
    const pct = motivo === "acordo" ? 0.2 : 0.4;
    const multa = pct * (saldoFgts + deposito);
    const saque = (motivo === "acordo" ? 0.8 : 1) * (saldoFgts + deposito);
    fgts = { estimado: !informado, saldo: r2(saldoFgts), deposito: r2(deposito), multa: r2(multa), pct, saque: r2(saque) };
  }

  return {
    linhas, total, fgts,
    totalGeral: r2(total + (fgts ? fgts.multa + fgts.saque : 0)),
    info: {
      motivo: MOTIVOS[motivo], diasAviso, projecao: projecao > saida ? fmtData(projecao) : null,
      seguroDesemprego: ["sem_justa_causa", "rescisao_indireta"].includes(motivo),
      saqueFgts: ["sem_justa_causa", "rescisao_indireta", "acordo"].includes(motivo),
    },
  };
}

/* ───────────── 13º SALÁRIO ───────────── */
export function calcular13(e) {
  const salario = parseDinheiro(e.salario);
  const rem = salario + parseDinheiro(e.adicionais);
  const ano = Number(e.ano);
  if (!salario) return { erro: "Informe o salário." };
  const adm = parseData(e.admissao) || new Date(Date.UTC(ano, 0, 1));
  const saida = parseData(e.saida);
  const fim = saida && saida.getUTCFullYear() === ano ? saida : new Date(Date.UTC(ano, 11, 31));
  if (adm > fim) return { erro: "A admissão é posterior ao período de referência." };
  const avos = avos13(adm, fim, ano);
  const valor = (rem / 12) * avos;
  const linhas = saida ? [{ nome: "13º salário proporcional (pago na rescisão)", valor: r2(valor), obs: `${avos}/12 avos` }]
    : [
      { nome: "1ª parcela (até 30 de novembro)", valor: r2(valor / 2), obs: "sem descontos" },
      { nome: "2ª parcela (até 20 de dezembro)", valor: r2(valor - valor / 2), obs: "sobre ela incidem INSS e IR" },
    ];
  return { linhas, total: r2(valor), info: { avos, ano } };
}

/* ───────────── VÍNCULO SEM REGISTRO ───────────── */
export function calcularVinculo(e, hoje = hojeUTC()) {
  const salario = parseDinheiro(e.salario);
  const ini = parseData(e.inicio);
  const sit = e.situacao; // dispensado | pediu | trabalhando
  const fimInf = sit === "trabalhando" ? hoje : parseData(e.fim);
  if (!salario) return { erro: "Informe o salário." };
  if (!ini || !fimInf) return { erro: "Informe as datas de início e de término." };
  if (fimInf < ini) return { erro: "A data de término não pode ser anterior ao início." };

  const alertas = [];
  if (sit !== "trabalhando" && difDias(fimInf, hoje) > 730) {
    alertas.push("Já se passaram mais de 2 anos do fim do trabalho. Pela regra da prescrição (art. 7º, XXIX, CF), o prazo para entrar com a ação pode ter acabado. Fale com um advogado o quanto antes para conferir.");
  }
  const limite = addMeses(hoje, -60);
  const iniCalc = maxD(ini, limite);
  if (ini < limite) alertas.push("O cálculo considera só os últimos 5 anos, que é o período que pode ser cobrado na Justiça. O vínculo, porém, pode ser reconhecido desde o início.");

  const diasAviso = sit === "dispensado" ? diasAvisoProporcional(ini, fimInf) : 0;
  const proj = addDias(fimInf, diasAviso);
  const linhas = [];
  const add = (nome, valor, obs) => { if (valor > 0.004) linhas.push({ nome, valor: r2(valor), obs }); };

  let total13 = 0, avosT = 0;
  for (let ano = iniCalc.getUTCFullYear(); ano <= proj.getUTCFullYear(); ano++) {
    if (sit === "trabalhando" && ano === hoje.getUTCFullYear()) continue;
    const a = avos13(iniCalc, proj, ano); avosT += a; total13 += (salario / 12) * a;
  }
  add("13º salário do período", total13, `${avosT}/12 avos no total`);

  let avosF = avosPeriodo(iniCalc, sit === "trabalhando" ? hoje : proj);
  if (sit === "trabalhando") avosF = Math.floor(avosF / 12) * 12;
  const ferias = (salario / 12) * avosF;
  add("Férias + 1/3 do período", ferias * 4 / 3, `${avosF}/12 avos${sit === "trabalhando" ? " (só períodos completos)" : ""}`);

  const aviso = (salario / 30) * diasAviso;
  add("Aviso prévio indenizado", aviso, diasAviso ? `${diasAviso} dias` : "");

  const meses = difDias(iniCalc, fimInf) / 30.4375;
  const fgts = 0.08 * (salario * meses + total13 + aviso);
  add("FGTS não depositado (8%)", fgts, `${Math.round(meses)} mês(es)`);
  if (sit === "dispensado") {
    add("Multa de 40% do FGTS", 0.4 * fgts);
    add("Multa do art. 477 da CLT (atraso na rescisão)", salario, "um salário (Súmula 462 do TST)");
  }
  const total = r2(linhas.reduce((s, l) => s + l.valor, 0));
  return { linhas, total, alertas, info: { diasAviso, seguroDesemprego: sit === "dispensado" } };
}

/* ───────────── DIREITOS NÃO PAGOS (horas extras e adicionais) ───────────── */
export const DIVISORES = { "44": 220, "40": 200, "36": 180, "30": 150 };

export function calcularDireitos(e) {
  const salario = parseDinheiro(e.salario);
  if (!salario) return { erro: "Informe o salário." };
  const n = Math.min(60, Math.max(1, Number(e.meses) || 0));
  const divisor = DIVISORES[e.jornada] || 220;
  const grau = Number(e.insalubridade) || 0;
  const insal = (grau / 100) * SALARIO_MINIMO;
  const peric = e.periculosidade ? 0.3 * salario : 0;
  const alertas = [];
  let adicional = 0, nomeAd = "";
  if (insal && peric) {
    alertas.push("Insalubridade e periculosidade não se acumulam: o trabalhador escolhe o adicional mais vantajoso. O cálculo usou o maior.");
  }
  if (peric >= insal && peric) { adicional = peric; nomeAd = "Adicional de periculosidade (30% do salário)"; }
  else if (insal) { adicional = insal; nomeAd = `Adicional de insalubridade (${grau}% do salário mínimo)`; }

  const valorHora = (salario + adicional) / divisor;
  const pctHE = Number(e.percentualHE) || 50;
  const heMes = (Number(e.heSemanais) || 0) * (30 / 7);
  const he = heMes * valorHora * (1 + pctHE / 100);
  const not = (Number(e.horasNoturnas) || 0) * (60 / 52.5) * valorHora * 0.2;
  const dsr = (he + not) / 6;
  const mensalSalarial = adicional + he + not + dsr;

  const linhas = [];
  const add = (nome, valor, obs) => { if (valor > 0.004) linhas.push({ nome, valor: r2(valor), obs }); };
  add(nomeAd, adicional * n, `${n} mês(es)`);
  add(`Horas extras (${pctHE}%)`, he * n, `${heMes.toFixed(1).replace(".", ",")} h/mês`);
  add("Adicional noturno (20%)", not * n, "com hora noturna reduzida");
  add("Reflexo no descanso semanal remunerado (DSR)", dsr * n, "estimado");
  const ref13 = (mensalSalarial * n) / 12;
  add("Reflexo no 13º salário", ref13);
  add("Reflexo em férias + 1/3", ((mensalSalarial * n) / 12) * 4 / 3);
  add("Reflexo no FGTS (8%)", 0.08 * (mensalSalarial * n + ref13));

  const minInt = Number(e.intervaloMinutos) || 0;
  const dias = Number(e.diasMes) || 22;
  add("Intervalo de refeição suprimido (art. 71, § 4º)", (minInt / 60) * valorHora * 1.5 * dias * n, `${minInt} min/dia, ${dias} dias/mês`);

  const mFgts = Math.min(60, Number(e.mesesSemFgts) || 0);
  add("FGTS não depositado sobre o salário", 0.08 * salario * mFgts * (13 / 12), `${mFgts} mês(es)`);

  const total = r2(linhas.reduce((s, l) => s + l.valor, 0));
  return { linhas, total, alertas, info: { valorHora: r2(valorHora), n } };
}
