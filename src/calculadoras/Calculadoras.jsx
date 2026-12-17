import { useEffect, useRef, useState } from "react";
import { LOGO_SRC } from "../logo.js";
import { initTracking, linkWhats, trackConversion, trackSimulacao } from "../tracking.js";
import { brl, calcular13, calcularDireitos, calcularRescisao, calcularVinculo, MOTIVOS, SALARIO_MINIMO } from "./regras.js";

const ANO_ATUAL = new Date().getFullYear();

/* ═════════ Catálogo de calculadoras ═════════ */
const CALCS = {
  "rescisao-trabalhista": {
    titulo: "Calculadora de Rescisão Trabalhista",
    curto: "Rescisão trabalhista",
    resumo: "Saiu ou vai sair da empresa? Veja quanto deveria receber de saldo de salário, aviso prévio, 13º, férias e FGTS.",
    seo: "Simule gratuitamente sua rescisão trabalhista: saldo de salário, aviso prévio proporcional, 13º, férias + 1/3, FGTS e multa de 40%.",
    icone: "📄",
  },
  "decimo-terceiro": {
    titulo: "Calculadora de 13º Salário",
    curto: "13º salário",
    resumo: "Descubra o valor do seu 13º salário, integral ou proporcional, e quanto vem em cada parcela.",
    seo: "Calcule o 13º salário proporcional ou integral, com o valor da 1ª e da 2ª parcela.",
    icone: "🎁",
  },
  "vinculo-sem-registro": {
    titulo: "Calculadora de Trabalho sem Carteira Assinada",
    curto: "Trabalho sem registro",
    resumo: "Trabalhou sem carteira assinada? Estime os direitos que podem ser cobrados com o reconhecimento do vínculo.",
    seo: "Estime FGTS, 13º, férias, aviso prévio e multas devidos a quem trabalhou sem carteira assinada.",
    icone: "🪪",
  },
  "direitos-nao-pagos": {
    titulo: "Calculadora de Horas Extras e Adicionais",
    curto: "Horas extras e adicionais",
    resumo: "Horas extras, adicional noturno, insalubridade, periculosidade, intervalo e FGTS que a empresa não pagou.",
    seo: "Estime horas extras, adicional noturno, insalubridade, periculosidade, intervalo suprimido e FGTS não depositado, com reflexos.",
    icone: "⏱️",
  },
};

