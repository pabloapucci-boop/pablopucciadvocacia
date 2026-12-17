import { useState, useEffect, useRef } from "react";

const WA_NUMBER = "5534997997965";
const THEMES = {
  "/": { nome: "", assunto: "trabalhista", h1a: "Advogado Trabalhista para ", h1b: "todo empregado", h1c: ", em qualquer demanda trabalhista.", sub: "Falta de registro, trabalho como PJ, demissão irregular, justa causa, horas extras, acidente de trabalho, assédio, verbas rescisórias e qualquer outro direito do empregado. Avaliamos o seu caso." },
  "/rescisao-indireta": { nome: "Rescisão Indireta", assunto: "de rescisão indireta", h1a: "Advogado Trabalhista para ", h1b: "Rescisão Indireta", h1c: " e todos os direitos do empregado.", sub: "Atraso de salário, FGTS não depositado, assédio ou desvio de função podem justificar a rescisão indireta do contrato, com as verbas da dispensa sem justa causa. Avaliamos o seu caso." },
  "/sem-carteira": { nome: "Trabalho Sem Carteira", assunto: "de trabalho sem carteira assinada", h1a: "Trabalhou ", h1b: "sem carteira assinada", h1c: " ou como PJ?", sub: "Se havia ordens, horário e salário, pode existir vínculo de emprego. Avaliamos o reconhecimento do vínculo e os direitos do período, como FGTS, férias, 13º e INSS." },
  "/horas-extras": { nome: "Horas Extras", assunto: "de horas extras", h1a: "Advogado Trabalhista para ", h1b: "Horas Extras", h1c: " não pagas.", sub: "Jornada além do combinado, intervalo cortado, banco de horas irregular ou adicional noturno ausente. Analisamos ponto, escalas e mensagens para avaliar o que pode ser cobrado." },
  "/acidente-de-trabalho": { nome: "Acidente de Trabalho", assunto: "de acidente de trabalho", h1a: "Advogado Trabalhista para ", h1b: "Acidente de Trabalho", h1c: " e doença ocupacional.", sub: "Se você se machucou no trabalho ou no trajeto, ou adoeceu por causa da atividade, avaliamos estabilidade, indenização e demais direitos." },
  "/justa-causa": { nome: "Justa Causa", assunto: "de demissão por justa causa", h1a: "Demitido ", h1b: "por justa causa", h1c: "?", sub: "Justa causa aplicada sem falta grave pode ser revertida na Justiça do Trabalho. Avaliamos o seu caso e as verbas que podem estar em jogo." },
  "/verbas-rescisorias": { nome: "Verbas Rescisórias", assunto: "de verbas rescisórias", h1a: "A empresa ", h1b: "não pagou o seu acerto", h1c: "?", sub: "Aviso prévio, férias, 13º, saldo de salário, FGTS e multa de 40%. Conferimos a sua rescisão e o que ficou para trás." },
};
const FAQS = {
 "/": {
  "titulo": "Dúvidas comuns de quem procura um advogado trabalhista",
  "itens": [
   {
    "q": "Qual é o prazo para entrar com uma ação trabalhista?",
    "a": "Em regra, até 2 anos depois do fim do contrato, podendo cobrar direitos dos últimos 5 anos (art. 7º, XXIX, da Constituição e art. 11 da CLT). Quanto antes o caso for analisado, menos direitos se perdem pelo tempo."
   },
   {
    "q": "Posso entrar com ação ainda trabalhando na empresa?",
    "a": "Sim. A ação não depende de sair do emprego. Em situações como atraso de salário ou falta de depósito do FGTS, também pode ser avaliada a rescisão indireta do contrato."
   },
   {
    "q": "Quais documentos devo separar?",
    "a": "Carteira de trabalho, holerites, extrato do FGTS (pelo aplicativo FGTS), termo de rescisão, se houver, e conversas, fotos ou áudios que mostrem a rotina de trabalho. Se não tiver tudo, a análise começa com o que você possui."
   },
   {
    "q": "O atendimento é presencial ou online?",
    "a": "Os dois. Atendemos empregados de todo o Brasil de forma online e, em Uberlândia, também presencialmente, com agendamento. Os processos trabalhistas tramitam de forma eletrônica (PJe)."
   }
  ]
 },
 "/rescisao-indireta": {
  "titulo": "Perguntas frequentes sobre rescisão indireta",
  "itens": [
   {
    "q": "O que é rescisão indireta?",
    "a": "É o fim do contrato por falta grave da empresa, prevista no art. 483 da CLT. Quando reconhecida, o trabalhador recebe as mesmas verbas da dispensa sem justa causa: aviso prévio, saldo de salário, férias com 1/3, 13º proporcional, saque do FGTS com multa de 40% e guias do seguro-desemprego, se preenchidos os requisitos."
   },
   {
    "q": "Atraso de salário e FGTS não depositado justificam a rescisão indireta?",
    "a": "Podem justificar. O atraso frequente de salários e a falta de depósitos do FGTS são descumprimentos de obrigações do contrato (art. 483, alínea d, da CLT) e estão entre os motivos mais analisados nesses casos. A decisão depende das provas de cada situação."
   },
   {
    "q": "Preciso pedir demissão antes?",
    "a": "Não. Pedir demissão faz o trabalhador abrir mão de verbas importantes, como a multa de 40% do FGTS e o seguro-desemprego. A rescisão indireta é pedida na Justiça do Trabalho e, em algumas hipóteses, a lei permite continuar trabalhando até a decisão (art. 483, § 3º, da CLT). O ideal é buscar orientação antes de sair."
   },
   {
    "q": "Como provar que o FGTS não foi depositado?",
    "a": "O extrato do aplicativo FGTS mostra mês a mês o que foi ou não depositado. Holerites, comprovantes de pagamento com atraso e mensagens com a empresa também ajudam a demonstrar a irregularidade."
   },
   {
    "q": "Assédio e desvio de função também podem gerar rescisão indireta?",
    "a": "Podem. Tratamento humilhante, rigor excessivo, exigência de serviços alheios ao contrato e outras faltas graves da empresa estão entre as hipóteses do art. 483 da CLT. Cada caso precisa ser analisado individualmente."
   }
  ]
 },
 "/sem-carteira": {
  "titulo": "Perguntas frequentes sobre trabalho sem carteira assinada",
  "itens": [
   {
    "q": "Trabalhei sem carteira assinada. Tenho direitos?",
    "a": "Se havia trabalho pessoal, frequente, com ordens e salário (arts. 2º e 3º da CLT), pode existir vínculo de emprego. Reconhecido o vínculo, a empresa deve anotar a carteira e pagar FGTS, férias com 1/3, 13º salário e os recolhimentos ao INSS do período."
   },
   {
    "q": "Fui contratado como PJ ou MEI. O vínculo pode ser reconhecido?",
    "a": "Pode. O nome do contrato não decide sozinho: se a rotina era de empregado, com horário, subordinação e pagamento fixo, a Justiça do Trabalho pode reconhecer o vínculo de emprego."
   },
   {
    "q": "Que provas servem para mostrar o vínculo?",
    "a": "Mensagens e áudios com ordens, comprovantes de pagamento (como Pix), fotos no local de trabalho, crachá, escalas e testemunhas. Mesmo sem documentos formais, a rotina pode ser demonstrada por esses meios."
   },
   {
    "q": "Qual é o prazo para cobrar?",
    "a": "Até 2 anos depois de encerrado o trabalho, com cobrança dos últimos 5 anos. Depois desse prazo, o direito de ação se perde."
   }
  ]
 },
 "/horas-extras": {
  "titulo": "Perguntas frequentes sobre horas extras",
  "itens": [
   {
    "q": "Quando a hora extra é devida?",
    "a": "Quando a jornada passa de 8 horas por dia ou 44 horas por semana, salvo regime especial válido. A hora extra deve ser paga com adicional de no mínimo 50% (art. 7º, XIII e XVI, da Constituição)."
   },
   {
    "q": "O banco de horas da empresa é válido?",
    "a": "Depende. Por acordo individual escrito, a compensação deve ocorrer em até 6 meses; por norma coletiva, em até 1 ano (art. 59 da CLT). Se as regras não forem cumpridas, as horas podem ser cobradas como extras."
   },
   {
    "q": "Não tinha intervalo de almoço completo. Tenho direito a algo?",
    "a": "Em jornadas acima de 6 horas, o intervalo mínimo é de 1 hora (art. 71 da CLT). Se ele foi reduzido ou suprimido, o período não concedido deve ser pago com acréscimo de 50%."
   },
   {
    "q": "Como provar as horas extras?",
    "a": "Cartões de ponto, escalas, mensagens fora do horário, registros de sistema e testemunhas. Em empresas com mais de 20 empregados, o controle de ponto é obrigatório (art. 74, § 2º, da CLT)."
   }
  ]
 },
 "/acidente-de-trabalho": {
  "titulo": "Perguntas frequentes sobre acidente de trabalho",
  "itens": [
   {
    "q": "Tenho estabilidade depois de um acidente de trabalho?",
    "a": "Quem recebe o auxílio por incapacidade temporária acidentário do INSS tem garantia de emprego por 12 meses após a alta (art. 118 da Lei nº 8.213/1991). A doença ocupacional reconhecida pode gerar a mesma proteção."
   },
   {
    "q": "A empresa é obrigada a emitir a CAT?",
    "a": "Sim. A Comunicação de Acidente de Trabalho deve ser emitida até o primeiro dia útil seguinte ao acidente (art. 22 da Lei nº 8.213/1991). Se a empresa não emitir, o próprio trabalhador, o sindicato ou o médico podem fazê-lo."
   },
   {
    "q": "Cabe indenização?",
    "a": "Pode caber reparação por danos materiais, morais e estéticos quando a empresa contribuiu para o acidente ou a doença, ou quando a atividade envolve risco acentuado (art. 7º, XXVIII, da Constituição e art. 927 do Código Civil)."
   },
   {
    "q": "O que guardar depois do acidente?",
    "a": "Atestados, laudos, exames, a CAT, comunicações com a empresa e o INSS, fotos do local e contatos de quem presenciou o ocorrido."
   }
  ]
 },
 "/justa-causa": {
  "titulo": "Perguntas frequentes sobre justa causa",
  "itens": [
   {
    "q": "O que o trabalhador recebe na justa causa?",
    "a": "Em regra, apenas o saldo de salário e as férias vencidas com 1/3. Por isso, uma justa causa aplicada sem motivo grave pode representar perda importante de direitos."
   },
   {
    "q": "A justa causa pode ser revertida?",
    "a": "Pode, quando a falta não é comprovada, não está entre as hipóteses do art. 482 da CLT ou a punição é desproporcional. Cabe à empresa provar a falta grave."
   },
   {
    "q": "A empresa precisa dar advertência antes?",
    "a": "Não em todos os casos. Faltas muito graves podem justificar a dispensa imediata, mas a punição deve ser proporcional e aplicada logo após a empresa tomar conhecimento do fato."
   }
  ]
 },
 "/verbas-rescisorias": {
  "titulo": "Perguntas frequentes sobre verbas rescisórias",
  "itens": [
   {
    "q": "Qual é o prazo para a empresa pagar o acerto?",
    "a": "Até 10 dias contados do término do contrato (art. 477, § 6º, da CLT). O atraso gera multa equivalente a um salário do trabalhador (art. 477, § 8º)."
   },
   {
    "q": "O que entra no acerto da dispensa sem justa causa?",
    "a": "Saldo de salário, aviso prévio, férias vencidas e proporcionais com 1/3, 13º proporcional, depósito da multa de 40% do FGTS e entrega das guias do seguro-desemprego."
   },
   {
    "q": "E se a empresa não pagou nada?",
    "a": "Além das verbas, podem ser cobradas a multa pelo atraso e, se as parcelas incontroversas não forem pagas na primeira audiência, o acréscimo de 50% previsto no art. 467 da CLT."
   }
  ]
 }
};
const PRIVACIDADE = [
 {
  "t": "Quem somos",
  "d": "Este site é mantido por Pablo Alves Pucci Gimenes, advogado inscrito na OAB/MG sob o nº 229.911, com atuação em Uberlândia/MG. Contato: pablo@pablopucciadvocacia.adv.br e (34) 99799-7965."
 },
 {
  "t": "Quais dados coletamos",
  "d": "Dados de navegação (páginas visitadas, dispositivo e origem do acesso), coletados por ferramentas do Google Ads e da Meta para medir o desempenho dos anúncios, e as informações que você mesmo envia ao iniciar uma conversa pelo WhatsApp."
 },
 {
  "t": "Para que usamos",
  "d": "Para responder ao seu contato, fazer a análise informativa do seu caso e medir quais anúncios trazem visitas. Não vendemos dados pessoais."
 },
 {
  "t": "Com quem compartilhamos",
  "d": "Com os provedores das ferramentas utilizadas (Google, Meta e WhatsApp), nos limites do funcionamento dessas plataformas, e quando exigido por lei ou ordem judicial."
 },
 {
  "t": "Sigilo e armazenamento",
  "d": "As informações sobre o seu caso são tratadas sob sigilo profissional, nos termos do Estatuto da Advocacia (Lei nº 8.906/1994). O site guarda no seu navegador apenas a origem do acesso, por até 30 dias, para identificar o canal de contato."
 },
 {
  "t": "Seus direitos",
  "d": "Você pode pedir confirmação, acesso, correção ou exclusão dos seus dados, entre outros direitos previstos no art. 18 da Lei Geral de Proteção de Dados (Lei nº 13.709/2018), pelo e-mail pablo@pablopucciadvocacia.adv.br."
 },
 {
  "t": "Atualizações",
  "d": "Esta política pode ser atualizada. Última atualização: novembro de 2026."
 }
];
const PATH = (typeof window !== "undefined" ? window.location.pathname.replace(/\/+$/, "") : "") || "/";
const THEME = THEMES[PATH] || THEMES["/"];
const FAQ = FAQS[PATH] || FAQS["/"];

