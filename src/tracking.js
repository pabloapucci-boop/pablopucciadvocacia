// Rastreamento (Google Ads + Meta Pixel) e links de WhatsApp compartilhados pelas páginas
export const WHATSAPP_NUM = "5534997997965";
export const linkWhats = (texto) => `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(texto)}`;

export function initTracking() {
  if (typeof document === "undefined") return;
  if (!document.querySelector('script[src*="googletagmanager.com/gtag/js?id=AW-18052414877"]')) {
    const g = document.createElement("script");
    g.async = true;
    g.src = "https://www.googletagmanager.com/gtag/js?id=AW-18052414877";
    document.head.insertBefore(g, document.head.querySelector("script") || document.head.firstChild);
    const gi = document.createElement("script");
    gi.textContent = "window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','AW-18052414877');";
    document.head.insertBefore(gi, g.nextSibling);
  }
  if (!document.querySelector('script[src*="connect.facebook.net/en_US/fbevents.js"]')) {
    const f = document.createElement("script");
    f.textContent = "!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','3342128882704025');fbq('track','PageView');";
    document.head.appendChild(f);
  }
}

// Clique no WhatsApp = conversão (mesmo evento da landing page)
export function trackConversion() {
  if (typeof window.gtag === "function") {
    window.gtag("event", "conversion", { send_to: "AW-18052414877/iekDCOPs35IcEJ37h6BD", value: 1.0, currency: "BRL" });
  }
  if (typeof window.fbq === "function") window.fbq("track", "Contact");
}

// Uso da calculadora = evento personalizado (serve para públicos de remarketing)
export function trackSimulacao(tipo) {
  if (typeof window.gtag === "function") window.gtag("event", "simulacao_calculadora", { tipo });
  if (typeof window.fbq === "function") window.fbq("trackCustom", "SimulacaoCalculadora", { tipo });
}