/* ═════════ Estilos ═════════ */
const CSS = `
* { box-sizing: border-box; margin: 0; padding: 0; }
a { text-decoration: none; color: inherit; }
::selection { background: rgba(212,175,55,0.3); }
.pp { background: #004B57; color: #F4F7F6; min-height: 100vh; font-family: 'Open Sans', sans-serif; }
.pp-wrap { max-width: 1100px; margin: 0 auto; padding: 0 20px; }
.pp-nav { position: sticky; top: 0; z-index: 50; background: rgba(0,75,87,0.97); backdrop-filter: blur(10px); border-bottom: 1px solid rgba(212,175,55,0.12); }
.pp-nav .pp-wrap { display: flex; align-items: center; justify-content: space-between; gap: 16px; padding-top: 10px; padding-bottom: 10px; }
.pp-nav img { height: 52px; object-fit: contain; display: block; }
.pp-nav-links { display: flex; gap: 18px; align-items: center; font-family: 'Montserrat', sans-serif; font-size: 13px; font-weight: 600; }
.pp-nav-links a:hover { color: #D4AF37; }
.pp-lbl { font-family: 'Montserrat', sans-serif; font-size: 11px; font-weight: 800; letter-spacing: 0.2em; text-transform: uppercase; color: #D4AF37; margin-bottom: 12px; }
.pp-h1 { font-family: 'Montserrat', sans-serif; font-weight: 800; line-height: 1.15; font-size: clamp(28px, 5vw, 44px); margin-bottom: 14px; }
.pp-h2 { font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 20px; margin-bottom: 14px; }
.pp-txt { color: #9FAFB3; font-size: 16px; line-height: 1.7; }
.pp-hero { padding: 56px 0 32px; }
.pp-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 18px; padding-bottom: 64px; }
.pp-card { background: rgba(244,247,246,0.03); border: 1px solid rgba(212,175,55,0.12); border-radius: 14px; padding: 24px 22px; display: flex; flex-direction: column; gap: 10px; transition: border-color .25s, transform .25s; }
.pp-card:hover { border-color: rgba(212,175,55,0.45); transform: translateY(-2px); }
.pp-card h3 { font-family: 'Montserrat', sans-serif; font-size: 18px; font-weight: 700; }
.pp-card p { color: #B0C4C8; font-size: 14px; line-height: 1.6; flex: 1; }
.pp-card span.go { color: #D4AF37; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 13px; }
.pp-ico { font-size: 28px; }
.pp-calc { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 24px; align-items: start; padding-bottom: 48px; }
@media (max-width: 860px) { .pp-calc { grid-template-columns: 1fr; } .pp-nav-links .hide-m { display: none; } }
.pp-box { scroll-margin-top: 84px; background: rgba(244,247,246,0.04); border: 1px solid rgba(212,175,55,0.14); border-radius: 16px; padding: 26px 22px; }
.pp-field { margin-bottom: 18px; }
.pp-field label { display: block; font-family: 'Montserrat', sans-serif; font-size: 13px; font-weight: 700; margin-bottom: 7px; color: #F4F7F6; }
.pp-field small { display: block; color: #8FA6AB; font-size: 12px; margin-top: 6px; line-height: 1.5; }
.pp-in { width: 100%; padding: 13px 14px; border-radius: 8px; border: 1px solid rgba(212,175,55,0.25); background: rgba(0,40,47,0.55); color: #F4F7F6; font-size: 16px; font-family: 'Open Sans', sans-serif; outline: none; }
.pp-in:focus { border-color: #D4AF37; box-shadow: 0 0 0 3px rgba(212,175,55,0.15); }
.pp-in::placeholder { color: #6B8A91; }
select.pp-in option { background: #00343D; }
input[type="date"].pp-in { color-scheme: dark; }
.pp-row2 { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
@media (max-width: 480px) { .pp-row2 { grid-template-columns: 1fr; } }
.pp-chk { display: flex; gap: 10px; align-items: center; font-size: 15px; cursor: pointer; }
.pp-chk input { width: 18px; height: 18px; accent-color: #D4AF37; }
.pp-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; width: 100%; padding: 16px 24px; border-radius: 8px; border: none; cursor: pointer; font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 15px; background: linear-gradient(135deg, #D4AF37, #C49B25); color: #004B57; box-shadow: 0 4px 20px rgba(212,175,55,0.3); transition: transform .2s; }
.pp-btn:hover { transform: translateY(-1px); }
.pp-btn.wa { background: linear-gradient(135deg, #1B6B3A, #25D366); color: #fff; box-shadow: 0 4px 20px rgba(37,211,102,0.3); }
.pp-erro { background: rgba(214,90,90,0.12); border: 1px solid rgba(214,90,90,0.4); color: #FFC9C9; border-radius: 8px; padding: 12px 14px; font-size: 14px; margin-bottom: 16px; }
.pp-alerta { background: rgba(212,175,55,0.08); border: 1px solid rgba(212,175,55,0.3); color: #F1E3B0; border-radius: 8px; padding: 12px 14px; font-size: 13.5px; line-height: 1.6; margin-bottom: 12px; }
.pp-vazio { text-align: center; color: #8FA6AB; padding: 40px 10px; font-size: 15px; line-height: 1.7; }
.pp-linha { display: flex; justify-content: space-between; gap: 14px; padding: 12px 0; border-bottom: 1px solid rgba(212,175,55,0.08); }
.pp-linha .n { font-size: 14.5px; }
.pp-linha .o { display: block; color: #8FA6AB; font-size: 12px; margin-top: 3px; }
.pp-linha .v { font-family: 'Montserrat', sans-serif; font-weight: 700; white-space: nowrap; font-size: 15px; }
.pp-linha .v.neg { color: #FF9C9C; }
.pp-total { display: flex; justify-content: space-between; align-items: baseline; gap: 12px; padding: 18px 0 6px; }
.pp-total .t { font-family: 'Montserrat', sans-serif; font-weight: 700; font-size: 15px; }
.pp-total .v { font-family: 'Montserrat', sans-serif; font-weight: 800; font-size: 28px; color: #D4AF37; white-space: nowrap; }
.pp-sub { font-family: 'Montserrat', sans-serif; font-size: 12px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: #D4AF37; margin: 22px 0 4px; }
.pp-chips { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px; }
.pp-chip { font-size: 12px; padding: 6px 10px; border-radius: 999px; background: rgba(212,175,55,0.1); border: 1px solid rgba(212,175,55,0.25); color: #F1E3B0; }
.pp-cta { margin-top: 22px; margin-bottom: 8px; padding: 20px; border-radius: 12px; background: linear-gradient(135deg, rgba(212,175,55,0.1), rgba(0,40,47,0.5)); border: 1px solid rgba(212,175,55,0.2); }
.pp-cta p { font-size: 14px; color: #D5E0E2; line-height: 1.6; margin-bottom: 14px; }
.pp-disc { font-size: 12px; color: #7F9AA0; line-height: 1.6; margin-top: 16px; }
.pp-explica { padding: 8px 0 64px; max-width: 820px; }
.pp-explica h2 { font-family: 'Montserrat', sans-serif; font-size: 22px; font-weight: 800; margin: 28px 0 10px; }
.pp-explica p, .pp-explica li { color: #B0C4C8; font-size: 15px; line-height: 1.75; }
.pp-explica ul { padding-left: 20px; margin-top: 6px; }
.pp-outras { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
.pp-outras a { padding: 10px 14px; border-radius: 8px; border: 1px solid rgba(212,175,55,0.25); font-size: 14px; color: #F1E3B0; }
.pp-outras a:hover { border-color: #D4AF37; }
.pp-foot { border-top: 1px solid rgba(212,175,55,0.1); padding: 36px 20px; text-align: center; color: #6B8A91; font-size: 13px; line-height: 1.8; }
.pp-foot img { height: 44px; margin-bottom: 12px; object-fit: contain; }
.pp-float { position: fixed; bottom: 22px; right: 22px; z-index: 60; width: 56px; height: 56px; border-radius: 50%; background: linear-gradient(135deg, #1B6B3A, #25D366); display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 24px rgba(37,211,102,0.4); }
`;