// Origem do visitante, enviada na mensagem do WhatsApp para o CRM identificar o canal
function detectOrigin() {
  const KEY = "pp_origem";
  try {
    const q = new URLSearchParams(window.location.search);
    const src = (q.get("utm_source") || "").toLowerCase();
    const ref = document.referrer || "";
    let origem = "";
    if (q.get("gclid") || q.get("gbraid") || q.get("wbraid") || /google/.test(src)) origem = "Google";
    else if (q.get("fbclid") || /facebook|instagram|meta|^fb$|^ig$/.test(src)) origem = "Meta";
    else if (/google\./.test(ref)) origem = "Google orgânico";
    else if (/instagram\.com|facebook\.com/.test(ref)) origem = "Instagram";
    if (origem) {
      try { localStorage.setItem(KEY, JSON.stringify({ o: origem, t: Date.now() })); } catch (e) { /* sem armazenamento */ }
      return origem;
    }
    try {
      const saved = JSON.parse(localStorage.getItem(KEY) || "null");
      if (saved && Date.now() - saved.t < 30 * 864e5) return saved.o;
    } catch (e) { /* sem armazenamento */ }
  } catch (e) { /* ignora */ }
  return "site";
}
const ORIGEM = typeof window !== "undefined" ? detectOrigin() : "site";
const WHATSAPP_URL = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent("Olá, quero uma análise do meu caso " + THEME.assunto + ".");
const TEL_URL = "tel:+5534997997965";
if (typeof document !== "undefined" && THEME.nome) document.title = THEME.nome + " | Pablo Pucci Advocacia";

