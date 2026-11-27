<p align="center">
  <img src="assets/img/monogram-gold.svg" alt="Monograma Vellaro" width="86">
</p>

<h1 align="center">Vellaro Interiors</h1>

<p align="center">
  <strong>Rooms finished with quiet care.</strong><br>
  Marcenaria de acabamento, interiores e uma presença digital feita sob medida.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-0f0e0d?style=flat-square&amp;logo=html5&amp;logoColor=c1975c" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-0f0e0d?style=flat-square&amp;logo=css&amp;logoColor=c1975c" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-0f0e0d?style=flat-square&amp;logo=javascript&amp;logoColor=c1975c" alt="JavaScript">
  <img src="https://img.shields.io/badge/Three.js-0f0e0d?style=flat-square&amp;logo=threedotjs&amp;logoColor=c1975c" alt="Three.js">
  <img src="https://img.shields.io/badge/PHP-0f0e0d?style=flat-square&amp;logo=php&amp;logoColor=c1975c" alt="PHP">
</p>

<p align="center">
  <a href="#o-projeto">O projeto</a> ·
  <a href="#experiência">Experiência</a> ·
  <a href="#executar-localmente">Executar localmente</a> ·
  <a href="#publicação">Publicação</a>
</p>

<p align="center">
  <img src="assets/img/hero-living-room-walnut-built-in-1200.webp" alt="Fotografia da capa do site: ambiente com painel ripado de madeira e iluminação acolhedora" width="1100">
  <br><sub>Fotografia utilizada na abertura do site.</sub>
</p>

## O projeto

Site institucional e landing page de captação para a **Vellaro Interiors LLC**, empresa de finish carpentry e interior remodeling em Massachusetts, nos Estados Unidos.

O projeto apresenta os serviços, valoriza as fotografias dos trabalhos e aproxima o visitante de um pedido de orçamento. A interface está em inglês americano, com contato por telefone, SMS e formulário.

**HTML, CSS e JavaScript direto no navegador, com PHP para receber as solicitações.** Sem etapa de build, gerenciador de pacotes ou banco de dados.

## Experiência

| Recurso | Implementação |
| --- | --- |
| Site institucional | Serviços, galeria de projetos, processo de trabalho, depoimentos, FAQ e contato. |
| Processo em 3D | Uma cozinha se monta em etapas com Three.js, carregado sob demanda, e alternativa para dispositivos sem WebGL. |
| Landing page | Fluxo de orçamento em três etapas e página de agradecimento. |
| Contato no celular | Atalhos para ligação, SMS e orçamento, além de cartão de contato com download em vCard. |
| Formulários | Validação no navegador e no servidor, envio por e-mail e controles antispam. |
| Campanhas | Captura de UTMs, `gclid` e `fbclid`, com eventos disponíveis no `dataLayer`. |
| Busca e compartilhamento | Metadados, Open Graph, dados estruturados, sitemap e URLs sem extensão em Apache/LiteSpeed. |
| Movimento e navegação | Suporte a movimento reduzido, controles de menu por teclado e estados de foco. |

### Direção visual

A identidade combina **pretos quentes, bronze, champagne e papel**, com títulos em **Bodoni Moda** e textos em **Jost**. As fontes são servidas pelo próprio projeto, e as fotografias usam WebP.

| Ink | Bronze | Champagne | Paper |
| :---: | :---: | :---: | :---: |
| `#0f0e0d` | `#c1975c` | `#fdedc9` | `#f2ede4` |

Consulte [DESIGN.md](DESIGN.md) para os tokens e as diretrizes da identidade visual.

## Páginas

| Endereço em produção | Arquivo | Função |
| --- | --- | --- |
| `/` | [`index.html`](index.html) | Site institucional. |
| `/lp` | [`lp/index.html`](lp/index.html) | Landing page de campanhas. |
| `/lp/thank-you` | [`lp/thank-you.html`](lp/thank-you.html) | Confirmação após o envio. |
| `/redirect` | [`redirect/index.html`](redirect/index.html) | Cartão digital com canais de contato. |
| `/privacy-policy` | [`privacy-policy.html`](privacy-policy.html) | Política de privacidade. |
| `/terms-of-use` | [`terms-of-use.html`](terms-of-use.html) | Termos de uso. |
| Página de erro | [`404.html`](404.html) | Página personalizada para erros 403 e 404. |

## Executar localmente

Tenha **Git e PHP 8+**, com a extensão `mbstring` habilitada.