const WA_ICON = <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.46-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35M12.05 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88a9.82 9.82 0 0 1 6.99 2.9 9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.88 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.9 0-3.18-1.24-6.16-3.48-8.41"/></svg>;

/* ═════════ Peças reutilizáveis ═════════ */
function Campo({ label, dica, children }) {
  return <div className="pp-field"><label>{label}</label>{children}{dica && <small>{dica}</small>}</div>;
}
function Dinheiro({ value, onChange, placeholder = "Ex.: 2.500,00" }) {
  return <input className="pp-in" inputMode="decimal" placeholder={placeholder} value={value}
    onChange={(e) => onChange(e.target.value.replace(/[^\d.,]/g, ""))} />;
}
function Data({ value, onChange }) {
  return <input className="pp-in" type="date" value={value} onChange={(e) => onChange(e.target.value)} />;
}
function Select({ value, onChange, opcoes }) {
  return <select className="pp-in" value={value} onChange={(e) => onChange(e.target.value)}>
    {opcoes.map(([v, t]) => <option key={v} value={v}>{t}</option>)}
  </select>;
}
function Num({ value, onChange, placeholder, min = 0, max }) {
  return <input className="pp-in" type="number" inputMode="numeric" min={min} max={max} placeholder={placeholder}
    value={value} onChange={(e) => onChange(e.target.value)} />;
}

function useForm(inicial) {
  const [f, setF] = useState(inicial);
  const set = (k) => (v) => setF((s) => ({ ...s, [k]: v }));
  return [f, set];
}