// Dispara evento de conversão do Google Ads ao clicar no CTA
function trackConversion() {
  if (typeof window.gtag === "function") {
    window.gtag("event", "conversion", {
      send_to: "AW-18052414877/iekDCOPs35IcEJ37h6BD",
      value: 1.0,
      currency: "BRL",
    });
  }
  if (typeof window.fbq === "function") {
    window.fbq("track", "Contact");
  }
}
const LOGO_SRC = "/img/logo-pablo-pucci.webp";
const PHOTO_SRC = "/img/pablo-pucci-advogado-trabalhista.webp";
const TRUST_PHOTO_SRC = "/img/pablo-pucci-escritorio.webp";

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, visible];
}

function FadeIn({ children, delay = 0 }) {
  const [ref, visible] = useInView();
  return (
    <div ref={ref} style={{
      opacity: visible ? 1 : 0,
      transform: visible ? "translateY(0)" : "translateY(28px)",
      transition: `opacity 0.7s ease ${delay}s, transform 0.7s ease ${delay}s`,
    }}>{children}</div>
  );
}

const I = {
  Shield: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>,
  Scale: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v18"/><path d="M2 7l10-4 10 4"/><path d="M2 7l3 9h4l3-9"/><path d="M12 7l3 9h4l3-9"/></svg>,
  Heart: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>,
  Clock: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>,
  Alert: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>,
  Globe: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>,
  Zap: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  Msg: () => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>,
  Search: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  File: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>,
  Eye: () => <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>,
  Down: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="6 9 12 15 18 9"/></svg>,
  Dl: () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  Phone: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
};

function CTA({ children, variant = "primary", onClick, href, style = {} }) {
  const base = { display: "inline-flex", alignItems: "center", gap: "10px", padding: "16px 32px", borderRadius: "6px", border: "none", fontSize: "15px", fontWeight: "600", letterSpacing: "0.02em", cursor: "pointer", textDecoration: "none", transition: "all 0.3s ease", fontFamily: "'Open Sans', sans-serif" };
  const v = { primary: { background: "linear-gradient(135deg, #D4AF37, #C49B25)", color: "#004B57", boxShadow: "0 4px 20px rgba(212,175,55,0.35)" }, secondary: { background: "transparent", color: "#D4AF37", border: "2px solid #D4AF37" }, ghost: { background: "rgba(212,175,55,0.1)", color: "#D4AF37", border: "1px solid rgba(212,175,55,0.25)" } };
  const s = { ...base, ...v[variant], ...style };
  if (href) { const isTel = href.startsWith("tel:"); return <a href={href} {...(isTel ? {} : { target: "_blank", rel: "noopener noreferrer" })} style={s} onClick={() => { if (href.includes("wa.me") || isTel) trackConversion(); }}>{children}</a>; }
  return <button style={s} onClick={onClick}>{children}</button>;
}