```bash
git clone https://github.com/PedroAgostini/VELLARO-INTERIORS.git
cd VELLARO-INTERIORS
php -S 127.0.0.1:8080 -t .
```

Acesse:

- Site: <http://127.0.0.1:8080/>
- Landing page: <http://127.0.0.1:8080/lp/index.html>
- Cartão digital: <http://127.0.0.1:8080/redirect/index.html>

O servidor embutido do PHP não aplica o `.htaccess`. Para abrir as páginas legais ou a confirmação localmente, use os caminhos com `.html`. O redirecionamento da landing page para `/lp/thank-you` e as demais URLs sem extensão exigem Apache/LiteSpeed com as regras do projeto.

O envio real de e-mail depende da configuração de `mail()` no servidor. Iniciar a prévia local, por si só, não configura a entrega das mensagens.

## Estrutura

```text
VELLARO-INTERIORS/
├── assets/
│   ├── css/                   # Estilos do site e da landing page
│   ├── fonts/                 # Bodoni Moda e Jost em WOFF2
│   ├── img/                   # Fotos, logos, ícones e metadados de origem
│   ├── js/
│   │   ├── main.js            # Interações do site institucional
│   │   ├── lp.js              # Formulário em etapas e atribuição
│   │   ├── process3d.js       # Cena interativa do processo
│   │   └── vendor/            # Three.js distribuído com o projeto
│   └── vellaro-interiors.vcf  # Contato para download
├── LOGOS/                    # Variações originais da identidade
├── lp/                       # Landing page e agradecimento
├── redirect/                 # Cartão digital
├── index.html                # Página principal
├── send.php                  # Recebimento e envio dos orçamentos
├── antispam.php              # Filtros e limites de envio
├── .htaccess                 # HTTPS, rotas, cache e cabeçalhos
├── DESIGN.md                 # Diretrizes visuais
├── robots.txt
├── sitemap.xml
└── site.webmanifest
```

## Publicação

O projeto está preparado para **Apache ou LiteSpeed com PHP**, como na hospedagem compartilhada da Hostinger. Não há comando de build: os arquivos de execução são enviados diretamente para a raiz pública do domínio, normalmente `public_html`.

1. Envie os arquivos HTML, PHP, `assets/`, `lp/`, `redirect/`, favicon, manifest, sitemap e arquivos públicos de texto. Inclua o `.htaccess`.
2. Habilite PHP com `mbstring` e confirme que o servidor permite as regras do `.htaccess`.
3. Configure o envio de e-mail e revise `TO_EMAIL` e `FROM_EMAIL` em [`send.php`](send.php). O remetente deve corresponder a uma conta autorizada no domínio da hospedagem.
4. Se o domínio mudar, substitua `vellaro.escolats.com.br` nos arquivos do projeto, incluindo `.htaccess`, metadados HTML, sitemap, robots, vCard e textos de e-mail. Atualize também `ALLOWED_HOSTS` em [`antispam.php`](antispam.php).
5. Confira as páginas, as URLs sem extensão e o recebimento de um orçamento de teste na caixa de entrada.

**GitHub Pages atende apenas a uma prévia estática:** o formulário PHP e as regras do `.htaccess` precisam da hospedagem descrita acima.

### Formulário e campanhas

Os formulários enviam os dados para `send.php`, que retorna JSON e encaminha a solicitação por e-mail. A proteção inclui honeypot, verificação de origem quando informada, tempo mínimo de preenchimento, limites por sessão/IP e filtros de conteúdo.

A landing page já emite `cta_click`, `lp_step` e `generate_lead`. A página de agradecimento emite `lead_confirmed` ao ser carregada. **O Google Tag Manager e as tags de conversão ainda precisam ser configurados** nos pontos indicados no HTML. O evento da página de agradecimento também pode ocorrer em acessos diretos ou recargas.

Os links definitivos de Facebook e de avaliações do Google também estão sinalizados com `TODO` nos arquivos correspondentes.

## Verificação rápida

Com PHP e Node.js disponíveis, confira a sintaxe dos arquivos de aplicação:

```bash
php -l send.php
php -l antispam.php
node --check assets/js/main.js
node --check assets/js/lp.js
node --check assets/js/process3d.js
```

Essas verificações não substituem o teste de entrega de e-mail na hospedagem.

---

<p align="center">
  <strong>Vellaro Interiors LLC</strong><br>
  Design e desenvolvimento por <a href="https://eusouts.com.br/">Eu Sou TS</a>.<br>
  <sub>Créditos de fontes e biblioteca 3D em <a href="humans.txt">humans.txt</a>.</sub>
</p>
