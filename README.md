# Site — Pablo Pucci Advocacia

Landing page do escritório (pablopucciadvocacia.adv.br), feita em React + Vite e publicada na Vercel (projeto `minha-landing`).

**Este repositório é a cópia oficial do site.** Toda alteração deve partir daqui e voltar para cá, para não haver versões diferentes espalhadas.

## Páginas

| Rota | Conteúdo |
|---|---|
| `/` | Landing principal |
| `/rescisao-indireta`, `/sem-carteira`, `/horas-extras`, `/acidente-de-trabalho`, `/justa-causa`, `/verbas-rescisorias` | Mesma landing com título, texto e perguntas frequentes do tema (para anúncios segmentados) |
| `/privacidade` | Política de Privacidade (LGPD) |
| `/calculadoras` | Página com as calculadoras gratuitas |
| `/calculadoras/rescisao-trabalhista` | Rescisão (5 motivos de saída, aviso proporcional, FGTS e multa) |
| `/calculadoras/decimo-terceiro` | 13º integral/proporcional e parcelas |
| `/calculadoras/vinculo-sem-registro` | Direitos de quem trabalhou sem carteira (limite de 5 anos e alerta de prescrição) |
| `/calculadoras/direitos-nao-pagos` | Horas extras, noturno, intervalo, insalubridade/periculosidade e FGTS |

Ao adicionar uma rota nova, inclua-a também em `vercel.json` (rewrites), senão ela dá erro 404 ao ser acessada direto.

## Arquivos principais

- `src/App.jsx` — landing page e páginas por tema
- `src/calculadoras/regras.js` — regras de cálculo (CLT); funções puras, sem interface
- `src/calculadoras/Calculadoras.jsx` — telas das calculadoras
- `src/tracking.js` — Google Ads (AW-18052414877), Meta Pixel e links de WhatsApp
- `public/img/` — imagens otimizadas (WebP) e imagem de compartilhamento (og)

## Manutenção anual obrigatória

Todo mês de **janeiro**, atualizar o salário mínimo em `src/calculadoras/regras.js` (`SALARIO_MINIMO`). Ele é a base do adicional de insalubridade.

## Como publicar

```bash
npm install
npm run build      # confere se compila
vercel --prod      # publica em produção
```

Para testar no computador antes: `npm run dev` e abrir `http://localhost:5173`.