function Acc({ q, a }) {
  const [open, setOpen] = useState(false);
  return (<div style={{ borderBottom: "1px solid rgba(212,175,55,0.12)" }}>
    <button onClick={() => setOpen(!open)} style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "22px 0", background: "none", border: "none", cursor: "pointer", fontFamily: "'Open Sans', sans-serif", fontSize: "16px", fontWeight: "500", color: "#F4F7F6", textAlign: "left", lineHeight: 1.5 }}>
      <span style={{ flex: 1, paddingRight: "16px" }}>{q}</span>
      <span style={{ transform: open ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.3s ease", color: "#D4AF37", flexShrink: 0 }}><I.Down /></span>
    </button>
    <div style={{ maxHeight: open ? "640px" : "0", overflow: "hidden", transition: "max-height 0.4s ease" }}>
      <p style={{ margin: 0, padding: "0 0 22px 0", fontSize: "15px", lineHeight: 1.7, color: "#9FAFB3", fontFamily: "'Open Sans', sans-serif" }}>{a}</p>
    </div>
  </div>);
}

export default function App() {
  const [scrollY, setScrollY] = useState(0);
    const [isMobile, setIsMobile] = useState(typeof window !== "undefined" ? window.innerWidth < 768 : false);
  useEffect(() => {
    const l = document.createElement("link");
    l.href = "https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;700;800&family=Open+Sans:wght@300;400;500;600;700&display=swap";
    l.rel = "stylesheet"; document.head.appendChild(l);

    // Google Ads (gtag.js) - injetado como primeiro script do <head>
    if (!document.querySelector('script[src*="googletagmanager.com/gtag/js?id=AW-18052414877"]')) {
      const gtagScript = document.createElement("script");
      gtagScript.async = true;
      gtagScript.src = "https://www.googletagmanager.com/gtag/js?id=AW-18052414877";
      const firstScript = document.head.querySelector("script") || document.head.firstChild;
      document.head.insertBefore(gtagScript, firstScript);

      const gtagInline = document.createElement("script");
      gtagInline.textContent = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', 'AW-18052414877');
      `;
      document.head.insertBefore(gtagInline, gtagScript.nextSibling);
    }

    // Meta Pixel
    if (!document.querySelector('script[src*="connect.facebook.net/en_US/fbevents.js"]')) {
      const fbScript = document.createElement("script");
      fbScript.textContent = `
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '3342128882704025');
        fbq('track', 'PageView');
      `;
      document.head.appendChild(fbScript);

      const noscriptImg = document.createElement("img");
      noscriptImg.height = 1;
      noscriptImg.width = 1;
      noscriptImg.style.display = "none";
      noscriptImg.src = "https://www.facebook.com/tr?id=3342128882704025&ev=PageView&noscript=1";
      document.body.appendChild(noscriptImg);
    }

    const h = () => setScrollY(window.scrollY);
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    h();
    handleResize();
    window.addEventListener("scroll", h, { passive: true });
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("scroll", h);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

const C = { teal: "#004B57", gold: "#D4AF37", ice: "#F4F7F6", gr: "#2F2F2F" };
const sec = { padding: isMobile ? "64px 20px" : "88px 24px", maxWidth: "1100px", margin: "0 auto" };
const lbl = { fontFamily: "'Montserrat', sans-serif", fontSize: "11px", fontWeight: "800", letterSpacing: "0.2em", textTransform: "uppercase", color: C.gold, marginBottom: "12px" };
const hd = { fontFamily: "'Montserrat', sans-serif", fontWeight: "800", color: C.ice, lineHeight: 1.15, margin: 0 };
const bd = { fontFamily: "'Open Sans', sans-serif", fontSize: isMobile ? "15px" : "16px", lineHeight: isMobile ? 1.75 : 1.7, color: "#9FAFB3" };

if (PATH === "/privacidade") {
if (typeof document !== "undefined") document.title = "Política de Privacidade | Pablo Pucci Advocacia";
return (
<div style={{ background: C.teal, color: C.ice, minHeight: "100vh", padding: isMobile ? "40px 20px" : "64px 24px" }}>
<div style={{ maxWidth: "760px", margin: "0 auto" }}>
<a href="/"><img src={LOGO_SRC} alt="Pablo Pucci Advocacia" style={{ height: "54px", objectFit: "contain", marginBottom: "28px" }} /></a>
<h1 style={{ ...hd, fontSize: "clamp(26px, 5vw, 36px)", marginBottom: "24px" }}>Política de Privacidade</h1>
{PRIVACIDADE.map((p, i) => (<div key={i} style={{ marginBottom: "22px" }}><h2 style={{ fontFamily: "'Montserrat', sans-serif", fontSize: "17px", fontWeight: "700", color: C.gold, margin: "0 0 8px" }}>{p.t}</h2><p style={{ ...bd, margin: 0 }}>{p.d}</p></div>))}
<a href="/" style={{ color: C.gold, fontFamily: "'Open Sans', sans-serif", fontSize: "14px" }}>← Voltar para a página inicial</a>
</div>
</div>
);
}

const pain = [
  { icon: <I.Shield />, label: "Trabalho sem carteira assinada", text: "Trabalhou sem registro? Podemos analisar reconhecimento do vínculo, FGTS, férias, 13º e outros direitos.", c: C.gold },
  { icon: <I.File />, label: "Trabalho PJ", text: "Foi contratado como PJ, mas atuava como empregado? Avaliamos fraude contratual e possível reconhecimento do vínculo.", c: "#D4785C" },
  { icon: <I.Scale />, label: "Rescisão indireta", text: "A empresa atrasa salário, não deposita FGTS ou desrespeita você? Avaliamos se cabe a rescisão indireta do contrato.", c: "#E07A7A" },
  { icon: <I.Alert />, label: "Demissão com ou sem justa causa", text: "Foi dispensado e ficou em dúvida se a empresa pagou tudo certo? Revisamos a rescisão e defendemos seus direitos.", c: "#8B6EC7" },
  { icon: <I.Scale />, label: "Pagamento por fora", text: "Recebia parte do salário sem registro? Isso pode afetar férias, 13º, FGTS, horas extras e verbas rescisórias.", c: "#5C9BD4" },
  { icon: <I.File />, label: "Verbas rescisórias", text: "Saiu da empresa e não recebeu corretamente? Conferimos aviso, férias, 13º, FGTS, multa e demais parcelas.", c: "#58A06A" },
  { icon: <I.Heart />, label: "Direitos da gestante", text: "Está grávida ou foi dispensada nesse período? A estabilidade e os demais direitos precisam ser respeitados.", c: "#E18AA8" },
  { icon: <I.Alert />, label: "Falta de pagamento", text: "Salário atrasado, benefício não pago ou depósito que nunca caiu? Atuamos para cobrar o que ficou para trás.", c: "#F0A35E" },
  { icon: <I.Shield />, label: "Insalubridade e periculosidade", text: "Trabalha exposto a risco, calor, ruído, produtos químicos ou perigo constante? O adicional pode ser devido.", c: "#5CC0A8" },
  { icon: <I.Globe />, label: "Discriminação e desigualdade", text: "Sofreu preconceito, humilhação ou tratamento desigual no trabalho? Isso também pode gerar reparação.", c: "#9B7AE0" },
  { icon: <I.Zap />, label: "Desvio ou acúmulo de função", text: "Foi contratado para uma função, mas faz várias outras sem receber por isso? Vamos avaliar seu caso.", c: "#6DB3E6" },
  { icon: <I.Heart />, label: "Acidente de trabalho", text: "Se machucou trabalhando ou no trajeto? Buscamos seus direitos, estabilidade e eventual indenização.", c: "#D4785C" },
  { icon: <I.Shield />, label: "Doença ocupacional", text: "A atividade causou ou agravou dor, lesão ou doença? Isso pode ter relação direta com o trabalho.", c: "#58A06A" },
  { icon: <I.Clock />, label: "Horas extras não pagas", text: "Trabalhou além do horário e não recebeu corretamente? Analisamos ponto, mensagens, escalas e demais provas.", c: "#5C9BD4" },
  { icon: <I.Clock />, label: "Adicional noturno", text: "Trabalha à noite e o adicional não aparece no holerite? Isso pode e deve ser corrigido.", c: "#7FA8FF" },
  { icon: <I.File />, label: "Intervalo de almoço ou jantar", text: "Não conseguia parar para comer com calma? A supressão do intervalo também pode gerar direito ao trabalhador.", c: C.gold },
];

const steps = [
  { t: "Análise Estratégica", d: "Você explica seu caso via WhatsApp, com sigilo profissional, e envia os documentos que tiver." },
  { t: "Avaliação Jurídica", d: "Mapeamos irregularidades e avaliamos a possibilidade real da sua reparação." },
  { t: "Ação Especializada", d: "Protocolamos sua defesa com estratégia para buscar o máximo rigor da lei." },
  { t: "Acompanhamento", d: "Você recebe atualizações constantes de cada etapa do processo." },
];
const trust = [
  { icon: <I.Scale />, t: "Foco exclusivo no trabalhador", d: "Atuação voltada à defesa do empregado, com estratégia construída para proteger os seus interesses." },
  { icon: <I.Globe />, t: "Atendimento nacional e digital", d: "Você pode ser atendido de onde estiver, com praticidade, segurança e acompanhamento online." },
  { icon: <I.Zap />, t: "Estrutura ágil e organizada", d: "Tecnologia, comunicação clara e atendimento humano para facilitar sua jornada do início ao fim." },
];

  return (
    <div style={{ background: C.teal, color: C.ice, minHeight: "100vh", overflowX: "hidden", position: "relative" }}>
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0, background: "radial-gradient(ellipse at 20% 0%, rgba(212,175,55,0.04) 0%, transparent 60%)" }} />

{/* NAV */}
<nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 100, padding: isMobile ? "12px 16px" : "14px 24px", background: scrollY > 50 ? "rgba(0,75,87,0.97)" : "transparent", backdropFilter: scrollY > 50 ? "blur(12px)" : "none", transition: "all 0.4s ease", borderBottom: scrollY > 50 ? "1px solid rgba(212,175,55,0.1)" : "1px solid transparent" }}>
  <div style={{ maxWidth: "1100px", margin: "0 auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px" }}>
    <img src={LOGO_SRC} alt="Pablo Pucci Advocacia" style={{ height: isMobile ? "54px" : "62px", objectFit: "contain" }} />
    <CTA href={WHATSAPP_URL} style={{ padding: isMobile ? "10px 16px" : "10px 20px", fontSize: isMobile ? "12px" : "13px" }}><I.Phone /> Falar Agora</CTA>
  </div>
</nav>

{/* HERÓI */}
<section style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: isMobile ? "112px 20px 64px" : "132px 24px 88px", position: "relative", zIndex: 1 }}>
  <div style={{ maxWidth: "1100px", width: "100%", display: "grid", gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 1fr) minmax(360px, 500px)", alignItems: "center", gap: isMobile ? "32px" : "56px" }}>
    <div style={{ textAlign: isMobile ? "center" : "left" }}>
      <FadeIn><p style={{ ...lbl, marginBottom: "20px" }}>ATENDIMENTO PARA O EMPREGADO</p></FadeIn>
      <FadeIn delay={0.1}><h1 style={{ ...hd, fontSize: isMobile ? "clamp(30px, 9vw, 40px)" : "clamp(38px, 5vw, 56px)", marginBottom: "20px" }}>{THEME.h1a}<span style={{ color: C.gold }}>{THEME.h1b}</span>{THEME.h1c}</h1></FadeIn>
      <FadeIn delay={0.2}><p style={{ ...bd, maxWidth: isMobile ? "100%" : "620px", margin: isMobile ? "0 auto 14px" : "0 0 16px" }}>{THEME.sub}</p><p style={{ ...bd, maxWidth: isMobile ? "100%" : "620px", margin: isMobile ? "0 auto 28px" : "0 0 32px", color: C.gold, fontWeight: 600 }}>Atendemos todo empregado, em qualquer demanda trabalhista. Online para todo o Brasil e presencial em Uberlândia, com agendamento.</p></FadeIn>
      <FadeIn delay={0.3}>
        <CTA href={WHATSAPP_URL} style={{ width: isMobile ? "100%" : "auto", justifyContent: "center", maxWidth: isMobile ? "100%" : "fit-content" }}><I.Msg /> Falar com Especialista para Avaliação do Caso</CTA>
<div style={{ marginTop: "12px" }}><CTA href={TEL_URL} variant="secondary" style={{ width: isMobile ? "100%" : "auto", justifyContent: "center", maxWidth: isMobile ? "100%" : "fit-content", padding: "14px 28px" }}><I.Phone /> Ligar Agora: (34) 99799-7965</CTA></div>
        <p style={{ marginTop: "14px", fontSize: isMobile ? "13px" : "12px", color: "#6B8A91", fontFamily: "'Open Sans'", maxWidth: isMobile ? "100%" : "520px", marginInline: isMobile ? "auto" : 0 }}>Análise individual do seu caso · Sigilo profissional</p>
      </FadeIn>
    </div>
    <FadeIn delay={0.2}>
      <div style={{ width: "100%", maxWidth: isMobile ? "420px" : "500px", margin: "0 auto", position: "relative" }}>
        <div style={{ width: "100%", height: isMobile ? "420px" : "560px", borderRadius: "18px", overflow: "hidden", border: "3px solid rgba(212,175,55,0.28)", boxShadow: "0 24px 70px rgba(0,0,0,0.34)", background: "rgba(255,255,255,0.03)" }}>
          <img src={PHOTO_SRC} alt="Dr. Pablo Pucci" fetchPriority="high" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center center" }} />
        </div>
        <div style={{ position: "absolute", bottom: "-14px", left: "50%", transform: "translateX(-50%)", background: C.gold, color: C.teal, padding: isMobile ? "8px 16px" : "8px 18px", borderRadius: "999px", fontFamily: "'Montserrat'", fontSize: "11px", fontWeight: "700", letterSpacing: "0.05em", whiteSpace: "nowrap", boxShadow: "0 12px 28px rgba(0,0,0,0.18)" }}>OAB/MG 229.911</div>
      </div>
    </FadeIn>
  </div>
</section>

{/* DADOS */}
<section style={{ borderTop: "1px solid rgba(212,175,55,0.1)", borderBottom: "1px solid rgba(212,175,55,0.1)", padding: isMobile ? "28px 20px" : "40px 20px", position: "relative", zIndex: 1 }}>
  <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", justifyContent: "center", gap: isMobile ? "24px 32px" : "60px", flexWrap: "wrap" }}>
    {[{ n: "200+", l: "Casos Analisados" }, { n: "Para Trabalhador", l: "Atendimento Especializado" }, { n: "Atendemos todo o Brasil", l: "Base de Atuação" }].map((x, i) => (
      <FadeIn key={i} delay={i * 0.1}><div style={{ textAlign: "center", minWidth: isMobile ? "140px" : "auto" }}>
        <div style={{ fontFamily: "'Montserrat'", fontSize: isMobile ? "30px" : "36px", fontWeight: "800", color: C.gold }}>{x.n}</div>
        <div style={{ fontFamily: "'Open Sans'", fontSize: isMobile ? "11px" : "12px", letterSpacing: "0.1em", textTransform: "uppercase", color: "#6B8A91", marginTop: "4px" }}>{x.l}</div>
      </div></FadeIn>
    ))}
  </div>
</section>

{/* DOR */}
<section style={{ ...sec, position: "relative", zIndex: 1 }}>
  <FadeIn>
    <p style={lbl}>LUTAMOS PELOS SEUS DIREITOS</p>
    <h2 style={{ ...hd, fontSize: "clamp(24px, 4vw, 38px)", marginBottom: "12px" }}>Veja algumas situações em que podemos ajudar você</h2>
    <p style={{ ...bd, maxWidth: "760px", marginBottom: "40px" }}>Organizamos os temas abaixo de forma mais clara e direta para facilitar sua identificação com o problema e mostrar que existe caminho jurídico possível.</p>
  </FadeIn>
  <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(auto-fit, minmax(260px, 1fr))", gap: isMobile ? "16px" : "20px" }}>
    {pain.map((card, i) => (
      <FadeIn key={i} delay={i * 0.04}>
        <div style={{ background: "rgba(244,247,246,0.03)", border: "1px solid rgba(212,175,55,0.08)", borderRadius: "14px", padding: isMobile ? "22px 18px" : "24px 22px", transition: "border-color 0.3s ease, transform 0.3s ease" }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = card.c + "40"; e.currentTarget.style.transform = "translateY(-2px)"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(212,175,55,0.08)"; e.currentTarget.style.transform = "translateY(0)"; }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: "14px", marginBottom: "14px" }}>
            <div style={{ width: "46px", height: "46px", borderRadius: "12px", background: card.c + "14", border: "1px solid " + card.c + "30", display: "flex", alignItems: "center", justifyContent: "center", color: card.c, flexShrink: 0 }}>{card.icon}</div>
            <h3 style={{ fontFamily: "'Montserrat'", fontSize: isMobile ? "17px" : "18px", fontWeight: "700", color: C.ice, margin: "2px 0 0", lineHeight: 1.3 }}>{card.label}</h3>
          </div>
          <p style={{ ...bd, fontSize: isMobile ? "14px" : "14px", margin: 0, color: "#B0C4C8" }}>{card.text}</p>
        </div>
      </FadeIn>
    ))}
  </div>
</section>

{/* CONFIANÇA */}
<section style={{ background: "linear-gradient(180deg, rgba(212,175,55,0.03) 0%, transparent 100%)", position: "relative", zIndex: 1 }}>
  <div style={sec}>
    <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "minmax(0, 1fr) minmax(360px, 500px)", gap: isMobile ? "28px" : "48px", alignItems: "center" }}>
      <div>
        <FadeIn><p style={lbl}>Confiança</p><h2 style={{ ...hd, fontSize: "clamp(24px, 4vw, 38px)", marginBottom: "14px" }}>Por que confiar sua defesa ao nosso escritório?</h2><p style={{ ...bd, maxWidth: "640px", marginBottom: "34px" }}>Uma atuação jurídica forte começa com escuta, estratégia e estrutura. É isso que buscamos entregar em cada atendimento.</p></FadeIn>
        <div style={{ display: "grid", gap: isMobile ? "20px" : "24px" }}>
          {trust.map((x, i) => (
            <FadeIn key={i} delay={i * 0.12}><div style={{ display: "flex", gap: "16px", alignItems: "flex-start" }}>
              <div style={{ width: "52px", height: "52px", borderRadius: "12px", background: "rgba(212,175,55,0.08)", border: "1px solid rgba(212,175,55,0.15)", display: "flex", alignItems: "center", justifyContent: "center", color: C.gold, flexShrink: 0 }}>{x.icon}</div>
              <div><h3 style={{ fontFamily: "'Montserrat'", fontSize: "17px", fontWeight: "700", color: C.ice, margin: "0 0 6px" }}>{x.t}</h3><p style={{ ...bd, fontSize: "14px", margin: 0 }}>{x.d}</p></div>
            </div></FadeIn>
          ))}
        </div>
      </div>
      <FadeIn delay={0.15}>
        <div style={{ width: "100%", maxWidth: isMobile ? "420px" : "500px", margin: "0 auto", position: "relative" }}>
          <div style={{ borderRadius: "18px", overflow: "hidden", border: "1px solid rgba(212,175,55,0.18)", boxShadow: "0 24px 70px rgba(0,0,0,0.28)" }}>
            <img src={TRUST_PHOTO_SRC} alt="Dr. Pablo Pucci no escritório" loading="lazy" decoding="async" style={{ width: "100%", height: isMobile ? "440px" : "560px", objectFit: "cover", objectPosition: "center top", display: "block" }} />
          </div>
          <div style={{ position: "absolute", left: isMobile ? "16px" : "20px", right: isMobile ? "16px" : "20px", bottom: "18px", background: "rgba(0,75,87,0.86)", backdropFilter: "blur(12px)", border: "1px solid rgba(212,175,55,0.18)", borderRadius: "14px", padding: isMobile ? "14px 16px" : "16px 18px" }}>
            <div style={{ fontFamily: "'Montserrat'", fontSize: "12px", fontWeight: "800", letterSpacing: "0.12em", textTransform: "uppercase", color: C.gold, marginBottom: "6px" }}>Atendimento estratégico</div>
            <p style={{ ...bd, margin: 0, fontSize: "14px", color: C.ice }}>Defesa trabalhista com comunicação clara, estrutura digital e acompanhamento próximo em cada etapa.</p>
          </div>
        </div>
      </FadeIn>
    </div>
  </div>
</section>

      {/* COMO FUNCIONA */}
      <section style={{ ...sec, position: "relative", zIndex: 1 }}>
        <FadeIn><p style={lbl}>Processo</p><h2 style={{ ...hd, fontSize: "clamp(22px, 4vw, 36px)", marginBottom: "44px" }}>Como funciona sua defesa jurídica</h2></FadeIn>
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", left: "25px", top: 0, bottom: 0, width: "1px", background: "linear-gradient(to bottom, rgba(212,175,55,0.3), rgba(212,175,55,0.05))" }} />
          {steps.map((s, i) => (
            <FadeIn key={i} delay={i * 0.12}><div style={{ display: "flex", gap: "24px", alignItems: "flex-start", marginBottom: i < 3 ? "36px" : 0, position: "relative" }}>
              <div style={{ width: "52px", height: "52px", borderRadius: "50%", background: C.teal, border: "2px solid rgba(212,175,55,0.3)", display: "flex", alignItems: "center", justifyContent: "center", color: C.gold, flexShrink: 0, position: "relative", zIndex: 1 }}>
                <span style={{ fontFamily: "'Montserrat'", fontSize: "18px", fontWeight: "800" }}>{i + 1}</span>
              </div>
              <div style={{ paddingTop: "8px" }}><h3 style={{ fontFamily: "'Montserrat'", fontSize: "18px", fontWeight: "700", color: C.ice, margin: "0 0 6px" }}>{s.t}</h3><p style={{ ...bd, fontSize: "14px", margin: 0 }}>{s.d}</p></div>
            </div></FadeIn>
          ))}
        </div>
        <FadeIn delay={0.5}><div style={{ textAlign: "center", marginTop: "44px" }}><CTA href={WHATSAPP_URL}><I.Msg /> Iniciar Minha Avaliação Agora</CTA></div></FadeIn>
      </section>

      {/* OBJEÇÕES */}
      <section style={{ background: "linear-gradient(180deg, transparent 0%, rgba(212,175,55,0.02) 50%, transparent 100%)", position: "relative", zIndex: 1 }}>
        <div style={sec}>
          <FadeIn><p style={lbl}>Transparência</p><h2 style={{ ...hd, fontSize: "clamp(22px, 4vw, 36px)", marginBottom: "10px" }}>O que ninguém te conta sobre buscar seus direitos</h2><p style={{ ...bd, maxWidth: "520px", marginBottom: "36px" }}>Sabemos que existem dúvidas e receios. Vamos esclarecê-los com honestidade.</p></FadeIn>
          <div style={{ maxWidth: "640px" }}>
            <FadeIn><Acc q='"Tenho medo de ficar com o nome queimado no mercado."' a="O processo trabalhista é sigiloso na Justiça do Trabalho. Empresas sérias respeitam quem conhece seus direitos." /></FadeIn>
            <FadeIn delay={0.1}><Acc q='"A justiça é muito lenta, vai demorar anos."' a="A Justiça do Trabalho tem um dos procedimentos mais rápidos do Poder judiciário. Muitos procedimentos no rito sumaríssimo são resolvidos em alguns meses." /></FadeIn>
            <FadeIn delay={0.2}><Acc q='"Não tenho dinheiro para pagar um advogado agora."' a="Os honorários são combinados de forma ética e transparente, em contrato, antes de qualquer medida. Na conversa inicial, você entende se o seu caso tem fundamento." /></FadeIn>
            <FadeIn delay={0.3}><Acc q='"Não tenho provas suficientes."' a="Na Justiça do Trabalho, o ônus da prova muitas vezes é da empresa. Mensagens, testemunhas e outros elementos podem ser mais poderosos do que você imagina." /></FadeIn>
          </div>
        </div>
      </section>

      {/* CALCULADORAS */}
      <section style={{ ...sec, position: "relative", zIndex: 1 }}>
        <FadeIn><p style={lbl}>Ferramentas gratuitas</p><h2 style={{ ...hd, fontSize: "clamp(22px, 4vw, 36px)", marginBottom: "10px" }}>Simule seus direitos agora</h2><p style={{ ...bd, maxWidth: "620px", marginBottom: "32px" }}>Calcule você mesmo uma estimativa da sua rescisão, do 13º e de outros direitos. Se o valor não bater com o que a empresa pagou, envie a simulação para análise.</p></FadeIn>
        <div style={{ display: "grid", gridTemplateColumns: isMobile ? "1fr" : "repeat(4, minmax(0, 1fr))", gap: isMobile ? "12px" : "16px" }}>
          {[
            { t: "Rescisão trabalhista", d: "Saldo, aviso, 13º, férias e FGTS", h: "/calculadoras/rescisao-trabalhista", i: "📄" },
            { t: "13º salário", d: "Integral, proporcional e parcelas", h: "/calculadoras/decimo-terceiro", i: "🎁" },
            { t: "Trabalho sem registro", d: "Direitos com o vínculo reconhecido", h: "/calculadoras/vinculo-sem-registro", i: "🪪" },
            { t: "Horas extras e adicionais", d: "Extras, noturno, insalubridade e FGTS", h: "/calculadoras/direitos-nao-pagos", i: "⏱️" },
          ].map((c, i) => (
            <FadeIn key={i} delay={i * 0.08}><a href={c.h} style={{ display: "flex", flexDirection: "column", height: "100%", background: "rgba(244,247,246,0.03)", border: "1px solid rgba(212,175,55,0.15)", borderRadius: "14px", padding: "22px 20px", color: C.ice }}>
              <div style={{ fontSize: "26px", marginBottom: "10px" }}>{c.i}</div>
              <h3 style={{ fontFamily: "'Montserrat'", fontSize: "17px", fontWeight: "700", margin: "0 0 6px" }}>{c.t}</h3>
              <p style={{ ...bd, fontSize: "14px", margin: "0 0 12px" }}>{c.d}</p>
              <span style={{ fontFamily: "'Montserrat'", fontSize: "13px", fontWeight: "700", color: C.gold, marginTop: "auto" }}>Calcular agora →</span>
            </a></FadeIn>
          ))}
        </div>
      </section>

      {/* PERGUNTAS FREQUENTES */}
<section style={{ ...sec, position: "relative", zIndex: 1 }}>
<FadeIn><p style={lbl}>Perguntas frequentes</p><h2 style={{ ...hd, fontSize: "clamp(22px, 4vw, 34px)", marginBottom: "10px" }}>{FAQ.titulo}</h2><p style={{ ...bd, maxWidth: "620px", marginBottom: "28px" }}>Respostas informativas e gerais. Cada caso depende dos fatos e das provas, por isso a análise individual é indispensável.</p></FadeIn>
<div style={{ maxWidth: "760px" }}>
{FAQ.itens.map((f, i) => (<FadeIn key={i} delay={i * 0.05}><Acc q={f.q} a={f.a} /></FadeIn>))}
</div>
<FadeIn delay={0.3}><div style={{ marginTop: "32px" }}><CTA href={WHATSAPP_URL}><I.Msg /> Quero Analisar Meu Caso</CTA></div></FadeIn>
</section>

{/* CTA FINAL */}
      <section style={{ padding: "100px 20px", textAlign: "center", position: "relative", zIndex: 1, background: "linear-gradient(180deg, transparent 0%, rgba(212,175,55,0.04) 100%)" }}>
        <FadeIn>
          <p style={lbl}>Seu Próximo Passo</p>
          <h2 style={{ ...hd, fontSize: "clamp(24px, 5vw, 40px)", maxWidth: "600px", margin: "0 auto 14px" }}>Não deixe a incerteza custar o seu futuro</h2>
          <p style={{ ...bd, fontSize: "17px", maxWidth: "520px", margin: "0 auto 32px" }}>Se você busca clareza sobre sua situação contratual, uma análise técnica é o primeiro passo para a sua segurança financeira.</p>
          <CTA href={WHATSAPP_URL} style={{ fontSize: "16px", padding: "18px 36px" }}><I.Msg /> Quero Analisar Meu Caso</CTA>
<div style={{ marginTop: "12px" }}><CTA href={TEL_URL} variant="secondary" style={{ fontSize: "15px", padding: "14px 30px" }}><I.Phone /> Ligar Agora: (34) 99799-7965</CTA></div>
          <p style={{ marginTop: "14px", fontSize: "12px", color: "#6B8A91", fontFamily: "'Open Sans'" }}>Sigilo profissional</p>
        </FadeIn>
      </section>

      {/* RODAPÉ */}
      <footer style={{ borderTop: "1px solid rgba(212,175,55,0.1)", padding: "40px 20px", textAlign: "center", position: "relative", zIndex: 1 }}>
        <img src={LOGO_SRC} alt="Pablo Pucci Advocacia" style={{ height: "48px", marginBottom: "16px", objectFit: "contain" }} />
        <div style={{ fontFamily: "'Open Sans'", fontSize: "13px", color: "#6B8A91", lineHeight: 1.8 }}>OAB/MG nº 229.911<br />Uberlândia/MG, Brasil<br />Atendimento em todo o território nacional<br />Contato: <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={trackConversion} style={{ color: "#9FAFB3", display: "inline-flex", alignItems: "center", gap: "6px" }}><svg width="15" height="15" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>(34) 99799-7965</a><br />E-mail: pablo@pablopucciadvocacia.adv.br<br /><a href="/calculadoras" style={{ color: "#9FAFB3", textDecoration: "underline" }}>Calculadoras trabalhistas</a> · <a href="/privacidade" style={{ color: "#9FAFB3", textDecoration: "underline" }}>Política de Privacidade</a></div>
        <div style={{ marginTop: "20px", fontSize: "11px", color: "#3D5F67", fontFamily: "'Open Sans'", maxWidth: "480px", margin: "20px auto 0" }}>Este site tem caráter exclusivamente informativo, conforme Provimento 205/2021 do CFOAB. Nenhuma informação contida aqui deve ser interpretada como garantia de resultado.</div>
      </footer>

      {/* WHATSAPP FLOAT */}
      <a href={TEL_URL} onClick={trackConversion} aria-label="Ligar para (34) 99799-7965" style={{ position: "fixed", bottom: "92px", right: "24px", zIndex: 200, width: "56px", height: "56px", borderRadius: "50%", background: "linear-gradient(135deg, #D4AF37, #C49B25)", color: "#004B57", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 20px rgba(212,175,55,0.35)" }}><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z"/></svg></a>
<a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={trackConversion} aria-label="Falar pelo WhatsApp" style={{ position: "fixed", bottom: "24px", right: "24px", zIndex: 200, width: "56px", height: "56px", borderRadius: "50%", background: "linear-gradient(135deg, #1B6B3A, #25D366)", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 24px rgba(37,211,102,0.35)", animation: "wp 2s infinite" }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="white"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
      </a>

      <style>{`
        @keyframes wp { 0%, 100% { box-shadow: 0 4px 24px rgba(37,211,102,0.35); } 50% { box-shadow: 0 4px 32px rgba(37,211,102,0.55); } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::selection { background: rgba(212,175,55,0.3); }
        input::placeholder { color: #6B8A91; }
        a { text-decoration: none; }
        @media (max-width: 600px) { section { padding-left: 16px !important; padding-right: 16px !important; } }
      `}</style>
    </div>
  );
}