function Resultado({ res, slug, vazio, extra }) {
  const ref = useRef(null);
  useEffect(() => {
    if (res && !res.erro && ref.current && window.innerWidth < 860) ref.current.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [res]);

  if (!res) return <div className="pp-box"><div className="pp-vazio">{vazio || "Preencha os dados ao lado e clique em calcular. O resultado aparece aqui."}</div></div>;
  if (res.erro) return <div className="pp-box"><div className="pp-erro">{res.erro}</div></div>;

  const totalMsg = res.totalGeral ?? res.total;
  const msg = `Olá, Dr. Pablo! Fiz a simulação de ${CALCS[slug].curto.toLowerCase()} no site e o valor estimado foi ${brl(totalMsg)}. Gostaria de uma avaliação do meu caso.`;
  return (
    <div className="pp-box" ref={ref}>
      <p className="pp-lbl">Resultado estimado</p>
      {(res.alertas || []).map((a, i) => <div key={i} className="pp-alerta">⚠️ {a}</div>)}
      {res.linhas.map((l, i) => (
        <div className="pp-linha" key={i}>
          <div><span className="n">{l.nome}</span>{l.obs && <span className="o">{l.obs}</span>}</div>
          <div className={"v" + (l.valor < 0 ? " neg" : "")}>{brl(l.valor)}</div>
        </div>
      ))}
      <div className="pp-total"><span className="t">{res.fgts ? "Total das verbas rescisórias" : "Total estimado"}</span><span className="v">{brl(res.total)}</span></div>
      {extra}
      <div className="pp-cta">
        <p><strong>Os números não bateram com o que a empresa pagou?</strong> Envie esta simulação para uma avaliação informativa do seu caso, com sigilo e sem compromisso.</p>
        <a className="pp-btn wa" href={linkWhats(msg)} target="_blank" rel="noopener noreferrer" onClick={trackConversion}>{WA_ICON} Enviar simulação pelo WhatsApp</a>
      </div>
      <p className="pp-disc">Estimativa informativa, com valores brutos (antes dos descontos de INSS e Imposto de Renda) e sem correção monetária ou juros. Não considera convenção coletiva, faltas, adiantamentos e outras particularidades do contrato. O valor real só pode ser apurado com a análise dos documentos, e esta simulação não representa garantia de resultado.</p>
    </div>
  );
}

/* ═════════ Calculadoras ═════════ */
function CalcRescisao() {
  const [f, set] = useForm({ salario: "", adicionais: "", admissao: "", saida: "", motivo: "sem_justa_causa", aviso: "indenizado", feriasVencidas: "0", saldoFgts: "" });
  const [res, setRes] = useState(null);
  const opAviso = {
    sem_justa_causa: [["indenizado", "Indenizado (a empresa pagou e eu saí na hora)"], ["trabalhado", "Trabalhado (cumpri o aviso)"]],
    acordo: [["indenizado", "Indenizado"], ["trabalhado", "Trabalhado"]],
    pedido: [["trabalhado", "Cumpri o aviso"], ["nao_cumprido", "Não cumpri o aviso"], ["dispensado", "A empresa me liberou de cumprir"]],
  }[f.motivo];
  const mudaMotivo = (v) => { set("motivo")(v); set("aviso")(v === "pedido" ? "trabalhado" : "indenizado"); };
  const calc = () => { const r = calcularRescisao(f); setRes(r); if (!r.erro) trackSimulacao("rescisao"); };

  const extra = res && !res.erro && (
    <>
      {res.fgts && <>
        <p className="pp-sub">FGTS (conta vinculada)</p>
        <div className="pp-linha"><div><span className="n">Saldo do FGTS {res.fgts.estimado ? "(estimado)" : "(informado)"}</span>{res.fgts.estimado && <span className="o">Confira o saldo real no app FGTS</span>}</div><div className="v">{brl(res.fgts.saldo)}</div></div>
        <div className="pp-linha"><div><span className="n">Depósito do FGTS sobre a rescisão</span></div><div className="v">{brl(res.fgts.deposito)}</div></div>
        <div className="pp-linha"><div><span className="n">Multa de {res.fgts.pct * 100}% do FGTS</span><span className="o">paga pela empresa</span></div><div className="v">{brl(res.fgts.multa)}</div></div>
        <div className="pp-total"><span className="t">Rescisão + FGTS liberado</span><span className="v">{brl(res.totalGeral)}</span></div>
      </>}
      <div className="pp-chips">
        <span className="pp-chip">{res.info.motivo}</span>
        {res.info.projecao && <span className="pp-chip">Aviso projeta o contrato até {res.info.projecao}</span>}
        {res.info.seguroDesemprego && <span className="pp-chip">Pode ter direito ao seguro-desemprego</span>}
        {res.info.saqueFgts && res.fgts && res.fgts.pct === 0.2 && <span className="pp-chip">Saque de 80% do FGTS, sem seguro-desemprego</span>}
        <span className="pp-chip">Pagamento em até 10 dias (art. 477, § 6º)</span>
      </div>
    </>
  );

  return (
    <div className="pp-calc">
      <div className="pp-box">
        <p className="pp-h2">Seus dados</p>
        <Campo label="Último salário bruto"><Dinheiro value={f.salario} onChange={set("salario")} /></Campo>
        <Campo label="Média mensal de horas extras, comissões ou adicionais (opcional)" dica="Valores que você recebia todo mês além do salário fixo."><Dinheiro value={f.adicionais} onChange={set("adicionais")} placeholder="Ex.: 300,00" /></Campo>
        <div className="pp-row2">
          <Campo label="Data de admissão"><Data value={f.admissao} onChange={set("admissao")} /></Campo>
          <Campo label="Data de saída" dica="Último dia trabalhado."><Data value={f.saida} onChange={set("saida")} /></Campo>
        </div>
        <Campo label="Motivo da saída"><Select value={f.motivo} onChange={mudaMotivo} opcoes={Object.entries(MOTIVOS)} /></Campo>
        {opAviso && <Campo label="Aviso prévio"><Select value={f.aviso} onChange={set("aviso")} opcoes={opAviso} /></Campo>}
        <Campo label="Férias vencidas que você não tirou" dica="Períodos de 12 meses já completos em que você não saiu de férias.">
          <Select value={f.feriasVencidas} onChange={set("feriasVencidas")} opcoes={[["0", "Nenhuma"], ["1", "1 período"], ["2", "2 períodos"]]} />
        </Campo>
        {["sem_justa_causa", "rescisao_indireta", "acordo"].includes(f.motivo) &&
          <Campo label="Saldo do FGTS (opcional)" dica="Se deixar em branco, estimamos pelo tempo de contrato. O valor exato aparece no aplicativo FGTS."><Dinheiro value={f.saldoFgts} onChange={set("saldoFgts")} placeholder="Ex.: 8.400,00" /></Campo>}
        <button className="pp-btn" onClick={calc}>Calcular minha rescisão</button>
      </div>
      <Resultado res={res} slug="rescisao-trabalhista" extra={extra} />
    </div>
  );
}

function Calc13() {
  const [f, set] = useForm({ salario: "", adicionais: "", admissao: "", ano: String(ANO_ATUAL), saiu: false, saida: "" });
  const [res, setRes] = useState(null);
  const calc = () => { const r = calcular13({ ...f, saida: f.saiu ? f.saida : "" }); setRes(r); if (!r.erro) trackSimulacao("13"); };
  return (
    <div className="pp-calc">
      <div className="pp-box">
        <p className="pp-h2">Seus dados</p>
        <Campo label="Salário bruto"><Dinheiro value={f.salario} onChange={set("salario")} /></Campo>
        <Campo label="Média mensal de horas extras, comissões ou adicionais (opcional)"><Dinheiro value={f.adicionais} onChange={set("adicionais")} placeholder="Ex.: 300,00" /></Campo>
        <div className="pp-row2">
          <Campo label="Ano do 13º"><Select value={f.ano} onChange={set("ano")} opcoes={[ANO_ATUAL - 1, ANO_ATUAL, ANO_ATUAL + 1].map((a) => [String(a), String(a)])} /></Campo>
          <Campo label="Data de admissão" dica="Se entrou antes desse ano, pode deixar em branco."><Data value={f.admissao} onChange={set("admissao")} /></Campo>
        </div>
        <Campo label=""><label className="pp-chk"><input type="checkbox" checked={f.saiu} onChange={(e) => set("saiu")(e.target.checked)} /> Saí da empresa neste ano</label></Campo>
        {f.saiu && <Campo label="Data de saída" dica="Em demissão por justa causa não há 13º proporcional."><Data value={f.saida} onChange={set("saida")} /></Campo>}
        <button className="pp-btn" onClick={calc}>Calcular meu 13º</button>
      </div>
      <Resultado res={res} slug="decimo-terceiro" extra={res && !res.erro && <div className="pp-chips"><span className="pp-chip">{res.info.avos}/12 avos em {res.info.ano}</span></div>} />
    </div>
  );
}

function CalcVinculo() {
  const [f, set] = useForm({ salario: "", inicio: "", fim: "", situacao: "dispensado" });
  const [res, setRes] = useState(null);
  const calc = () => { const r = calcularVinculo(f); setRes(r); if (!r.erro) trackSimulacao("vinculo"); };
  return (
    <div className="pp-calc">
      <div className="pp-box">
        <p className="pp-h2">Seus dados</p>
        <Campo label="Quanto você recebia por mês"><Dinheiro value={f.salario} onChange={set("salario")} /></Campo>
        <Campo label="Como terminou o trabalho?">
          <Select value={f.situacao} onChange={set("situacao")} opcoes={[["dispensado", "Fui mandado embora"], ["pediu", "Eu pedi para sair"], ["trabalhando", "Ainda trabalho lá"]]} />
        </Campo>
        <div className="pp-row2">
          <Campo label="Começou a trabalhar em" dica="Pode ser uma data aproximada."><Data value={f.inicio} onChange={set("inicio")} /></Campo>
          {f.situacao !== "trabalhando" && <Campo label="Parou de trabalhar em"><Data value={f.fim} onChange={set("fim")} /></Campo>}
        </div>
        <button className="pp-btn" onClick={calc}>Calcular meus direitos</button>
      </div>
      <Resultado res={res} slug="vinculo-sem-registro"
        extra={res && !res.erro && <div className="pp-chips">
          <span className="pp-chip">Depende do reconhecimento do vínculo na Justiça</span>
          {res.info.seguroDesemprego && <span className="pp-chip">Pode haver direito ao seguro-desemprego</span>}
          <span className="pp-chip">Inclui recolhimento de INSS para aposentadoria</span>
        </div>} />
    </div>
  );
}

function CalcDireitos() {
  const [f, set] = useForm({ salario: "", jornada: "44", meses: "12", heSemanais: "", percentualHE: "50", horasNoturnas: "", intervaloMinutos: "", diasMes: "22", insalubridade: "0", periculosidade: false, mesesSemFgts: "" });
  const [res, setRes] = useState(null);
  const calc = () => { const r = calcularDireitos(f); setRes(r); if (!r.erro) trackSimulacao("direitos"); };
  return (
    <div className="pp-calc">
      <div className="pp-box">
        <p className="pp-h2">Seus dados</p>
        <div className="pp-row2">
          <Campo label="Salário bruto"><Dinheiro value={f.salario} onChange={set("salario")} /></Campo>
          <Campo label="Jornada contratada"><Select value={f.jornada} onChange={set("jornada")} opcoes={[["44", "44 h/semana"], ["40", "40 h/semana"], ["36", "36 h/semana"], ["30", "30 h/semana"]]} /></Campo>
        </div>
        <Campo label="Por quantos meses isso aconteceu?" dica="Máximo de 60 meses (5 anos), que é o período que pode ser cobrado."><Num value={f.meses} onChange={set("meses")} min={1} max={60} /></Campo>
        <p className="pp-sub">Horas extras</p>
        <div className="pp-row2">
          <Campo label="Horas extras por semana (não pagas)"><Num value={f.heSemanais} onChange={set("heSemanais")} placeholder="Ex.: 6" /></Campo>
          <Campo label="Adicional"><Select value={f.percentualHE} onChange={set("percentualHE")} opcoes={[["50", "50% (dias normais)"], ["100", "100% (domingos e feriados)"]]} /></Campo>
        </div>
        <p className="pp-sub">Noite e intervalo</p>
        <div className="pp-row2">
          <Campo label="Horas entre 22h e 5h por mês, sem adicional"><Num value={f.horasNoturnas} onChange={set("horasNoturnas")} placeholder="Ex.: 40" /></Campo>
          <Campo label="Minutos de almoço que você perdia por dia"><Num value={f.intervaloMinutos} onChange={set("intervaloMinutos")} placeholder="Ex.: 30" max={60} /></Campo>
        </div>
        <p className="pp-sub">Adicionais e FGTS</p>
        <Campo label="Insalubridade não paga" dica={`Calculada sobre o salário mínimo (${brl(SALARIO_MINIMO)}). O grau depende de perícia.`}>
          <Select value={f.insalubridade} onChange={set("insalubridade")} opcoes={[["0", "Não se aplica"], ["10", "Grau mínimo (10%)"], ["20", "Grau médio (20%)"], ["40", "Grau máximo (40%)"]]} />
        </Campo>
        <Campo label=""><label className="pp-chk"><input type="checkbox" checked={f.periculosidade} onChange={(e) => set("periculosidade")(e.target.checked)} /> Trabalhava com risco (inflamáveis, eletricidade, vigilância, moto) e não recebia periculosidade</label></Campo>
        <Campo label="Meses em que a empresa não depositou o FGTS"><Num value={f.mesesSemFgts} onChange={set("mesesSemFgts")} placeholder="Ex.: 8" max={60} /></Campo>
        <button className="pp-btn" onClick={calc}>Calcular meus direitos</button>
      </div>
      <Resultado res={res} slug="direitos-nao-pagos"
        extra={res && !res.erro && <div className="pp-chips"><span className="pp-chip">Valor da hora: {brl(res.info.valorHora)}</span><span className="pp-chip">{res.info.n} mês(es) considerados</span></div>} />
    </div>
  );
}

/* ═════════ Textos explicativos (ajudam no Google) ═════════ */
const EXPLICA = {
  "rescisao-trabalhista": <>
    <h2>O que entra na rescisão</h2>
    <p>O que você recebe depende do motivo da saída. Na demissão sem justa causa entram saldo de salário, aviso prévio, 13º e férias proporcionais com 1/3, férias vencidas, saque do FGTS e multa de 40%. No pedido de demissão não há multa nem saque do FGTS. Na justa causa sobram apenas o saldo de salário e as férias vencidas.</p>
    <h2>Aviso prévio proporcional</h2>
    <p>São 30 dias, mais 3 dias por ano completo de empresa, até o limite de 90 dias (Lei 12.506/2011). Quando é indenizado, esse período conta como tempo de serviço e aumenta o 13º e as férias.</p>
    <h2>Prazo para pagar</h2>
    <p>A empresa tem 10 dias corridos, contados do fim do contrato, para pagar a rescisão. Se atrasar, deve uma multa de um salário ao trabalhador (art. 477 da CLT).</p>
  </>,
  "decimo-terceiro": <>
    <h2>Como o 13º é calculado</h2>
    <p>Cada mês em que você trabalhou 15 dias ou mais vale 1/12 do salário. Quem trabalhou o ano inteiro recebe um salário completo. Horas extras e comissões habituais entram pela média.</p>
    <h2>Prazos das parcelas</h2>
    <p>A 1ª parcela deve ser paga até 30 de novembro, sem descontos. A 2ª, até 20 de dezembro, já com os descontos de INSS e Imposto de Renda sobre o valor total.</p>
  </>,
  "vinculo-sem-registro": <>
    <h2>Trabalhar sem carteira dá direito a quê?</h2>
    <p>Se havia horário, ordens, pagamento e trabalho pessoal e frequente, existe vínculo de emprego, mesmo sem registro. Reconhecido o vínculo, a empresa deve anotar a carteira e pagar tudo o que deixou de pagar: 13º, férias com 1/3, FGTS e, se houve dispensa, aviso prévio e multa de 40%. Também precisa recolher o INSS, o que conta para a sua aposentadoria.</p>
    <h2>Até quando dá para cobrar?</h2>
    <p>A ação deve ser proposta em até 2 anos após o fim do trabalho, e podem ser cobrados os últimos 5 anos. Por isso, quanto antes você buscar orientação, melhor.</p>
  </>,
  "direitos-nao-pagos": <>
    <h2>Horas extras e reflexos</h2>
    <p>A hora extra vale no mínimo 50% a mais que a hora normal, e 100% em domingos e feriados não compensados. Quando é habitual, ela aumenta também o descanso semanal, o 13º, as férias e o FGTS. São os chamados reflexos.</p>
    <h2>Adicional noturno e intervalo</h2>
    <p>Entre 22h e 5h, a hora vale 20% a mais e é contada como 52 minutos e 30 segundos. Quem não tinha o intervalo de almoço completo tem direito a receber o tempo suprimido com 50% de acréscimo.</p>
    <h2>Insalubridade e periculosidade</h2>
    <p>A insalubridade é de 10%, 20% ou 40% do salário mínimo, conforme o grau. A periculosidade é de 30% do salário. Os dois adicionais não se somam, e normalmente é preciso perícia para comprovar.</p>
  </>,
};

/* ═════════ Páginas ═════════ */
function Hub() {
  return <>
    <section className="pp-hero">
      <p className="pp-lbl">Ferramentas gratuitas</p>
      <h1 className="pp-h1">Calculadoras <span style={{ color: "#D4AF37" }}>trabalhistas</span></h1>
      <p className="pp-txt" style={{ maxWidth: 680 }}>Faça você mesmo uma estimativa dos seus direitos, de forma rápida e gratuita. Se o resultado não bater com o que a empresa pagou, envie a simulação para uma avaliação do seu caso.</p>
    </section>
    <div className="pp-grid">
      {Object.entries(CALCS).map(([slug, c]) => (
        <a key={slug} className="pp-card" href={`/calculadoras/${slug}`}>
          <span className="pp-ico">{c.icone}</span>
          <h3>{c.curto}</h3>
          <p>{c.resumo}</p>
          <span className="go">Calcular agora →</span>
        </a>
      ))}
    </div>
  </>;
}

const COMPONENTES = { "rescisao-trabalhista": CalcRescisao, "decimo-terceiro": Calc13, "vinculo-sem-registro": CalcVinculo, "direitos-nao-pagos": CalcDireitos };

export default function Calculadoras({ rota = "/calculadoras" }) {
  const slug = rota.split("/")[2] || "";
  const calc = CALCS[slug];
  const Comp = COMPONENTES[slug];

  useEffect(() => {
    const l = document.createElement("link");
    l.href = "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Open+Sans:wght@300;400;500;600;700&display=swap";
    l.rel = "stylesheet"; document.head.appendChild(l);
    initTracking();
  }, []);

  useEffect(() => {
    document.documentElement.lang = "pt-BR";
    document.title = calc ? `${calc.titulo} | Pablo Pucci Advocacia` : "Calculadoras Trabalhistas Gratuitas | Pablo Pucci Advocacia";
    let m = document.querySelector('meta[name="description"]');
    if (!m) { m = document.createElement("meta"); m.name = "description"; document.head.appendChild(m); }
    m.content = calc ? calc.seo : "Calculadoras trabalhistas gratuitas: rescisão, 13º salário, trabalho sem carteira assinada, horas extras e adicionais.";
  }, [calc]);

  return (
    <div className="pp">
      <style>{CSS}</style>
      <nav className="pp-nav"><div className="pp-wrap">
        <a href="/"><img src={LOGO_SRC} alt="Pablo Pucci Advocacia" /></a>
        <div className="pp-nav-links">
          <a href="/calculadoras" className="hide-m">Calculadoras</a>
          <a href="/" className="hide-m">Início</a>
          <a className="pp-btn wa" style={{ width: "auto", padding: "10px 16px", fontSize: 13 }} href={linkWhats("Olá, gostaria de uma avaliação do meu caso trabalhista.")} target="_blank" rel="noopener noreferrer" onClick={trackConversion}>{WA_ICON} Falar agora</a>
        </div>
      </div></nav>

      <main className="pp-wrap">
        {calc && Comp ? <>
          <section className="pp-hero">
            <p className="pp-lbl"><a href="/calculadoras">Calculadoras</a> · gratuita</p>
            <h1 className="pp-h1">{calc.titulo}</h1>
            <p className="pp-txt" style={{ maxWidth: 680 }}>{calc.resumo}</p>
          </section>
          <Comp />
          <section className="pp-explica">
            {EXPLICA[slug]}
            <h2>Outras calculadoras</h2>
            <div className="pp-outras">
              {Object.entries(CALCS).filter(([s]) => s !== slug).map(([s, c]) => <a key={s} href={`/calculadoras/${s}`}>{c.icone} {c.curto}</a>)}
            </div>
          </section>
        </> : <Hub />}
      </main>

      <footer className="pp-foot">
        <img src={LOGO_SRC} alt="Pablo Pucci Advocacia" /><br />
        Pablo Pucci Advocacia · OAB/MG nº 229.911 · Uberlândia/MG<br />
        Atendimento em todo o território nacional · (34) 99799-7965<br />
        pablo@pablopucciadvocacia.adv.br · <a href="/privacidade" style={{ textDecoration: "underline" }}>Política de Privacidade</a>
        <div style={{ maxWidth: 560, margin: "14px auto 0", fontSize: 11, color: "#4F7279" }}>
          Conteúdo exclusivamente informativo, conforme o Provimento 205/2021 do CFOAB. As calculadoras geram estimativas e não substituem a análise individual do caso nem representam garantia de resultado.
        </div>
      </footer>

      <a className="pp-float" href={linkWhats("Olá, gostaria de uma avaliação do meu caso trabalhista.")} target="_blank" rel="noopener noreferrer" onClick={trackConversion} aria-label="WhatsApp" style={{ color: "#fff" }}>{WA_ICON}</a>
    </div>
  );
}
