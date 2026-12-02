02/09/2026 - Avaliação em pares - Avaliação. a primeira dupla nao conseguiu me avaliar pois o notebook dele  travou todo pelo que ele disse, ai ele nao conseguiu me avaliar. O aluno foi Luiz. a segunda avaliação esta la em baixo

Sistema Policial

Projeto acadêmico de desenvolvimento web de um sistema simples de investigação policial, reunindo informações sobre ocorrências, suspeitos, evidências e depoimentos.

Tecnologias utilizadas
HTML
CSS
 JavaScript

Funcionalidades

Visualização de informações dos casos.
Exibição de suspeitos e evidências.
Registro de informações sobre ocorrências.
Visualização de depoimentos.
Gráfico com estatísticas dos casos.

Objetivo
O projeto foi desenvolvido com o objetivo de praticar os conhecimentos adquiridos em desenvolvimento web, utilizando HTML, CSS e JavaScript, apesar de simples aprendi tudo ao maximo ate mesmo coisas que não usei, aprendi ainda mais resolvendo bugs kkkkkk.

Capturas de tela

Desktop:
![Tela em desktop](assets/images/screenshot-desktop.png)

Celular:
![Tela em celular](assets/images/screenshot-mobile.png)


Estrutura de pastas

```
sistema_policial/
├── index.html
├── README.md
├── css/
│   ├── reset.css
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── images/
    │   ├── evidencia-01.jpg
    │   └── capa-depoimento.jpg
    └── videos/
        ├── depoimento.mp4
        ├── depoimento.webm
        └── depoimento.vtt
```

Como executar

1. Clone o repositório ou baixe o ZIP.
2. Abra o arquivo index.html direto no navegador (duplo clique), ou use a extensão Live Server do VS Code pra abrir.
3. Não precisa instalar nada: pq o projeto é só HTML, CSS e JavaScript

Mapa dos requisitos

|Requisito | Onde foi atendido |

| Estrutura de pastas em minúsculas, sem espaços | pastas `css/`, `js/`, `assets/images/`, `assets/videos/` |
| Caminhos relativos, sem 404 | todos os `href`/`src` de `index.html` |
| Commits com Conventional Commits, branches e PRs | histórico de commits e Pull Requests do repositório |
| Versão final na main | branch `main` |
| README completo | este arquivo |
| HTML5 válido (DOCTYPE, lang, meta, title) | `index.html`, linhas iniciais |
| h1, parágrafo, lista (3+ itens) | `index.html`, `<h1>` e `<p class="boas-vindas">`; `<ul class="registro ...">` |
| Tabela (2+ linhas e colunas) | `index.html`, seção "Casos recentes" (`#casos-recentes`) |
| Link externo com target e rel | `index.html`, card "Dados do caso" |
| Imagem com alt descritivo | `index.html`, seção "Evidências" |
| Semântica (header, nav, main único, 2+ section, footer) | `index.html`, estrutura geral da página |
| Formulário (4+ campos, label, fieldset/legend, required, min/max) | `index.html`, seção "Registrar suspeito" (`#novo-suspeito`) |
| Vídeo com 2 formatos, preload, poster, track | `index.html`, seção "Vídeo do depoimento" (`#depoimento`) |
| Gráfico em Canvas com fallback e requestAnimationFrame/clearRect | `index.html`, `<canvas id="grafico-casos">`; `js/script.js`, funções `desenhar` e `animar` |
| reset.css e style.css ligados, box-sizing border-box | `css/reset.css` |
| 5+ variáveis CSS | `css/style.css`, bloco `:root` |
| 3+ classes reutilizáveis, 1+ ID, 1+ combinador | `.card`, `.registro`, `.selo-nivel` (classes); `#grafico-casos` (ID); `.menu a` (combinador) |
| Box model explícito | `css/style.css`, regras `.card` e `.navbar` |
| 4 estados de link na ordem certa | `css/style.css`, regras `:link`, `:visited`, `:hover`, `:active` |
| Tabela e lista estilizadas | `css/style.css`, regras `table`, `th`, `td`, `.registro li` |
| font-size em rem, com comentário | `css/style.css`, comentário acima de `html { font-size: 100%; }` |
| Navbar Flexbox, .ativo, dropdown hover, sticky, hambúrguer | `css/style.css`, bloco da navbar |
| Grid com pseudo-classe estrutural, hover com transform | `css/style.css`, `.grade` e `.registro li:nth-child`; `.card:hover` |
| Responsivo (mobile e desktop) | `css/style.css`, `@media (max-width: 640px)` |
| Lógica: if/else, switch, for/for...of com acumulador, while | `js/script.js`, funções `classificarNivel`, `iconeDoStatus`, `calcularSomaEPrimeiraAlta` |
| Funções e escopo: 2+ funções, const/let, Number(), return, escopo local | `js/script.js`, funções `lerSuspeito` e `formatarResumoSuspeito` |
| Arrays e DOM: map, filter, reduce, createElement/textContent, classes CSS | `js/script.js`, funções `montarListaDestaque` e `montarResumoDoCaso` |
| Eventos: botão aria-expanded, delegação, busca, resumo dinâmico, sem innerHTML | `js/script.js`, bloco "Eventos" (hambúrguer, lista de suspeitos, busca, formulário) |
| Script no fim do body, com defer | `index.html`, `<script src="js/script.js" defer>` |

Foi usado IA para me ajudar a aprender alguns assunto que tive dificuldade e para me ensinar a otimizar o código além de deixar ele semântico, ela me ajudou na validação de requisitos(principalmente no readme que havia esqueciido algumas coisas) e na correção de bugs que não consegui arrumar de jeito nenhum e principalmente na correção ortografica

Autor
Raphael Hanon
RGM: 47405872
Curso: Analise e deseenvolvimento de sistemas

[GitHub](https://github.com/RaphaelHanon)

01/12/2026 - Avaliação em pares - Avaliação
O projeto atende ao que foi solicitado na atividade, apresentando uma boa estrutura e organização. Possui HTML, CSS e JavaScript, utilizados para construir a interface e suas funcionalidades. Também apresenta os elementos necessários para o funcionamento e desenvolvimento da proposta. No geral, está bem feito e cumpre os requisitos pedidos.


